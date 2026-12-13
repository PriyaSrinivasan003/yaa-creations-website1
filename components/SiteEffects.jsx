'use client';

// Site-wide behaviour: smooth scroll, loader, page transition, cursor, magnetic buttons.
import { useEffect, useRef } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import Lenis from 'lenis';
import { gsap, ScrollTrigger, smooth, prefersReduced, finePointer, cover, reveal } from '@/lib/motion';

/** Scroll to an element (or the top) through Lenis when it is running. */
function scrollToTarget(target, immediate = false) {
  if (smooth.lenis) smooth.lenis.scrollTo(target || 0, { immediate, force: true });
  else if (target) target.scrollIntoView();
  else window.scrollTo(0, 0);
}

export default function SiteEffects() {
  const router = useRouter();
  const pathname = usePathname();
  const covering = useRef(false);
  const failsafe = useRef(0);

  /* ---------- Smooth scroll ---------- */
  useEffect(() => {
    // Changing the system motion setting rebuilds the page in the matching mode.
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    const reload = () => location.reload();
    motion.addEventListener('change', reload);
    if (motion.matches) return () => motion.removeEventListener('change', reload);

    // Wheel and trackpad scrolling is eased; touch keeps the device's own native scrolling.
    // Nested scroll areas (chat log, screenshot rails, product tabs) scroll on their own.
    const lenis = new Lenis({ lerp: 0.1, smoothWheel: true, syncTouch: false, allowNestedScroll: true });
    const raf = (t) => lenis.raf(t * 1000);
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);
    smooth.lenis = lenis;
    return () => {
      motion.removeEventListener('change', reload);
      gsap.ticker.remove(raf);
      lenis.destroy();
      smooth.lenis = null;
    };
  }, []);

  /* ---------- Loader (first visit) ---------- */
  useEffect(() => {
    const doc = document.documentElement;
    try { sessionStorage.setItem('yc-seen', '1'); } catch {}
    if (!doc.classList.contains('loading')) {
      reveal();
      return;
    }
    const loader = document.querySelector('.loader');
    const context = gsap.context(() => {
      const paths = loader.querySelectorAll('path');
      paths.forEach((p) => {
        const length = p.getTotalLength();
        gsap.set(p, { strokeDasharray: length, strokeDashoffset: length, fillOpacity: 0, strokeWidth: 2 });
      });
      gsap.timeline({ onComplete: () => doc.classList.remove('loading') })
        .to(paths, { strokeDashoffset: 0, duration: 1.1, stagger: 0.08, ease: 'power2.inOut' })
        .to(paths, { fillOpacity: 1, duration: 0.3 }, '-=0.2')
        .add(reveal, '+=0.15')
        .to(loader, { yPercent: -100, duration: 0.55, ease: 'power4.inOut' });
    });
    return () => context.revert();
  }, []);

  /* ---------- Links: curtain down, change page, curtain up ---------- */
  useEffect(() => {
    const onClick = (e) => {
      const a = e.target.closest?.('a[href]');
      if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      if (a.target === '_blank' || a.hasAttribute('download')) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin) return;

      // Same page: glide to the section (or the top).
      if (url.pathname === location.pathname) {
        const target = url.hash ? document.querySelector(url.hash) : null;
        if (url.hash && !target) return;
        e.preventDefault();
        scrollToTarget(target);
        if (target) {
          target.setAttribute('tabindex', '-1');
          target.focus({ preventScroll: true });
        }
        return;
      }

      if (prefersReduced()) return; // next/link changes the page without a transition
      e.preventDefault(); // next/link sees this and leaves the navigation to us
      if (covering.current) return;
      covering.current = true;
      cover();
      const curtain = document.querySelector('.curtain');
      gsap.set(curtain, { display: 'grid', yPercent: 100 });
      gsap.to(curtain, {
        yPercent: 0,
        duration: 0.5,
        ease: 'power4.inOut',
        onComplete: () => {
          scrollToTarget(null, true);
          router.push(url.pathname + url.search + url.hash, { scroll: false });
          // Never stay covered if the next page fails to arrive.
          failsafe.current = setTimeout(() => {
            covering.current = false;
            gsap.set(curtain, { clearProps: 'all' });
            reveal();
          }, 8000);
        },
      });
    };
    // Capture phase on window runs before React's own click handling.
    window.addEventListener('click', onClick, true);
    return () => window.removeEventListener('click', onClick, true);
  }, [router]);

  // The new page is in the document: position it, then lift the curtain.
  useEffect(() => {
    if (!covering.current) return;
    covering.current = false;
    clearTimeout(failsafe.current);
    const curtain = document.querySelector('.curtain');
    smooth.lenis?.resize();
    ScrollTrigger.refresh();
    const target = location.hash ? document.querySelector(location.hash) : null;
    if (target) scrollToTarget(target, true);
    gsap.to(curtain, {
      yPercent: -100,
      duration: 0.55,
      delay: 0.05,
      ease: 'power4.inOut',
      onStart: reveal,
      onComplete: () => gsap.set(curtain, { clearProps: 'all' }),
    });
  }, [pathname]);

  /* ---------- Custom cursor ---------- */
  useEffect(() => {
    if (!finePointer() || prefersReduced()) return;
    const doc = document.documentElement;
    const dot = document.querySelector('.cursor-dot');
    const ring = document.querySelector('.cursor-ring');
    const to = (el, prop, duration) => gsap.quickTo(el, prop, { duration, ease: 'power3' });
    const dx = to(dot, 'x', 0.08), dy = to(dot, 'y', 0.08);
    const rx = to(ring, 'x', 0.35), ry = to(ring, 'y', 0.35);
    const events = new AbortController();
    const { signal } = events;

    addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse') return;
      doc.classList.add('has-cursor');
      gsap.set([dot, ring], { opacity: 1 });
      dx(e.clientX); dy(e.clientY); rx(e.clientX); ry(e.clientY);
      const target = e.target.closest ? e.target : null;
      const drag = !!target?.closest('[data-cursor="drag"]');
      ring.classList.toggle('is-drag', drag);
      dot.classList.toggle('is-drag', drag);
      ring.classList.toggle('is-hover', !drag && !!target?.closest('a, button, .tilt'));
    }, { signal });
    addEventListener('pointerover', (e) => e.target.tagName === 'IFRAME' && gsap.set([dot, ring], { opacity: 0 }), { signal });
    // Hide only when the mouse really leaves the window (no element it moved to), not on every edge it crosses.
    document.addEventListener('mouseout', (e) => { if (!e.relatedTarget) gsap.set([dot, ring], { opacity: 0 }); }, { signal });
    addEventListener('blur', () => gsap.set([dot, ring], { opacity: 0 }), { signal });
    return () => events.abort();
  }, []);

  /* ---------- Magnetic buttons (re-bound on each page) ---------- */
  useEffect(() => {
    if (!finePointer() || prefersReduced()) return;
    const events = new AbortController();
    document.querySelectorAll('.magnetic').forEach((el) => {
      const label = el.querySelector('span');
      const REACH = 90;
      addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        // Measure from the resting centre, not the pulled position.
        const x = e.clientX - (r.left + r.width / 2 - gsap.getProperty(el, 'x'));
        const y = e.clientY - (r.top + r.height / 2 - gsap.getProperty(el, 'y'));
        const near = Math.hypot(x, y) < r.width / 2 + REACH;
        gsap.to(el, { x: near ? x * 0.35 : 0, y: near ? y * 0.35 : 0, duration: 0.5, overwrite: 'auto' });
        gsap.to(label, { x: near ? x * 0.12 : 0, y: near ? y * 0.12 : 0, duration: 0.5, overwrite: 'auto' });
      }, { signal: events.signal });
    });
    return () => events.abort();
  }, [pathname]);

  /* ---------- Rest looping animations while off screen ---------- */
  useEffect(() => {
    const watch = new IntersectionObserver((entries) => {
      entries.forEach((e) => e.target.classList.toggle('is-away', !e.isIntersecting));
    });
    document.querySelectorAll('.flight, .flow, .gv-qr').forEach((el) => watch.observe(el));
    return () => watch.disconnect();
  }, [pathname]);

  return null;
}
