'use client';

// "Meet our CEO": a framed portrait with a slowly turning gradient edge that tilts towards the pointer,
// a name plate, the story, three milestones and the quote that guides the company.
// The text rises in once on scroll; everything after that is CSS, driven by the `is-in` class.
import { useEffect, useRef } from 'react';

const QUOTE = 'World-class software does not have to come from a big city or a big company.';
const NAME = ['Eswaran', 'Arumugam'];
const MILESTONES = [
  ['2011', 'First software job, Chennai'],
  ['2019', 'Founded Yaa Creations'],
  ['25+', 'People on the team today'],
];

export default function CeoSection() {
  const root = useRef(null);
  const photo = useRef(null);

  useEffect(() => {
    const el = root.current;
    const seen = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      el.classList.add('is-in');
      seen.disconnect();
    }, { threshold: 0.2 });
    seen.observe(el);

    // Tilt towards the pointer (mouse only, and not for people who prefer less motion).
    const card = photo.current;
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (calm || !fine) return () => seen.disconnect();
    const events = new AbortController();
    card.addEventListener('pointermove', (e) => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      card.style.setProperty('--rx', `${(-y * 8).toFixed(2)}deg`);
      card.style.setProperty('--ry', `${(x * 10).toFixed(2)}deg`);
      card.style.setProperty('--mx', `${((x + 0.5) * 100).toFixed(1)}%`);
      card.style.setProperty('--my', `${((y + 0.5) * 100).toFixed(1)}%`);
    }, { signal: events.signal });
    card.addEventListener('pointerleave', () => ['--rx', '--ry'].forEach((p) => card.style.setProperty(p, '0deg')), { signal: events.signal });
    return () => { seen.disconnect(); events.abort(); };
  }, []);

  return (
    <section ref={root} className="section ceo" aria-labelledby="ceo-title">
      <div className="wrap ceo-grid">
        <div className="ceo-stage">
          <div ref={photo} className="ceo-photo">
            <i className="ceo-frame" aria-hidden="true" />
            <figure className="portrait">
              <img src="/eswaran.jpg" alt="Eswaran Arumugam, Co-Founder and CEO" width="400" height="400" loading="lazy" decoding="async" />
              <i className="ceo-shine" aria-hidden="true" />
            </figure>
            <div className="ceo-plate" aria-hidden="true">
              <img src="/mark.svg" alt="" width="40" height="40" />
              <span><b>Yaa Creations</b><small>Rasipuram, since 2019</small></span>
            </div>
          </div>
        </div>

        <div className="ceo-text">
          <p className="eyebrow">Meet our CEO</p>
          <h2 id="ceo-title" className="ceo-name">
            {NAME.map((word, i) => (
              <span key={word} className="line"><span style={{ '--i': i }}>{word}{i < NAME.length - 1 ? ' ' : ''}</span></span>
            ))}
          </h2>
          <p className="ceo-role">Co-Founder and CEO</p>
          <p className="ceo-p" style={{ '--i': 0 }}>Eswaran comes from Pallipatti, a village in Namakkal district. He studied at a government school, went on to complete a B.Sc and MCA, and joined a Chennai software startup in 2011 on a salary of Rs 3,500. Over nine years he grew from Junior Software Developer to Technical Lead.</p>
          <p className="ceo-p" style={{ '--i': 1 }}>He started Yaa Creations with Rs 1 lakh from his brother and two laptops. Lockdowns, debt and an unpaid client nearly ended it. His family stood by him, new projects arrived, and the team grew year after year.</p>
          <dl className="ceo-stats">
            {MILESTONES.map(([big, small], i) => (
              <div key={big} style={{ '--i': i }}><dt>{small}</dt><dd className="mono">{big}</dd></div>
            ))}
          </dl>
          <blockquote className="ceo-quote">
            <span className="ceo-mark" aria-hidden="true">“</span>
            <p>
              {QUOTE.split(' ').map((word, i) => <span key={i} style={{ '--w': i }}>{word} </span>)}
            </p>
            <footer><b>Eswaran Arumugam</b> · Co-Founder and CEO</footer>
          </blockquote>
        </div>
      </div>
    </section>
  );
}
