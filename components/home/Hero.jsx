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
    const labels = root.current.querySelector('.globe-labels');
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));

    // Three.js is loaded only here.
    const boot = ({ createGlobe }, canvas = root.current.querySelector('canvas')) => {
      if (!alive) return;
      globe.current = createGlobe(canvas, labels, { reduced });
      return whenReady().then(() => alive && globe.current.start());
    };

    // The 3D globe first. Browsers sometimes refuse WebGL 2 for a moment (the graphics process is busy or
    // restarting), so ask a few times before settling for the same globe drawn in 2D.
    const threeD = async (canvas, tries) => {
      const mod = await import('@/lib/globe');
      for (let i = 0; ; i++) {
        try { return await boot(mod, canvas); } catch (err) {
          if (i >= tries || !alive) throw err;
          await wait(500 * (i + 1));
        }
      }
    };

    // On the 2D globe, keep checking whether WebGL 2 has come back; when it has, swap in the 3D globe
    // on a fresh canvas (a canvas that already has a 2D context can never give a WebGL one).
    let upgrade = 0;
    const webgl2Ready = () => {
      const probe = document.createElement('canvas').getContext('webgl2');
      probe?.getExtension('WEBGL_lose_context')?.loseContext();
      return !!probe;
    };
    const tryUpgrade = async () => {
      if (!alive || document.hidden || !webgl2Ready()) return;
      stopUpgrades();
      const old = root.current.querySelector('canvas');
      const fresh = old.cloneNode(false);
      try {
        globe.current?.destroy();
        old.replaceWith(fresh);
        await threeD(fresh, 1);
        document.documentElement.classList.remove('no-webgl');
      } catch (err) {
        console.warn('3D globe still unavailable:', err);
        fresh.replaceWith(old);
        import('@/lib/globe2d').then((m) => boot(m, old));
      }
    };
    const onVisible = () => !document.hidden && tryUpgrade();
    const stopUpgrades = () => {
      clearInterval(upgrade);
      document.removeEventListener('visibilitychange', onVisible);
    };

    threeD(root.current.querySelector('canvas'), 2)
      .catch((err) => {
        console.warn('3D globe unavailable, drawing the 2D globe for now:', err?.message || err);
        // A fresh canvas: a failed 3D attempt can leave a WebGL context on the old one.
        const old = root.current.querySelector('canvas');
        const fresh = old.cloneNode(false);
        old.replaceWith(fresh);
        return import('@/lib/globe2d').then((m) => boot(m, fresh)).then(() => {
          upgrade = setInterval(tryUpgrade, 5000);
          document.addEventListener('visibilitychange', onVisible);
        });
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
      stopUpgrades();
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
