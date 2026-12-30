'use client';

// Home page motion below the hero: the story highlight and the counters.
import { useLayoutEffect } from 'react';
import { gsap, ScrollTrigger, prefersReduced, runCounters } from '@/lib/motion';

export default function HomeEffects() {
  useLayoutEffect(() => {
    let alive = true;

    // The words of the story darken as you read.
    const context = gsap.context(() => {
      if (prefersReduced()) return;
      gsap.fromTo(
        '.h-statement span',
        { opacity: 0.3 },
        { opacity: 1, ease: 'none', stagger: 0.1, scrollTrigger: { trigger: '.h-statement', start: 'top 85%', end: 'bottom 60%', scrub: true } },
      );
    });
    const stopCounters = runCounters();

    // Web fonts change section heights, so measure again once they arrive.
    document.fonts.ready.then(() => alive && ScrollTrigger.refresh());

    return () => {
      alive = false;
      stopCounters();
      context.revert();
    };
  }, []);

  return null;
}
