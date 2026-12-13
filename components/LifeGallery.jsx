'use client';

// Life at Yaa: an editorial header, a pinned gallery (two curved bands of photos that turn as the page
// scrolls and can be dragged), a filterable index of every moment,
// and a full-screen viewer. Motion is transform-only and pauses off screen; reduced motion stands it still.
import { useEffect, useRef, useState } from 'react';
import { smooth } from '@/lib/motion';

// To use a real photo: put it in public/life/ and add  photo: '/life/name.jpg'  to its entry.
// `focus` sets which part of a photo stays in view when it is cropped.
const MOMENTS = [
  { art: 'launch', title: 'YaaConnect launch', text: 'Launched by Mr. Sivasankaran, Aircel founder', photo: '/life/launch.jpg', tag: 'Milestone' },
  { art: 'anniversary', title: '5th Anniversary', text: 'Five years of building together', photo: '/life/anniversary.jpg', tag: 'Milestone' },
  { art: 'pongal', title: 'Pongal 2026', text: 'Tradition at the heart of our office', tag: 'Festival' },
  { art: 'newyear', title: 'New Year 2026', text: 'New year, new ideas', tag: 'Festival' },
  { art: 'mensday', title: 'Men’s Day', text: 'Cheering the people in our team', photo: '/life/mensday.jpg', tag: 'Celebration' },
  { art: 'lunch', title: 'Team outing and lunch', text: 'Good food, better conversations', photo: '/life/outing.jpg', tag: 'Outing' },
  { art: 'discussion', title: 'Project discussion', text: 'Where solutions take shape', tag: 'Work' },
  { art: 'lamp', title: 'Lighting the lamp', text: 'A traditional start at our office', photo: '/life/lamp.jpg', focus: '50% 38%', tag: 'Tradition' },
  { art: 'cake', title: 'Sharing the cake', text: 'Sweet moments with the team', photo: '/life/cake.jpg', focus: '50% 18%', tag: 'Celebration' },
];

const TAGS = ['All', ...new Set(MOMENTS.map((m) => m.tag))];

const pad = (n) => String(n).padStart(2, '0');
const src = (m) => m.photo || `/life/${m.art}.svg`;

// The two bands: real photos first, each band in a different order so neighbours differ.
const BAND_A = [0, 4, 1, 7, 5, 8, 2, 0, 4, 1, 7, 5];
const BAND_B = [5, 8, 1, 3, 0, 7, 4, 6, 5, 8, 1, 0];

export default function LifeGallery() {
  const arena = useRef(null);
  const stage = useRef(null);
  const bar = useRef(null);
  const dialog = useRef(null);
  const swipe = useRef(null);
  const [open, setOpen] = useState(null);
  const [tag, setTag] = useState('All');

  /* ---------- The pinned gallery: page scroll turns the bands ---------- */
  useEffect(() => {
    const box = arena.current;
    const el = stage.current;
    const tiles = [...el.querySelectorAll('.lf-tile')];
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const SPAN = 150; // degrees covered by one band; tiles wrap around within it
    const TURN = 165; // degrees the bands turn over the whole pinned scroll
    let radius = 900, persp = 600, gap = 90, fill = 1, offset = 0, drift = 0, pull = 0, open = 0;
    let drag = null, visible = true, raf = 0, last = 0;
    const perBand = BAND_A.length;
    const step = SPAN / perBand;

    const measure = () => {
      const w = el.clientWidth;
      radius = Math.max(1000, w * 0.78);
      persp = Math.max(600, w * 0.62);
      // Each tile fills its slice of the curve, leaving a slim gap.
      const tw = radius * step * Math.PI / 180 * 0.95;
      el.style.setProperty('--tw', `${tw.toFixed(1)}px`);
      // Space the bands by the size a tile appears on screen, not its flat size.
      const seen = persp / (persp + radius * 0.4);
      gap = (tw * 0.64 * seen * 0.5 + Math.max(10, w * 0.012)) / seen;
      // Grow the whole curve to use the pinned frame's height, but keep several tiles across on narrow screens.
      const h = el.clientHeight, across = w < 700 ? 2.6 : w < 1100 ? 3.8 : 5.2;
      fill = Math.max(1, Math.min(1.6, (h * 0.2) / (tw * 0.64 * seen), w / (across * tw * seen)));
      // How far the top band reaches above the middle, so the headline can sit just above it.
      box.style.setProperty('--reach', `${((gap + tw * 0.32) * seen * fill).toFixed(0)}px`);
    };

    // How far through the pinned stretch we are (0 to 1), and how far the arena has come into view.
    const progress = () => {
      const r = box.getBoundingClientRect();
      const room = Math.max(1, r.height - innerHeight);
      return { p: Math.min(1, Math.max(0, -r.top / room)), enter: Math.min(1, Math.max(0, 1 - r.top / innerHeight)) };
    };

    const place = () => {
      // The bands open from a tight seam to full spread as the arena arrives.
      const spread = 0.55 + 0.45 * open;
      tiles.forEach((t, i) => {
        const band = i < perBand ? 0 : 1;
        const k = band ? i - perBand : i;
        // Band B turns the other way, so the two bands slide past each other.
        let a = (k * step + (band ? -offset : offset)) % SPAN;
        if (a < 0) a += SPAN;
        a -= SPAN / 2;
        const edge = Math.abs(a) / (SPAN / 2);
        // Project the curve here and hand the browser plain 2D moves plus a local tilt,
        // so every engine paints the same picture.
        const rad = a * Math.PI / 180;
        const z = radius * 0.6 - radius * Math.cos(rad);
        const sc = Math.min(3, persp / (persp - z));
        const x = -radius * Math.sin(rad) * sc;
        const y = (band ? gap : -gap) * sc * spread;
        // Widen each tile to the room it has on screen, so the curve has no holes at the edges.
        const grow = persp * radius * Math.abs(Math.sin(rad)) / ((persp - z) ** 2);
        const sx = Math.min(3.2, (Math.cos(rad) * sc + Math.abs(Math.sin(rad)) * grow) / Math.cos(rad * 0.55));
        const s = (0.86 + 0.14 * open) * fill;
        t.style.transform = `translate3d(${(x * s).toFixed(1)}px, ${(y * s).toFixed(1)}px, 0) scale(${(sx * s).toFixed(3)}, ${(sc * s).toFixed(3)}) perspective(${(persp * 1.5).toFixed(0)}px) rotateY(${(a * 0.55).toFixed(2)}deg) rotateX(${band ? -16 : 16}deg)`;
        t.style.opacity = edge > 0.82 ? Math.max(0, (1 - edge) / 0.18).toFixed(2) : '1';
      });
    };

    const frame = (t) => {
      const dt = Math.min(64, t - (last || t)); last = t;
      const { p, enter } = progress();
      if (!calm && !drag) drift += 0.0016 * dt; // a slow idle drift so it never looks frozen
      const target = drift + p * TURN + pull;
      // Ease toward the scroll position: smooth, but it never lags far behind.
      offset += (target - offset) * (calm ? 1 : Math.min(1, dt / 110));
      open += ((calm ? 1 : enter) - open) * (calm ? 1 : Math.min(1, dt / 160));
      place();
      if (bar.current) bar.current.style.transform = `scaleX(${p.toFixed(4)})`;
      raf = visible && !document.hidden ? requestAnimationFrame(frame) : 0;
    };
    const run = () => { if (!raf && visible && !document.hidden) { last = 0; raf = requestAnimationFrame(frame); } };

    // Drag or swipe sideways to turn the bands; a tap (no movement) opens the photo.
    const down = (e) => {
      if (e.button > 0) return;
      drag = { x: e.clientX, start: pull, moved: false };
      el.classList.add('is-dragging');
    };
    const move = (e) => {
      if (!drag) return;
      const dx = e.clientX - drag.x;
      if (Math.abs(dx) > 6) drag.moved = true;
      pull = drag.start - dx * (SPAN / el.clientWidth) * 0.9;
      run();
    };
    const up = (e) => {
      if (drag && !drag.moved) {
        const tile = e.target.closest?.('.lf-tile');
        if (tile) setOpen(Number(tile.dataset.i));
      }
      drag = null;
      el.classList.remove('is-dragging');
    };

    const seen = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; run(); });
    const events = new AbortController();
    const { signal } = events;
    measure(); open = calm ? 1 : progress().enter; place();
    seen.observe(box);
    addEventListener('resize', () => { measure(); place(); }, { signal });
    addEventListener('scroll', run, { passive: true, signal });
    document.addEventListener('visibilitychange', run, { signal });
    el.addEventListener('pointerdown', down, { signal });
    addEventListener('pointermove', move, { signal });
    addEventListener('pointerup', up, { signal });
    addEventListener('pointercancel', () => { drag = null; el.classList.remove('is-dragging'); }, { signal });
    requestAnimationFrame(() => el.classList.add('is-ready'));
    run();
    return () => { cancelAnimationFrame(raf); seen.disconnect(); events.abort(); };
  }, []);

  /* ---------- Index rows rise in as they arrive (and again after a filter) ---------- */
  useEffect(() => {
    const items = document.querySelectorAll('.lf-row:not(.is-in)');
    const seen = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add('is-in');
      seen.unobserve(e.target);
    }), { threshold: 0.1 });
    items.forEach((i) => seen.observe(i));
    return () => seen.disconnect();
  }, [tag]);

  /* ---------- Viewer ---------- */
  useEffect(() => {
    const box = dialog.current;
    if (open === null) return;
    if (!box.open) box.showModal();
    // The viewer sits above the custom cursor, so it uses the normal pointer while open.
    document.documentElement.classList.add('viewer-open');
    smooth.lenis?.stop();
    return () => { smooth.lenis?.start(); document.documentElement.classList.remove('viewer-open'); };
  }, [open === null]);

  const go = (by) => setOpen((i) => (i + by + MOMENTS.length) % MOMENTS.length);
  const close = () => dialog.current.close();
  const current = open === null ? null : MOMENTS[open];
  const titles = MOMENTS.map((m) => m.title);
  const shown = MOMENTS.map((m, i) => ({ ...m, i })).filter((m) => tag === 'All' || m.tag === tag);

  return (
    <>
      {/* Editorial header on a hairline grid */}
      <header className="lf-top">
        <div className="lf-cell lf-kicker">
          <p className="eyebrow">Life at Yaa</p>
          <p className="mono">Since 2019</p>
        </div>
        <h1 className="lf-title">Work hard. <span className="accent">Celebrate harder.</span></h1>
        <div className="lf-cell lf-side">
          <p>Festivals, launches, outings and the small wins in between, from our office in Rasipuram.</p>
          <a className="btn btn-solid btn-small" href="#archive">See every moment</a>
        </div>
      </header>

      {/* The pinned gallery */}
      <section ref={arena} className="lf-arena" aria-label="Moving gallery of moments. Scroll or drag sideways to turn it, or open the index below.">
        <div className="lf-pin">
          <span className="lf-coord mono" aria-hidden="true">11.46° N</span>
          <span className="lf-coord lf-coord-r mono" aria-hidden="true">78.18° E</span>
          <i className="lf-plane lf-plane-top" aria-hidden="true" />
          <i className="lf-plane lf-plane-bottom" aria-hidden="true" />
          <p className="lf-pin-title" aria-hidden="true">Nine moments. <span>One team.</span></p>
          <div ref={stage} className="lf-stage" data-cursor="drag">
            {[BAND_A, BAND_B].map((band, b) => (
              <div key={b} className="lf-band">
                {band.map((m, k) => (
                  <button key={`${b}-${k}`} type="button" className="lf-tile" data-i={m} tabIndex={-1} aria-hidden="true">
                    <img src={src(MOMENTS[m])} alt="" width="480" height="300" draggable="false" style={{ objectPosition: MOMENTS[m].focus }} decoding="async" />
                  </button>
                ))}
              </div>
            ))}
          </div>
          <div className="lf-hud" aria-hidden="true">
            <span className="mono">Scroll or drag</span>
            <span className="lf-bar"><i ref={bar} /></span>
            <span className="mono">{pad(MOMENTS.length)} moments</span>
          </div>
          <div className="lf-ticker" aria-hidden="true">
            <div className="lf-ticker-track">
              {[0, 1].map((c) => <span key={c}>{titles.join('  •  ')}  •  </span>)}
            </div>
          </div>
        </div>
      </section>

      {/* Every moment, as an index */}
      <section id="archive" className="lf-archive" aria-labelledby="archive-title">
        <div className="wrap">
          <header className="lf-archive-head">
            <div>
              <p className="eyebrow">The index</p>
              <h2 id="archive-title">Moments at Yaa</h2>
            </div>
            <div className="lf-filters" role="group" aria-label="Show moments by type">
              {TAGS.map((t) => (
                <button key={t} type="button" className="lf-chip" aria-pressed={tag === t} onClick={() => setTag(t)}>
                  {t}<sup>{t === 'All' ? MOMENTS.length : MOMENTS.filter((m) => m.tag === t).length}</sup>
                </button>
              ))}
            </div>
          </header>

          <div className="lf-index">
            <ol className="lf-rows" key={tag}>
              {shown.map((m, n) => (
                <li key={m.art} className="lf-row" style={{ '--d': `${n * 0.05}s` }}>
                  <button type="button" onClick={() => setOpen(m.i)} aria-label={`Open ${m.title}`}>
                    <span className="lf-num mono">{pad(m.i + 1)}</span>
                    <span className="lf-thumb"><img src={src(m)} alt="" width="160" height="120" loading="lazy" decoding="async" style={{ objectPosition: m.focus }} /></span>
                    <span className="lf-name">{m.title}</span>
                    <span className="lf-text">{m.text}</span>
                    <span className="lf-tag">{m.tag}</span>
                    <span className="lf-go" aria-hidden="true">↗</span>
                  </button>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <dialog
        ref={dialog}
        className="lightbox"
        aria-label={current?.title}
        data-lenis-prevent=""
        onClose={() => setOpen(null)}
        onClick={(e) => e.target === e.currentTarget && close()}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') go(1);
          if (e.key === 'ArrowLeft') go(-1);
        }}
        onTouchStart={(e) => (swipe.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          const dx = e.changedTouches[0].clientX - swipe.current;
          if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
        }}
      >
        {current && (
          <div className="viewer">
            <figure key={open} className="viewer-frame">
              <img src={src(current)} alt={current.photo ? current.title : ''} />
              <figcaption><span className="mono">{pad(open + 1)} / {pad(MOMENTS.length)}</span><strong>{current.title}</strong>{current.text}</figcaption>
            </figure>
            <div className="viewer-bar">
              <button type="button" onClick={() => go(-1)} aria-label="Previous moment">←</button>
              <button type="button" onClick={() => go(1)} aria-label="Next moment">→</button>
              <button type="button" className="shut" onClick={close}>Close</button>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
