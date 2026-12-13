'use client';

// Home page motion below the hero: story highlight, product chapters, journey and closing lines, tilt cards.
import { useLayoutEffect } from 'react';
import { gsap, ScrollTrigger, smooth, prefersReduced, finePointer, runCounters } from '@/lib/motion';

export default function HomeEffects() {
  useLayoutEffect(() => {
    let alive = true;
    const reduced = prefersReduced();
    const events = new AbortController();
    const { signal } = events;

    const context = gsap.context(() => {
      /* ---------- Products: the chapter and the screen follow the scroll ---------- */
      // Not decorative motion, so it also runs with reduced motion (CSS removes the animation).
      document.querySelectorAll('.show').forEach((show) => {
        const screens = show.querySelectorAll('.screen');
        const chapters = [...show.querySelectorAll('.chapter')];
        let current = 0;
        const set = (index) => {
          if (index === current) return;
          current = index;
          show.dataset.step = index;
          screens.forEach((s, i) => s.classList.toggle('is-active', i === index));
          chapters.forEach((c, i) => c.classList.toggle('is-active', i === index));
        };
        const st = ScrollTrigger.create({
          trigger: show,
          start: 'top top',
          end: 'bottom bottom',
          onUpdate: (self) => {
            const scaled = self.progress * chapters.length;
            set(Math.min(chapters.length - 1, Math.floor(scaled)));
            show.style.setProperty('--done', self.progress.toFixed(3));
          },
        });
        chapters.forEach((chapter, i) => {
          chapter.querySelector('button').addEventListener('click', () => {
            const y = st.start + ((i + 0.5) / chapters.length) * (st.end - st.start);
            if (smooth.lenis) smooth.lenis.scrollTo(y);
            else scrollTo(0, y);
            set(i);
          }, { signal });
        });
      });

      if (reduced) return;

      /* ---------- Story: the words light up as you read ---------- */
      gsap.fromTo(
        '.h-statement span',
        { opacity: 0.16 },
        { opacity: 1, ease: 'none', stagger: 0.1, scrollTrigger: { trigger: '.h-statement', start: 'top 80%', end: 'bottom 45%', scrub: true } },
      );

      /* ---------- Journey line draws as you scroll ---------- */
      const vertical = matchMedia('(max-width: 760px)').matches;
      gsap.from('.h-timeline-line', {
        [vertical ? 'scaleY' : 'scaleX']: 0,
        ease: 'none',
        scrollTrigger: { trigger: '.h-timeline', start: 'top 80%', end: 'bottom 55%', scrub: true },
      });
      document.querySelectorAll('.h-timeline li').forEach((li) => {
        ScrollTrigger.create({ trigger: li, start: vertical ? 'top 70%' : 'top 65%', onEnter: () => li.classList.add('is-lit') });
      });

      /* ---------- Closing connection lines ---------- */
      gsap.fromTo(
        '.closing-lines path',
        { strokeDasharray: 1, strokeDashoffset: 1 },
        { strokeDashoffset: 0, ease: 'none', scrollTrigger: { trigger: '.h-close', start: 'top 75%', end: 'center center', scrub: true } },
      );
    });
    if (reduced) document.querySelectorAll('.h-timeline li').forEach((li) => li.classList.add('is-lit'));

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
