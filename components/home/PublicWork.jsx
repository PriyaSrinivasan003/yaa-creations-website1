// Public sector work: two case-study cards, a Tamil Nadu city corporation and a government hospital.
// The pictures are drawn in code (illustrative screens, hidden from screen readers), not official material.

const Check = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
);
const Pin = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></svg>
);
const Civic = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9.5L12 4l9 5.5M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 20.5h18" /></svg>
);
const Health = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="4" /><path d="M12 8v8M8 12h8" /></svg>
);

const QR = 'M0 0h7v7H0zM2 2v3h3V2zM14 0h7v7h-7zM16 2v3h3V2zM0 14h7v7H0zM2 16v3h3v-3zM9 1h2v3H9zM12 3h1v4h-1zM8 6h3v2H8zM1 9h3v2H1zM5 8h2v4H5zM9 9h4v2H9zM15 9h2v3h-2zM19 8h2v4h-2zM8 12h2v3H8zM11 13h4v2h-4zM17 13h3v2h-3zM9 17h2v4H9zM13 16h2v3h-2zM16 18h5v2h-5zM18 16h3v1h-3z';

function SurveyScreen() {
  return (
    <div className="gov-visual" aria-hidden="true">
      <div className="gv-window gv-form">
        <p className="gv-bar"><i /><i /><i /><span>Student survey</span></p>
        <div className="gv-pills"><b>Class 10</b><b className="off">Class 12</b></div>
        <p className="gv-q">What support would help you most?</p>
        <p className="gv-opt on"><i />Learning support</p>
        <p className="gv-opt on"><i />Career guidance</p>
        <p className="gv-opt"><i />Higher studies</p>
        <p className="gv-submit">Submit</p>
      </div>
      <div className="gv-window gv-chart">
        <p className="gv-label">Responses by need</p>
        <ul>
          <li style={{ '--v': '82%' }}><span>Learning</span><i /></li>
          <li style={{ '--v': '64%' }}><span>Career</span><i /></li>
          <li style={{ '--v': '48%' }}><span>Studies</span><i /></li>
        </ul>
      </div>
    </div>
  );
}

function PassScreen() {
  return (
    <div className="gov-visual" aria-hidden="true">
      <div className="gv-window gv-pass">
        <p className="gv-pass-head"><span>Attendant pass</span><b>Valid today</b></p>
        <div className="gv-pass-body">
          <i className="gv-avatar" />
          <div className="gv-lines"><i /><i /><i /></div>
        </div>
        <div className="gv-qr">
          <svg viewBox="0 0 21 21"><path d={QR} fillRule="evenodd" /></svg>
          <i className="gv-scan" />
        </div>
      </div>
      <div className="gv-window gv-log">
        <p className="gv-label">Gate log</p>
        <ul>
          <li><i className="in" /><span>Entry recorded</span><time>10:42</time></li>
          <li><i /><span>Exit recorded</span><time>12:05</time></li>
          <li><i className="in" /><span>Entry recorded</span><time>16:30</time></li>
        </ul>
      </div>
    </div>
  );
}

const WORK = [
  {
    tone: 'civic', Icon: Civic, sector: 'Tamil Nadu · Urban local body', place: 'Tiruppur', Screen: SurveyScreen,
    name: 'Tiruppur Municipal Corporation', product: 'Student survey system',
    text: 'A survey system for Class 10 and 12 students in government schools, capturing learning difficulties and plans after school.',
    points: ['Built for Class 10 and 12 students', 'Learning difficulties captured per student', 'Plans after school recorded for follow-up'],
  },
  {
    tone: 'health', Icon: Health, sector: 'Tamil Nadu · Government hospital', place: 'Salem', Screen: PassScreen,
    name: 'Salem Medical College Hospital', product: 'Attendant QR identity system',
    text: 'QR identity cards for patient attendants, recording who enters and when, to improve hospital security.',
    points: ['QR identity card for every attendant', 'Each entry and exit recorded with the time', 'Stronger security across the hospital'],
  },
];

/** The two case-study cards; also used on the About page. */
export function GovCards() {
  return (
    <div className="gov-grid">
      {WORK.map(({ tone, Icon, sector, place, Screen, name, product, text, points }) => (
        <article key={name} className={`gov-card gov-${tone}`}>
          <Screen />
          <div className="gov-body">
            <div className="gov-tags">
              <span className="gov-badge"><Icon />{sector}</span>
              <span className="gov-place"><Pin />{place}</span>
            </div>
            <h3>{name}</h3>
            <p className="gov-product">{product}</p>
            <p className="gov-text">{text}</p>
            <ul className="gov-points">
              {points.map((pt) => <li key={pt}><Check />{pt}</li>)}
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
