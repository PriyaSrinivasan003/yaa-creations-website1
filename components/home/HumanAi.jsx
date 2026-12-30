'use client';

// Home: a robot and a person drawn in dots. Scrolling through the section builds the scene step by step.
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { prefersReduced } from '@/lib/motion';

const STEPS = [
  { at: 0, title: 'It starts as scattered data.', text: 'Records, requests and everyday work, spread across a business.' },
  { at: 0.13, title: 'We shape it into intelligence.', text: 'AI models and software, designed and built by our team in Rasipuram.' },
  { at: 0.5, title: 'Built around the people who use it.', text: 'Doctors, HR teams, players and students use our products every day.' },
  { at: 0.76, title: 'People and AI, working face to face.', text: 'That is the kind of software we build.' },
];

export default function HumanAi() {
  const root = useRef(null);
  const canvas = useRef(null);
  const [step, setStep] = useState(0);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const still = prefersReduced();
    if (still) setStep(STEPS.length - 1);
    let p = 0;
    let stop;
    let gone = false;

    const measure = () => {
      const r = root.current.getBoundingClientRect();
      const span = r.height - innerHeight;
      p = span > 0 ? Math.min(Math.max(-r.top / span, 0), 1) : 1;
      root.current.style.setProperty('--p', p.toFixed(4));
      let now = 0;
      STEPS.forEach((s, i) => { if (p >= s.at) now = i; });
      setStep(now);
    };
    if (!still) {
      measure();
      addEventListener('scroll', measure, { passive: true });
      addEventListener('resize', measure);
    }

    // three.js loads only when the section is near the screen
    const near = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      near.disconnect();
      import('@/lib/duo')
        .then(({ mountDuo }) => mountDuo(canvas.current, { progress: () => p, still, alive: () => !gone }))
        .then((cleanup) => {
          if (!cleanup) return setFailed(true);
          if (gone) cleanup(); else stop = cleanup;
        })
        .catch(() => setFailed(true));
    }, { rootMargin: '600px 0px' });
    near.observe(root.current);

    return () => {
      gone = true;
      near.disconnect();
      removeEventListener('scroll', measure);
      removeEventListener('resize', measure);
      stop?.();
    };
  }, []);

  return (
    <section ref={root} className={`h-duo night${failed ? ' is-flat' : ''}`} aria-labelledby="duo-title">
      <div className="duo-pin">
        <canvas ref={canvas} className="duo-canvas" aria-hidden="true" />
        <div className="wrap duo-copy">
          <header>
            <p className="eyebrow">Human + AI</p>
            <h2 id="duo-title">Technology that works <span>with people.</span></h2>
          </header>
          <div className="duo-foot">
            <ol className="duo-steps">
              {STEPS.map((s, i) => (
                <li key={s.title} className={i === step ? 'is-on' : ''}>
                  <span className="mono" aria-hidden="true">0{i + 1}</span>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </li>
              ))}
            </ol>
            <Link className="btn btn-solid" href="/services">See what we build</Link>
          </div>
        </div>
        <i className="duo-bar" aria-hidden="true" />
      </div>
    </section>
  );
}
