'use client';

// "Meet the CEO": an editorial page on crumpled paper. Big serif capitals with a brush-script word over them,
// a taped photo, a justified story and the quote that guides the company.
// Everything rises in once on scroll (the `is-in` class); after that it is CSS only.
import { useEffect, useRef } from 'react';

const QUOTE = 'World-class software does not have to come from a big city or a big company.';
const FACTS = [['2011', 'First software job'], ['2019', 'Yaa Creations begins'], ['25+', 'People on the team']];

const Letters = ({ text, start = 0 }) => text.split('').map((ch, i) => (
  <span key={i} className="fp-ch" style={{ '--i': start + i }}>{ch === ' ' ? ' ' : ch}</span>
));

export default function CeoSection() {
  const root = useRef(null);
  const photo = useRef(null);

  useEffect(() => {
    const el = root.current;
    const seen = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      el.classList.add('is-in');
      seen.disconnect();
    }, { threshold: 0.25 });
    seen.observe(el);

    // A light tilt towards the pointer (mouse only, and not for people who prefer less motion).
    const card = photo.current;
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (calm || !fine) return () => seen.disconnect();
    const events = new AbortController();
    card.addEventListener('pointermove', (e) => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      card.style.setProperty('--rx', `${(-y * 6).toFixed(2)}deg`);
      card.style.setProperty('--ry', `${(x * 8).toFixed(2)}deg`);
    }, { signal: events.signal });
    card.addEventListener('pointerleave', () => ['--rx', '--ry'].forEach((p) => card.style.setProperty(p, '0deg')), { signal: events.signal });
    return () => { seen.disconnect(); events.abort(); };
  }, []);

  return (
    <section ref={root} className="fp" aria-labelledby="ceo-title">
      <div className="fp-paper" aria-hidden="true" />
      <div className="wrap fp-wrap">
        <h2 id="ceo-title" className="fp-head" aria-label="Meet the CEO">
          <span className="fp-meet" aria-hidden="true"><Letters text="MEET THE" /></span>
          <span className="fp-script" aria-hidden="true"><span>CEO</span></span>
        </h2>

        <div className="fp-body">
          <div ref={photo} className="fp-photo">
            <figure>
              <img src="/eswaran.jpg" alt="Eswaran Arumugam, Co-Founder and CEO" width="400" height="500" loading="lazy" decoding="async" />
            </figure>
            <i className="tape t1" aria-hidden="true" />
            <i className="tape t2" aria-hidden="true" />
          </div>

          <div className="fp-text">
            <h3 className="fp-name">Eswaran Arumugam<svg viewBox="0 0 300 12" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M2 8C60 2 120 11 180 5S270 4 298 7" /></svg></h3>
            <p className="fp-p">Eswaran comes from Pallipatti, a village in Namakkal district. He studied at a government school, went on to complete a B.Sc and MCA, and joined a Chennai software startup in 2011 on a salary of Rs 3,500. Over nine years he grew from Junior Software Developer to Technical Lead.</p>
            <p className="fp-p">He started Yaa Creations with Rs 1 lakh from his brother and two laptops. Lockdowns, debt and an unpaid client nearly ended it. His family stood by him, new projects arrived, and the team grew year after year.</p>
            <p className="fp-role"><span>Co-Founder and CEO</span><span>Yaa Creations</span></p>
            <ul className="fp-facts" aria-label="Milestones">
              {FACTS.map(([big, small], i) => (
                <li key={big} style={{ '--i': i }}><b>{big}</b><span>{small}</span></li>
              ))}
            </ul>
          </div>
        </div>

        <blockquote className="fp-quote">
          <span className="fp-mark" aria-hidden="true">“</span>
          <p>{QUOTE.split(' ').map((w, i) => <span key={i} style={{ '--w': i }}>{w} </span>)}</p>
          <footer>His belief</footer>
        </blockquote>
      </div>
    </section>
  );
}
