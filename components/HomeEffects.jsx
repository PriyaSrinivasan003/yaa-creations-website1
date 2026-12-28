'use client';

// Home page motion below the hero: story highlight, the newspaper that opens, closing lines, counters and tilt cards.
import { useLayoutEffect } from 'react';
import { gsap, ScrollTrigger, prefersReduced, finePointer, runCounters } from '@/lib/motion';

export default function HomeEffects() {
  useLayoutEffect(() => {
    let alive = true;
    const reduced = prefersReduced();
    const events = new AbortController();
    const { signal } = events;

    // The newspaper: a second copy of the page, so each half can turn on its own. Only the first is read or clicked.
    const paper = document.querySelector('.h-press');
    const page = paper?.querySelector('.pr-page');
    let copy;
    if (page && !reduced) {
      copy = page.cloneNode(true);
      copy.classList.add('pr-copy');
      copy.inert = true;
      copy.setAttribute('aria-hidden', 'true');
      copy.querySelectorAll('[id]').forEach((el) => el.removeAttribute('id'));
    }

    const context = gsap.context(() => {
      if (reduced) return;

      /* ---------- Story: the words light up as you read ---------- */
      gsap.fromTo(
        '.h-statement span',
        { opacity: 0.16 },
        { opacity: 1, ease: 'none', stagger: 0.1, scrollTrigger: { trigger: '.h-statement', start: 'top 80%', end: 'bottom 45%', scrub: true } },
      );

      /* ---------- Newspaper: both halves swing open on the centre crease ---------- */
      if (copy) {
        const shades = [page, copy].map((half) => {
          const shade = document.createElement('div');
          shade.className = 'pr-shade';
          half.append(shade);
          return shade;
        });
        paper.append(copy);
        const update = (self) => {
          paper.classList.toggle('is-folding', self.progress < 1);
          // Look at the paper from the middle of the screen, but never from so far above that its corners reach the section before
          paper.style.perspectiveOrigin = `50% ${Math.round(Math.max(-140, innerHeight / 2 - paper.getBoundingClientRect().top))}px`;
        };
        gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: paper, start: 'top 95%', end: 'top 10%', scrub: true, onUpdate: update, onRefresh: update } })
          .fromTo(page, { rotationY: -84 }, { rotationY: 0 }, 0)
          .fromTo(copy, { rotationY: 84 }, { rotationY: 0 }, 0)
          .fromTo(shades, { opacity: 1 }, { opacity: 0 }, 0);
      }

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
      copy?.remove();
      page?.querySelector('.pr-shade')?.remove();
      paper?.classList.remove('is-folding');
    };
  }, []);

  return null;
}
