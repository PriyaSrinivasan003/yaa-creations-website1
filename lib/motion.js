// Shared motion helpers for client components.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') gsap.registerPlugin(ScrollTrigger);

export { gsap, ScrollTrigger };

export const prefersReduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
export const finePointer = () => matchMedia('(hover: hover) and (pointer: fine)').matches;

/** The one Lenis instance (null with reduced motion). Set by SiteEffects. */
export const smooth = { lenis: null };

// Resolves once the loader or transition cover is gone, so page intros start at the right moment.
let resolve;
let ready = new Promise((r) => (resolve = r));
export const whenReady = () => ready;
export const reveal = () => resolve();
export const cover = () => {
  ready = new Promise((r) => (resolve = r));
};

/** Animate every [data-count] from zero as it scrolls into view. Returns a cleanup. */
export function runCounters() {
  if (prefersReduced()) return () => {};
  const items = [...document.querySelectorAll('[data-count]')];
  const context = gsap.context(() => {
    items.forEach((el) => {
      const target = Number(el.dataset.count);
      // Years count up from a little earlier (1994 → 2019) rather than from zero.
      const from = target >= 1000 ? target - 25 : 0;
      const value = { n: from };
      el.textContent = String(from);
      gsap.to(value, {
        n: target,
        duration: 1.8,
        ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 96%', once: true },
        onUpdate: () => (el.textContent = String(Math.round(value.n))),
      });
    });
  });
  return () => {
    context.revert();
    items.forEach((el) => (el.textContent = el.dataset.count));
  };
}
