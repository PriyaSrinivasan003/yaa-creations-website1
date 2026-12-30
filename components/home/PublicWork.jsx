// Public sector work: two case-study cards, a Tamil Nadu city corporation and a government hospital.
// The screens are drawn in code (illustrative, hidden from screen readers), not official material.
// Each card names its client with the Tamil Nadu state seal (public/gov/, see SOURCE.txt there).

// Line icons on a 24 by 24 grid.
const PATHS = {
  check: <path d="M5 12.5l4.5 4.5L19 7.5" />,
  pin: <><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></>,
  survey: <><path d="M9 3.5h6v3H9zM9 5H5.5v15.5h13V5H15" /><path d="M9 11h6M9 14.5h6M9 18h3.5" /></>,
  chart: <path d="M5 20V11M12 20V4M19 20v-6M3 20.5h18" />,
  cap: <><path d="M2.5 9.5L12 5l9.5 4.5L12 14z" /><path d="M6.5 11.6V16c0 1.2 2.5 2.5 5.5 2.5s5.5-1.3 5.5-2.5v-4.4M21.5 9.5V15" /></>,
  bulb: <path d="M12 3a6 6 0 0 0-3.5 10.9V16h7v-2.1A6 6 0 0 0 12 3zM9.5 19h5M10.5 21.5h3" />,
  flag: <path d="M5 21V4M5 4.5h12l-2.2 3.5L17 11.5H5" />,
  pass: <><rect x="3" y="5" width="18" height="14" rx="1.5" /><circle cx="8.5" cy="10.5" r="2" /><path d="M5.5 15.5c.6-1.4 1.7-2 3-2s2.4.6 3 2M14.5 10h4M14.5 13.5h4" /></>,
  clock: <><circle cx="12" cy="12" r="8.5" /><path d="M12 7.5V12l3 2" /></>,
  shield: <><path d="M12 3l7.5 3v5.5c0 4.6-3.2 8-7.5 9.5-4.3-1.5-7.5-4.9-7.5-9.5V6z" /><path d="M8.8 12.2l2.3 2.3 4.2-4.6" /></>,
  user: <><circle cx="12" cy="8.5" r="3.5" /><path d="M5 20c.8-3.6 3.5-5.5 7-5.5s6.2 1.9 7 5.5" /></>,
  enter: <path d="M13 4h6v16h-6M4 12h10M10.5 8.5L14 12l-3.5 3.5" />,
  leave: <path d="M11 4H5v16h6M10 12h10M16.5 8.5L20 12l-3.5 3.5" />,
  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
};
const Icon = ({ name }) => <svg className="ic" viewBox="0 0 24 24" aria-hidden="true">{PATHS[name]}</svg>;

const QR = 'M0 0h7v7H0zM2 2v3h3V2zM14 0h7v7h-7zM16 2v3h3V2zM0 14h7v7H0zM2 16v3h3v-3zM9 1h2v3H9zM12 3h1v4h-1zM8 6h3v2H8zM1 9h3v2H1zM5 8h2v4H5zM9 9h4v2H9zM15 9h2v3h-2zM19 8h2v4h-2zM8 12h2v3H8zM11 13h4v2h-4zM17 13h3v2h-3zM9 17h2v4H9zM13 16h2v3h-2zM16 18h5v2h-5zM18 16h3v1h-3z';

function SurveyScreen() {
  return (
    <div className="gov-visual" aria-hidden="true">
      <div className="gv-window gv-form">
        <p className="gv-bar"><span className="gv-app"><Icon name="survey" /></span><b>Student survey</b><em>2 of 4</em></p>
        <p className="gv-steps"><i className="on" /><i className="on" /><i /><i /></p>
        <div className="gv-pills"><b>Class 10</b><b className="off">Class 12</b></div>
        <p className="gv-q">What support would help you most?</p>
        <p className="gv-opt on"><i><Icon name="check" /></i>Learning support</p>
        <p className="gv-opt on"><i><Icon name="check" /></i>Career guidance</p>
        <p className="gv-opt"><i />Higher studies</p>
        <p className="gv-submit">Next <Icon name="arrow" /></p>
      </div>
      <div className="gv-window gv-chart">
        <p className="gv-label"><Icon name="chart" />Responses by need</p>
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
        <p className="gv-pass-head"><span><Icon name="shield" />Attendant pass</span><b>Valid today</b></p>
        <div className="gv-pass-body">
          <i className="gv-avatar"><Icon name="user" /></i>
          <div className="gv-lines"><i /><i /><i /></div>
        </div>
        <div className="gv-qr">
          <svg viewBox="0 0 21 21"><path d={QR} fillRule="evenodd" /></svg>
          <i className="gv-scan" />
        </div>
        <p className="gv-pass-foot">Scan at the gate</p>
      </div>
      <div className="gv-window gv-log">
        <p className="gv-label"><Icon name="clock" />Gate log</p>
        <ul>
          <li className="in"><Icon name="enter" /><span>Entry recorded</span><time>10:42</time></li>
          <li><Icon name="leave" /><span>Exit recorded</span><time>12:05</time></li>
          <li className="in"><Icon name="enter" /><span>Entry recorded</span><time>16:30</time></li>
        </ul>
      </div>
    </div>
  );
}

const WORK = [
  {
    sector: 'Urban local body', place: 'Tiruppur', Screen: SurveyScreen, icon: 'survey',
    name: 'Tiruppur Municipal Corporation', product: 'Student survey system',
    text: 'A survey system for Class 10 and 12 students in government schools, capturing learning difficulties and plans after school.',
    points: [['cap', 'Built for Class 10 and 12 students'], ['bulb', 'Learning difficulties captured per student'], ['flag', 'Plans after school recorded for follow-up']],
  },
  {
    sector: 'Government hospital', place: 'Salem', Screen: PassScreen, icon: 'pass',
    name: 'Salem Medical College Hospital', product: 'Attendant QR identity system',
    text: 'QR identity cards for patient attendants, recording who enters and when, to improve hospital security.',
    points: [['pass', 'QR identity card for every attendant'], ['clock', 'Each entry and exit recorded with the time'], ['shield', 'Stronger security across the hospital']],
  },
];

/** The two case-study cards; also used on the About page. */
export function GovCards() {
  return (
    <div className="gov-grid">
      {WORK.map(({ sector, place, Screen, icon, name, product, text, points }) => (
        <article key={name} className="gov-card">
          <Screen />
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
