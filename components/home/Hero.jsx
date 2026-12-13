'use client';

// Hero: the globe, plus a departure board. Pick a country and the globe turns to it.
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { gsap, prefersReduced, whenReady } from '@/lib/motion';
import { HOME, PLACES } from '@/lib/geo';

const CITY = {
  India: ['New Delhi', 'Asia/Kolkata'],
  'Sri Lanka': ['Colombo', 'Asia/Colombo'],
  Singapore: ['Singapore', 'Asia/Singapore'],
  Malaysia: ['Kuala Lumpur', 'Asia/Kuala_Lumpur'],
  Qatar: ['Doha', 'Asia/Qatar'],
  Germany: ['Berlin', 'Europe/Berlin'],
  Canada: ['Ottawa', 'America/Toronto'],
};

/** Great-circle distance, rounded to the nearest 10 km. */
function distance(a, b) {
  const rad = (d) => (d * Math.PI) / 180;
  const h = Math.sin(rad(b.lat - a.lat) / 2) ** 2 +
    Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(rad(b.lon - a.lon) / 2) ** 2;
  return Math.round((12742 * Math.asin(Math.sqrt(h))) / 10) * 10;
}

const clock = (zone) => new Intl.DateTimeFormat('en-GB', { timeZone: zone, hour: '2-digit', minute: '2-digit' }).format(new Date());

export default function Hero() {
  const root = useRef(null);
  const globe = useRef(null);
  const [picked, setPicked] = useState(null);

  useEffect(() => {
    let alive = true;
    const reduced = prefersReduced();
    const canvas = root.current.querySelector('canvas');

    // Three.js is loaded only here.
    const boot = ({ createGlobe }) => {
      if (!alive) return;
      globe.current = createGlobe(canvas, root.current.querySelector('.globe-labels'), { reduced });
      return whenReady().then(() => alive && globe.current.start());
    };
    // The 3D globe first; if the browser will not give us WebGL 2, draw the same globe in 2D.
    import('@/lib/globe')
      .then(boot)
      .catch((err) => {
        console.warn('3D globe unavailable, drawing the 2D globe instead:', err);
        return import('@/lib/globe2d').then(boot);
      })
      .catch((err) => {
        console.warn('Globe unavailable:', err);
        document.documentElement.classList.add('no-webgl');
      });

    const context = gsap.context(() => {}, root);
    if (!reduced) {
      const lines = root.current.querySelectorAll('.line > span');
      const rest = root.current.querySelectorAll('[data-rise]');
      context.add(() => {
        gsap.set(lines, { yPercent: 110 });
        gsap.set(rest, { opacity: 0, y: 24 });
      });
      whenReady().then(() => {
        if (!alive) return;
        context.add(() => {
          gsap.to(lines, { yPercent: 0, duration: 1.1, stagger: 0.09, ease: 'power4.out' });
          gsap.to(rest, { opacity: 1, y: 0, duration: 0.9, delay: 0.45, stagger: 0.08, ease: 'power3.out' });
        });
      });
    }

    return () => {
      alive = false;
      context.revert();
      globe.current?.destroy();
      globe.current = null;
      document.documentElement.classList.remove('no-webgl');
    };
  }, []);

  const pick = (name) => {
    setPicked(name);
    globe.current?.focus(name);
  };

  const place = PLACES.find((p) => p.name === picked);

  return (
    <section ref={root} className="h-hero" aria-labelledby="hero-title">
      <div className="h-globe">
        <canvas id="globe" aria-hidden="true" />
        <div className="globe-labels" aria-hidden="true" />
      </div>

      <div className="wrap h-hero-copy">
        <p className="h-kicker" data-rise><i aria-hidden="true" />From Rasipuram to the World</p>
        <h1 id="hero-title">
          <span className="line"><span>Built in</span></span>
          <span className="line"><span className="accent">Rasipuram.</span></span>
          <span className="line"><span>Serving across</span></span>
          <span className="line"><span>the world.</span></span>
        </h1>
        <p className="h-lede" data-rise>Yaa Creations builds AI-powered products and custom software for healthcare, HR, sports, lifestyle and business.</p>
        <div className="actions" data-rise>
          <Link className="btn btn-solid" href="/contact">Book a Demo</Link>
          <Link className="btn btn-line" href="/journey">See Our Journey</Link>
        </div>
      </div>

      <div className="wrap h-board" data-rise onPointerLeave={(e) => e.pointerType === 'mouse' && pick(null)}>
        <p className="h-readout" aria-live="polite">
          {place ? (
            <>
              <span>Rasipuram to {CITY[place.name][0]}</span>
              <strong className="mono">{distance(HOME, place).toLocaleString('en-IN')} km</strong>
              <span>Time there now <time className="mono">{clock(CITY[place.name][1])}</time></span>
            </>
          ) : (
            <span>We serve clients in seven countries. Pick one to see how far it is from home.</span>
          )}
        </p>
        <ul aria-label="Countries we serve">
          {PLACES.map((p) => (
            <li key={p.name}>
              <button
                type="button"
                aria-pressed={picked === p.name}
                onPointerEnter={(e) => e.pointerType === 'mouse' && pick(p.name)}
                onFocus={() => pick(p.name)}
                onClick={() => pick(p.name)}
              >
                {p.name}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
