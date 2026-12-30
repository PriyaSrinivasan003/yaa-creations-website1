// The tools we build with, grouped by layer of a product: each row says what the layer is for and lists its technologies.
const LAYERS = [
  { id: 'backend', name: 'Backend', text: 'APIs, business logic and the integrations that tie a product together.', tools: [['nodejs', 'Node.js'], ['dotnet', '.NET'], ['csharp', 'C#'], ['python', 'Python'], ['java', 'Java'], ['php', 'PHP']] },
  { id: 'web', name: 'Web', text: 'Fast, responsive web apps and dashboards.', tools: [['react', 'React'], ['nextjs', 'Next.js'], ['angular', 'Angular']] },
  { id: 'mobile', name: 'Mobile', text: 'Android and iOS apps from one codebase.', tools: [['react-native', 'React Native'], ['flutter', 'Flutter']] },
  { id: 'data', name: 'Databases', text: 'Dependable storage for records, reports and search.', tools: [['mysql', 'MySQL'], ['postgresql', 'PostgreSQL'], ['mongodb', 'MongoDB']] },
  { id: 'cloud', name: 'Cloud', text: 'Hosting, scaling and backups on the major platforms.', tools: [['aws', 'AWS'], ['azure', 'Azure'], ['google-cloud', 'Google Cloud']] },
];

const COUNT = LAYERS.reduce((n, l) => n + l.tools.length, 0);

export default function TechStack() {
  return (
    <div className="stack">
      <p className="stack-sum">
        <span><b className="mono">{COUNT}</b> technologies</span>
        <span><b className="mono">{LAYERS.length}</b> layers</span>
        <span>One team, end to end</span>
      </p>
      <ul className="stack-board">
        {LAYERS.map((l) => (
          <li key={l.id} className="stack-card">
            <div>
              <h3>{l.name}</h3>
              <p>{l.text}</p>
            </div>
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
