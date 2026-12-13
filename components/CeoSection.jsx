'use client';

// "Meet our CEO": the portrait tilts towards the pointer under a turning light ring, floating milestones
// orbit it, and the text rises in on scroll. Everything is CSS-driven once `is-in` is set.
import { useEffect, useRef } from 'react';

const QUOTE = 'World-class software does not have to come from a big city or a big company.';
const NAME = ['Eswaran', 'Arumugam'];
const MILESTONES = [
  ['2011', 'First software job, Chennai'],
  ['2019', 'Yaa Creations begins'],
  ['25+', 'people on the team'],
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
    const move = (e) => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      card.style.setProperty('--rx', `${(-y * 12).toFixed(2)}deg`);
      card.style.setProperty('--ry', `${(x * 14).toFixed(2)}deg`);
      card.style.setProperty('--mx', `${((x + 0.5) * 100).toFixed(1)}%`);
      card.style.setProperty('--my', `${((y + 0.5) * 100).toFixed(1)}%`);
    };
    const leave = () => ['--rx', '--ry'].forEach((p) => card.style.setProperty(p, '0deg'));
    card.addEventListener('pointermove', move);
    card.addEventListener('pointerleave', leave);
    return () => {
      seen.disconnect();
      card.removeEventListener('pointermove', move);
      card.removeEventListener('pointerleave', leave);
    };
  }, []);

  return (
    <section ref={root} className="section ceo" aria-labelledby="ceo-title">
      <i className="ceo-blob b1" aria-hidden="true" />
      <i className="ceo-blob b2" aria-hidden="true" />
      <div className="wrap split">
        <div className="ceo-stage">
          <div ref={photo} className="ceo-photo">
            <i className="ceo-ring" aria-hidden="true" />
            <figure className="portrait">
              <img src="/eswaran.jpg" alt="Eswaran Arumugam, Co-Founder and CEO" width="400" height="400" loading="lazy" />
              <i className="ceo-shine" aria-hidden="true" />
            </figure>
            <i className="ceo-orbit" aria-hidden="true"><b /></i>
            <ul className="ceo-chips" aria-label="Milestones">
              {MILESTONES.map(([big, small], n) => (
                <li key={big} className={`chip-${n + 1}`}><strong className="mono">{big}</strong><span>{small}</span></li>
              ))}
            </ul>
          </div>
        </div>

        <div className="prose ceo-text">
          <p className="eyebrow">Meet our CEO</p>
          <h2 id="ceo-title" className="ceo-name">
            {NAME.map((word, i) => (
              <span key={word} className="line"><span style={{ '--i': i }}>{word}{i < NAME.length - 1 ? ' ' : ''}</span></span>
            ))}
          </h2>
          <p className="role ceo-role">Co-Founder and CEO</p>
          <p className="ceo-p" style={{ '--i': 0 }}>Eswaran comes from Pallipatti, a village in Namakkal district. He studied at a government school, went on to complete a B.Sc and MCA, and joined a Chennai software startup in 2011 on a salary of Rs 3,500. Over nine years he grew from Junior Software Developer to Technical Lead.</p>
          <p className="ceo-p" style={{ '--i': 1 }}>He started Yaa Creations with Rs 1 lakh from his brother and two laptops. Lockdowns, debt and an unpaid client nearly ended it. His family stood by him, new projects arrived, and the team grew year after year.</p>
          <blockquote className="ceo-quote">
            <span className="ceo-mark" aria-hidden="true">“</span>
            <p>
              {QUOTE.split(' ').map((word, i) => <span key={i} style={{ '--w': i }}>{word} </span>)}
            </p>
            <footer>His belief</footer>
          </blockquote>
        </div>
      </div>
    </section>
  );
}
