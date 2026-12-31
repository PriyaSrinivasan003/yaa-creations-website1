'use client';

// Services page: draws each service's dotted figure on its canvas (canvas[data-fig] in app/services/page.jsx).
import { useEffect } from 'react';
import { prefersReduced } from '@/lib/motion';

export default function ServiceFigures() {
  useEffect(() => {
    const canvases = [...document.querySelectorAll('canvas[data-fig]')];
    let stop;
    let gone = false;
    // Without WebGL, each service shows its small drawing instead
    const flat = () => canvases.forEach((canvas) => canvas.parentElement.classList.add('is-flat'));

    // three.js loads only when the first figure is near the screen
    const near = new IntersectionObserver((entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      near.disconnect();
      import('@/lib/figures')
        .then(({ mountFigures }) => {
          if (gone) return;
          stop = mountFigures(canvases, { still: prefersReduced() });
          if (!stop) flat();
        })
        .catch(flat);
    }, { rootMargin: '600px 0px' });
    canvases.forEach((canvas) => near.observe(canvas));

    return () => {
      gone = true;
      near.disconnect();
      stop?.();
    };
  }, []);
  return null;
}
