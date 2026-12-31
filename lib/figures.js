// Services page: one object per service, made of dots, like the two heads on the home page (lib/duo.js).
// Each object is a real 3D shape. Dots are spread evenly over its surface and shaded by a light, a line of dots
// follows each sharp edge, and the near side hides the far side. An object gathers out of scattered specks as its
// service scrolls into view, moves as the service is read, and scatters again as it leaves.
//
// The objects are drawn straight on the page, with no backdrop: dark ink on the light theme, light on the dark theme.
// All of them share one hidden WebGL canvas. Each frame, the ones on screen are drawn there in turn and copied to
// their own canvas on the page, so the page needs one WebGL context and not seven.
import * as THREE from 'three';
import { smooth, mix, clamp, random, fading, loadHead, circuit, solidShape } from './duo';
import { isLand } from './land';

const TURN = Math.PI * 2, RAD = Math.PI / 180;
const FRONT = [0, 0, 1];
const INK = {
  light: { ink: '#1a2c8f', accent: '#f07a00', hot: '#ff8e01' },
  dark: { ink: '#6fbfff', accent: '#ffa53a', hot: '#ffffff' },
};

const VERTEX = /* glsl */ `
  attribute vec3 aFrom;
  attribute float aSeed, aSize, aTone, aFade, aRun, aLit;
  uniform float uForm, uTime, uPx, uDark, uGlass;
  varying float vAlpha, vTone, vHot;
  void main() {
    float t = smoothstep(aSeed * .55, aSeed * .55 + .45, uForm);
    vec3 drift = vec3(sin(uTime * .6 + aSeed * 40.), cos(uTime * .5 + aSeed * 31.), sin(uTime * .7 + aSeed * 17.));
    vec4 mv = modelViewMatrix * vec4(mix(aFrom + drift * .2, position, t), 1.);
    vec3 n = normalize(normalMatrix * normal);
    float facing = dot(n, normalize(-mv.xyz));
    float light = dot(n, normalize(vec3(-.45, .65, .6))) * .5 + .5;   // lit from the upper left
    float rim = pow(1. - clamp(facing, 0., 1.), 2.);
    // On a light page the ink is strongest in shadow; on a dark page the lit side is brightest. Edges are strong on both.
    float solid = mix(1.15 - light * .62, .3 + light * .7, uDark) + rim * .45;
    // A glass shape shows only its outline
    float shade = mix(1., mix(solid, .04 + rim * 1.7, uGlass) * smoothstep(-.12, .08, facing), aLit);
    float spark = step(.9, fract(aSeed * 13.7));                      // before gathering, only a few dots show
    float signal = aRun < 0. ? 0. : smoothstep(.88, 1., fract(aRun - uTime * .2)); // a pulse moving along the line
    vHot = signal * t;
    vTone = aTone;
    vAlpha = mix(spark * .6, clamp(aFade * shade, 0., 1.) * (1. + signal), t);
    gl_PointSize = aSize * uPx * mix(1.2, (.8 + .3 * clamp(shade, 0., 1.)) * (1. + signal * .9), t) / -mv.z;
    gl_Position = projectionMatrix * mv;
  }
`;
const FRAGMENT = /* glsl */ `
  uniform vec3 uInk, uAccent, uHot;
  varying float vAlpha, vTone, vHot;
  void main() {
    float a = smoothstep(.5, .3, length(gl_PointCoord - .5));
    gl_FragColor = vec4(mix(mix(uInk, uAccent, vTone), uHot, vHot), a * min(vAlpha, 1.));
    #include <colorspace_fragment>
  }
`;
// A shape drawn unseen, so that it hides the dots behind it
const MASK = new THREE.MeshBasicMaterial({ colorWrite: false, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 2 });

/**
 * Points spread over the surface of `geometry`, none closer than `gap` to another, each with the surface's direction there.
 * Random points are tried one after another, and kept only if they have room.
 */
function spread(geometry, gap, rnd) {
  const position = geometry.attributes.position, normals = geometry.attributes.normal, index = geometry.index;
  const count = (index ? index.count : position.count) / 3;
  const at = (triangle, k) => (index ? index.getX(triangle * 3 + k) : triangle * 3 + k);
  const a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3(), p = new THREE.Vector3(), n = new THREE.Vector3();
  const upTo = new Float32Array(count); // the area of all triangles up to and including each one
  let area = 0;
  for (let i = 0; i < count; i++) {
    a.fromBufferAttribute(position, at(i, 0)); b.fromBufferAttribute(position, at(i, 1)); c.fromBufferAttribute(position, at(i, 2));
    area += b.sub(a).cross(c.sub(a)).length() / 2;
    upTo[i] = area;
  }
  const cells = new Map(), key = (x, y, z) => x + 512 + (y + 512) * 1024 + (z + 512) * 1048576, out = [];
  for (let tries = Math.ceil((area / (gap * gap)) * 5); tries > 0; tries--) {
    let low = 0, high = count - 1;
    const pick = rnd() * area;
    while (low < high) { const mid = (low + high) >> 1; if (upTo[mid] < pick) low = mid + 1; else high = mid; }
    let u = rnd(), v = rnd();
    if (u + v > 1) { u = 1 - u; v = 1 - v; }
    p.set(0, 0, 0); n.set(0, 0, 0);
    [1 - u - v, u, v].forEach((w, k) => { p.addScaledVector(a.fromBufferAttribute(position, at(low, k)), w); n.addScaledVector(b.fromBufferAttribute(normals, at(low, k)), w); });
    const x = Math.floor(p.x / gap), y = Math.floor(p.y / gap), z = Math.floor(p.z / gap);
    let room = true;
    for (let i = -1; i <= 1 && room; i++) for (let j = -1; j <= 1 && room; j++) for (let k = -1; k <= 1 && room; k++) {
      for (const other of cells.get(key(x + i, y + j, z + k)) || []) if (Math.hypot(other[0] - p.x, other[1] - p.y, other[2] - p.z) < gap) { room = false; break; }
    }
    if (!room) continue;
    const spot = p.toArray();
    if (!cells.has(key(x, y, z))) cells.set(key(x, y, z), []);
    cells.get(key(x, y, z)).push(spot);
    out.push([spot, n.normalize().toArray()]);
  }
  return out;
}

/** One rigid part of an object: solid shapes covered in dots, and lines drawn on them. */
class Body {
  group = new THREE.Group();
  masks = [];
  lines = 0;
  marks = { position: [], normal: [], size: [], tone: [], fade: [], run: [], lit: [] };

  /** With `glass`, the part shows only its outline. Without `depth`, it shows through whatever is in front of it. */
  constructor(tools, { glass = false, depth = true } = {}) { Object.assign(this, { tools, glass, depth }); }

  add(p, { normal = FRONT, size = 0.6, tone = 0, fade = 1, run = -1, lit = 0 } = {}) {
    const { marks } = this;
    marks.position.push(...p); marks.normal.push(...normal);
    marks.size.push(size); marks.tone.push(tone); marks.fade.push(fade); marks.run.push(run); marks.lit.push(lit);
  }

  /**
   * A solid shape. `tone` runs from ink (0) to the accent colour (1). `fade` may be a number, or a function of the point.
   * `keep(point)` can leave parts of the surface bare. `edges` is the strength of the lines along its sharp edges.
   */
  solid(geometry, { gap = 0.03, tone = 0, fade = 1, edges = 0.9, keep } = {}) {
    for (const [p, normal] of spread(geometry, gap, this.tools.rnd)) {
      if (!keep || keep(p)) this.add(p, { normal, tone, fade: typeof fade === 'function' ? fade(p) : fade, lit: 1 });
    }
    if (edges) {
      const ends = new THREE.EdgesGeometry(geometry, 28).attributes.position.array;
      for (let i = 0; i < ends.length; i += 6) this.line([[ends[i], ends[i + 1], ends[i + 2]], [ends[i + 3], ends[i + 4], ends[i + 5]]], { tone, fade: edges, size: 0.55, even: true });
    }
    const mask = new THREE.Mesh(geometry, MASK);
    mask.renderOrder = -1;
    mask.frustumCulled = false;
    this.masks.push(mask);
    this.group.add(mask);
    return this;
  }

  /** A line of dots through `points`. With `signal`, pulses run along it. With `even`, each stretch is filled on its own. */
  line(points, { size = 0.6, tone = 0, fade = 0.9, signal = false, closed = false, step = 0.021, even = false } = {}) {
    const run = signal ? ++this.lines * 0.618 : -1;
    const all = closed ? [...points, points[0]] : points;
    let length = 0, t = 0;
    for (let i = 0; i < all.length - 1; i++) {
      const a = all[i], b = all[i + 1], d = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]);
      if (!d) continue;
      const gap = even ? d / Math.max(1, Math.round(d / step)) : step;
      if (even) t = gap / 2;
      for (; t < d; t += gap) this.add([0, 1, 2].map((k) => mix(a[k], b[k], t / d)), { size, tone, fade, run: signal ? run + (length + t) * 0.45 : -1 });
      t -= d; // carried over, so the spacing stays even around corners
      length += d;
    }
    return this;
  }

  /** One larger dot. */
  node(p, size = 1.7, tone = 1) { this.add(p, { size, tone }); return this; }

  /** Turn the marks into dots on screen. Before they gather, the dots are scattered through a wide box. */
  build() {
    const { marks } = this, count = marks.size.length;
    const geometry = new THREE.BufferGeometry();
    const set = (name, values, size = 1) => geometry.setAttribute(name, new THREE.BufferAttribute(Float32Array.from(values), size));
    set('position', marks.position, 3); set('normal', marks.normal, 3);
    set('aSize', marks.size); set('aTone', marks.tone); set('aFade', marks.fade); set('aRun', marks.run); set('aLit', marks.lit);
    set('aFrom', Array.from({ length: count * 3 }, (_, i) => (Math.random() - 0.5) * [7, 3, 3][i % 3]), 3);
    set('aSeed', Array.from({ length: count }, Math.random));
    const points = new THREE.Points(geometry, new THREE.ShaderMaterial({
      vertexShader: VERTEX, fragmentShader: FRAGMENT, transparent: true, depthWrite: false, depthTest: this.depth,
      uniforms: { ...this.tools.uniforms, uGlass: { value: this.glass ? 1 : 0 } },
    }));
    points.frustumCulled = false;
    this.group.add(points);
    return this.group;
  }
}

/* ---------- Flat outlines, as lists of [x, y], and the plates cut from them ---------- */

function roundRect(w, h, r, cx = 0, cy = 0) {
  const points = [];
  [[1, 1], [-1, 1], [-1, -1], [1, -1]].forEach(([sx, sy], corner) => {
    for (let i = 0; i <= 6; i++) {
      const a = ((corner + i / 6) * Math.PI) / 2;
      points.push([cx + sx * (w / 2 - r) + Math.cos(a) * r, cy + sy * (h / 2 - r) + Math.sin(a) * r]);
    }
  });
  return points;
}
/** Part of a circle. A whole circle comes without its last point, which would repeat the first. */
const arc = (r, cx = 0, cy = 0, from = 0, to = TURN, n = 40) => Array.from({ length: n + (to - from < TURN ? 1 : 0) }, (_, i) => { const a = mix(from, to, i / n); return [cx + Math.cos(a) * r, cy + Math.sin(a) * r]; });
const curve = (a, c, b, n = 20) => Array.from({ length: n + 1 }, (_, i) => { const t = i / n; return a.map((_, k) => mix(mix(a[k], c[k], t), mix(c[k], b[k], t), t)); });
/** Stand a flat outline up in space, at depth `z`. */
const at = (z) => ([x, y]) => [x, y, z];
/** A flat plate cut to `outline`, `depth` thick and centred on z = 0, with `holes` through it. */
function plate(outline, depth, holes = []) {
  const path = (points) => points.map(([x, y]) => new THREE.Vector2(x, y));
  const shape = new THREE.Shape(path(outline));
  holes.forEach((hole) => shape.holes.push(new THREE.Path(path(hole))));
  return new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: false }).translate(0, 0, -depth / 2);
}

/* ---------- The seven objects. Each returns { group, bodies, update(time, p, pointer) }; `p` is how far its service has been read. ---------- */

/** AI & Machine Learning: the robot from the home page, a glass head with a circuit board and an "AI" chip inside. */
async function robot(t) {
  const { model, shape } = await t.head();
  const skull = t.body({ glass: true }).solid(shape, { gap: 0.026, edges: 0, fade: (p) => fading(p[0], p[1]) });
  const board = t.body({ depth: false }), traces = circuit(model, false);
  for (let i = 0; i < traces.size.length; i++) {
    board.add(traces.position.slice(i * 3, i * 3 + 3), { size: traces.size[i] * 0.85, tone: traces.hot[i], fade: traces.fade[i], run: traces.run[i] });
  }
  const group = new THREE.Group().add(skull.build(), board.build());
  group.scale.setScalar(0.84);
  return {
    group, bodies: [skull, board],
    update(time, p, pointer) {
      group.rotation.y = mix(1.0, 1.45, p) + Math.sin(time * 0.5) * 0.05 + pointer.x * 0.15;
      group.position.y = 0.32 + Math.sin(time * 0.9) * 0.02;
    },
  };
}

/** Custom Software: a laptop with code on its screen. The lid opens as you read. */
function laptop(t) {
  const base = t.body(), lid = t.body();
  base.solid(plate(roundRect(2, 1.3, 0.09), 0.07).rotateX(-Math.PI / 2));
  const deck = ([x, y]) => [x, 0.042, -y]; // on top of the base
  for (let row = 0; row < 5; row++) for (let x = -0.84; x < 0.85; x += 0.12) base.node(deck([x + (row % 2) * 0.03, 0.48 - row * 0.115]), 1.25, 0);
  base.line(roundRect(0.62, 0.34, 0.03, 0, -0.36).map(deck), { fade: 0.6, closed: true });

  lid.solid(plate(roundRect(2, 1.26, 0.09, 0, 0.63), 0.05));
  const glass = at(0.032);
  lid.line(roundRect(1.84, 1.1, 0.03, 0, 0.63).map(glass), { fade: 0.5, closed: true });
  [-0.82, -0.75, -0.68].forEach((x) => lid.node(glass([x, 1.09]), 1.2, x > -0.7 ? 1 : 0));
  // Lines of code: each is an indent, then words as [length, tone]
  [[0, [0.3, 1], [0.42, 0]], [1, [0.2, 0], [0.5, 0], [0.16, 1]], [2, [0.34, 1], [0.3, 0]], [2, [0.6, 0]], [2, [0.22, 0], [0.26, 1], [0.3, 0]], [1, [0.12, 0]], [1, [0.4, 1], [0.24, 0]], [0, [0.1, 0]]].forEach(([indent, ...words], row) => {
    let x = -0.8 + indent * 0.13;
    words.forEach(([length, tone]) => {
      lid.line([[x, 0.98 - row * 0.105], [x + length, 0.98 - row * 0.105]].map(glass), { size: 0.75, tone, signal: tone === 1 });
      x += length + 0.06;
    });
  });
  lid.group.position.set(0, 0.035, -0.65); // hinged along the back of the base

  const group = new THREE.Group().add(base.build(), lid.build());
  group.scale.setScalar(0.9);
  return {
    group, bodies: [base, lid],
    update(time, p, pointer) {
      lid.group.rotation.x = Math.PI / 2 - mix(38, 108, smooth(0, 0.45, p)) * RAD;
      group.rotation.set(0.34 + pointer.y * 0.05, -0.55 + Math.sin(time * 0.4) * 0.08 + pointer.x * 0.15 + p * 0.25, 0);
      group.position.y = -0.52 + Math.sin(time * 0.8) * 0.015;
    },
  };
}

/** Web Applications: the Earth, its land drawn in dots, with routes from India to Singapore and Canada.
 *  Reading on turns it from India round to Canada. */
function globe(t) {
  const radius = 0.98;
  const point = (lat, lon, r = radius) => [r * Math.cos(lat * RAD) * Math.sin(lon * RAD), r * Math.sin(lat * RAD), r * Math.cos(lat * RAD) * Math.cos(lon * RAD)];
  const earth = t.body();
  earth.solid(new THREE.SphereGeometry(radius, 48, 32), { gap: 0.022, edges: 0, fade: 1.6, keep: ([x, y, z]) => isLand(Math.asin(clamp(y / radius, -1, 1)) / RAD, Math.atan2(x, z) / RAD) });
  // The sea: faint lines of latitude and longitude
  const ring = (to) => Array.from({ length: 97 }, (_, i) => to((i / 96) * 360));
  for (let lat = -60; lat <= 60; lat += 30) earth.line(ring((a) => point(lat, a)), { size: 0.45, fade: 0.32, step: 0.03 });
  for (let lon = 0; lon < 180; lon += 30) earth.line(ring((a) => point(a, lon)), { size: 0.45, fade: 0.32, step: 0.03 });

  // Home, and the routes out from it, rising off the surface
  const home = [11.45, 78.18], away = [[1.35, 103.82], [43.65, -79.38]];
  earth.node(point(...home, radius * 1.01), 2.4);
  away.forEach((city) => {
    earth.node(point(...city, radius * 1.01), 1.9);
    const a = new THREE.Vector3(...point(...home)).normalize(), b = new THREE.Vector3(...point(...city)).normalize(), angle = a.angleTo(b), way = new THREE.Vector3();
    earth.line(Array.from({ length: 41 }, (_, i) => {
      const s = i / 40; // along the great circle from a to b, lifted in the middle
      way.copy(a).multiplyScalar(Math.sin((1 - s) * angle)).addScaledVector(b, Math.sin(s * angle)).normalize();
      return way.multiplyScalar(radius * (1.01 + 0.1 * angle * Math.sin(s * Math.PI))).toArray();
    }), { size: 0.7, tone: 1, signal: true });
  });

  const spin = earth.build();
  const group = new THREE.Group().add(spin);
  group.rotation.set(0.32, 0, -0.18); // tilted, like the Earth's axis
  group.scale.setScalar(0.9);
  group.position.y = -0.06;
  return {
    group, bodies: [earth],
    update(time, p, pointer) {
      spin.rotation.y = (mix(-72, 80, smooth(0.1, 0.9, p)) + Math.sin(time * 0.25) * 8) * RAD + pointer.x * 0.2;
    },
  };
}

/** Mobile Apps: a phone with an app on its screen. It turns to face you as you read. */
function phone(t) {
  const body = t.body();
  body.solid(plate(roundRect(0.94, 1.92, 0.15), 0.1));
  body.solid(plate(roundRect(0.36, 0.38, 0.09, -0.2, 0.63), 0.04).translate(0, 0, -0.07)); // the camera, on the back
  [[-0.27, 0.71], [-0.13, 0.56]].forEach(([x, y]) => {
    body.line(arc(0.075, x, y).map(at(-0.094)), { fade: 0.9, closed: true });
    body.node([x, y, -0.094], 1.6);
  });
  body.solid(new THREE.BoxGeometry(0.02, 0.28, 0.045).translate(0.478, 0.36, 0));
  [0.52, 0.24].forEach((y) => body.solid(new THREE.BoxGeometry(0.02, 0.18, 0.045).translate(-0.478, y, 0)));

  // The app: a greeting, a chart card, two tiles, a list and a tab bar
  const glass = at(0.057);
  body.line(roundRect(0.84, 1.8, 0.11).map(glass), { fade: 0.45, closed: true });
  body.line([[-0.1, 0.81], [0.1, 0.81]].map(glass), { size: 0.9 });
  body.line(arc(0.07, -0.27, 0.6, 0, TURN, 16).map(glass), { tone: 1, closed: true });
  body.line([[-0.14, 0.63], [0.28, 0.63]].map(glass), { size: 0.8 });
  body.line([[-0.14, 0.56], [0.1, 0.56]].map(glass), { fade: 0.5 });
  body.line(roundRect(0.68, 0.46, 0.05, 0, 0.2).map(glass), { closed: true });
  body.line([[-0.26, 0.06], [-0.13, 0.17], [-0.02, 0.12], [0.11, 0.27], [0.26, 0.33]].map(glass), { size: 0.9, tone: 1, signal: true });
  [-0.26, -0.13, 0, 0.13, 0.26].forEach((x) => body.node(glass([x, 0.03]), 0.9, 0));
  [-0.18, 0.18].forEach((x) => {
    body.line(roundRect(0.32, 0.28, 0.04, x, -0.24).map(glass), { fade: 0.8, closed: true });
    body.node(glass([x - 0.07, -0.18]), 1.6);
    body.line([[x - 0.1, -0.29], [x + 0.08, -0.29]].map(glass), { fade: 0.55 });
  });
  [-0.5, -0.58].forEach((y, i) => body.line([[-0.34, y], [i ? 0.12 : 0.34, y]].map(glass), { fade: 0.5 }));
  [-0.24, 0, 0.24].forEach((x) => body.node(glass([x, -0.7]), x ? 1.3 : 2, x ? 0 : 1));
  body.line([[-0.14, -0.84], [0.14, -0.84]].map(glass), { fade: 0.7 });

  const group = body.build();
  return {
    group, bodies: [body],
    update(time, p, pointer) {
      group.rotation.set(0.1 + pointer.y * 0.08, mix(-0.85, 0.4, smooth(0, 0.8, p)) + Math.sin(time * 0.5) * 0.1 + pointer.x * 0.2, 0.07);
      group.position.y = Math.sin(time * 0.8) * 0.02;
    },
  };
}

/** UI/UX Design: a monitor showing a design in progress, and a pencil that draws along its curve as you read. */
function studio(t) {
  const screen = t.body(), pencil = t.body();
  screen.solid(plate(roundRect(2.1, 1.26, 0.05, 0, 0.32), 0.06));
  screen.solid(new THREE.BoxGeometry(0.2, 0.5, 0.05).translate(0, -0.5, -0.05));
  screen.solid(plate(roundRect(0.9, 0.44, 0.06), 0.04).rotateX(-Math.PI / 2).translate(0, -0.77, 0));

  const glass = at(0.037);
  screen.line(roundRect(1.98, 1.14, 0.02, 0, 0.32).map(glass), { fade: 0.45, closed: true });
  // Tools down the left, the artboard in the middle, colours and sliders on the right
  [0.7, 0.55, 0.4, 0.25, 0.1].forEach((y, i) => screen.line(roundRect(0.09, 0.09, 0.01, -0.87, y).map(glass), { tone: i === 1 ? 1 : 0, fade: i === 1 ? 1 : 0.6, closed: true }));
  screen.line(roundRect(1.16, 0.94, 0.03, -0.12, 0.32).map(glass), { closed: true, signal: true });
  screen.line(roundRect(0.36, 0.3, 0.01, -0.46, 0.55).map(glass), { fade: 0.7, closed: true });
  screen.line([[-0.64, 0.4], [-0.28, 0.7]].map(glass), { fade: 0.4 }).line([[-0.64, 0.7], [-0.28, 0.4]].map(glass), { fade: 0.4 });
  [[0.66, 0.38], [0.58, 0.38], [0.5, 0.2]].forEach(([y, to]) => screen.line([[-0.18, y], [to, y]].map(glass), { size: y > 0.6 ? 0.85 : 0.6, fade: y > 0.6 ? 1 : 0.6 }));
  screen.line(roundRect(0.3, 0.11, 0.05, -0.03, 0.4).map(glass), { size: 0.75, tone: 1, closed: true });
  const stroke = [...curve([-0.6, -0.02], [-0.42, 0.42], [-0.2, 0.12]), ...curve([-0.2, 0.12], [0.02, -0.18], [0.36, 0.2])];
  screen.line(stroke.map(glass), { size: 0.9, tone: 1, signal: true });
  [[-0.6, -0.02], [-0.2, 0.12], [0.36, 0.2]].forEach(([x, y]) => screen.line(roundRect(0.05, 0.05, 0.005, x, y).map(glass), { size: 0.7, tone: 1, closed: true }));
  [0.72, 0.6, 0.48].forEach((y, i) => [0.6, 0.72, 0.84].forEach((x, j) => screen.node(glass([x, y]), 1.7, (i + j) % 2)));
  [0.3, 0.18, 0.06].forEach((y, i) => { screen.line([[0.57, y], [0.88, y]].map(glass), { fade: 0.55 }); screen.node(glass([0.64 + i * 0.09, y]), 1.5); });

  // The pencil stands on its point: point, six-sided shaft, band and rubber
  pencil.solid(new THREE.ConeGeometry(0.05, 0.17, 6).rotateX(Math.PI).translate(0, 0.085, 0), { gap: 0.026, tone: 1 });
  pencil.solid(new THREE.CylinderGeometry(0.05, 0.05, 0.92, 6).translate(0, 0.63, 0), { gap: 0.028 });
  pencil.solid(new THREE.CylinderGeometry(0.054, 0.054, 0.12, 12).translate(0, 1.15, 0), { gap: 0.026, tone: 1 });
  pencil.group.rotation.set(0.5, 0.3, -0.6);

  const group = new THREE.Group().add(screen.build(), pencil.build());
  group.scale.setScalar(0.92);
  return {
    group, bodies: [screen, pencil],
    update(time, p, pointer) {
      const [x, y] = stroke[Math.round(clamp(smooth(0.05, 0.85, p) + Math.sin(time * 0.7) * 0.02, 0, 1) * (stroke.length - 1))];
      pencil.group.position.set(x, y, 0.04);
      group.rotation.set(0.08 + pointer.y * 0.05, -0.38 + Math.sin(time * 0.4) * 0.07 + pointer.x * 0.15, 0);
      group.position.y = -0.08;
    },
  };
}

/** Maintenance & Support: a gear that keeps turning, and a spanner across it. */
function workshop(t) {
  const gear = t.body(), spanner = t.body();
  const teeth = 10, pitch = TURN / teeth, rim = [];
  for (let i = 0; i < teeth; i++) [[-0.27, 0.66], [-0.17, 0.84], [0.17, 0.84], [0.27, 0.66], [0.5, 0.66]].forEach(([turn, r]) => rim.push([Math.cos((i + turn) * pitch) * r, Math.sin((i + turn) * pitch) * r]));
  const windows = Array.from({ length: 5 }, (_, i) => arc(0.105, Math.cos((i / 5) * TURN) * 0.47, Math.sin((i / 5) * TURN) * 0.47, 0, TURN, 20));
  gear.solid(plate(rim, 0.2, [arc(0.2), ...windows]), { gap: 0.032 });
  gear.solid(plate(arc(0.31), 0.3, [arc(0.2)]), { gap: 0.03 }); // the hub

  // The spanner lies along x: a ring at one end, open jaws at the other
  const jaw = (r, cx) => [...arc(r, cx, 0, 28 * RAD, 332 * RAD, 30), [cx + r * 0.88, -r * 0.42], [cx - r * 0.2, -r * 0.42], [cx - r * 0.2, r * 0.42], [cx + r * 0.88, r * 0.42]];
  spanner.solid(plate(roundRect(1.5, 0.17, 0.05), 0.08), { gap: 0.03, tone: 1 });
  spanner.solid(plate(arc(0.2, -0.86, 0), 0.1, [arc(0.105, -0.86, 0, 0, TURN, 6)]), { gap: 0.03, tone: 1 });
  spanner.solid(plate(jaw(0.25, 0.9), 0.1), { gap: 0.03, tone: 1 });
  spanner.group.position.set(0.08, -0.04, 0.34);

  const group = new THREE.Group().add(gear.build(), spanner.build());
  return {
    group, bodies: [gear, spanner],
    update(time, p, pointer) {
      gear.group.rotation.z = -time * 0.25 - p * 3.5;
      spanner.group.rotation.z = mix(0.95, 0.55, smooth(0, 0.8, p)) + Math.sin(time * 0.9) * 0.03;
      group.rotation.set(0.12 + pointer.y * 0.06, -0.42 + Math.sin(time * 0.45) * 0.12 + pointer.x * 0.2, 0);
    },
  };
}

/** Staff Augmentation: your own lead in the accent colour, with two engineers stepping in beside them. */
async function team(t) {
  const { shape } = await t.head();
  const person = (tone, scale) => {
    const body = t.body().solid(shape, { gap: 0.02 / scale, edges: 0, tone, fade: (p) => fading(p[0], p[1]) * 1.4 });
    body.build().scale.setScalar(scale);
    return body;
  };
  const lead = person(1, 0.6), left = person(0, 0.5), right = person(0, 0.5);
  const group = new THREE.Group().add(left.group, right.group, lead.group);
  group.scale.setScalar(0.9);
  group.position.x = 0.12;
  return {
    group, bodies: [lead, left, right],
    update(time, p, pointer) {
      const near = smooth(0, 0.6, p);
      lead.group.position.set(0, 0.22 + Math.sin(time * 0.9) * 0.015, 0.3);
      lead.group.rotation.y = 0.5 + Math.sin(time * 0.4) * 0.1 + pointer.x * 0.2; // all three look towards the text
      [left, right].forEach((body, i) => {
        const way = i ? 1 : -1;
        body.group.position.set(way * mix(1.22, 0.9, near), 0.08 + Math.sin(time * 0.8 + i * 2) * 0.015, -0.25);
        body.group.rotation.y = 0.5 - way * mix(0.05, 0.2, near) + Math.sin(time * 0.4 + 1 + i) * 0.08 + pointer.x * 0.15;
      });
    },
  };
}

const FIGURES = { ai: robot, custom: laptop, web: globe, mobile: phone, uiux: studio, support: workshop, staff: team };

/**
 * Draw an object on each of `canvases` (2D canvases, each with data-fig naming its service).
 * With `still`, each is drawn once, gathered, and nothing moves. Returns a cleanup, or null if it cannot draw.
 */
export function mountFigures(canvases, { still = false } = {}) {
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' });
  } catch {
    return null;
  }
  renderer.setClearColor(0x000000, 0);
  const small = matchMedia('(max-width: 700px)').matches;
  const ratio = Math.min(devicePixelRatio, small ? 1.6 : 2);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 50);
  const shared = { uTime: { value: 0 }, uPx: { value: 1 }, uDark: { value: 0 }, uInk: { value: new THREE.Color() }, uAccent: { value: new THREE.Color() }, uHot: { value: new THREE.Color() } };
  let gone = false, model, width = 0, height = 0, shift = 0;
  const head = () => (model ||= loadHead().then((data) => ({ model: data, shape: solidShape(data) })));

  const slots = canvases.map((canvas) => ({ canvas, ctx: canvas.getContext('2d'), section: canvas.closest('section'), figure: null, asked: false, visible: false, form: { value: still ? 1 : 0 }, p: still ? 0.6 : 0 }));

  /** The page's theme decides the ink. */
  const colour = () => {
    const dark = document.documentElement.getAttribute('data-theme') === 'dark', ink = INK[dark ? 'dark' : 'light'];
    shared.uDark.value = dark ? 1 : 0;
    shared.uInk.value.set(ink.ink); shared.uAccent.value.set(ink.accent); shared.uHot.value.set(ink.hot);
    if (still) slots.forEach((slot) => slot.visible && draw(slot, 0));
  };

  /** Build a slot's object the first time it nears the screen. */
  const build = async (slot) => {
    slot.asked = true;
    try {
      const tools = { rnd: random(7), uniforms: { ...shared, uForm: slot.form }, head, body: (options) => new Body(tools, options) };
      const figure = await FIGURES[slot.canvas.dataset.fig](tools);
      if (gone) return;
      figure.group.visible = false;
      figure.stage = new THREE.Group().add(figure.group);
      scene.add(figure.stage);
      slot.figure = figure;
      if (still) draw(slot, 0);
    } catch {
      slot.canvas.parentElement.classList.add('is-flat');
    }
  };

  const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
  const onMove = (e) => { pointer.tx = (e.clientX / innerWidth) * 2 - 1; pointer.ty = (e.clientY / innerHeight) * 2 - 1; };

  function draw(slot, time) {
    const { canvas, figure } = slot;
    const w = Math.round(canvas.clientWidth * ratio), h = Math.round(canvas.clientHeight * ratio);
    if (!w || !h) return;
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
    if (width !== w || height !== h) {
      renderer.setSize(width = w, height = h, false);
      camera.aspect = w / h;
      // Fit an object about 2.25 tall and 2.8 wide: wide canvases are limited by height, narrow ones by width
      const distance = Math.max(2.25, 2.8 / camera.aspect) / 0.573;
      camera.position.set(0, 0, distance);
      camera.updateProjectionMatrix();
      shift = -Math.max(0, camera.aspect * 0.2867 * distance - 1.35); // the object sits at the left, above its heading
      shared.uPx.value = h * 0.046;
    }
    shared.uTime.value = time;
    slots.forEach((other) => { if (other.figure) other.figure.group.visible = other === slot; });
    if (figure) {
      figure.stage.position.x = shift;
      figure.bodies.forEach((body) => body.masks.forEach((mask) => { mask.visible = slot.form.value > 0.55; }));
      figure.update(time, slot.p, pointer);
    }
    renderer.render(scene, camera);
    slot.ctx.clearRect(0, 0, w, h);
    slot.ctx.drawImage(renderer.domElement, 0, 0);
  }

  const header = parseFloat(getComputedStyle(document.documentElement).fontSize) * 4.25; // --header in styles/main.css
  /** Where a slot stands on screen: how gathered its object should be, and how far its service has been read. */
  const measure = (slot) => {
    const box = slot.canvas.getBoundingClientRect(), part = slot.section.getBoundingClientRect();
    const arriving = smooth(innerHeight * 0.98, innerHeight * 0.6, box.top + box.height / 2);
    const staying = smooth(-box.height * 0.75, -box.height * 0.1, box.top - header); // scatters as it slides under the site header
    return [arriving * staying, clamp((innerHeight * 0.6 - part.top) / part.height, 0, 1)];
  };

  let frame = 0, last = 0, clock = 0;
  const tick = (now) => {
    frame = requestAnimationFrame(tick);
    const dt = Math.min(now - last, 50) / 1000;
    last = now;
    clock += dt;
    pointer.x += (pointer.tx - pointer.x) * Math.min(1, dt * 4);
    pointer.y += (pointer.ty - pointer.y) * Math.min(1, dt * 4);
    for (const slot of slots) {
      if (!slot.visible) continue;
      const [form, p] = measure(slot);
      slot.form.value += (form - slot.form.value) * Math.min(1, dt * 3.5);
      slot.p += (p - slot.p) * Math.min(1, dt * 5);
      draw(slot, clock);
    }
  };
  const sync = () => {
    cancelAnimationFrame(frame);
    if (!still && !document.hidden && slots.some((slot) => slot.visible)) { last = performance.now(); frame = requestAnimationFrame(tick); }
  };

  const sights = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      const slot = slots.find((s) => s.canvas === entry.target);
      slot.visible = entry.isIntersecting;
      if (slot.visible && !slot.asked) build(slot);
      if (slot.visible && still) draw(slot, 0);
    }
    sync();
  }, { rootMargin: '200px 0px' });
  const sizes = new ResizeObserver((entries) => {
    if (still) entries.forEach((entry) => draw(slots.find((s) => s.canvas === entry.target), 0));
  });
  const themes = new MutationObserver(colour);
  themes.observe(document.documentElement, { attributeFilter: ['data-theme'] });
  colour();
  slots.forEach((slot) => { sights.observe(slot.canvas); sizes.observe(slot.canvas); });
  document.addEventListener('visibilitychange', sync);
  if (!still) addEventListener('pointermove', onMove, { passive: true });

  return () => {
    gone = true;
    cancelAnimationFrame(frame);
    sights.disconnect();
    sizes.disconnect();
    themes.disconnect();
    document.removeEventListener('visibilitychange', sync);
    removeEventListener('pointermove', onMove);
    scene.traverse((o) => { o.geometry?.dispose(); if (o.material !== MASK) o.material?.dispose(); });
    renderer.dispose();
  };
}
