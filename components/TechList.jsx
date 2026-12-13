// The technology stack, shared by the Services and Careers pages.
// Logos in public/tech/ are from Devicon (MIT, see public/tech/LICENSE); each mark belongs to its owner.
const TECH = [
  ['react', 'React'],
  ['angular', 'Angular'],
  ['dotnet', '.NET'],
  ['nodejs', 'Node.js'],
  ['react', 'React Native'],
  ['flutter', 'Flutter'],
  ['python', 'Python'],
  ['java', 'Java'],
  ['php', 'PHP'],
  ['csharp', 'C#'],
  ['mysql', 'MySQL'],
  ['postgresql', 'PostgreSQL'],
  ['mongodb', 'MongoDB'],
  ['aws', 'AWS'],
  ['azure', 'Azure'],
  ['googlecloud', 'Google Cloud'],
];

export default function TechList() {
  return (
    <ul className="tech">
      {TECH.map(([icon, name]) => (
        <li key={name}>
          <i><img src={`/tech/${icon}.svg`} alt="" width="22" height="22" loading="lazy" /></i>
          {name}
        </li>
      ))}
    </ul>
  );
}
