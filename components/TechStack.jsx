'use client';

// The tools we build with, grouped by layer of a product: each card says what the layer is for and
// lists its technologies. Cards rise in as they arrive; on hover the card lights up and its logos lift.
import { useEffect, useRef } from 'react';

const LAYERS = [
  { id: 'backend', name: 'Backend', text: 'APIs, business logic and the integrations that tie a product together.', tools: [['nodejs', 'Node.js'], ['dotnet', '.NET'], ['csharp', 'C#'], ['python', 'Python'], ['java', 'Java'], ['php', 'PHP']] },
  { id: 'web', name: 'Web', text: 'Fast, responsive web apps and dashboards.', tools: [['react', 'React'], ['nextjs', 'Next.js'], ['angular', 'Angular']] },
  { id: 'mobile', name: 'Mobile', text: 'Android and iOS apps from one codebase.', tools: [['react-native', 'React Native'], ['flutter', 'Flutter']] },
  { id: 'data', name: 'Databases', text: 'Dependable storage for records, reports and search.', tools: [['mysql', 'MySQL'], ['postgresql', 'PostgreSQL'], ['mongodb', 'MongoDB']] },
  { id: 'cloud', name: 'Cloud', text: 'Hosting, scaling and backups on the major platforms.', tools: [['aws', 'AWS'], ['azure', 'Azure'], ['google-cloud', 'Google Cloud']] },
];

const COUNT = LAYERS.reduce((n, l) => n + l.tools.length, 0);

export default function TechStack() {
  const board = useRef(null);

  useEffect(() => {
    const cards = board.current.querySelectorAll('.stack-card');
    const seen = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add('is-in');
      seen.unobserve(e.target);
    }), { threshold: 0.12, rootMargin: '0px 0px -5% 0px' });
    cards.forEach((c) => seen.observe(c));
    return () => seen.disconnect();
  }, []);

  return (
    <div className="stack">
      <p className="stack-sum">
        <span><b className="mono">{COUNT}</b> technologies</span>
        <span><b className="mono">{String(LAYERS.length).padStart(2, '0')}</b> layers</span>
        <span>One team, end to end</span>
      </p>
      <ul ref={board} className="stack-board">
        {LAYERS.map((l, i) => (
          <li key={l.id} className={`stack-card stack-${l.id}`} style={{ '--d': `${i * 0.08}s` }}>
            <div className="stack-top">
              <span className="mono">{String(i + 1).padStart(2, '0')}</span>
              <span className="mono">{l.tools.length} {l.tools.length === 1 ? 'tool' : 'tools'}</span>
            </div>
            <h3>{l.name}</h3>
            <p>{l.text}</p>
            <ul className="stack-tools">
              {l.tools.map(([id, name]) => (
                <li key={id}>
                  <span className="stack-logo"><img src={`/tech/${id}.svg`} alt="" width="40" height="40" loading="lazy" /></span>
                  {name}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </div>
  );
}
