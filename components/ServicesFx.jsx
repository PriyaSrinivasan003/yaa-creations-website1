'use client';

// Services page: reveals blocks as they scroll into view, and keeps the sticky service menu in step
// with the section being read.
import { useEffect } from 'react';

export default function ServicesFx() {
  useEffect(() => {
    const items = [...document.querySelectorAll('[data-rv]')];
    const reveal = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        e.target.classList.add('is-in');
        reveal.unobserve(e.target);
      }
    }, { threshold: 0.15, rootMargin: '0px 0px -8% 0px' });
    items.forEach((el) => reveal.observe(el));

    const links = new Map([...document.querySelectorAll('.svc-nav a')].map((a) => [a.getAttribute('href').slice(1), a]));
    const spy = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        links.forEach((a) => a.classList.remove('on'));
        const a = links.get(e.target.id);
        a?.classList.add('on');
        const nav = a?.parentElement;
        if (nav) nav.scrollTo({ left: a.offsetLeft - nav.clientWidth / 2 + a.offsetWidth / 2, behavior: 'smooth' });
      }
    }, { rootMargin: '-40% 0px -55% 0px' });
    links.forEach((_, id) => { const s = document.getElementById(id); if (s) spy.observe(s); });

    return () => { reveal.disconnect(); spy.disconnect(); };
  }, []);
  return null;
}
