'use client';

import { useState } from 'react';

const CLIENTS = ['Client logo 01', 'Client logo 02', 'Client logo 03', 'Client logo 04', 'Client logo 05', 'Client logo 06'];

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
            CLIENTS.map((name) => (
              <li key={`${copy}-${name}`} aria-hidden={copy ? true : undefined}>{name}</li>
            )),
          )}
        </ul>
      </div>
    </section>
  );
}
