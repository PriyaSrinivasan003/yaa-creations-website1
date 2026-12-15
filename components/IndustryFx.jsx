'use client';

// Industries section: cards rise in one after another, and a light follows the pointer over each card.
import { useEffect } from 'react';

export default function IndustryFx() {
  useEffect(() => {
    const section = document.querySelector('.industries');
    if (!section) return undefined;
    section.classList.add('is-armed');
    const seen = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      section.classList.add('is-in');
      seen.disconnect();
    }, { threshold: 0.15 });
    seen.observe(section);

    const cards = [...section.querySelectorAll('.industry')];
    const move = (e) => {
      const r = e.currentTarget.getBoundingClientRect();
      e.currentTarget.style.setProperty('--x', `${e.clientX - r.left}px`);
      e.currentTarget.style.setProperty('--y', `${e.clientY - r.top}px`);
    };
    cards.forEach((c) => c.addEventListener('pointermove', move));
    return () => {
      seen.disconnect();
      cards.forEach((c) => c.removeEventListener('pointermove', move));
    };
  }, []);
  return null;
}
