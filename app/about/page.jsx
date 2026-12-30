import Link from 'next/link';
import CeoSection from '@/components/CeoSection';
import LiteEmbed from '@/components/LiteEmbed';
import { GovCards } from '@/components/home/PublicWork';
import ServicesFx from '@/components/ServicesFx';
import Counters from '@/components/Counters';

export const metadata = {
  alternates: { canonical: '/about' },
  title: "About us | Yaa Creations",
  description: "Yaa Creations began in 2019 with two laptops and is now a team of more than 25 people.",
};

const ICON = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.7, strokeLinecap: 'round', strokeLinejoin: 'round' };
const INDUSTRIES = [
  ['Healthcare', 'Telemedicine, Patient Management', <><rect x="3" y="8" width="18" height="12" rx="2" /><path d="M9 8V6a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2M12 11.500v5M9.500 14h5" /></>],
  ['Finance', 'Mobile Banking, Investment Platforms', <><rect x="7" y="3" width="10" height="18" rx="2" /><path d="M12 8v6M10.200 9.500c0-.8.800-1.300 1.800-1.300s1.800.5 1.800 1.300-.8 1.200-1.800 1.400-1.800.6-1.800 1.400.8 1.300 1.800 1.300 1.800-.5 1.800-1.300" /></>],
  ['Retail', 'E-commerce, Customer Engagement', <><path d="M4 9l1.500-5h13L20 9M4 9v11h16V9M4 9a2.700 2.700 0 0 0 5.300 0 2.700 2.700 0 0 0 5.400 0A2.700 2.700 0 0 0 20 9M10 20v-5h4v5" /></>],
  ['Education', 'Learning Platforms, Student Management', <><path d="M2 9l10-5 10 5-10 5zM6 11.500V16c0 1.500 2.700 3 6 3s6-1.500 6-3v-4.500M22 9v6" /></>],
  ['Logistics', 'Tracking, Fleet Management', <><path d="M21 3L3 10.500l7 2.500 2.500 7z" /></>],
  ['Hospitality', 'Booking, Customer Service', <><rect x="5" y="3" width="14" height="18" rx="1.500" /><path d="M9 7.500h.01M12 7.500h.01M15 7.500h.01M9 11h.01M12 11h.01M15 11h.01M10 21v-4h4v4" /></>],
  ['Real Estate', 'Property Listings, Virtual Tours', <><path d="M3 11l9-8 9 8M5.500 9.500V20h13V9.500M10 20v-5h4v5" /></>],
];

const IND_DESC = [
  'Smart solutions for better care and patient management.',
  'Secure and scalable fintech solutions.',
  'Smarter retail solutions for growing businesses.',
  'Innovative tools for modern learning.',
  'Streamlined logistics for faster delivery.',
  'Enhance guest experiences with smart solutions.',
  'Digital solutions for property management.',
];
const VM = [
  {
    id: 'vision', title: 'Vision', photo: '/life/team.jpg', focus: '45% 50%',
    text: 'To be the premier technology partner that transforms businesses through intelligent, innovative and strategic digital solutions.',
    values: [
      ['Intelligent', <><path d="M16 4a8 8 0 0 0-4.500 14.600c.8.600 1.200 1.500 1.200 2.400h6.600c0-.9.400-1.800 1.200-2.400A8 8 0 0 0 16 4zM13 25h6M14 28h4" /></>],
      ['Innovative', <><path d="M16 3v4M5.500 8l2.800 2.800M26.500 8l-2.800 2.800M3 18h4M25 18h4M16 11a6 6 0 0 0-3.500 10.900V24h7v-2.100A6 6 0 0 0 16 11zM13 27h6" /></>],
      ['Strategic', <><circle cx="16" cy="16" r="12" /><circle cx="16" cy="16" r="6.500" /><circle cx="16" cy="16" r="1.500" /><path d="M16 2v5M16 25v5M2 16h5M25 16h5" /></>],
    ],
  },
  {
    id: 'mission', title: 'Mission', photo: '/life/outing.jpg', focus: '48% 50%',
    text: 'To deliver exceptional software development services that turn business challenges into seamless, efficient digital solutions.',
    values: [
      ['Exceptional', <><path d="M16 3l3.900 8 8.800 1.200-6.400 6.200 1.600 8.800L16 22.900 8.100 27.200l1.600-8.800L3.300 12.200 12.100 11z" /></>],
      ['Seamless', <><path d="M4 11h17l-4-4M28 21H11l4 4" /></>],
      ['Efficient', <><circle cx="16" cy="16" r="4" /><path d="M16 3v4M16 25v4M3 16h4M25 16h4M6.800 6.800l2.800 2.800M22.400 22.400l2.800 2.800M25.200 6.800l-2.800 2.800M9.600 22.400l-2.800 2.800" /></>],
    ],
  },
];
const APPROACH = [
  'Deep industry understanding',
  'Innovative problem-solving',
  'Alignment of technology with business objectives',
  'Continuous technological evolution',
];
const TEAM = [
  'Experienced software engineers',
  'Creative UX/UI designers',
  'Cloud and infrastructure experts',
  'Quality assurance specialists',
  'Project management professionals',
  'Strategic business analysts',
];
const WHY = [
  ['Proven track record', 'Years of successful project deliveries.'],
  ['Industry specialisation', 'Deep domain knowledge.'],
  ['Innovation-driven', 'Cutting-edge technological solutions.'],
  ['Client-centric approach', 'Collaborative and transparent engagement.'],
];

export default function AboutPage() {
  return (
    <>
      <main id="main">
        <div className="about-hero night">
        <section className="wrap page-hero">
          <p className="eyebrow">About us</p>
          <h1>Two laptops, then a <span className="accent">team.</span></h1>
          <p className="lede">What began in 2019 with two laptops is now a team of more than 25 people. From Namakkal district, we build web, mobile and AI solutions for clients in India and overseas. We are small enough to work like a family and ambitious enough to compete with much larger firms.</p>
          <Link className="btn btn-line" href="/journey">See Our Journey</Link>
        </section>
        </div>
        <section className="counters" aria-label="Yaa Creations in numbers">
          <dl className="wrap counter-grid rule-grid">
            <div>
              <dt>years building</dt>
              <dd className="mono">
                <span data-count="7">7</span>
              </dd>
            </div>
            <div>
              <dt>projects</dt>
              <dd className="mono">
                <span data-count="100">100</span>
                <em>+</em>
              </dd>
            </div>
            <div>
              <dt>countries</dt>
              <dd className="mono">
                <span data-count="7">7</span>
              </dd>
            </div>
            <div>
              <dt>products</dt>
              <dd className="mono">
                <span data-count="5">5</span>
              </dd>
            </div>
          </dl>
        </section>
        <section className="section ab-intro" aria-labelledby="intro-title">
          <div className="wrap ab-intro-grid">
            <div data-rv="">
              <p className="eyebrow">About Yaa Creations</p>
              <h2 id="intro-title">Technology that turns business challenges into digital strategy.</h2>
            </div>
            <p data-rv="" style={{ '--d': '120ms' }}>Yaa Creations is a software development company with a proven record of delivering transformative technology solutions across healthcare, finance, retail and banking. Founded in 2019, we bring years of specialised experience to turning complex business challenges into innovative digital strategies.</p>
          </div>
        </section>
        <CeoSection />
        <section className="section vm" aria-labelledby="vm-title">
          <div className="wrap">
            <header className="section-head">
              <p className="eyebrow">Where we are headed</p>
              <h2 id="vm-title">Our vision and mission.</h2>
            </header>
            <div className="vsp rule-grid">
              {[VM[1], VM[0]].map(({ id, title, text, values }, n) => (
                <article key={id} className={`vsp-half vsp-${id}`} data-rv="" style={{ '--d': `${n * 160}ms` }} aria-labelledby={`${id}-heading`}>
                  <p className="vsp-text">{text}</p>
                  <h3 id={`${id}-heading`} className="vsp-title">{title}</h3>
                  <ul className="vsp-values">
                    {values.map(([label, icon]) => (
                      <li key={label}>
                        <svg viewBox="0 0 32 32" aria-hidden="true" {...ICON}>{icon}</svg>
                        <span>{label}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
            <div className="vm-pair">
              <article className="vm-card" data-rv="">
                <h3>Global perspective</h3>
                <p>We work with a global mindset, and keep a close understanding of local market dynamics so our solutions stay locally relevant.</p>
              </article>
              <article className="vm-card" data-rv="" style={{ '--d': '120ms' }}>
                <h3>Commitment to excellence</h3>
                <p>We do not just develop software. We engineer digital experiences that drive business growth and create competitive advantages.</p>
              </article>
            </div>
          </div>
        </section>
        <section className="section ab-approach" aria-labelledby="approach-title">
          <div className="wrap">
            <header className="section-head">
              <p className="eyebrow">Our distinctive approach</p>
              <h2 id="approach-title">A strategic technology partnership.</h2>
            </header>
            <div className="ab-cols">
              <div data-rv="">
                <h3 className="ab-sub">How we work with you</h3>
                <ul className="ab-ticks">
                  {APPROACH.map((t, i) => (
                    <li key={t} style={{ '--d': `${i * 120}ms` }}>
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="ab-team" data-rv="" style={{ '--d': '150ms' }}>
                <h3 className="ab-sub">Our team</h3>
                <p className="ab-note">Our strength lies in a diverse, talented team. Each member is chosen not only for technical skill, but for a passion for solving complex problems and driving innovation.</p>
                <ul className="ab-chips">
                  {TEAM.map((t) => <li key={t}>{t}</li>)}
                </ul>
              </div>
            </div>
            <h3 className="ab-sub ab-why-title" data-rv="">Why choose Yaa Creations</h3>
            <ul className="ab-why rule-grid">
              {WHY.map(([title, text], i) => (
                <li key={title} data-rv="" style={{ '--d': `${i * 100}ms` }}>
                  <h4>{title}</h4>
                  <p>{text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
        <section className="section watch" aria-labelledby="watch-title">
          <div className="wrap">
            <header className="section-head">
              <p className="eyebrow">Watch our story</p>
              <h2 id="watch-title">Hear it from the founder.</h2>
            </header>
            <p className="lede">How a small team in Namakkal district came to serve clients across the world.</p>
            <LiteEmbed className="film" src="https://www.youtube-nocookie.com/embed/eGi2Mj1xJn8?autoplay=1" title="Yaa Creations interview" poster="https://i.ytimg.com/vi/eGi2Mj1xJn8/hqdefault.jpg" label="Play the interview" />
            <p className="actions">
              <a className="btn btn-line" href="https://youtu.be/eGi2Mj1xJn8" target="_blank" rel="noopener">Watch on YouTube</a>
              <a className="btn btn-line" href="https://www.instagram.com/reel/Df4vlLvwZzu/" target="_blank" rel="noopener">Watch the reel on Instagram</a>
            </p>
          </div>
        </section>
        <section className="section industries" aria-labelledby="industries-title">
          <div className="wrap">
            <header className="section-head">
              <p className="eyebrow">Who we build for</p>
              <h2 id="industries-title">Industries we serve</h2>
              <p>From hospitals to classrooms, we build software around how each industry already works.</p>
            </header>
            <ul className="industry-grid rule-grid">
              {INDUSTRIES.map(([name, text, icon], i) => (
                <li key={name} className="industry">
                  <span className="tile"><svg viewBox="0 0 24 24" aria-hidden="true" {...ICON}>{icon}</svg></span>
                  <h3>{name}</h3>
                  <p className="industry-desc">{IND_DESC[i]}</p>
                  <ul className="industry-tags">
                    {text.split(', ').map((t) => <li key={t}>{t}</li>)}
                  </ul>
                </li>
              ))}
              <li className="industry industry-cta">
                <h3>Another industry?</h3>
                <p className="industry-desc">Tell us how your work runs, and we will build around it.</p>
                <Link className="btn btn-solid btn-small" href="/contact">Talk to us</Link>
                <Link className="h-link" href="/services">Explore our solutions <span aria-hidden="true">→</span></Link>
              </li>
            </ul>
          </div>
        </section>
        <section className="section public" aria-labelledby="public-title">
          <div className="wrap">
            <header className="section-head">
              <p className="eyebrow">Public sector work</p>
              <h2 id="public-title">Built for public service</h2>
            </header>
            <GovCards />
          </div>
        </section>
      </main>
      <ServicesFx />
      <Counters />
    </>
  );
}
