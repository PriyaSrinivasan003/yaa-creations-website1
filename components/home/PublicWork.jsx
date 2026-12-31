// Public sector work: two case-study cards, a Tamil Nadu city corporation and a government hospital.
// Each card names its client with the Tamil Nadu state seal (public/gov/, see SOURCE.txt there).

// Line icons on a 24 by 24 grid.
const PATHS = {
  pin: <><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></>,
  survey: <><path d="M9 3.5h6v3H9zM9 5H5.5v15.5h13V5H15" /><path d="M9 11h6M9 14.5h6M9 18h3.5" /></>,
  cap: <><path d="M2.5 9.5L12 5l9.5 4.5L12 14z" /><path d="M6.5 11.6V16c0 1.2 2.5 2.5 5.5 2.5s5.5-1.3 5.5-2.5v-4.4M21.5 9.5V15" /></>,
  bulb: <path d="M12 3a6 6 0 0 0-3.5 10.9V16h7v-2.1A6 6 0 0 0 12 3zM9.5 19h5M10.5 21.5h3" />,
  flag: <path d="M5 21V4M5 4.5h12l-2.2 3.5L17 11.5H5" />,
  pass: <><rect x="3" y="5" width="18" height="14" rx="1.5" /><circle cx="8.5" cy="10.5" r="2" /><path d="M5.5 15.5c.6-1.4 1.7-2 3-2s2.4.6 3 2M14.5 10h4M14.5 13.5h4" /></>,
  clock: <><circle cx="12" cy="12" r="8.5" /><path d="M12 7.5V12l3 2" /></>,
  shield: <><path d="M12 3l7.5 3v5.5c0 4.6-3.2 8-7.5 9.5-4.3-1.5-7.5-4.9-7.5-9.5V6z" /><path d="M8.8 12.2l2.3 2.3 4.2-4.6" /></>,
};
const Icon = ({ name }) => <svg className="ic" viewBox="0 0 24 24" aria-hidden="true">{PATHS[name]}</svg>;

const WORK = [
  {
    sector: 'Urban local body', place: 'Tiruppur', icon: 'survey',
    name: 'Tiruppur Municipal Corporation', product: 'Student survey system',
    text: 'A survey system for Class 10 and 12 students in government schools, capturing learning difficulties and plans after school.',
    points: [['cap', 'Built for Class 10 and 12 students'], ['bulb', 'Learning difficulties captured per student'], ['flag', 'Plans after school recorded for follow-up']],
  },
  {
    sector: 'Government hospital', place: 'Salem', icon: 'pass',
    name: 'Salem Medical College Hospital', product: 'Attendant QR identity system',
    text: 'QR identity cards for patient attendants, recording who enters and when, to improve hospital security.',
    points: [['pass', 'QR identity card for every attendant'], ['clock', 'Each entry and exit recorded with the time'], ['shield', 'Stronger security across the hospital']],
  },
];

/** The two case-study cards; also used on the About page. */
export function GovCards() {
  return (
    <div className="gov-grid">
      {WORK.map(({ sector, place, icon, name, product, text, points }) => (
        <article key={name} className="gov-card">
          <div className="gov-body">
            {/* The client: a Tamil Nadu government body, shown with the state seal (see public/gov/SOURCE.txt) */}
            <header className="gov-client">
              <img className="gov-seal" src="/gov/tamil-nadu-seal.webp" alt="Seal of the Government of Tamil Nadu" width="240" height="263" loading="lazy" decoding="async" />
              <div>
                <p className="gov-sector">Government of Tamil Nadu · {sector}</p>
                <h3>{name}</h3>
                <p className="gov-place"><Icon name="pin" />{place}, Tamil Nadu</p>
              </div>
            </header>
            <div className="gov-product">
              <span className="gov-tile"><Icon name={icon} /></span>
              <div>
                <b>{product}</b>
                <p>{text}</p>
              </div>
            </div>
            <ul className="gov-points">
              {points.map(([mark, point]) => <li key={point}><span className="gov-tile"><Icon name={mark} /></span>{point}</li>)}
            </ul>
          </div>
        </article>
      ))}
    </div>
  );
}

export default function PublicWork() {
  return (
    <section className="h-section h-public" aria-labelledby="public-title">
      <div className="wrap">
        <header className="h-head">
          <h2 id="public-title">Built for public service. <span>Digital systems for a Tamil Nadu city corporation and a government hospital.</span></h2>
        </header>
        <GovCards />
      </div>
    </section>
  );
}
