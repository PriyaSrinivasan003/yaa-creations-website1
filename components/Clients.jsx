'use client';

// Client logos as premium tiles: each logo on a plate of its own colour, a light that follows the pointer,
// a gently tilting card, and a glowing border that turns around the edge on hover.
// The tiles rise in one after another the first time the section is seen.
// Add a client: put the logo in public/clients/ and add a row. `py` and `px` trim logos whose files have wide margins.
import { useEffect, useRef } from 'react';

const CLIENTS = [
  { name: 'Sathyabama Institute of Science and Technology', short: 'Sathyabama', type: 'Education', src: '/clients/sathyabama.png', width: 800, height: 206, bg: '#821237' },
  { name: 'Aavin', short: 'Aavin', type: 'Dairy', src: '/clients/aavin.png', width: 447, height: 447, bg: '#fff', py: '2%', px: '20%' },
  { name: 'Polyhills FR-PVC Insulated Wires & Cables', short: 'Polyhills', type: 'Manufacturing', src: '/clients/polyhills.png', width: 458, height: 116, bg: '#cd0001' },
  { name: 'Bells n Rings Matrimony & Wedding Planners', short: 'Bells n Rings', type: 'Matrimony & events', src: '/clients/bells-n-rings.png', width: 300, height: 283, bg: '#fff', py: '4%', px: '18%' },
];

export default function Clients() {
  const root = useRef(null);

  useEffect(() => {
    const el = root.current;
    const seen = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      el.classList.add('is-in');
      seen.disconnect();
    }, { threshold: 0.25 });
    seen.observe(el);

    // Pointer light and tilt: mouse only, and not for people who prefer less motion.
    const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!fine || calm) return () => seen.disconnect();
    const events = new AbortController();
    el.querySelectorAll('.client').forEach((card) => {
      card.addEventListener('pointermove', (e) => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width;
        const y = (e.clientY - r.top) / r.height;
        card.style.setProperty('--x', `${(x * 100).toFixed(1)}%`);
        card.style.setProperty('--y', `${(y * 100).toFixed(1)}%`);
        card.style.setProperty('--rx', `${((0.5 - y) * 8).toFixed(2)}deg`);
        card.style.setProperty('--ry', `${((x - 0.5) * 10).toFixed(2)}deg`);
      }, { signal: events.signal });
      card.addEventListener('pointerleave', () => {
        card.style.setProperty('--rx', '0deg');
        card.style.setProperty('--ry', '0deg');
      }, { signal: events.signal });
    });
    return () => { seen.disconnect(); events.abort(); };
  }, []);

  return (
    <section ref={root} className="clients" aria-labelledby="clients-title">
      <div className="wrap">
        <header className="clients-head">
          <p className="clients-kicker">Trusted by</p>
          <h2 id="clients-title">Organisations that build with us.</h2>
        </header>
        <ul className="client-grid">
          {CLIENTS.map((c, i) => (
            <li key={c.src} className="client" style={{ '--d': `${i * 0.1}s` }}>
              <div className="client-card">
                <div className="client-plate" style={{ '--tile': c.bg, '--py': c.py, '--px': c.px }}>
                  <img src={c.src} width={c.width} height={c.height} alt={c.name} loading="lazy" decoding="async" />
                </div>
                <p className="client-meta"><b>{c.short}</b><span>{c.type}</span></p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
