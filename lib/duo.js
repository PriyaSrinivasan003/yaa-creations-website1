// Two heads in side view, facing each other. On the left, an AI: a glowing glass head with a circuit board and an
// "AI" chip inside. On the right, a person: a warm glass head with a brain inside. Signals of light travel
// along the circuit's traces, across the brain and down the spinal cord.
// The page's scroll position (0 to 1) drives the scene: scattered sparks gather into the AI, it steps aside,
// the person forms, and sparks flow between them.
//
// Both heads come from one scanned head model (public/duo/head.bin; credit in public/duo/CREDITS.txt).
// The Services page reuses the head, the circuit and the helpers exported here (lib/figures.js).
import * as THREE from 'three';

export const smooth = (a, b, v) => { const t = Math.min(Math.max((v - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const mix = (a, b, t) => a + (b - a) * t;
export const clamp = (v, low, high) => Math.min(Math.max(v, low), high);

/** Repeatable random numbers, so the heads look the same on every visit. */
export function random(seed) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// The model's own measurements: where the face is centred, how much to shrink it, and where its features are.
const UNIT = 0.32;
const CENTRE = [-0.08, 1.4, 0.2];
const EAR = [1.71, 1.49, -0.14];
const EYES = [[0.57, 1.62], [-0.73, 1.62]];
const place = ([x, y, z]) => [(x - CENTRE[0]) * UNIT, (y - CENTRE[1]) * UNIT, (z - CENTRE[2]) * UNIT];

/** Read the packed model: vertex count, index count, positions (16-bit), normals (8-bit), triangle indices. */
export async function loadHead() {
  const buffer = await (await fetch('/duo/head.bin')).arrayBuffer();
  const [count, indices] = new Uint32Array(buffer, 0, 2);
  const packed = new Int16Array(buffer, 8, count * 3);
  const tilt = new Int8Array(buffer, 8 + count * 6, count * 3);
  const start = 8 + count * 9;
  const index = new Uint16Array(buffer, start + (start % 2), indices);
  const position = new Float32Array(count * 3), normal = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    position.set(place([0, 1, 2].map((k) => (packed[i * 3 + k] / 32767) * 4.4)), i * 3);
    for (let k = 0; k < 3; k++) normal[i * 3 + k] = tilt[i * 3 + k] / 127;
  }
  return { position, normal, index };
}

// The shoulders fade out downwards and sideways
export const fading = (x, y) => smooth(-1.62, -1.08, y) * (1 - smooth(0.75, 1.2, Math.abs(x)));

class Dots {
  position = []; normal = []; size = []; hot = []; fade = []; run = [];
  /** `run` places a dot along its line (any number from 0 up), so signals can travel down the line; -1 means no signal. */
  add(p, n, size, hot = 0, fade = 1, run = -1) {
    this.position.push(p[0], p[1], p[2]);
    this.normal.push(n[0], n[1], n[2]);
    this.size.push(size); this.hot.push(hot); this.fade.push(fade); this.run.push(run);
  }
}

/** The head's outline from the side. Returns a test: is (y, z) inside it, at least `margin` from the edge? */
function outline(model) {
  const band = 0.02, rows = new Map();
  for (let i = 0; i < model.position.length; i += 3) {
    if (Math.abs(model.position[i]) > 0.5) continue; // not the shoulders
    const r = Math.round(model.position[i + 1] / band), z = model.position[i + 2];
    const row = rows.get(r);
    if (!row) rows.set(r, [z, z]); else { row[0] = Math.min(row[0], z); row[1] = Math.max(row[1], z); }
  }
  return (y, z, margin) => {
    for (let r = Math.round((y - margin) / band); r <= Math.round((y + margin) / band); r++) {
      const row = rows.get(r);
      if (!row || z < row[0] + margin || z > row[1] - margin) return false;
    }
    return true;
  };
}

/* ---------- The person: a brain seen from the side, with its stem running down the neck ---------- */

/**
 * Winding ridges and grooves, like the folds of a brain. Starting from noise, every cell is pulled towards its near
 * neighbours and away from its wider surroundings, until bands form. Returns w × h values from -1 (groove) to 1 (ridge).
 */
function folds(w, h, rnd) {
  let field = Float32Array.from({ length: w * h }, () => rnd() * 2 - 1);
  const blur = (from, reach) => {
    const rows = new Float32Array(w * h), out = new Float32Array(w * h), width = 2 * reach + 1;
    for (let y = 0; y < h; y++) {
      let sum = 0;
      for (let x = -reach; x <= reach; x++) sum += from[y * w + Math.min(w - 1, Math.max(0, x))];
      for (let x = 0; x < w; x++) { rows[y * w + x] = sum / width; sum += from[y * w + Math.min(w - 1, x + reach + 1)] - from[y * w + Math.max(0, x - reach)]; }
    }
    for (let x = 0; x < w; x++) {
      let sum = 0;
      for (let y = -reach; y <= reach; y++) sum += rows[Math.min(h - 1, Math.max(0, y)) * w + x];
      for (let y = 0; y < h; y++) { out[y * w + x] = sum / width; sum += rows[Math.min(h - 1, y + reach + 1) * w + x] - rows[Math.max(0, y - reach) * w + x]; }
    }
    return out;
  };
  for (let round = 0; round < 40; round++) {
    const near = blur(blur(field, 2), 2), wide = blur(blur(field, 4), 4);
    let low = Infinity, high = -Infinity;
    for (let i = 0; i < field.length; i++) { field[i] += near[i] > wide[i] ? 0.06 : -0.06; low = Math.min(low, field[i]); high = Math.max(high, field[i]); }
    for (let i = 0; i < field.length; i++) field[i] = ((field[i] - low) / (high - low)) * 2 - 1;
  }
  return blur(field, 1);
}

function brain(model, dense) {
  const dots = new Dots(), rnd = random(5);
  const within = outline(model);
  const gap = dense ? 0.0075 : 0.011, side = [1, 0, 0];

  // The folds, laid over the side of the head
  const cell = 0.0072, wide = 190, tall = 146, back = -0.76, floor = -0.14;
  const field = folds(wide, tall, rnd);
  const ridge = (y, z) => {
    const u = clamp((z - back) / cell, 0, wide - 1.001), v = clamp((y - floor) / cell, 0, tall - 1.001), i = Math.floor(u), j = Math.floor(v);
    const at = (a, b) => field[b * wide + a];
    return mix(mix(at(i, j), at(i + 1, j), u - i), mix(at(i, j + 1), at(i + 1, j + 1), u - i), v - j);
  };

  // The cerebrum: a dome with a flatter underside, and the temporal lobe slung beneath it. Under 1 is inside.
  const dome = (y, z) => ((z + 0.055) / 0.6) ** 2 + ((y - 0.4) / (y > 0.4 ? 0.41 : 0.26)) ** 2;
  const temporal = (y, z) => { const a = (z - 0.08) * 0.98 - (y - 0.13) * 0.2, b = (z - 0.08) * 0.2 + (y - 0.13) * 0.98; return (a / 0.31) ** 2 + (b / 0.125) ** 2; };
  const cerebrum = (y, z) => Math.min(dome(y, z), temporal(y, z));
  // Two deep grooves every brain has: one above the temporal lobe, one running down from the crown
  const curve = (a, c, b) => Array.from({ length: 25 }, (_, i) => { const t = i / 24; return [mix(mix(a[0], c[0], t), mix(c[0], b[0], t), t), mix(mix(a[1], c[1], t), mix(c[1], b[1], t), t)]; });
  const grooves = [[curve([0.19, 0.3], [0.25, 0.02], [0.41, -0.36]), 0.013], [curve([0.8, -0.07], [0.62, 0.05], [0.44, -0.02]), 0.014]];
  /** Above 0 is brain tissue; below is a groove between folds, or outside the brain. */
  const tissue = (y, z) => {
    const edge = cerebrum(y, z);
    if (edge > 1.3 || !within(y, z, 0.035)) return -1;
    let value = Math.min(ridge(y, z) + 0.3, (1 - edge) * 2);
    for (const [line, width] of grooves) {
      let nearest = Infinity;
      for (const [gy, gz] of line) nearest = Math.min(nearest, Math.hypot(gy - y, gz - z));
      value = Math.min(value, (nearest - width) * 20);
    }
    return value;
  };
  // The head is turned a little towards us, so the brain is too: its front sits on the far side, its back on the near side
  const turn = (z) => (-0.055 - z) * 0.45;
  const bulge = (y, z) => turn(z) + 0.25 * Math.sqrt(Math.max(0, 1 - cerebrum(y, z)));
  const light = (y, z) => 0.6 + 0.4 * clamp((y - 0.05) / 0.7 + z * 0.25, 0, 1);      // lit from above and in front
  // Places where the brain is busy: light spreads out from each in rings, along the outlines of the folds
  const busy = [[0.62, 0.22, 0], [0.5, -0.3, 0.37], [0.24, 0.12, 0.71], [0.68, -0.08, 0.19], [0.36, -0.52, 0.55], [0.4, 0.36, 0.83]];
  const signal = (y, z) => {
    let best = busy[0], nearest = Infinity;
    for (const spot of busy) { const d = Math.hypot(spot[0] - y, spot[1] - z); if (d < nearest) { nearest = d; best = spot; } }
    return best[2] + nearest * 2.6;
  };

  // The tissue: large soft dots that run together into a glow, brighter along the top of each fold
  for (let y = -0.02; y < 0.83; y += gap) for (let z = -0.68; z < 0.56; z += gap) {
    const py = y + (rnd() - 0.5) * gap * 0.7, pz = z + (rnd() - 0.5) * gap * 0.7, value = tissue(py, pz);
    if (value > 0) dots.add([bulge(py, pz), py, pz], side, 1.05, 0, (0.085 + 0.19 * smooth(0, 0.55, value)) * light(py, pz));
  }
  // The outline of every fold, and of the brain itself: fine bright dots wherever tissue meets a groove
  const fine = gap * 0.5;
  for (let y = -0.02; y < 0.83; y += fine) for (let z = -0.68; z < 0.56; z += fine) {
    const value = tissue(y, z);
    if (Math.abs(value) > 0.3) continue;
    const slope = Math.hypot(tissue(y + fine, z) - value, tissue(y, z + fine) - value) / fine;
    if (Math.abs(value) > slope * fine * 0.55) continue;
    dots.add([bulge(y, z), y, z], side, 0.46, 0.25, 0.85 * light(y, z), signal(y, z));
  }

  // The cerebellum, tucked under the back of the brain: fine leaves fanning out from the stem
  for (let y = -0.1; y < 0.22; y += fine * 1.3) for (let z = -0.66; z < -0.16; z += fine * 1.3) {
    const a = (z + 0.38) * 0.97 + (y - 0.05) * 0.24, b = (y - 0.05) * 0.97 - (z + 0.38) * 0.24, edge = (a / 0.2) ** 2 + (b / 0.125) ** 2;
    if (edge > 1 || cerebrum(y, z) < 1.05 || !within(y, z, 0.035)) continue;
    const leaf = (Math.hypot(y - 0.13, z + 0.2) / 0.021) % 1, rim = smooth(0.86, 1, edge);
    if (leaf > 0.55 && !rim) continue;
    dots.add([turn(z) + 0.14 * Math.sqrt(1 - edge), y, z], side, 0.48, rim * 0.25, 0.3 + 0.35 * Math.sin((Math.min(leaf, 0.55) / 0.55) * Math.PI) + rim * 0.3, rim ? signal(y, z) : -1);
  }

  // The brain stem, from under the brain down into the neck, then the spinal cord as threads with signals running along them
  const top = [0.2, -0.12], bottom = [-0.34, -0.25], length = Math.hypot(top[0] - bottom[0], top[1] - bottom[1]);
  const along = [(bottom[0] - top[0]) / length, (bottom[1] - top[1]) / length];
  for (let t = 0; t < length; t += gap) for (let across = -1; across <= 1; across += gap / 0.05) {
    const half = mix(0.075, 0.042, t / length) + 0.02 * Math.exp(-(((t - 0.17) / 0.07) ** 2));
    const py = top[0] + along[0] * t - along[1] * across * half, pz = top[1] + along[1] * t + along[0] * across * half;
    if (cerebrum(py, pz) < 1.03 || !within(py, pz, 0.03)) continue;
    const fibre = Math.abs(((across * 2.5 + 20) % 1) - 0.5) * 2;                 // strands running down its length
    dots.add([turn(pz) + 0.05 * Math.sqrt(1 - across * across), py, pz], side, 0.5, 0, 0.2 + 0.4 * fibre + smooth(0.75, 1, Math.abs(across)) * 0.3);
  }
  for (let strand = 0; strand < 5; strand++) {
    const off = (strand / 4 - 0.5) * 0.07;
    const cord = new THREE.CatmullRomCurve3([[-0.3, -0.242], [-0.55, -0.29], [-0.95, -0.36], [-1.3, -0.42]].map(([y, z]) => new THREE.Vector3(turn(z) * smooth(-1.1, -0.3, y), y, z + off)));
    const n = Math.round(cord.getLength() / (gap * 0.6)), at = new THREE.Vector3();
    for (let i = 0; i <= n; i++) {
      cord.getPoint(i / n, at);
      dots.add([at.x, at.y, at.z], side, 0.5, 0, smooth(-1.3, -0.95, at.y) * 0.8, strand * 0.618 + (i / n) * 0.9);
    }
  }
  return dots;
}

/* ---------- The AI: a circuit board standing inside the head, seen from the side ---------- */

export function circuit(model, dense) {
  const dots = new Dots(), rnd = random(11);
  const flat = [1, 0, 0];
  const step = dense ? 0.0042 : 0.006;

  // Traces stay inside the head's outline, and leave the face clear
  const within = outline(model);
  const inside = (y, z, margin) => y > -1.3 && z < (y > 0.1 ? 0.3 : 0.3 - (0.1 - y) * 0.55) && within(y, z, margin);
  const dot = (y, z, size, hot = 0, run = -1) => dots.add([0, y, z], flat, size, hot, smooth(-1.3, -0.95, y), run);
  const line = (y0, z0, y1, z1, size, hot) => {
    const n = Math.max(1, Math.round(Math.hypot(y1 - y0, z1 - z0) / step));
    for (let i = 0; i <= n; i++) dot(mix(y0, y1, i / n), mix(z0, z1, i / n), size, hot);
  };
  const ring = (y, z, r) => { for (let i = 0; i < 14; i++) dot(y + Math.sin(i * 0.449) * r, z + Math.cos(i * 0.449) * r, 0.7, 1); };

  // The chip, with "AI" on it
  const chip = { y: 0.32, z: -0.13, h: 0.085 };
  [1, 0.8].forEach((k) => {
    const h = chip.h * k;
    [[-1, -1, -1, 1], [-1, 1, 1, 1], [1, 1, 1, -1], [1, -1, -1, -1]].forEach(([a, b, c, d]) => line(chip.y + a * h, chip.z + b * h, chip.y + c * h, chip.z + d * h, 0.7, 0.7));
  });
  // Letter strokes as [across, up] pairs, in chip half-widths
  [[-0.6, -0.4, -0.32, 0.42], [-0.32, 0.42, -0.04, -0.4], [-0.49, -0.08, -0.15, -0.08], [0.36, -0.4, 0.36, 0.42], [0.2, 0.42, 0.52, 0.42], [0.2, -0.4, 0.52, -0.4]]
    .forEach(([z0, y0, z1, y1]) => line(chip.y + y0 * chip.h * 0.8, chip.z + z0 * chip.h * 0.8, chip.y + y1 * chip.h * 0.8, chip.z + z1 * chip.h * 0.8, 0.75, 1));

  // Traces leave the chip's four sides and head outwards. They run straight or at 45 degrees, turn now and then,
  // keep clear of each other, and end in a node.
  const cell = 0.004, taken = new Map();
  const key = (y, z) => Math.round(y / cell) * 8192 + Math.round(z / cell);
  const blocked = (y, z, id) => {
    for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) {
      const owner = taken.get(key(y + a * cell, z + b * cell));
      if (owner !== undefined && owner !== id) return true;
    }
    return false;
  };
  const free = (y, z, id) => inside(y, z, 0.03) && !blocked(y, z, id);
  const compass = Array.from({ length: 8 }, (_, i) => [Math.sin((i * Math.PI) / 4), Math.cos((i * Math.PI) / 4)]);
  let id = 0;
  /** Draw one trace from (y, z), first along `heading` for `reach`, then turning outwards as it goes. */
  const walk = (y, z, heading, reach) => {
    id++;
    let length = 0;
    for (let leg = 0; leg < 10; leg++) {
      let moved = false;
      for (let done = 0; done < reach; done += step) {
        const ny = y + compass[heading][0] * step, nz = z + compass[heading][1] * step;
        if (!free(ny, nz, id)) break;
        y = ny; z = nz; length += step; moved = true;
        taken.set(key(y, z), id);
        dot(y, z, 0.6, 0, id * 0.618 + length * 0.9); // signals run outwards along each trace
      }
      // Turn towards the way out from the chip, by one step of 45 degrees; if that way is shut, try the other
      const best = Math.round(((Math.atan2(y - chip.y, z - chip.z) + Math.PI * 2) % (Math.PI * 2)) / (Math.PI / 4)) % 8;
      const lean = ((best - heading + 12) % 8) - 4;
      const options = lean === 0 ? (rnd() < 0.5 ? [1, -1] : [-1, 1]) : [Math.sign(lean), -Math.sign(lean)];
      const next = options.map((o) => (heading + o + 8) % 8).find((h) => free(y + compass[h][0] * step * 3, z + compass[h][1] * step * 3, id));
      if (next === undefined || (!moved && leg > 0)) break;
      heading = next;
      reach = 0.06 + rnd() * 0.36;
    }
    if (length < 0.03) return;
    if (rnd() < 0.4) ring(y, z, 0.011); else dot(y, z, 2.1, 1);
  };

  const pins = dense ? 13 : 9;
  [[1, 0], [0, 1], [-1, 0], [0, -1]].forEach(([dy, dz]) => {
    const ty = Math.abs(dz), tz = Math.abs(dy); // along the side
    for (let i = 0; i < pins; i++) {
      const off = ((i + 0.5) / pins) * 2 - 1;
      // Pins near a corner turn first, so the fan opens out
      walk(chip.y + dy * chip.h + ty * off * chip.h * 0.92, chip.z + dz * chip.h + tz * off * chip.h * 0.92,
        compass.findIndex(([cy, cz]) => Math.abs(cy - dy) + Math.abs(cz - dz) < 0.01), 0.02 + (1 - Math.abs(off)) * 0.1 + rnd() * 0.03);
    }
  });
  // More traces start from free spots further out, each from a small node, so the board fills the head and neck
  for (let tries = 0, made = 0; tries < 900 && made < (dense ? 46 : 26); tries++) {
    const y = mix(-1.15, 0.8, rnd()), z = mix(-0.75, 0.3, rnd());
    if (Math.hypot(y - chip.y, z - chip.z) < chip.h * 2.2 || !free(y, z, -1)) continue;
    const before = dots.size.length;
    dot(y, z, 1.7, 1);
    walk(y, z, Math.round(((Math.atan2(y - chip.y, z - chip.z) + Math.PI * 2) % (Math.PI * 2)) / (Math.PI / 4)) % 8, 0.05 + rnd() * 0.2);
    if (dots.size.length - before > 8) made++;
  }
  return dots;
}

const VERTEX = /* glsl */ `
  attribute vec3 aFrom;
  attribute float aSeed, aHot, aSize, aFade, aRun;
  uniform float uForm, uShow, uTime, uPx, uHalo, uSolid;
  varying float vAlpha, vHot;
  void main() {
    float t = smoothstep(aSeed * .55, aSeed * .55 + .45, uForm);
    vec3 drift = vec3(sin(uTime * .6 + aSeed * 40.), cos(uTime * .5 + aSeed * 31.), sin(uTime * .7 + aSeed * 17.));
    vec3 p = mix(aFrom + drift * .3, position, t);
    vec4 mv = modelViewMatrix * vec4(p, 1.);
    float facing = dot(normalize(normalMatrix * normal), normalize(-mv.xyz));
    float seen = mix(1., smoothstep(-.15, .05, facing), uSolid);  // on a solid head, the far side is hidden
    float pulse = 1. + aHot * .35 * sin(uTime * 2.2 + aSeed * 40.);
    float spark = step(.9, fract(aSeed * 13.7));                 // before gathering, only a few dots show
    float signal = aRun < 0. ? 0. : smoothstep(.88, 1., fract(aRun - uTime * .2)); // a pulse of light moving along the line
    vHot = max(aHot, signal) * t;
    vAlpha = mix(mix(.02, .8, spark), seen * aFade * pulse * (.75 + signal * 1.6), t) * uShow * mix(1., .06, uHalo);
    gl_PointSize = aSize * uPx * mix(mix(1., 2., spark) / max(aSize, .5), 1. + signal * .9, t) * mix(1., 4., uHalo) / -mv.z;
    gl_Position = projectionMatrix * mv;
  }
`;
const FRAGMENT = /* glsl */ `
  uniform vec3 uColor, uHot;
  varying float vAlpha, vHot;
  void main() {
    float d = length(gl_PointCoord - .5);
    float a = smoothstep(.5, .18, d);
    gl_FragColor = vec4(mix(uColor, uHot, vHot), a * vAlpha);
  }
`;

// The AI's glass head: bright at the edges, faint in the middle, with a little light on the face
const SHELL_VERTEX = /* glsl */ `
  varying vec3 vNormal, vView;
  varying float vFade;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.);
    vNormal = normalize(normalMatrix * normal);
    vView = normalize(-mv.xyz);
    vFade = smoothstep(-1.62, -1.08, position.y) * (1. - smoothstep(.75, 1.2, abs(position.x)));
    gl_Position = projectionMatrix * mv;
  }
`;
const SHELL_FRAGMENT = /* glsl */ `
  uniform vec3 uColor, uRim;
  uniform float uAlpha;
  varying vec3 vNormal, vView;
  varying float vFade;
  void main() {
    float edge = pow(1. - abs(dot(normalize(vNormal), normalize(vView))), 2.4);
    float lit = max(dot(normalize(vNormal), normalize(vec3(.9, .35, .5))), 0.);
    gl_FragColor = vec4(mix(uColor, uRim, edge), (.05 + edge * .85 + lit * .1) * vFade * uAlpha);
  }
`;

// Dots that travel in arcs between the two faces, half in each direction
const FLOW_VERTEX = /* glsl */ `
  attribute float aSeed;
  attribute vec2 aOff;
  uniform vec3 uA, uB;
  uniform float uTime, uPx, uFlow;
  varying float vAlpha, vWay;
  void main() {
    float t = fract(uTime * (.09 + aOff.x * .05) + aSeed);
    vWay = step(.5, aSeed);
    float along = mix(t, 1. - t, vWay);
    vec3 p = mix(uA, uB, along);
    float arc = sin(along * 3.14159);
    p.y += arc * (aOff.y - .35) * .9;
    p.z += arc * (aOff.x - .5) * .7;
    vec4 mv = viewMatrix * vec4(p, 1.);
    vAlpha = arc * uFlow;
    gl_PointSize = uPx * (.7 + aOff.y * .6) / -mv.z;
    gl_Position = projectionMatrix * mv;
  }
`;
const FLOW_FRAGMENT = /* glsl */ `
  uniform vec3 uColor, uHot;
  varying float vAlpha, vWay;
  void main() {
    float a = smoothstep(.5, .3, length(gl_PointCoord - .5));
    gl_FragColor = vec4(mix(uHot, uColor, vWay), a * vAlpha);
  }
`;

/** Dots as a three.js object: the dots themselves, and on larger screens a soft glow around them. */
function cloud(dots, { colour, hot, solid, glow }, shared) {
  const n = dots.size.length;
  const from = new Float32Array(n * 3), seed = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    from.set([(Math.random() - 0.5) * 11, (Math.random() - 0.5) * 6.5, (Math.random() - 0.5) * 5], i * 3);
    seed[i] = Math.random();
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(new Float32Array(dots.position), 3));
  geometry.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(dots.normal), 3));
  geometry.setAttribute('aFrom', new THREE.BufferAttribute(from, 3));
  geometry.setAttribute('aSeed', new THREE.BufferAttribute(seed, 1));
  geometry.setAttribute('aHot', new THREE.BufferAttribute(new Float32Array(dots.hot), 1));
  geometry.setAttribute('aSize', new THREE.BufferAttribute(new Float32Array(dots.size), 1));
  geometry.setAttribute('aFade', new THREE.BufferAttribute(new Float32Array(dots.fade), 1));
  geometry.setAttribute('aRun', new THREE.BufferAttribute(new Float32Array(dots.run), 1));
  const uniforms = { uForm: { value: 0 }, uShow: { value: 0 }, uSolid: { value: solid ? 1 : 0 }, uTime: shared.uTime, uPx: shared.uPx, uColor: { value: new THREE.Color(colour) }, uHot: { value: new THREE.Color(hot) } };
  const group = new THREE.Group();
  (glow ? [0, 1] : [0]).forEach((halo) => {
    const points = new THREE.Points(geometry, new THREE.ShaderMaterial({
      vertexShader: VERTEX, fragmentShader: FRAGMENT, transparent: true, depthWrite: false, depthTest: solid, blending: THREE.AdditiveBlending,
      uniforms: { ...uniforms, uHalo: { value: halo } },
    }));
    points.frustumCulled = false;
    group.add(points);
  });
  group.userData.uniforms = uniforms;
  return group;
}

/** The model as a three.js shape, for the glass head and for hiding the far side of the dotted head. */
export function solidShape(model) {
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(model.position, 3));
  geometry.setAttribute('normal', new THREE.BufferAttribute(model.normal, 3));
  geometry.setIndex(new THREE.BufferAttribute(model.index, 1));
  return geometry;
}

/**
 * Draw the scene on `canvas`. `progress()` returns how far the section has been scrolled, 0 to 1.
 * With `still`, one finished frame is drawn and nothing moves. Resolves to a cleanup, or null if it cannot draw.
 */
export async function mountDuo(canvas, { progress, still = false, alive = () => true }) {
  let renderer, model;
  try {
    model = await loadHead();
    if (!alive()) return () => {};
    renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance' });
  } catch {
    return null;
  }
  const small = matchMedia('(max-width: 700px)').matches;
  renderer.setPixelRatio(Math.min(devicePixelRatio, small ? 1.6 : 2));

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 50);
  const shared = { uTime: { value: 0 }, uPx: { value: 1 } };
  const stage = new THREE.Group();
  scene.add(stage);
  const shape = solidShape(model);

  /** A glass head with something glowing inside it. */
  const glass = (colour, rim, inner) => {
    const group = new THREE.Group();
    const shell = new THREE.Mesh(shape, new THREE.ShaderMaterial({
      vertexShader: SHELL_VERTEX, fragmentShader: SHELL_FRAGMENT, transparent: true, depthWrite: false, side: THREE.FrontSide, blending: THREE.AdditiveBlending,
      uniforms: { uColor: { value: new THREE.Color(colour) }, uRim: { value: new THREE.Color(rim) }, uAlpha: { value: 0 } },
    }));
    // The head drawn invisibly first, so only its nearest surface shows and not the inside of the mouth and eyes
    const mask = new THREE.Mesh(shape, new THREE.MeshBasicMaterial({ colorWrite: false, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 2 }));
    mask.renderOrder = -1;
    shell.frustumCulled = mask.frustumCulled = false;
    group.add(mask, shell, inner);
    /** `form` runs from scattered (0) to gathered (1); `show` fades the whole head in. */
    group.userData.set = (form, show) => {
      inner.userData.uniforms.uForm.value = form;
      inner.userData.uniforms.uShow.value = show;
      shell.material.uniforms.uAlpha.value = smooth(0.35, 1, form) * show;
      mask.visible = form > 0.3;
    };
    return group;
  };
  // The AI: cool blue, with a circuit board and chip. The person: warm amber, with a brain.
  const bot = glass('#1f6fff', '#7fe3ff', cloud(circuit(model, !small), { colour: '#42b4ff', hot: '#d8f9ff', solid: false, glow: !small }, shared));
  const human = glass('#ff6a00', '#ffd596', cloud(brain(model, !small), { colour: '#ff9a3c', hot: '#fff1d6', solid: false, glow: !small }, shared));
  stage.add(bot, human);

  const flowCount = (small ? 260 : 420);
  const flowGeometry = new THREE.BufferGeometry();
  flowGeometry.setAttribute('position', new THREE.BufferAttribute(new Float32Array(flowCount * 3), 3));
  flowGeometry.setAttribute('aSeed', new THREE.BufferAttribute(Float32Array.from({ length: flowCount }, Math.random), 1));
  flowGeometry.setAttribute('aOff', new THREE.BufferAttribute(Float32Array.from({ length: flowCount * 2 }, Math.random), 2));
  const flowMaterial = new THREE.ShaderMaterial({
    vertexShader: FLOW_VERTEX, fragmentShader: FLOW_FRAGMENT, transparent: true, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending,
    uniforms: { uA: { value: new THREE.Vector3() }, uB: { value: new THREE.Vector3() }, uTime: shared.uTime, uPx: shared.uPx, uFlow: { value: 0 }, uColor: { value: new THREE.Color('#ffc27a') }, uHot: { value: new THREE.Color('#6fd0ff') } },
  });
  const flow = new THREE.Points(flowGeometry, flowMaterial);
  flow.frustumCulled = false;
  scene.add(flow);

  let apart = 1.05, alone = 0;
  const resize = () => {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    apart = camera.aspect < 0.8 ? 0.98 : 1.08;
    alone = camera.aspect < 1 ? 0 : 0.35; // on wide screens the AI first appears to the right of the heading
    // Fit both heads: wide screens are limited by height, tall screens by width
    camera.position.set(0, -0.2, Math.max(6.6, (2 * apart + 1.75) / (0.573 * camera.aspect)));
    camera.updateProjectionMatrix();
    shared.uPx.value = h * renderer.getPixelRatio() * (small ? 0.034 : 0.024);
    if (still) draw(0, 1);
  };

  const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
  const onMove = (e) => {
    pointer.tx = (e.clientX / innerWidth) * 2 - 1;
    pointer.ty = (e.clientY / innerHeight) * 2 - 1;
  };

  let eased = still ? 1 : 0;
  function draw(time, p) {
    shared.uTime.value = time;
    const aside = smooth(0.26, 0.5, p);   // the AI steps to the left
    const meet = smooth(0.72, 0.92, p);   // the two lean in and sparks start to flow

    const botForm = smooth(0.02, 0.22, p), humanForm = smooth(0.42, 0.7, p);
    bot.userData.set(botForm, 1);
    bot.position.set(mix(alone, -apart, aside) + meet * 0.06, Math.sin(time * 0.9) * 0.025, 0);
    // Alone, the AI turns a little with the pointer; beside the person, it settles into profile
    bot.rotation.y = mix(1.2 + pointer.x * 0.3, 1.42, aside) + Math.sin(time * 0.5) * 0.03;
    bot.rotation.x = mix(pointer.y * 0.12, 0, aside);

    human.userData.set(humanForm, smooth(0.34, 0.46, p));
    human.position.set(apart - meet * 0.06, Math.sin(time * 0.8 + 1.7) * 0.025, 0);
    human.rotation.y = -1.3 + Math.sin(time * 0.45 + 2) * 0.03;

    stage.rotation.y = pointer.x * 0.05 * aside;
    stage.rotation.x = pointer.y * 0.03 * aside;
    stage.updateMatrixWorld(true);

    flowMaterial.uniforms.uFlow.value = meet;
    bot.localToWorld(flowMaterial.uniforms.uA.value.set(0, 0.1, 0.78));
    human.localToWorld(flowMaterial.uniforms.uB.value.set(0, 0.1, 0.78));
    renderer.render(scene, camera);
  }

  let frame = 0, visible = false, last = 0, clock = 0;
  const tick = (now) => {
    frame = requestAnimationFrame(tick);
    const dt = Math.min(now - last, 50) / 1000;
    last = now;
    clock += dt;
    eased += (progress() - eased) * Math.min(1, dt * 5);
    pointer.x += (pointer.tx - pointer.x) * Math.min(1, dt * 4);
    pointer.y += (pointer.ty - pointer.y) * Math.min(1, dt * 4);
    draw(clock, eased);
  };
  const sync = () => {
    cancelAnimationFrame(frame);
    if (visible && !still && !document.hidden) { last = performance.now(); frame = requestAnimationFrame(tick); }
  };

  const sizes = new ResizeObserver(resize);
  sizes.observe(canvas);
  const sights = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); });
  sights.observe(canvas);
  document.addEventListener('visibilitychange', sync);
  if (!still) addEventListener('pointermove', onMove, { passive: true });
  resize();

  return () => {
    cancelAnimationFrame(frame);
    sizes.disconnect();
    sights.disconnect();
    document.removeEventListener('visibilitychange', sync);
    removeEventListener('pointermove', onMove);
    scene.traverse((o) => { o.geometry?.dispose(); o.material?.dispose(); });
    renderer.dispose();
  };
}
