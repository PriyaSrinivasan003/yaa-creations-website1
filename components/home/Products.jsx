// Home products: two full-screen chapters that follow the scroll, then three more.
// The DocMotez screens are our own App Store screenshots, with demo data.
import Link from 'next/link';

// A real picture of the product. The view leans towards the device that matches each chapter.
const Devices = () => (
  <img className="yc-shot" src="/products/yaaconnect.png" width="953" height="784" loading="lazy"
    alt="YaaConnect on a phone, a laptop and a tablet, showing the dashboard, salary slips and attendance reports" />
);

// One real screen per chapter: the doctor's home, the patient's vitals, a video appointment.
const SCREENS = [
  ['/apps/docmotez-doctor/2.webp', 'DocMotez Doctor home with appointment counts'],
  ['/apps/docmotez-patient/4.webp', 'DocMotez Patient vitals record'],
  ['/apps/docmotez-doctor/3.webp', 'DocMotez Doctor upcoming video appointment'],
];

const Phone = () => (
  <div className="phone">
    <div className="screens">
      {SCREENS.map(([src, alt], i) => (
        <div key={src} className={i ? 'screen' : 'screen is-active'}>
          <img src={src} width="508" height="1100" alt={alt} loading="lazy" />
        </div>
      ))}
    </div>
  </div>
);

const SHOWS = [
  {
    id: 'yaaconnect', tone: 'dark', name: 'YaaConnect', kind: 'HR software', Device: Devices,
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
                <h3 id={`show-${id}`}>{id === 'yaaconnect' ? <>Yaa<span>Connect</span></> : name}</h3>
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
