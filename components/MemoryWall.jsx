'use client';

// Life at Yaa gallery: prints pinned along a glowing thread; tap one to open it.
import { useEffect, useRef, useState } from 'react';
import { gsap, ScrollTrigger, smooth, prefersReduced } from '@/lib/motion';

// To use a real photo: put it in public/life/ and add  photo: '/life/name.jpg'  to its entry.
// The drawing and the "Placeholder" tag are then replaced.
// Optional: ratio keeps a wide photo uncropped; tall (with focus) crops a portrait on the wall only.
const MOMENTS = [
  { art: 'launch', title: 'YaaConnect launch', text: 'Launched by Mr. Sivasankaran, Aircel founder', photo: '/life/launch.jpg' },
  { art: 'anniversary', title: '5th Anniversary', text: 'Five years of building together', photo: '/life/anniversary.jpg' },
  { art: 'pongal', title: 'Pongal 2026', text: 'Tradition at the heart of our office' },
  { art: 'newyear', title: 'New Year 2026', text: 'New year, new ideas' },
  { art: 'mensday', title: 'Men’s Day', text: 'Cheering the people in our team', photo: '/life/mensday.jpg' },
  { art: 'lunch', title: 'Team outing and lunch', text: 'Good food, better conversations', photo: '/life/outing.jpg', ratio: '16 / 9' },
  { art: 'discussion', title: 'Project discussion', text: 'Where solutions take shape' },
  { art: 'lamp', title: 'Lighting the lamp', text: 'A traditional start at our office', photo: '/life/lamp.jpg', tall: true, focus: '50% 38%' },
  { art: 'cake', title: 'Sharing the cake', text: 'Sweet moments with the team', photo: '/life/cake.jpg', tall: true, focus: '50% 18%' },
];

const number = (i) => String(i + 1).padStart(2, '0');

function Picture({ moment }) {
  return (
    <span className={moment.tall ? 'picture is-tall' : 'picture'} style={{ aspectRatio: moment.ratio }}>
      <img src={moment.photo || `/life/${moment.art}.svg`} alt={moment.photo ? moment.title : ''} width="800" height="600" style={{ objectPosition: moment.focus }} />
      {!moment.photo && <span className="ph">Placeholder: photo to come</span>}
    </span>
  );
}

export default function MemoryWall() {
  const wall = useRef(null);
  const dialog = useRef(null);
  const swipe = useRef(null);
  const [open, setOpen] = useState(null);

  // Prints drop in as they arrive, and the thread is drawn through their pins.
  useEffect(() => {
    const root = wall.current;
    const prints = [...root.querySelectorAll('.print')];
    const paths = root.querySelectorAll('.thread path');

    const seen = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add('is-in');
        seen.unobserve(e.target);
      });
    }, { threshold: 0.2 });
    prints.forEach((p) => seen.observe(p));

    // offsetLeft/Top ignore the tilt and drop animation, so the pins are measured at rest.
    const thread = () => {
      const pins = prints.map((p) => ({ x: p.offsetLeft + p.offsetWidth / 2, y: p.offsetTop + 6 }));
      const d = pins.reduce((path, p, i) => {
        if (!i) return `M${p.x} ${p.y}`;
        const q = pins[i - 1];
        const sag = Math.max(q.y, p.y) + 46;
        return `${path}C${q.x + (p.x - q.x) * 0.25} ${sag} ${q.x + (p.x - q.x) * 0.75} ${sag} ${p.x} ${p.y}`;
      }, '');
      paths.forEach((path) => path.setAttribute('d', d));
    };
    const resizes = new ResizeObserver(thread);
    resizes.observe(root);
    thread();

    const context = gsap.context(() => {
      if (prefersReduced()) return;
      gsap.fromTo('.thread .lit', { strokeDashoffset: 1 }, {
        strokeDashoffset: 0,
        ease: 'none',
        scrollTrigger: { trigger: root, start: 'top 75%', end: 'bottom 80%', scrub: 0.6 },
      });
    }, root);
    document.fonts.ready.then(() => ScrollTrigger.refresh());

    return () => {
      seen.disconnect();
      resizes.disconnect();
      context.revert();
    };
  }, []);

  useEffect(() => {
    const box = dialog.current;
    if (open === null) return;
    if (!box.open) box.showModal();
    smooth.lenis?.stop();
    return () => smooth.lenis?.start();
  }, [open === null]);

  const step = (by) => setOpen((i) => (i + by + MOMENTS.length) % MOMENTS.length);
  const close = () => dialog.current.close();

  // A hanging print leans toward the pointer.
  const lean = (e) => {
    if (e.pointerType !== 'mouse') return;
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--sway', `${((e.clientX - r.left) / r.width - 0.5) * 6}deg`);
  };

  const current = open === null ? null : MOMENTS[open];

  return (
    <section className="section memories" aria-labelledby="memories-title">
      <div className="wrap">
        <header className="memories-head">
          <h2 id="memories-title">Moments at Yaa</h2>
          <p>Tap any print to open it.</p>
        </header>

        <div ref={wall} className="wall">
          <svg className="thread" aria-hidden="true"><path className="dim" /><path className="lit" pathLength="1" /></svg>
          {MOMENTS.map((m, i) => (
            <figure key={m.art} className="print" onPointerMove={lean} onPointerLeave={(e) => e.currentTarget.style.removeProperty('--sway')}>
              <div className="hang">
                <i className="pin" aria-hidden="true" />
                <button type="button" onClick={() => setOpen(i)} aria-label={`Open ${m.title}`}>
                  <Picture moment={m} />
                </button>
                <figcaption>
                  <span className="mono">{number(i)}</span>
                  <strong>{m.title}</strong>
                  <span>{m.text}</span>
                </figcaption>
              </div>
            </figure>
          ))}
        </div>
      </div>

      <dialog
        ref={dialog}
        className="lightbox"
        aria-label={current?.title}
        data-lenis-prevent=""
        onClose={() => setOpen(null)}
        onClick={(e) => e.target === e.currentTarget && close()}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') step(1);
          if (e.key === 'ArrowLeft') step(-1);
        }}
        onTouchStart={(e) => (swipe.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          const dx = e.changedTouches[0].clientX - swipe.current;
          if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
        }}
      >
        {current && (
          <div className="viewer">
            <div key={open} className="viewer-print">
              <Picture moment={current} />
              <p><strong>{current.title}</strong>{current.text}</p>
            </div>
            <div className="viewer-bar">
              <button type="button" onClick={() => step(-1)} aria-label="Previous">←</button>
              <span className="mono">{number(open)} / {number(MOMENTS.length - 1)}</span>
              <button type="button" onClick={() => step(1)} aria-label="Next">→</button>
              <button type="button" className="shut" onClick={close}>Close</button>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
