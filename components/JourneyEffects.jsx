'use client';

// The sideways timeline. The page markup is in app/journey/page.jsx.
import { useLayoutEffect } from 'react';
import { gsap, ScrollTrigger, smooth, whenReady } from '@/lib/motion';
import { createMap } from '@/lib/journey-map';

export default function JourneyEffects() {
  useLayoutEffect(() => {
    let alive = true;
    const trail = document.querySelector('.trail');
    const track = trail.querySelector('.track');
    const map = createMap(trail.querySelector('.map'), trail.querySelectorAll('.lit-list li'));

    // Sideways when motion is welcome and the screen is wide and tall enough; phones get the vertical list,
    // where every year can be read in full.
    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference) and (min-height: 560px) and (min-width: 700px)', () => {
      trail.classList.add('is-horizontal');

      const years = [...trail.querySelectorAll('.year')];
      const buttons = [...trail.querySelectorAll('.year-nav button')];
      const nodes = [...trail.querySelectorAll('.node')];
      const wires = trail.querySelectorAll('.wire path');
      const lit = trail.querySelector('.wire-lit');

      let distance = 0, hold = 0, lead = 0, points = [];

      // Draw the line through wherever the nodes actually landed.
      function measure() {
        distance = track.scrollWidth - innerWidth;
        hold = innerHeight * 1.2; // extra scroll for the map to light up
        lead = innerWidth * 0.45; // the map starts before it is fully in view
        const origin = track.getBoundingClientRect();
        points = nodes.map((n) => {
          const r = n.getBoundingClientRect();
          return { el: n, x: r.left + r.width / 2 - origin.left, y: r.top + r.height / 2 - origin.top };
        });
        const d = points.reduce((path, p, i) => {
          if (!i) return `M${p.x} ${p.y}`;
          const mid = (points[i - 1].x + p.x) / 2;
          return `${path}C${mid} ${points[i - 1].y} ${mid} ${p.y} ${p.x} ${p.y}`;
        }, '');
        wires.forEach((w) => w.setAttribute('d', d));
      }

      function update(progress) {
        const pos = progress * (distance - lead + hold);
        const x = Math.min(pos, distance);
        gsap.set(track, { x: -x });

        // The glow starts at the first dot and runs ahead of the reader.
        const start = points[0].x;
        const reach = Math.min(track.scrollWidth, start + x * ((track.scrollWidth - start) / distance) * 1.02);
        lit.style.maskImage = `linear-gradient(90deg, #000 ${reach - 90}px, transparent ${reach + 14}px)`;
        points.forEach((p, i) => i && p.el.classList.toggle('is-lit', p.x <= reach + 1));

        const centre = x + innerWidth / 2;
        let current = -1;
        years.forEach((year, i) => {
          const left = year.offsetLeft;
          if (centre >= left && centre < left + year.offsetWidth) current = i;
        });
        buttons.forEach((b, i) => b.setAttribute('aria-current', String(i === current)));

        map.draw(gsap.utils.clamp(0, 1, (pos - (distance - lead)) / hold));
      }

      measure();
      const st = ScrollTrigger.create({
        trigger: trail,
        start: 'top top',
        end: () => `+=${distance - lead + hold}`,
        pin: true,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onRefreshInit: () => { gsap.set(track, { x: 0 }); measure(); },
        onRefresh: (self) => update(self.progress),
        onUpdate: (self) => update(self.progress),
      });
      update(st.progress);

      const scrollToPos = (pos) => {
        const y = st.start + pos;
        if (smooth.lenis) smooth.lenis.scrollTo(y, { duration: 1.2 });
        else scrollTo(0, y);
      };

      const events = new AbortController();
      const { signal } = events;

      buttons.forEach((button) => {
        button.addEventListener('click', () => {
          const year = document.getElementById(`y${button.dataset.year}`);
          const left = year.offsetLeft;
          scrollToPos(gsap.utils.clamp(0, distance, left - (innerWidth - year.offsetWidth) / 2));
        }, { signal });
      });

      // Keyboard users who tab to the last button are taken to it.
      trail.querySelector('.finale a').addEventListener('focus', () => {
        trail.scrollLeft = 0;
        scrollToPos(distance - lead + hold);
      }, { signal });

      // Sideways swipes and trackpad gestures move the timeline too.
      let touch = null;
      trail.addEventListener('touchstart', (e) => {
        touch = e.target.closest('.year-nav') ? null : { x: e.touches[0].clientX, y: e.touches[0].clientY };
      }, { signal, passive: true });
      trail.addEventListener('touchmove', (e) => {
        if (!touch) return;
        const dx = e.touches[0].clientX - touch.x;
        const dy = e.touches[0].clientY - touch.y;
        if (Math.abs(dx) > Math.abs(dy)) scrollBy(0, -dx * 1.4);
        touch = { x: e.touches[0].clientX, y: e.touches[0].clientY };
      }, { signal, passive: true });
      trail.addEventListener('wheel', (e) => {
        if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
        e.preventDefault();
        scrollBy(0, e.deltaX);
      }, { signal, passive: false });

      return () => {
        events.abort();
        trail.classList.remove('is-horizontal');
        gsap.set(track, { clearProps: 'transform' });
        lit.style.maskImage = '';
        nodes.slice(1).forEach((n) => n.classList.remove('is-lit'));
      };
    });

    // Vertical mode: show the finished map.
    mm.add('(prefers-reduced-motion: reduce), (max-height: 559px), (max-width: 699px)', () => {
      map.draw(1);
    });

    const intro = gsap.context(() => {});
    if (matchMedia('(prefers-reduced-motion: no-preference)').matches) {
      const items = trail.querySelectorAll('.intro > :not(.node)');
      intro.add(() => gsap.set(items, { opacity: 0, y: 30 }));
      whenReady().then(() => {
        if (alive) intro.add(() => gsap.to(items, { opacity: 1, y: 0, duration: 0.9, stagger: 0.12, ease: 'power3.out' }));
      });
    }

    document.fonts.ready.then(() => alive && ScrollTrigger.refresh());

    return () => {
      alive = false;
      intro.revert();
      mm.revert();
      map.destroy();
    };
  }, []);

  return null;
}
