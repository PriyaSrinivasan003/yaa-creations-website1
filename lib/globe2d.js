// The same globe without WebGL: dotted land, route arcs, pulses and labels, drawn on a 2D canvas.
// Used when the browser will not give us a WebGL 2 context. It offers the same start / focus / destroy.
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

  // Fibonacci sphere; land points plus a faint sprinkle of ocean.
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
    // Each dot starts somewhere out in space and flies in on its own schedule.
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
    return [w / 2 + x1 * R, h / 2 - y2 * R, z2];
  }

  function render() {
    if (!w || !h) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    const R = Math.min(w, h) * 0.4;
    const gather = reduced ? 1 : Math.min(1, elapsed / 2.4);
    const ease = 1 - (1 - gather) ** 3;
    const cl = Math.cos(rad(lon)), sl = Math.sin(rad(lon));
    const ct = Math.cos(rad(lat)), st = Math.sin(rad(lat));
    const pr = (v) => project(v, cl, sl, ct, st, R);

    // Rings
    ctx.lineWidth = 1;
    ctx.strokeStyle = 'rgb(246 68 126 / .35)';
    ctx.beginPath(); ctx.arc(w / 2, h / 2, R * 1.012, 0, Math.PI * 2); ctx.globalAlpha = ease; ctx.stroke(); ctx.globalAlpha = 1;
    ctx.strokeStyle = 'rgb(138 145 143 / .28)';
    ctx.beginPath(); ctx.ellipse(w / 2, h / 2, R * 1.28, R * 0.42, rad(-18) + elapsed * 0.05, 0, Math.PI * 2); ctx.stroke();

    // Dots: scattered at first, gathering onto the sphere; the pointer pushes them aside.
    const size = small ? 1.3 : 1.6;
    const reach = 90, push = 46;
    for (const d of dots) {
      const e = reduced ? 1 : Math.min(1, Math.max(0, gather * 1.45 - d.seed * 0.45));
      const k = 1 - (1 - e) ** 3;
      const v = [d.p[0] + (d.s[0] - d.p[0]) * (1 - k), d.p[1] + (d.s[1] - d.p[1]) * (1 - k), d.p[2] + (d.s[2] - d.p[2]) * (1 - k)];
      let [x, y, z] = pr(v);
      if (e >= 1 && z <= 0) continue;
      const dx = x - mouse.x, dy = y - mouse.y, dist = Math.hypot(dx, dy);
      if (dist < reach && dist > 0.01) {
        const f = (1 - dist / reach) ** 2 * push / dist;
        x += dx * f; y += dy * f;
      }
      const a = e < 1 ? 0.15 + 0.5 * k : 0.25 + 0.75 * z;
      ctx.fillStyle = d.land ? `rgb(244 241 234 / ${a})` : `rgb(138 145 143 / ${a * 0.55})`;
      ctx.fillRect(x - size / 2, y - size / 2, size, size);
    }

    // Routes
    routes.forEach((pts, i) => {
      const t = reduced ? 1 : Math.min(1, Math.max(0, (elapsed - 1.6 - i * 0.22) / 1.1));
      if (t <= 0) return;
      const faint = picked >= 0 && picked !== i;
      ctx.strokeStyle = i % 2 ? '#f6447e' : '#ff8e01';
      ctx.globalAlpha = faint ? 0.14 : 0.9;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      let pen = false;
      const upto = Math.floor(pts.length * t);
      for (let k = 0; k < upto; k++) {
        const [x, y, z] = pr(pts[k]);
        // Hide the part that goes behind the sphere
        if (z < 0 && Math.hypot(x - w / 2, y - h / 2) < R * 1.0) { pen = false; continue; }
        if (pen) ctx.lineTo(x, y); else ctx.moveTo(x, y);
        pen = true;
      }
      ctx.stroke();
      ctx.globalAlpha = 1;
      if (!reduced && t === 1 && !faint) {
        const k = Math.floor(((elapsed * 0.22 + i * 0.137) % 1) * (pts.length - 1));
        const [x, y, z] = pr(pts[k]);
        if (z > 0 || Math.hypot(x - w / 2, y - h / 2) > R) {
          ctx.fillStyle = '#fff'; ctx.shadowColor = '#ff8e01'; ctx.shadowBlur = 12;
          ctx.beginPath(); ctx.arc(x, y, 2.6, 0, Math.PI * 2); ctx.fill(); ctx.shadowBlur = 0;
        }
      }
    });

    // Home marker
    const [hx, hy, hz] = pr(vec(HOME.lat, HOME.lon, 1.01));
    if (hz > 0) {
      ctx.fillStyle = '#ff8e01'; ctx.shadowColor = '#ff8e01'; ctx.shadowBlur = 14;
      ctx.beginPath(); ctx.arc(hx, hy, 4.5, 0, Math.PI * 2); ctx.fill(); ctx.shadowBlur = 0;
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
    mouse.x += (mouse.tx - mouse.x) * (mouse.tx < -900 ? 1 : 0.2);
    mouse.y += (mouse.ty - mouse.y) * (mouse.tx < -900 ? 1 : 0.2);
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
        const m = vec(HOME.lat, HOME.lon).map((c, k) => c + vec(PLACES[picked].lat, PLACES[picked].lon)[k]);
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
