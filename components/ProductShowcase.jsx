'use client';

// Our products, one bold colour section each: big name, the app's screenshots, what it does and where to get it.
// Texts and pictures follow our own Google Play and App Store listings.
import { useEffect, useRef, useState } from 'react';
import SHOTS from './appShots.json';

const play = (id) => `https://play.google.com/store/apps/details?id=${id}`;
const apple = (name, id) => `https://apps.apple.com/in/app/${name}/id${id}`;

const PRODUCTS = [
  {
    slug: 'yaaconnect', name: 'YaaConnect', kind: 'HR software', hook: 'Where AI meets HR',
    link: 'https://yaaconnect.com/', linkText: 'Visit yaaconnect.com',
    apps: [
      {
        id: 'yaaconnect', tab: 'YaaConnect', name: 'YaaConnect',
        summary: 'Everyday HR in one place, for startups, small businesses and enterprises.',
        features: ['Geo-fenced check-in, breaks and working hours', 'Leave requests and approvals', 'Payroll and salary slips linked to attendance', 'Profiles, roles, performance and reports'],
        play: play('com.yaaconnect'), apple: apple('yaaconnect', '6759387397'),
        more: [{ src: '/products/yaaconnect.png', width: 953, height: 784, alt: 'YaaConnect on a phone, a laptop and a tablet' }],
      },
      {
        id: 'yaaconnectfr', tab: 'YaaConnect FR', name: 'YaaConnect FR',
        summary: 'Face-recognition attendance for teams and campuses.',
        features: ['Liveness-verified face check-in', 'One-tap login, break, lunch and logout', 'Shared terminal locked to your attendance location', 'Syncs with your organisation’s YaaConnect portal'],
        play: play('com.yaaconnectfr'), apple: apple('yaaconnectfr', '6759154572'),
      },
    ],
  },
  {
    slug: 'docmotez', name: 'DocMotez', kind: 'Healthcare', hook: 'Your trusted clinical partner',
    link: 'https://www.docmotez.com/', linkText: 'Visit docmotez.com',
    apps: [
      {
        id: 'docmotez-patient', tab: 'Patient app', name: 'DocMotez Patient',
        summary: 'Find a doctor, book a visit and keep your health records on your phone.',
        features: ['Easy appointment scheduling', 'Video and chat consultations', 'Reminders for medicines and appointments', 'Medical history, records and vitals'],
        play: play('com.docmotez.patient'), apple: apple('docmotez-patient', '6737776631'),
      },
      {
        id: 'docmotez-doctor', tab: 'Doctor app', name: 'DocMotez Doctor',
        summary: 'Run consultations and stay connected with your patients.',
        features: ['Appointments and schedules', 'High-quality video consultations', 'Patient medical history and records', 'Prescriptions sent to the patient’s phone'],
        play: play('com.docmotez.doctor'), apple: apple('docmotez-doctor', '6738863082'),
      },
    ],
  },
  {
    slug: 'aarudam', name: 'Aarudam AI', kind: 'Lifestyle', hook: 'Ancient astrology meets AI',
    link: 'https://aarudamai.com/', linkText: 'Visit aarudamai.com',
    apps: [
      {
        id: 'aarudam', name: 'Aarudam AI',
        summary: 'Personalised Vedic astrology and numerology guidance, in Tamil and English.',
        features: ['Raasi, Nakshatra and birth chart readings', 'Daily horoscope with auspicious times and Rahu Kalam', 'Ask the AI astrologer a question', 'Guidance on relationships, career and growth'],
        play: play('com.aarudamai'),
        more: [
          { src: '/products/aarudam-chart.jpg', width: 600, height: 1308, alt: 'Aarudam AI birth chart screen' },
          { src: '/products/aarudam-match.jpg', width: 600, height: 1364, alt: 'Aarudam AI compatibility screen' },
        ],
      },
    ],
  },
  {
    slug: 'docdentq', name: 'Doc DentQ', kind: 'Dental clinics', hook: 'Your dental clinic on your phone',
    apps: [
      {
        id: 'docdentq', name: 'Doc DentQ',
        summary: 'A simple app for running a dental clinic, for doctors, receptionists, nurses and pharmacists.',
        features: ['Appointments and patient and family records', 'X-ray uploads and treatment progress', 'Video consultations, prescriptions and pharmacy', 'Bills, payment tracking and role-based access'],
        play: play('com.docdentq'),
        more: [{ src: '/products/docdentq.jpg', width: 1920, height: 912, alt: 'Doc DentQ appointments screen on the web' }],
      },
    ],
  },
  {
    slug: 'turfylock', name: 'TurfyLock', kind: 'Sports', hook: 'Find your turf, lock your slot',
    link: 'https://turfylock.com/', linkText: 'Visit turfylock.com',
    apps: [
      {
        id: 'turfylock', name: 'TurfyLock',
        summary: 'Find and book turfs and courts near you.',
        features: ['Nearby turfs with pictures and prices', 'Live slot availability and instant booking', 'Secure online payments', 'Booking history, reminders and easy cancellation'],
        play: play('com.turfylock.app'), apple: apple('turfylock', '6768911020'),
      },
    ],
  },
];

function Store({ href, store, app }) {
  return (
    <a className="btn pp-store" href={href} target="_blank" rel="noopener">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d={store === 'Google Play' ? 'M6 4l13 8-13 8z' : 'M12 4v11m-5-4l5 5 5-5M5 20h14'} /></svg>
      {store}
      <span className="sr-only"> listing for {app} (opens in a new tab)</span>
    </a>
  );
}

function Product({ p, number }) {
  const [current, setCurrent] = useState(0);
  const rail = useRef(null);
  const app = p.apps[current];
  const shots = [...SHOTS[app.id], ...(app.more ?? [])];

  // A newly chosen app starts at its first picture.
  useEffect(() => { rail.current.scrollLeft = 0; }, [current]);

  const slide = (direction) => {
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    rail.current.scrollBy({ left: direction * rail.current.clientWidth * 0.7, behavior: calm ? 'auto' : 'smooth' });
  };

  return (
    <section className={`pp c-${p.slug}`} aria-labelledby={`${p.slug}-title`}>
      <div className="pp-inner">
        <p className="pp-top"><span>{p.kind}</span><span className="mono">{number} / {PRODUCTS.length}</span></p>
        <h2 id={`${p.slug}-title`}>{p.slug === 'yaaconnect' ? <>Yaa<span>Connect</span></> : p.name}</h2>

        <div className="pp-art">
          <ul className="rail" ref={rail} tabIndex={0} aria-label={`${app.name} screenshots`}>
            {shots.map((s) => (
              <li key={s.src}><img src={s.src} width={s.width} height={s.height} alt={s.alt} loading="lazy" /></li>
            ))}
          </ul>
          <div className="rail-keys">
            <button type="button" onClick={() => slide(-1)} aria-label={`Earlier ${app.name} screenshots`}>←</button>
            <button type="button" onClick={() => slide(1)} aria-label={`More ${app.name} screenshots`}>→</button>
          </div>
        </div>

        <div className="pp-text">
          <p className="pp-hook">{p.hook}</p>
          {p.apps.length > 1 && (
            <div className="pp-tabs" role="group" aria-label={`${p.name} apps`}>
              {p.apps.map((a, i) => (
                <button key={a.id} type="button" aria-pressed={i === current} onClick={() => setCurrent(i)}>{a.tab}</button>
              ))}
            </div>
          )}
          <div className="pp-app">
            <img src={`/apps/${app.id}/icon.webp`} width="160" height="160" alt="" loading="lazy" />
            <div>
              <h3>{app.name}</h3>
              <p>{app.summary}</p>
            </div>
          </div>
          <ul className="pp-list">{app.features.map((f) => <li key={f}>{f}</li>)}</ul>
          <div className="pp-get">
            <Store href={app.play} store="Google Play" app={app.name} />
            {app.apple && <Store href={app.apple} store="App Store" app={app.name} />}
          </div>
          {p.link && <a className="pp-site" href={p.link} target="_blank" rel="noopener">{p.linkText} <span aria-hidden="true">→</span><span className="sr-only"> (opens in a new tab)</span></a>}
        </div>
      </div>
    </section>
  );
}

export default function ProductShowcase() {
  const root = useRef(null);

  // Each set of pictures rises into place the first time its section arrives.
  useEffect(() => {
    const seen = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add('is-in');
        seen.unobserve(e.target);
      });
    }, { threshold: 0.2 });
    root.current.querySelectorAll('.pp').forEach((el) => seen.observe(el));

    // A section taller than the screen scrolls through fully before the next one slides over it.
    const sections = [...root.current.querySelectorAll('.pp')];
    const fit = () => sections.forEach((el) => { el.style.setProperty('--hold', `${Math.min(0, window.innerHeight - el.offsetHeight)}px`); });
    const resizes = new ResizeObserver(fit);
    sections.forEach((el) => resizes.observe(el));
    window.addEventListener('resize', fit);
    return () => {
      seen.disconnect();
      resizes.disconnect();
      window.removeEventListener('resize', fit);
    };
  }, []);

  return (
    <div ref={root} className="products">
      <header className="p-intro">
        <h1>Five products of our <span>own.</span></h1>
        <p>Seven apps on Google Play, five of them on the App Store too.</p>
        <nav aria-label="Products">
          {PRODUCTS.map((p) => {
            const first = SHOTS[p.apps[0].id][0];
            return (
              <a key={p.slug} className={`thumb c-${p.slug}`} href={`#${p.slug}`}>
                <span className="thumb-art" aria-hidden="true"><img src={first.src} width={first.width} height={first.height} alt="" /></span>
                <span>{p.name}</span>
              </a>
            );
          })}
        </nav>
      </header>

      {PRODUCTS.map((p, i) => [
        // A still anchor before each section, because the sections themselves stick while scrolling.
        <span key={`${p.slug}-anchor`} id={p.slug} className="anchor" />,
        <Product key={p.slug} p={p} number={i + 1} />,
      ])}
    </div>
  );
}
