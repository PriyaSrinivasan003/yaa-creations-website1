'use client';

// Photos fly out of a folder as the page scrolls and settle into a mosaic that fills the screen.
// Each photo is placed at its final grid cell; scroll progress (--p) moves it from the folder to there.
import { useEffect, useRef, useState } from 'react';
import { smooth } from '@/lib/motion';

const PHOTOS = [
  ['team', '50% 45%'], ['launch', '50% 50%'], ['anniversary', '50% 50%'],
  ['pongal', '50% 50%'], ['movie', '50% 60%'], ['mensday', '50% 50%'],
  ['cake', '50% 18%'], ['lamp', '50% 38%'], ['medverse', '50% 55%'],
];

export default function LifeFolder() {
  const box = useRef(null);
  const dialog = useRef(null);
  const swipe = useRef(0);
  const [open, setOpen] = useState(null);

  useEffect(() => {
    const el = box.current;
    const pin = el.querySelector('.lfo-pin');
    const folder = el.querySelector('.lfo-back');
    const slots = [...el.querySelectorAll('.lfo-slot')];
    const photos = [...el.querySelectorAll('.lfo-photo')];
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf = 0;

    // Put every photo on its cell, and record how far the folder is from that cell.
    const layout = () => {
      const base = pin.getBoundingClientRect();
      const f = folder.getBoundingClientRect();
      const fx = f.left + f.width / 2 - base.left, fy = f.top - base.top;
      slots.forEach((slot, i) => {
        const r = slot.getBoundingClientRect();
        const s = photos[i].style;
        s.left = `${r.left - base.left}px`; s.top = `${r.top - base.top}px`;
        s.width = `${r.width}px`; s.height = `${r.height}px`;
        s.setProperty('--fx', `${(fx - (r.left - base.left + r.width / 2)).toFixed(1)}px`);
        s.setProperty('--fy', `${(fy - (r.top - base.top + r.height / 2)).toFixed(1)}px`);
        s.setProperty('--s0', Math.min(1, 150 / Math.max(r.width, r.height * 0.8)).toFixed(3));
      });
    };
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const p = calm ? 1 : Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - innerHeight)));
      el.style.setProperty('--p', p.toFixed(4));
    };
    const tick = () => { if (!raf) raf = requestAnimationFrame(update); };
    const resize = () => { layout(); tick(); };
    layout(); update();
    addEventListener('scroll', tick, { passive: true });
    addEventListener('resize', resize);
    return () => { cancelAnimationFrame(raf); removeEventListener('scroll', tick); removeEventListener('resize', resize); };
  }, []);

  // The viewer: opens one photo full size, with previous / next.
  useEffect(() => {
    if (open === null) return;
    const d = dialog.current;
    if (!d.open) d.showModal();
    document.documentElement.classList.add('viewer-open');
    smooth.lenis?.stop();
    return () => { smooth.lenis?.start(); document.documentElement.classList.remove('viewer-open'); };
  }, [open === null]);
  const go = (by) => setOpen((i) => (i + by + PHOTOS.length) % PHOTOS.length);
  const close = () => dialog.current.close();
  // Photos only open once they have settled into the mosaic.
  const pick = (i) => { if (Number(box.current.style.getPropertyValue('--p')) > 0.9) setOpen(i); };

  return (
    <section id="folder" ref={box} className="lfo" aria-label="Photos from life at Yaa">
      <div className="lfo-pin">
        <p className="lfo-hint mono" aria-hidden="true">Keep scrolling</p>
        <div className="lfo-grid" aria-hidden="true">
          {PHOTOS.map(([name], i) => <i key={name} className={`lfo-slot s${i + 1}`} />)}
        </div>
        <div className="lfo-back" aria-hidden="true" />
        <div className="lfo-front" aria-hidden="true"><span className="mono">Life at Yaa</span></div>
        {PHOTOS.map(([name], i) => (
          <figure key={name} className="lfo-photo" style={{ '--i': i, '--t': i % 2 ? 1 : -1 }} onClick={() => pick(i)}>
            <img className="lfo-bg" src={`/life/${name}.jpg`} alt="" loading="lazy" draggable="false" />
            <img className="lfo-img" src={`/life/${name}.jpg`} alt="" loading="lazy" draggable="false" />
          </figure>
        ))}
      </div>
      <dialog
        ref={dialog}
        className="lightbox"
        aria-label="Photo viewer"
        data-lenis-prevent=""
        onClose={() => setOpen(null)}
        onClick={(e) => e.target === e.currentTarget && close()}
        onKeyDown={(e) => { if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1); }}
        onTouchStart={(e) => (swipe.current = e.touches[0].clientX)}
        onTouchEnd={(e) => { const dx = e.changedTouches[0].clientX - swipe.current; if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1); }}
      >
        {open !== null && (
          <div className="viewer">
            <figure key={open} className="viewer-frame">
              <img src={`/life/${PHOTOS[open][0]}.jpg`} alt="" />
              <figcaption><span className="mono">{String(open + 1).padStart(2, '0')} / {String(PHOTOS.length).padStart(2, '0')}</span></figcaption>
            </figure>
            <div className="viewer-bar">
              <button type="button" onClick={() => go(-1)} aria-label="Previous photo">←</button>
              <button type="button" onClick={() => go(1)} aria-label="Next photo">→</button>
              <button type="button" className="shut" onClick={close}>Close</button>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
