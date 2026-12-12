// Home products: two full-screen chapters whose device screens follow the scroll, then three more.
// The screens are illustrative interfaces, not real screenshots; they carry no real data.
import Link from 'next/link';

const Check = () => (
  <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8.5l3.2 3.2L13 4.8" /></svg>
);

const NAV = ['Attendance', 'People', 'Payroll'];
const Side = ({ on }) => (
  <aside>
    <b>YaaConnect</b>
    {NAV.map((item) => <span key={item} className={item === on ? 'on' : undefined}>{item}</span>)}
  </aside>
);

function Laptop() {
  return (
    <div className="laptop" role="img" aria-label="Illustrative YaaConnect screens: attendance check-in, onboarding with HR Copilot, and payroll">
      <div className="screens">
        <div className="screen is-active app">
          <Side on="Attendance" />
          <div className="app-main">
            <h5>Check in</h5>
            <div className="app-two">
              <div className="app-card face">
                <div className="face-ring"><i /><u /></div>
                <p className="ok"><Check />Liveness confirmed</p>
              </div>
              <div className="app-card fence">
                <svg viewBox="0 0 160 110" aria-hidden="true">
                  <path className="road" d="M-5 78C40 70 62 30 105 36S150 20 170 8M40 -5C52 40 100 74 112 115" />
                  <circle className="ring" cx="86" cy="52" r="34" />
                  <circle className="me" cx="86" cy="52" r="6" />
                </svg>
                <p className="ok"><Check />Inside the office fence</p>
              </div>
            </div>
          </div>
        </div>
        <div className="screen app">
          <Side on="People" />
          <div className="app-main">
            <h5>New joiner</h5>
            <div className="app-two">
              <ul className="app-card todo">
                <li className="done"><Check />Offer accepted</li>
                <li className="done"><Check />Documents received</li>
                <li><i />Laptop assigned</li>
                <li><i />First-day plan</li>
              </ul>
              <div className="app-card chat-ui">
                <b>HR Copilot</b>
                <p className="me">How do I apply for leave?</p>
                <p>Open Leave, choose your dates and send the request to your manager.</p>
              </div>
            </div>
          </div>
        </div>
        <div className="screen app">
          <Side on="Payroll" />
          <div className="app-main">
            <h5>Payroll run</h5>
            <ol className="app-flow">
              <li><b>Attendance</b><span>Days and hours</span></li>
              <li><b>Payroll</b><span>Calculated from them</span></li>
              <li><b>Payslips</b><span>Ready to share</span></li>
            </ol>
            <div className="app-card rows">
              {['Employee A', 'Employee B', 'Employee C'].map((name) => (
                <p key={name}><span>{name}</span><em>Attendance linked</em><Check /></p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Phone() {
  return (
    <div className="phone" role="img" aria-label="Illustrative DocMotez screens: appointments, patient record, and video consultation">
      <div className="screens">
        <div className="screen is-active app">
          <div className="app-main">
            <h5>Appointments</h5>
            {[['10:00', 'Patient A'], ['10:30', 'Patient B'], ['11:00', 'Patient C'], ['11:30', 'Patient D']].map(([time, who], i) => (
              <p key={time} className={i === 1 ? 'slot-row on' : 'slot-row'}><span className="mono">{time}</span>{who}</p>
            ))}
            <p className="toast"><Check />Reminder sent to Patient B</p>
          </div>
        </div>
        <div className="screen app">
          <div className="app-main">
            <h5>Patient record</h5>
            <div className="who"><i /><span><b>Patient B</b>Follow-up visit</span></div>
            {[['History', 'Visits and notes'], ['Pharmacy', 'Medicines issued'], ['Billing', 'Invoices and payments']].map(([name, text]) => (
              <p key={name} className="app-card line-item"><b>{name}</b><span>{text}</span></p>
            ))}
          </div>
        </div>
        <div className="screen app">
          <div className="app-main">
            <h5>Video consultation</h5>
            <div className="video"><i /><u /></div>
            <div className="app-card script">
              <b>E-prescription</b>
              <span /><span /><span />
              <em>Share with patient</em>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const SHOWS = [
  {
    id: 'yaaconnect', tone: 'dark', name: 'YaaConnect', kind: 'HR software', Device: Laptop,
    href: 'https://yaaconnect.com/', page: '/products#yaaconnect',
    intro: 'An HR system for startups, small businesses and enterprises, with attendance, payroll and an HR Copilot.',
    chapters: [
      ['Attendance you can trust', 'Face liveness and geo-fenced check-in, for startups, small businesses and enterprises.'],
      ['From hiring to day one', 'Recruitment and onboarding, then leave, performance and compliance, with an HR Copilot.'],
      ['Payroll from the same records', 'Payroll is linked to attendance.'],
    ],
  },
  {
    id: 'docmotez', tone: 'paper', name: 'DocMotez', kind: 'Clinic software', Device: Phone,
    href: 'https://www.docmotez.com/', page: '/products#docmotez',
    intro: 'A digital healthcare platform that connects patients, doctors and pharmacies.',
    chapters: [
      ['Appointments that remind', 'Patients, doctors and pharmacies connected, with AI-assisted scheduling and reminders.'],
      ['One record for each patient', 'Patient records, pharmacy management and billing in one place.'],
      ['Consult by video', 'Video consultations and e-prescriptions, with Android and iOS apps for doctors and patients.'],
    ],
  },
];

const MORE = [
  {
    page: '/products#docdentq', site: 'https://play.google.com/store/apps/details?id=com.docdentq', kind: 'Dental', name: 'Doc DentQ', line: 'A clinic management app for dentists, receptionists, nurses and pharmacists.', site_label: 'View on Google Play',
    art: <path d="M24 22c8-8 18-2 24-2s16-6 24 2c9 9 4 22 0 32-4 9-4 26-12 26-6 0-5-18-12-18s-6 18-12 18c-8 0-8-17-12-26-4-10-9-23 0-32z" />,
  },
  {
    page: '/products#turfylock', site: 'https://turfylock.com/', kind: 'Sports', name: 'TurfyLock', line: 'Find a sports turf, see live slots and book instantly. Free for venue partners.',
    art: <path d="M8 18h80v60H8zM48 18v60M48 34a14 14 0 1 0 0 28 14 14 0 1 0 0-28M8 32h14v32H8M88 32H74v32h14" />,
  },
  {
    page: '/products#aarudam', site: 'https://aarudamai.com/', kind: 'Lifestyle', name: 'Aarudam AI', line: 'Personalised astrology and numerology guidance, with birth charts and daily insights.',
    art: <path d="M48 8a40 40 0 1 0 0 80 40 40 0 1 0 0-80M48 22a26 26 0 1 0 0 52 26 26 0 1 0 0-52M48 8v14M48 74v14M8 48h14M74 48h14M20 20l10 10M66 66l10 10M76 20L66 30M30 66L20 76M48 36l4 8 8 4-8 4-4 8-4-8-8-4 8-4z" />,
  },
];

export default function Products() {
  return (
    <section className="h-products" aria-labelledby="products-title">
      <header className="wrap h-head">
        <h2 id="products-title">Five products of our own. <span>Made for clinics, HR teams, turfs and everyday life.</span></h2>
      </header>

      {SHOWS.map(({ id, tone, name, kind, Device, href, page, intro, chapters }) => (
        <article key={id} className={`show show-${tone}`} aria-labelledby={`show-${id}`}>
          <div className="show-pin">
            <div className="wrap show-grid">
              <div className="show-text">
                <h3 id={`show-${id}`}>{name}</h3>
                <p className="show-kind">{kind}</p>
                <p className="show-intro">{intro}</p>
                <ol className="chapters">
                  {chapters.map(([title, text], i) => (
                    <li key={title} className={i ? 'chapter' : 'chapter is-active'}>
                      <button type="button">{title}</button>
                      <div><p>{text}</p></div>
                    </li>
                  ))}
                </ol>
                <div className="show-links">
                  <a className="h-link" href={href} target="_blank" rel="noopener">Visit website <span aria-hidden="true">→</span><span className="sr-only"> of {name} (opens in a new tab)</span></a>
                  <Link className="h-link" href={page}>Product page <span aria-hidden="true">→</span><span className="sr-only"> for {name}</span></Link>
                </div>
              </div>
              <div className="show-device">
                <Device />
                <p><span className="ph">Illustrative interface</span></p>
              </div>
            </div>
          </div>
        </article>
      ))}

      <div className="wrap h-more">
        {MORE.map((m) => (
          <article key={m.name} className="h-card">
            <svg viewBox="0 0 96 96" aria-hidden="true">{m.art}</svg>
            <span className="h-label">{m.kind}</span>
            <h3>{m.name}</h3>
            <p>{m.line}</p>
            <div className="show-links">
              <a className="h-link" href={m.site} target="_blank" rel="noopener">{m.site_label || 'Visit website'} <span aria-hidden="true">→</span><span className="sr-only"> for {m.name} (opens in a new tab)</span></a>
              <Link className="h-link" href={m.page}>Product page <span aria-hidden="true">→</span><span className="sr-only"> for {m.name}</span></Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
