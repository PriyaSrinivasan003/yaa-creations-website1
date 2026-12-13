import * as THREE from 'three';
import { HOME, PLACES, landTest } from './geo.js';

const rad = THREE.MathUtils.degToRad;
const toVector = (lat, lon, r = 1) =>
  new THREE.Vector3(
    r * Math.cos(rad(lat)) * Math.sin(rad(lon)),
    r * Math.sin(rad(lat)),
    r * Math.cos(rad(lat)) * Math.cos(rad(lon)),
  );

/** Particles that start scattered and gather onto the sphere; the mouse pushes them aside. */
function particles(samples, uniforms) {
  const isLand = landTest();
  const target = [], start = [], color = [], seed = [];
  const warm = new THREE.Color('#f4f1ea');
  const grey = new THREE.Color('#8a918f');
  const golden = Math.PI * (3 - Math.sqrt(5));

  for (let i = 0; i < samples; i++) {
    const y = 1 - (2 * (i + 0.5)) / samples;
    const lat = THREE.MathUtils.radToDeg(Math.asin(y));
    const lon = THREE.MathUtils.radToDeg(Math.atan2(Math.sin(i * golden), Math.cos(i * golden)));
    const onLand = isLand(lat, lon);
    if (!onLand && i % 9) continue; // a faint sprinkle of ocean points keeps the sphere readable
    const p = toVector(lat, lon);
    target.push(p.x, p.y, p.z);
    const s = new THREE.Vector3().randomDirection().multiplyScalar(1.8 + Math.random() * 2.2);
    start.push(s.x, s.y, s.z);
    const c = onLand ? warm : grey;
    color.push(c.r, c.g, c.b, onLand ? 0.9 : 0.35);
    seed.push(Math.random());
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(target, 3));
  geometry.setAttribute('start', new THREE.Float32BufferAttribute(start, 3));
  geometry.setAttribute('tint', new THREE.Float32BufferAttribute(color, 4));
  geometry.setAttribute('seed', new THREE.Float32BufferAttribute(seed, 1));

  const material = new THREE.ShaderMaterial({
    uniforms,
    transparent: true,
    depthWrite: false,
    vertexShader: /* glsl */ `
      attribute vec3 start; attribute vec4 tint; attribute float seed;
      uniform float uProgress, uSize, uAspect; uniform vec2 uMouse;
      varying vec4 vTint;
      void main() {
        float t = clamp(uProgress * 1.6 - seed * 0.6, 0.0, 1.0);
        t = 1.0 - pow(1.0 - t, 3.0);
        vec4 mv = modelViewMatrix * vec4(mix(start, position, t), 1.0);
        gl_Position = projectionMatrix * mv;
        vec2 away = gl_Position.xy / gl_Position.w - uMouse;
        away.x *= uAspect;
        float d = length(away);
        float push = smoothstep(0.28, 0.0, d);
        vec2 dir = away / max(d, 0.001);
        gl_Position.xy += vec2(dir.x / uAspect, dir.y) * push * 0.09 * gl_Position.w;
        gl_PointSize = uSize * (1.0 + push * 1.4) * (4.0 / -mv.z);
        vTint = vec4(mix(tint.rgb, vec3(1.0, 0.557, 0.004), push), tint.a * mix(0.55, 1.0, t));
      }`,
    fragmentShader: /* glsl */ `
      varying vec4 vTint;
      void main() {
        float d = length(gl_PointCoord - 0.5);
        if (d > 0.5) discard;
        gl_FragColor = vec4(vTint.rgb, vTint.a * smoothstep(0.5, 0.3, d));
      }`,
  });

  const points = new THREE.Points(geometry, material);
  points.frustumCulled = false;
  return points;
}

/** A thin bright core inside a wider additive halo gives the glowing line. */
function arc(from, to, color) {
  const a = toVector(from.lat, from.lon).normalize();
  const b = toVector(to.lat, to.lon).normalize();
  const angle = a.angleTo(b);
  const height = 0.04 + angle * 0.09;
  const pts = [];
  for (let i = 0; i <= 80; i++) {
    const t = i / 80;
    const p = a.clone().multiplyScalar(Math.sin((1 - t) * angle))
      .add(b.clone().multiplyScalar(Math.sin(t * angle)))
      .divideScalar(Math.sin(angle));
    pts.push(p.multiplyScalar(1.005 + Math.sin(Math.PI * t) * height));
  }
  const curve = new THREE.CatmullRomCurve3(pts);
  const tube = (radius, opacity) =>
    new THREE.Mesh(
      new THREE.TubeGeometry(curve, 90, radius, 6),
      new THREE.MeshBasicMaterial({ color, transparent: true, opacity, blending: THREE.AdditiveBlending, depthWrite: false }),
    );
  const meshes = [tube(0.0028, 1), tube(0.011, 0.16)];
  const pulse = new THREE.Mesh(new THREE.SphereGeometry(0.011, 10, 10), new THREE.MeshBasicMaterial({ color: '#f4f1ea' }));
  return {
    curve,
    pulse,
    /** Bright when picked (or when nothing is), faint when another one is. */
    dim(faint) {
      meshes[0].material.opacity = faint ? 0.14 : 1;
      meshes[1].material.opacity = faint ? 0.02 : 0.16;
    },
    objects: [...meshes, pulse],
    draw(t) {
      for (const m of meshes) {
        const count = m.geometry.index.count;
        m.geometry.setDrawRange(0, Math.floor((count * t) / 36) * 36);
      }
    },
  };
}

export function createGlobe(canvas, labelHost, { reduced }) {
  const small = matchMedia('(max-width: 860px)').matches;
  // Ask for the context ourselves, and ease the request if the browser refuses: the high-performance
  // hint or antialiasing is what fails on some laptops. If every try fails, the caller draws a 2D globe.
  const tries = [
    { antialias: true, alpha: true, powerPreference: 'high-performance' },
    { antialias: true, alpha: true },
    { antialias: false, alpha: true },
  ];
  let attributes, context;
  for (const t of tries) {
    context = canvas.getContext('webgl2', t);
    if (context) { attributes = t; break; }
  }
  if (!context) throw new Error('WebGL 2 is not available in this browser right now');
  const renderer = new THREE.WebGLRenderer({ canvas, context, ...attributes });
  renderer.setPixelRatio(Math.min(devicePixelRatio, small ? 1.6 : 2));

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 20);

  const tilt = new THREE.Group();
  const spin = new THREE.Group();
  tilt.add(spin);
  scene.add(tilt);

  const REST_LON = 55, REST_LAT = 28;
  tilt.rotation.x = rad(REST_LAT);
  spin.rotation.y = -rad(REST_LON);

  const uniforms = {
    uProgress: { value: reduced ? 1 : 0 },
    uSize: { value: 1 },
    uAspect: { value: 1 },
    uMouse: { value: new THREE.Vector2(9, 9) },
  };
  spin.add(particles(small ? 16000 : 30000, uniforms));

  // Solid core hides the far side of the sphere.
  spin.add(new THREE.Mesh(new THREE.SphereGeometry(0.985, 64, 64), new THREE.MeshBasicMaterial({ color: '#0b0f0e' })));

  // Layered orbit rings
  const ring = (radius, rx, ry, color, opacity) => {
    const pts = Array.from({ length: 129 }, (_, i) => {
      const a = (i / 128) * Math.PI * 2;
      return new THREE.Vector3(Math.cos(a) * radius, Math.sin(a) * radius, 0);
    });
    const line = new THREE.Line(
      new THREE.BufferGeometry().setFromPoints(pts),
      new THREE.LineBasicMaterial({ color, transparent: true, opacity }),
    );
    line.rotation.set(rx, ry, 0);
    scene.add(line);
    return line;
  };
  ring(1.012, 0, 0, '#f6447e', 0.35);
  const orbit = ring(1.28, 1.25, 0.35, '#8a918f', 0.28);

  const arcs = PLACES.map((p, i) => {
    const a = arc(HOME, p, i % 2 ? '#f6447e' : '#ff8e01');
    spin.add(...a.objects);
    const marker = new THREE.Mesh(new THREE.SphereGeometry(0.012, 10, 10), new THREE.MeshBasicMaterial({ color: '#ff8e01' }));
    marker.position.copy(toVector(p.lat, p.lon, 1.006));
    spin.add(marker);
    return a;
  });
  const homeDot = new THREE.Mesh(new THREE.SphereGeometry(0.026, 16, 16), new THREE.MeshBasicMaterial({ color: '#ff8e01' }));
  homeDot.position.copy(toVector(HOME.lat, HOME.lon, 1.01));
  spin.add(homeDot);

  const labels = [{ ...HOME, home: true, dx: -52, dy: 8 }, ...PLACES].map((p, i) => {
    const el = labelHost.appendChild(document.createElement('span'));
    el.textContent = p.name;
    if (p.home) el.className = 'home';
    // A far-side destination is named at the top of its arc instead.
    const apex = p.farSide ? arcs[i - 1].curve.getPointAt(0.3) : null;
    return { ...p, el, apex, local: toVector(p.lat, p.lon, 1.02) };
  });

  const world = new THREE.Vector3();
  let picked = -1; // index in PLACES, or -1 for none
  let aim = null; // { lon, lat } that faces the camera while a place is picked
  function placeLabels(shown) {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    for (const l of labels) {
      spin.localToWorld(world.copy(l.local));
      let facing = world.clone().normalize().dot(camera.position.clone().sub(world).normalize());
      const useApex = l.apex && facing <= 0.12;
      if (useApex) {
        spin.localToWorld(world.copy(l.apex));
        facing = world.z > 0 || Math.hypot(world.x, world.y) > 1 ? 1 : 0;
      }
      l.el.textContent = useApex ? `To ${l.name}` : l.name;
      world.project(camera);
      const wanted = picked < 0 || l.home || l.name === PLACES[picked].name;
      l.el.style.opacity = shown && wanted && facing > 0.12 ? '1' : '0';
      l.el.style.transform =
        `translate(${((world.x + 1) / 2) * w + l.dx}px, ${((1 - world.y) / 2) * h + l.dy}px) translate(-50%, -50%)`;
    }
  }

  function resize() {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    // Pull back on tall, narrow canvases so the globe always fits.
    camera.position.z = Math.max(4.5, 3.8 / camera.aspect);
    camera.updateProjectionMatrix();
    uniforms.uAspect.value = camera.aspect;
    uniforms.uSize.value = renderer.getPixelRatio() * (small ? 2 : 2.4) * Math.min(1.25, Math.max(0.75, h / 800));
  }

  const events = new AbortController();
  const { signal } = events;
  const mouse = new THREE.Vector2(9, 9);
  const look = new THREE.Vector2();
  if (!reduced) {
    const move = (e) => {
      const r = canvas.getBoundingClientRect();
      mouse.set(((e.clientX - r.left) / r.width) * 2 - 1, 1 - ((e.clientY - r.top) / r.height) * 2);
      look.set((e.clientX / innerWidth) * 2 - 1, (e.clientY / innerHeight) * 2 - 1);
    };
    addEventListener('pointermove', move, { passive: true, signal });
    addEventListener('pointerdown', move, { passive: true, signal });
    addEventListener('pointerup', (e) => e.pointerType !== 'mouse' && mouse.set(9, 9), { signal });
    addEventListener('pointercancel', () => mouse.set(9, 9), { signal });
  }

  let elapsed = 0, last = 0, visible = true, running = false;

  function render() {
    const gathered = uniforms.uProgress.value;
    arcs.forEach((a, i) => {
      const t = reduced ? 1 : THREE.MathUtils.clamp((elapsed - 1.9 - i * 0.22) / 1.1, 0, 1);
      a.draw(t);
      a.pulse.visible = !reduced && t === 1 && (picked < 0 || picked === i);
      if (a.pulse.visible) a.pulse.position.copy(a.curve.getPointAt((elapsed * 0.22 + i * 0.137) % 1));
    });
    scene.updateMatrixWorld();
    renderer.render(scene, camera);
    placeLabels(gathered > 0.9);
  }

  function frame(now) {
    const dt = Math.min(0.05, (now - last) / 1000 || 0);
    last = now;
    elapsed += dt;
    uniforms.uProgress.value = Math.min(1, elapsed / 2.4);
    uniforms.uMouse.value.lerp(mouse, mouse.x > 5 ? 1 : 0.18);
    // Gentle sway keeps Asia and Europe in view; the mouse adds a little parallax.
    const lon = aim ? aim.lon : REST_LON + Math.sin(elapsed * 0.16) * 22;
    const turn = -rad(lon) + (aim ? 0 : look.x * 0.28) - spin.rotation.y;
    // Always take the short way round.
    spin.rotation.y += Math.atan2(Math.sin(turn), Math.cos(turn)) * 0.06;
    tilt.rotation.x += (rad(aim ? aim.lat : REST_LAT) + (aim ? 0 : look.y * 0.18) - tilt.rotation.x) * 0.06;
    orbit.rotation.z = elapsed * 0.08;
    render();
  }

  const sync = () => {
    if (!running || reduced) return;
    last = performance.now();
    renderer.setAnimationLoop(visible && !document.hidden ? frame : null);
  };

  const resizes = new ResizeObserver(() => {
    resize();
    if (running) render();
  });
  resizes.observe(canvas);
  const sights = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); });
  sights.observe(canvas);
  document.addEventListener('visibilitychange', sync, { signal });
  addEventListener('scroll', () => reduced && running && placeLabels(true), { passive: true, signal });

  resize();

  return {
    start() {
      running = true;
      if (reduced) render();
      else sync();
    },
    focus(name) {
      picked = PLACES.findIndex((p) => p.name === name);
      arcs.forEach((a, i) => a.dim(picked >= 0 && i !== picked));
      if (picked < 0) aim = null;
      else {
        // Face the middle of the route, so both ends are in view.
        const mid = toVector(HOME.lat, HOME.lon).add(toVector(PLACES[picked].lat, PLACES[picked].lon)).normalize();
        aim = {
          lat: THREE.MathUtils.clamp(THREE.MathUtils.radToDeg(Math.asin(mid.y)), -5, 55),
          lon: THREE.MathUtils.radToDeg(Math.atan2(mid.x, mid.z)),
        };
      }
      if (reduced && running) {
        spin.rotation.y = -rad(aim ? aim.lon : REST_LON);
        tilt.rotation.x = rad(aim ? aim.lat : REST_LAT);
        render();
      }
    },
    destroy() {
      running = false;
      events.abort();
      resizes.disconnect();
      sights.disconnect();
      renderer.setAnimationLoop(null);
      scene.traverse((o) => {
        o.geometry?.dispose();
        o.material?.dispose();
      });
      renderer.dispose();
      labelHost.replaceChildren();
      // Free the WebGL context only if the canvas has really left the page.
      setTimeout(() => !canvas.isConnected && renderer.forceContextLoss());
    },
  };
}
