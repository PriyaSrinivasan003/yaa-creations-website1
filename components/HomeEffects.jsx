'use client';

// Home page motion below the hero: story highlight, closing lines, counters and tilt cards.
import { useLayoutEffect } from 'react';
import { gsap, ScrollTrigger, prefersReduced, finePointer, runCounters } from '@/lib/motion';

export default function HomeEffects() {
  useLayoutEffect(() => {
    let alive = true;
    const reduced = prefersReduced();
    const events = new AbortController();
    const { signal } = events;

    const context = gsap.context(() => {
      if (reduced) return;

      /* ---------- Story: the words light up as you read ---------- */
      gsap.fromTo(
        '.h-statement span',
        { opacity: 0.16 },
        { opacity: 1, ease: 'none', stagger: 0.1, scrollTrigger: { trigger: '.h-statement', start: 'top 80%', end: 'bottom 45%', scrub: true } },
      );

      /* ---------- Closing connection lines ---------- */
      gsap.fromTo(
        '.closing-lines path',
        { strokeDasharray: 1, strokeDashoffset: 1 },
        { strokeDashoffset: 0, ease: 'none', scrollTrigger: { trigger: '.h-close', start: 'top 75%', end: 'center center', scrub: true } },
      );
    });

    const stopCounters = runCounters();

    /* ---------- 3D tilt cards ---------- */
    if (finePointer() && !reduced) {
      document.querySelectorAll('.tilt').forEach((card) => {
        const max = card.classList.contains('card-ai') ? 4 : 8;
        const rx = gsap.quickTo(card, 'rotationX', { duration: 0.4, ease: 'power2' });
        const ry = gsap.quickTo(card, 'rotationY', { duration: 0.4, ease: 'power2' });
        card.addEventListener('pointermove', (e) => {
          const r = card.getBoundingClientRect();
          const x = (e.clientX - r.left) / r.width;
          const y = (e.clientY - r.top) / r.height;
          ry((x - 0.5) * max * 2);
          rx((0.5 - y) * max * 2);
          card.style.setProperty('--mx', `${x * 100}%`);
          card.style.setProperty('--my', `${y * 100}%`);
        }, { signal });
        card.addEventListener('pointerleave', () => { rx(0); ry(0); }, { signal });
      });
    }

    // Web fonts change section heights, so measure again once they arrive.
    document.fonts.ready.then(() => alive && ScrollTrigger.refresh());

    return () => {
      alive = false;
      events.abort();
      stopCounters();
      context.revert();
    };
  }, []);

  return null;
}
