'use client';

// Two rows of technology tiles drifting in opposite directions. A light follows the pointer across
// each tile, the logo tilts on hover, and the rows pause on hover, focus or with the button.
import { useState } from 'react';

const ROWS = [
  [['react', 'React'], ['angular', 'Angular'], ['dotnet', '.NET'], ['nodejs', 'Node.js'], ['react-native', 'React Native'], ['flutter', 'Flutter'], ['python', 'Python'], ['java', 'Java']],
  [['php', 'PHP'], ['csharp', 'C#'], ['mysql', 'MySQL'], ['postgresql', 'PostgreSQL'], ['mongodb', 'MongoDB'], ['aws', 'AWS'], ['azure', 'Azure'], ['google-cloud', 'Google Cloud']],
];

function glow(e) {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--x', `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty('--y', `${e.clientY - r.top}px`);
}

export default function TechStack() {
  const [paused, setPaused] = useState(false);

  return (
    <div className={paused ? 'techfx-wrap is-paused' : 'techfx-wrap'}>
      <div className="techfx">
      {ROWS.map((row, r) => (
        <div key={r} className={r ? 'techfx-row rev' : 'techfx-row'}>
          <ul className="techfx-track">
            {/* Two copies make the loop seamless; the second is hidden from screen readers. */}
            {[0, 1].flatMap((copy) =>
              [...row, ...row].map(([id, name], i) => (
                <li key={`${copy}-${i}`} aria-hidden={copy || i >= row.length ? true : undefined} onPointerMove={glow}>
                  <span className="chip"><img src={`/tech/${id}.svg`} alt="" width="48" height="48" loading="lazy" /></span>
                  <span className="name">{name}</span>
                </li>
              )),
            )}
          </ul>
        </div>
      ))}
      </div>
      <button className="marquee-toggle techfx-toggle" type="button" aria-pressed={paused} onClick={() => setPaused(!paused)}>
        {paused ? 'Play' : 'Pause'}
      </button>
    </div>
  );
}
