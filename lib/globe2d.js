// The same globe without WebGL, drawn on a 2D canvas: dots that gather from space, a lit sphere with an
// atmosphere, a sweeping light band, route arcs with glowing comet heads, ripples at the cities and
// orbiting satellites. Used when the browser will not give us a WebGL 2 context.
// It offers the same start / focus / destroy as the 3D version.
import { HOME, PLACES, landTest } from './geo.js';

const rad = (d) => (d * Math.PI) / 180;
const vec = (lat, lon, r = 1) => [r * Math.cos(rad(lat)) * Math.sin(rad(lon)), r * Math.sin(rad(lat)), r * Math.cos(rad(lat)) * Math.cos(rad(lon))];

/** Spherical interpolation between two unit vectors, lifted into an arc. */
function route(a, b, lift = 0.22) {
  const dot = Math.min(1, Math.max(-1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2]));
  const omega = Math.acos(dot) || 1e-6;
  return Array.from({ length: 49 }, (_, i) => {
    const t = i / 48;
    const s = Math.sin(omega);
    const wa = Math.sin((1 - t) * omega) / s, wb = Math.sin(t * omega) / s;
    const k = 1 + lift * Math.sin(Math.PI * t) * Math.min(1, omega);
    return [(a[0] * wa + b[0] * wb) * k, (a[1] * wa + b[1] * wb) * k, (a[2] * wa + b[2] * wb) * k];
  });
}

export function createGlobe(canvas, labelHost, { reduced }) {
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas is not available');
  const small = matchMedia('(max-width: 860px)').matches;

  // Fibonacci sphere; land points plus a faint sprinkle of ocean. Each dot starts somewhere out in space.
  const isLand = landTest();
  const samples = small ? 5000 : 9000;
  const golden = Math.PI * (3 - Math.sqrt(5));
  const dots = [];
  for (let i = 0; i < samples; i++) {
    const y = 1 - (2 * (i + 0.5)) / samples;
    const lat = (Math.asin(y) * 180) / Math.PI;
    const lon = (Math.atan2(Math.sin(i * golden), Math.cos(i * golden)) * 180) / Math.PI;
    const land = isLand(lat, lon);
    if (!land && i % 9) continue;
    const a = Math.random() * Math.PI * 2, b = Math.acos(2 * Math.random() - 1), far = 1.8 + Math.random() * 2.2;
    dots.push({ p: vec(lat, lon), land, s: [far * Math.sin(b) * Math.cos(a), far * Math.sin(b) * Math.sin(a), far * Math.cos(b)], seed: Math.random() });
  }

  const home = vec(HOME.lat, HOME.lon);
  const routes = PLACES.map((p) => route(home, vec(p.lat, p.lon)));
  const labels = [{ ...HOME, home: true, dx: -52, dy: 8 }, ...PLACES].map((p) => {
    const el = labelHost.appendChild(document.createElement('span'));
    el.textContent = p.name;
    if (p.home) el.className = 'home';
    return { ...p, el, v: vec(p.lat, p.lon, 1.02) };
  });

  // Faint latitude and longitude lines, and sparkles drifting round the globe
  const grid = [];
  for (let l = -60; l <= 60; l += 30) grid.push(Array.from({ length: 73 }, (_, i) => vec(l, i * 5 - 180)));
  for (let m = -180; m < 180; m += 30) grid.push(Array.from({ length: 37 }, (_, i) => vec(i * 5 - 90, m)));
  const sparks = Array.from({ length: 60 }, () => ({ a: Math.random() * Math.PI * 2, r: 1.15 + Math.random() * 0.75, ph: Math.random() * 20, s: 0.6 + Math.random() * 1.4 }));

  const REST_LON = 55, REST_LAT = 28;
  let lon = REST_LON, lat = REST_LAT, aim = null, picked = -1;
  let elapsed = 0, last = 0, visible = true, running = false, raf = 0;
  let w = 0, h = 0, dpr = 1;
  const look = { x: 0, y: 0 };
  const mouse = { x: -999, y: -999, tx: -999, ty: -999 }; // canvas pixels; the dots flee from it

  const events = new AbortController();
  const { signal } = events;
  if (!reduced) {
    const move = (e) => {
      look.x = (e.clientX / innerWidth) * 2 - 1; look.y = (e.clientY / innerHeight) * 2 - 1;
      const r = canvas.getBoundingClientRect();
      mouse.tx = e.clientX - r.left; mouse.ty = e.clientY - r.top;
    };
    addEventListener('pointermove', move, { passive: true, signal });
    addEventListener('pointerdown', move, { passive: true, signal });
    addEventListener('pointercancel', () => { mouse.tx = mouse.ty = -999; }, { signal });
  }

  function resize() {
    w = canvas.clientWidth; h = canvas.clientHeight;
    if (!w || !h) return;
    dpr = Math.min(devicePixelRatio || 1, 2);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
  }

  /** Rotate a point so that longitude `lon` faces the viewer, then tilt it by `lat`. */
  function project(v, cl, sl, ct, st, R) {
    const x1 = v[0] * cl - v[2] * sl;
    const z1 = v[0] * sl + v[2] * cl;
    const y2 = v[1] * ct - z1 * st;
    const z2 = v[1] * st + z1 * ct;
    return [w / 2 + x1 * R, h / 2 - y2 * R, z2, x1, y2];
  }

  function render() {
    if (!w || !h) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    const cx = w / 2, cy = h / 2;
    const R = Math.min(w, h) * 0.4;
    const gather = reduced ? 1 : Math.min(1, elapsed / 2.4);
    const ease = 1 - (1 - gather) ** 3;
    const cl = Math.cos(rad(lon)), sl = Math.sin(rad(lon));
    const ct = Math.cos(rad(lat)), st = Math.sin(rad(lat));
    const pr = (v) => project(v, cl, sl, ct, st, R);
    const LX = -0.45, LY = 0.55, LZ = 0.7; // light from the upper left
    const T = elapsed;

    // Atmosphere glow behind the globe, and the dark core with a lit edge
    let g = ctx.createRadialGradient(cx, cy, R * 0.9, cx, cy, R * 1.32);
    g.addColorStop(0, `rgb(246 68 126 / ${0.28 * ease})`);
    g.addColorStop(0.45, `rgb(255 142 1 / ${0.07 * ease})`);
    g.addColorStop(1, 'rgb(255 142 1 / 0)');
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(cx, cy, R * 1.32, 0, Math.PI * 2); ctx.fill();
    g = ctx.createRadialGradient(cx + LX * R * 0.7, cy - LY * R * 0.7, R * 0.05, cx, cy, R);
    g.addColorStop(0, '#1b2321'); g.addColorStop(0.6, '#0b0f0e'); g.addColorStop(1, '#050706');
    ctx.globalAlpha = ease;
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(cx, cy, R * 0.99, 0, Math.PI * 2); ctx.fill();
    ctx.globalAlpha = 1;

    // Graticule
    ctx.lineWidth = 0.7;
    ctx.strokeStyle = `rgb(244 241 234 / ${0.07 * ease})`;
    for (const line of grid) {
      ctx.beginPath();
      let pen = false;
      for (const v of line) {
        const [x, y, z] = pr(v);
        if (z <= 0) { pen = false; continue; }
        if (pen) ctx.lineTo(x, y); else ctx.moveTo(x, y);
        pen = true;
      }
      ctx.stroke();
    }

    // Rings: a pink rim, and a tilted orbit that slowly turns
    ctx.lineWidth = 1;
    ctx.strokeStyle = `rgb(246 68 126 / ${0.4 * ease})`;
    ctx.beginPath(); ctx.arc(cx, cy, R * 1.012, 0, Math.PI * 2); ctx.stroke();
    const orot = rad(-18) + T * 0.05, rx = R * 1.28, ry = R * 0.42;
    ctx.strokeStyle = `rgb(138 145 143 / ${0.3 * ease})`;
    ctx.beginPath(); ctx.ellipse(cx, cy, rx, ry, orot, 0, Math.PI * 2); ctx.stroke();

    // Dots: scattered at first, gathering onto the sphere; then lit from one side, twinkling,
    // with a bright band sweeping across, and the pointer pushing them aside.
    const size = small ? 1.3 : 1.7;
    const reach = 90, push = 46;
    const sweep = ((T * 0.3) % 2.4) - 1.2;
    for (const d of dots) {
      const e = reduced ? 1 : Math.min(1, Math.max(0, gather * 1.45 - d.seed * 0.45));
      const k = 1 - (1 - e) ** 3;
      const v = [d.p[0] + (d.s[0] - d.p[0]) * (1 - k), d.p[1] + (d.s[1] - d.p[1]) * (1 - k), d.p[2] + (d.s[2] - d.p[2]) * (1 - k)];
      let [x, y, z, nx, ny] = pr(v);
      if (e >= 1 && z <= 0) continue;
      const dx = x - mouse.x, dy = y - mouse.y, dist = Math.hypot(dx, dy);
      let near = 0;
      if (dist < reach && dist > 0.01) {
        const f = (1 - dist / reach) ** 2 * push / dist;
        x += dx * f; y += dy * f;
        near = 1 - dist / reach;
      }
      if (e < 1) {
        ctx.fillStyle = d.land ? `rgb(244 241 234 / ${0.15 + 0.5 * k})` : `rgb(138 145 143 / ${0.1 + 0.3 * k})`;
        ctx.fillRect(x - size / 2, y - size / 2, size, size);
        continue;
      }
      const lit = Math.max(0, nx * LX + ny * LY + z * LZ);
      const twinkle = reduced ? 1 : 0.75 + 0.25 * Math.sin(T * 2.2 + d.seed * 40);
      const band = reduced ? 0 : Math.exp(-((nx * 0.8 + ny * 0.6 - sweep) ** 2) * 55);
      const a = Math.min(1, (0.2 + 0.55 * z + 0.4 * lit) * twinkle + band * 0.6);
      const sz = size * (0.75 + 0.5 * z) * (1 + band * 0.9 + near * 0.8);
      if (band > 0.25 || near > 0.15) ctx.fillStyle = `rgb(255 ${d.land ? 180 : 150} ${d.land ? 90 : 70} / ${a})`;
      else ctx.fillStyle = d.land ? `rgb(244 241 234 / ${a})` : `rgb(138 145 143 / ${a * 0.55})`;
      ctx.fillRect(x - sz / 2, y - sz / 2, sz, sz);
    }

    // Routes, with glowing heads that leave a trail
    ctx.lineCap = 'round';
    routes.forEach((pts, i) => {
      const t = reduced ? 1 : Math.min(1, Math.max(0, (elapsed - 1.6 - i * 0.22) / 1.1));
      if (t <= 0) return;
      const faint = picked >= 0 && picked !== i;
      const color = i % 2 ? '246 68 126' : '255 142 1';
      const upto = Math.floor(pts.length * t);
      const visibleAt = (x, y, z) => !(z < 0 && Math.hypot(x - cx, y - cy) < R);
      for (const [wd, al] of [[5, 0.1], [1.6, faint ? 0.14 : 0.85]]) {
        ctx.lineWidth = wd; ctx.strokeStyle = `rgb(${color} / ${al})`;
        ctx.beginPath();
        let pen = false;
        for (let q = 0; q < upto; q++) {
          const [x, y, z] = pr(pts[q]);
          if (!visibleAt(x, y, z)) { pen = false; continue; }
          if (pen) ctx.lineTo(x, y); else ctx.moveTo(x, y);
          pen = true;
        }
        ctx.stroke();
      }
      if (!reduced && t === 1 && !faint) {
        const head = ((T * 0.22 + i * 0.137) % 1) * (pts.length - 1);
        for (let j = 0; j < 12; j++) {
          const q = Math.floor(head) - j;
          if (q < 0) break;
          const [x, y, z] = pr(pts[q]);
          if (!visibleAt(x, y, z)) continue;
          const f = 1 - j / 12;
          ctx.fillStyle = j ? `rgb(${color} / ${f * 0.7})` : '#fff';
          ctx.shadowColor = `rgb(${color})`; ctx.shadowBlur = j ? 0 : 14;
          ctx.beginPath(); ctx.arc(x, y, 0.8 + 2.4 * f, 0, Math.PI * 2); ctx.fill();
        }
        ctx.shadowBlur = 0;
      }
    });
    ctx.lineCap = 'butt';

    // Markers with ripples
    const marker = (v, big, delay, rippling) => {
      const [x, y, z] = pr(v);
      if (z <= 0) return;
      ctx.fillStyle = '#ff8e01'; ctx.shadowColor = '#ff8e01'; ctx.shadowBlur = big ? 16 : 8;
      ctx.beginPath(); ctx.arc(x, y, big ? 4.5 : 2.6, 0, Math.PI * 2); ctx.fill(); ctx.shadowBlur = 0;
      if (!rippling || reduced) return;
      for (let r = 0; r < (big ? 3 : 1); r++) {
        const u = (T * 0.45 + delay + r / 3) % 1;
        ctx.strokeStyle = `rgb(255 142 1 / ${(1 - u) * 0.6})`;
        ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.ellipse(x, y, u * (big ? 34 : 16), u * (big ? 34 : 16) * Math.max(0.4, z), 0, 0, Math.PI * 2); ctx.stroke();
      }
    };
    PLACES.forEach((pl, i) => marker(vec(pl.lat, pl.lon, 1.006), false, i * 0.17, gather > 0.9 && (picked < 0 || picked === i)));
    marker(vec(HOME.lat, HOME.lon, 1.01), true, 0, gather > 0.6);

    // Two small satellites on the tilted orbit; the far half of the path passes behind the globe
    if (!reduced) {
      for (let n = 0; n < 2; n++) {
        for (let j = 0; j < 14; j++) {
          const th = T * 0.55 + n * Math.PI - j * 0.05;
          const ex = Math.cos(th) * rx, ey = Math.sin(th) * ry;
          const x = cx + ex * Math.cos(orot) - ey * Math.sin(orot);
          const y = cy + ex * Math.sin(orot) + ey * Math.cos(orot);
          if (Math.sin(th) < 0 && Math.hypot(x - cx, y - cy) < R) continue;
          const f = 1 - j / 14;
          ctx.fillStyle = j ? `rgb(246 68 126 / ${f * 0.5 * ease})` : `rgb(255 255 255 / ${ease})`;
          ctx.shadowColor = '#f6447e'; ctx.shadowBlur = j ? 0 : 12;
          ctx.beginPath(); ctx.arc(x, y, j ? 0.8 + 1.8 * f : 3, 0, Math.PI * 2); ctx.fill();
        }
      }
      ctx.shadowBlur = 0;

      // Sparkles
      for (const sp of sparks) {
        const a = sp.a + T * 0.03 * sp.s;
        const tw = 0.5 + 0.5 * Math.sin(T * sp.s * 2 + sp.ph);
        ctx.fillStyle = `rgb(244 241 234 / ${tw * 0.5 * ease})`;
        ctx.fillRect(cx + Math.cos(a) * R * sp.r * 1.25, cy + Math.sin(a) * R * sp.r * 0.95, 1.6, 1.6);
      }
    }

    // Labels
    const shown = gather > 0.9;
    for (const l of labels) {
      const [x, y, z] = pr(l.v);
      const wanted = picked < 0 || l.home || l.name === PLACES[picked].name;
      l.el.style.opacity = shown && wanted && z > 0.12 ? '1' : '0';
      l.el.style.transform = `translate(${x + l.dx}px, ${y + l.dy}px) translate(-50%, -50%)`;
    }
  }

  function frame(now) {
    const dt = Math.min(0.05, (now - last) / 1000 || 0);
    last = now;
    elapsed += dt;
    const idle = mouse.tx < -900;
    mouse.x += (mouse.tx - mouse.x) * (idle ? 1 : 0.2);
    mouse.y += (mouse.ty - mouse.y) * (idle ? 1 : 0.2);
    const wantLon = aim ? aim.lon : REST_LON + Math.sin(elapsed * 0.16) * 22 + look.x * 16;
    const wantLat = aim ? aim.lat : REST_LAT - look.y * 10;
    lon += ((((wantLon - lon) % 360) + 540) % 360 - 180) * 0.06;
    lat += (wantLat - lat) * 0.06;
    render();
    raf = visible && !document.hidden ? requestAnimationFrame(frame) : 0;
  }

  const sync = () => {
    cancelAnimationFrame(raf);
    raf = 0;
    if (!running || reduced || !visible || document.hidden) return;
    last = performance.now();
    raf = requestAnimationFrame(frame);
  };

  const resizes = new ResizeObserver(() => { resize(); if (running) render(); });
  resizes.observe(canvas);
  const sights = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); });
  sights.observe(canvas);
  document.addEventListener('visibilitychange', sync, { signal });
  resize();

  return {
    start() {
      running = true;
      if (reduced) render(); else sync();
    },
    focus(name) {
      picked = PLACES.findIndex((p) => p.name === name);
      if (picked < 0) aim = null;
      else {
        const t = vec(PLACES[picked].lat, PLACES[picked].lon);
        const m = home.map((c, k) => c + t[k]);
        const len = Math.hypot(...m);
        aim = { lat: Math.max(-5, Math.min(55, (Math.asin(m[1] / len) * 180) / Math.PI)), lon: (Math.atan2(m[0], m[2]) * 180) / Math.PI };
      }
      if (reduced && running) { lon = aim ? aim.lon : REST_LON; lat = aim ? aim.lat : REST_LAT; render(); }
    },
    destroy() {
      running = false;
      cancelAnimationFrame(raf);
      events.abort();
      resizes.disconnect();
      sights.disconnect();
      labelHost.replaceChildren();
    },
  };
}
