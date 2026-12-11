// Home products: two full-screen chapters that follow the scroll, then three more.
// The DocMotez screens are illustrative interfaces, not real screenshots; they carry no real data.
import Link from 'next/link';

const Check = () => (
  <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8.5l3.2 3.2L13 4.8" /></svg>
);

// A real picture of the product. The view leans towards the device that matches each chapter.
const Devices = () => (
  <img className="yc-shot" src="/products/yaaconnect.png" width="953" height="784" loading="lazy"
    alt="YaaConnect on a phone, a laptop and a tablet, showing the dashboard, salary slips and attendance reports" />
);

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
    id: 'yaaconnect', tone: 'dark', name: 'YaaConnect', kind: 'HR software', Device: Devices, real: true,
    href: 'https://yaaconnect.com/',
    chapters: [
      ['Attendance you can trust', 'Face liveness and geo-fenced check-in, for startups, small businesses and enterprises.'],
      ['From hiring to day one', 'Recruitment and onboarding, then leave, performance and compliance, with an HR Copilot.'],
      ['Payroll from the same records', 'Payroll is linked to attendance.'],
    ],
  },
  {
    id: 'docmotez', tone: 'paper', name: 'DocMotez', kind: 'Clinic software', Device: Phone,
    href: 'https://www.docmotez.com/',
    chapters: [
      ['Appointments that remind', 'Patients, doctors and pharmacies connected, with AI-assisted scheduling and reminders.'],
      ['One record for each patient', 'Patient records, pharmacy management and billing in one place.'],
      ['Consult by video', 'Video consultations and e-prescriptions, with Android and iOS apps for doctors and patients.'],
    ],
  },
];

const MORE = [
  {
    href: '/products#docdentq', kind: 'Dental', name: 'Doc DentQ', line: 'Your dental clinic on your phone',
    art: <path d="M24 22c8-8 18-2 24-2s16-6 24 2c9 9 4 22 0 32-4 9-4 26-12 26-6 0-5-18-12-18s-6 18-12 18c-8 0-8-17-12-26-4-10-9-23 0-32z" />,
  },
  {
    href: '/products#turfylock', kind: 'Sports', name: 'TurfyLock', line: 'Find your turf, lock your slot',
    art: <path d="M8 18h80v60H8zM48 18v60M48 34a14 14 0 1 0 0 28 14 14 0 1 0 0-28M8 32h14v32H8M88 32H74v32h14" />,
  },
  {
    href: '/products#aarudam', kind: 'Lifestyle', name: 'Aarudam AI', line: 'Ancient astrology meets AI',
    art: <path d="M48 8a40 40 0 1 0 0 80 40 40 0 1 0 0-80M48 22a26 26 0 1 0 0 52 26 26 0 1 0 0-52M48 8v14M48 74v14M8 48h14M74 48h14M20 20l10 10M66 66l10 10M76 20L66 30M30 66L20 76M48 36l4 8 8 4-8 4-4 8-4-8-8-4 8-4z" />,
  },
];

export default function Products() {
  return (
    <section className="h-products" aria-labelledby="products-title">
      <header className="wrap h-head">
        <h2 id="products-title">Five products of our own. <span>Made for clinics, HR teams, turfs and everyday life.</span></h2>
      </header>

      {SHOWS.map(({ id, tone, name, kind, Device, real, href, chapters }) => (
        <article key={id} className={`show show-${tone}`} aria-labelledby={`show-${id}`}>
          <div className="show-pin">
            <div className="wrap show-grid">
              <div className="show-text">
                <h3 id={`show-${id}`}>{name}</h3>
                <p className="show-kind">{kind}</p>
                <ol className="chapters">
                  {chapters.map(([title, text], i) => (
                    <li key={title} className={i ? 'chapter' : 'chapter is-active'}>
                      <button type="button">{title}</button>
                      <div><p>{text}</p></div>
                    </li>
                  ))}
                </ol>
                <a className="h-link" href={href} target="_blank" rel="noopener">Visit {name} <span aria-hidden="true">→</span></a>
              </div>
              <div className="show-device">
                <Device />
                {!real && <p><span className="ph">Illustrative interface</span></p>}
              </div>
            </div>
          </div>
        </article>
      ))}

      <div className="wrap h-more">
        {MORE.map((m) => (
          <Link key={m.name} className="h-card" href={m.href}>
            <svg viewBox="0 0 96 96" aria-hidden="true">{m.art}</svg>
            <span className="h-label">{m.kind}</span>
            <h3>{m.name}</h3>
            <p>{m.line}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
