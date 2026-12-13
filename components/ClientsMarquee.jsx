'use client';

import { useState } from 'react';

const CLIENTS = [
  ['Sathyabama Institute of Science and Technology', '/clients/sathyabama.png'],
  ['Bells n Rings Matrimony & Wedding Planners', '/clients/bells-n-rings.png'],
  ['Polyhills FR-PVC Insulated Wires & Cables', '/clients/polyhills.png'],
  ['Aavin: Pure, Fresh & Healthy', '/clients/aavin.png'],
];
// Few logos, so repeat them to fill wide screens; two halves keep the loop seamless.
const HALF = [...CLIENTS, ...CLIENTS, ...CLIENTS];

export default function ClientsMarquee() {
  const [paused, setPaused] = useState(false);

  return (
    <section className="clients" aria-labelledby="clients-title">
      <div className="wrap clients-head">
        <h2 id="clients-title" className="eyebrow">Our clients</h2>
        <button className="marquee-toggle" type="button" aria-pressed={paused} onClick={() => setPaused(!paused)}>
          {paused ? 'Play' : 'Pause'}
        </button>
      </div>
      <div className={paused ? 'marquee is-paused' : 'marquee'}>
        <ul className="marquee-track">
          {/* Two copies make the loop seamless; the second is hidden from screen readers. */}
          {[0, 1].flatMap((copy) =>
            HALF.map(([name, src], i) => (
              <li key={`${copy}-${i}`} aria-hidden={copy || i >= CLIENTS.length ? true : undefined}>
                <img src={src} alt={copy || i >= CLIENTS.length ? '' : name} loading="lazy" />
              </li>
            )),
          )}
        </ul>
      </div>
    </section>
  );
}
