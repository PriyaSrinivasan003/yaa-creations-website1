import Link from 'next/link';
import Hero from '@/components/home/Hero';
import Products from '@/components/home/Products';
import TechStack from '@/components/TechStack';
import Clients from '@/components/Clients';
import PublicWork from '@/components/home/PublicWork';
import LifeStrip from '@/components/home/LifeStrip';
import HomeEffects from '@/components/HomeEffects';

export const metadata = {
  title: 'Yaa Creations: AI and software, from Rasipuram to the World',
  description: 'Yaa Creations builds AI-powered products and custom software. Started in 2019 in Rasipuram, Tamil Nadu.',
};

const STORY = 'In 2019, Yaa Creations began in Rasipuram with two laptops. Today the team builds AI products and custom software, with clients in seven countries.';

const SERVICES = [
  ['custom', 'Custom Software', 'Build systems around the way you work.'],
  ['web', 'Web Applications', 'Fast, secure apps that grow with you.'],
  ['mobile', 'Mobile Apps', 'Android and iOS apps people enjoy using.'],
  ['uiux', 'UI/UX Design', 'Clear screens designed around real users.'],
  ['support', 'Maintenance & Support', 'Keep your software secure and up to date.'],
  ['staff', 'Staff Augmentation', 'Add our developers to your team.'],
];

// Service panels: [id, name, text, gradient start, gradient end]
const PHOTO = {
  ai: ['/apps/aarudam/1.webp', 'bottom'],
  custom: ['/products/docdentq.jpg', 'left top'],
  web: ['/products/yaaconnect.png', 'center'],
  mobile: ['/apps/docmotez-patient/1.webp', 'bottom'],
  uiux: ['/apps/turfylock/1.webp', 'bottom'],
  support: ['/apps/yaaconnectfr/1.webp', 'bottom'],
  staff: ['/life/team.jpg', 'center 30%'],
};
const ALL = [
  ['ai', 'AI & Machine Learning', 'Add prediction, automation and smart assistants to your business.', '#7c4dff', '#f6447e'],
  ...SERVICES.map(([id, name, text], i) => [id, name, text, ...[['#ff8e01', '#f6447e'], ['#0b6bd3', '#14b8a6'], ['#f6447e', '#ff8e01'], ['#14b8a6', '#0b6bd3'], ['#5b3df5', '#0b6bd3'], ['#ff8e01', '#7c4dff']][i]]),
];

const PRESS = [
  ['The Economic Times', 'From a nine-year Chennai IT career to a village software business', '11 November 2026', 'https://economictimes.indiatimes.com/news/new-updates/farmers-son-from-small-tamil-nadu-village-builds-rs-1-5-crore-software-business-after-quitting-nine-year-chennai-it-career-starting-with-just-two-laptops/articleshow/135726070.cms'],
  ['YourStory', 'From a Namakkal village to seven countries', 'September 2026', 'https://yourstory.com/2026/09/yaa-creations-namakkal-software-startup-rs-1-5-crore-revenue'],
  ['readPrism', 'Summary of the national coverage', '', 'https://www.readprism.news/story/6e896769-8be1-4eaa-b85a-1812bba44dc2'],
];

const NewTab = () => <span className="sr-only"> (opens in a new tab)</span>;

export default function HomePage() {
  return (
    <>
      <main id="main" className="home">
        <Hero />

        {/* The story, and the numbers */}
        <section className="h-story" aria-label="Our story in short">
          <div className="wrap">
            <p className="h-statement">
              {STORY.split(' ').map((word, i) => <span key={i}>{word} </span>)}
            </p>
            <dl className="h-ledger">
              <div><dt>years building</dt><dd className="mono"><span data-count="7">7</span></dd></div>
              <div><dt>projects delivered</dt><dd className="mono"><span data-count="100">100</span><em>+</em></dd></div>
              <div><dt>countries served</dt><dd className="mono"><span data-count="7">7</span></dd></div>
              <div><dt>products of our own</dt><dd className="mono"><span data-count="5">5</span></dd></div>
            </dl>
          </div>
        </section>

        {/* Services */}
        <section className="h-section" aria-labelledby="services-title">
          <div className="wrap">
            <header className="h-head">
              <h2 id="services-title">What we make. <span>Seven services, from the first screen design to years of support.</span></h2>
              <Link className="h-link" href="/services">All services and technology <span aria-hidden="true">→</span></Link>
            </header>
            <div className="h-acc">
              {ALL.map(([id, name, text, a, b], i) => (
                <Link key={id} href={`/services#${id}`} className="h-pn" style={{ '--a': a, '--b': b, '--i': i }}>
                  <img className="h-pn-photo" src={PHOTO[id][0]} alt="" loading="lazy" style={{ objectPosition: PHOTO[id][1] }} />
                  <span className="h-pn-no mono" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                  <span className="h-pn-vert" aria-hidden="true">{name}</span>
                  <span className="h-pn-body">
                    
                    <h3>{name}</h3>
                    <p>{text}</p>
                    <span className="h-pn-go">Explore <span aria-hidden="true">→</span></span>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <Products />

        {/* Tech stack */}
        <section className="h-section h-tech" aria-labelledby="tech-title">
          <div className="wrap">
            <header className="h-head">
              <h2 id="tech-title">What we build with. <span>Tools and platforms we use every day.</span></h2>
              <Link className="h-link" href="/services">Services and technology <span aria-hidden="true">→</span></Link>
            </header>
            <TechStack />
          </div>
        </section>

        <PublicWork />

        <LifeStrip />

        <Clients />

        {/* Press */}
        <section className="h-section h-press" aria-labelledby="press-title">
          <div className="wrap">
            <header className="h-head">
              <h2 id="press-title">A village story the nation read.</h2>
              <Link className="h-link" href="/news">All coverage <span aria-hidden="true">→</span></Link>
            </header>
            <div className="h-press-grid">
              <article className="lead-story">
                <p className="pub">The Times of India</p>
                <h3>
                  <a href="https://timesofindia.indiatimes.com/life-style/people/a-farmers-son-watched-his-villages-fortunes-depend-on-farming-today-his-namakkal-software-company-has-26-employees-clients-in-seven-countries-and-rs-1-5-crore-in-annual-project-revenue/articleshow/135701684.cms" target="_blank" rel="noopener">A farmer’s son builds a Namakkal software firm with clients in seven countries<NewTab /></a>
                </h3>
                <p className="mono date">11 November 2026</p>
              </article>
              <ul>
                {PRESS.map(([pub, title, date, href]) => (
                  <li key={pub}>
                    <p className="pub">{pub}</p>
                    <h3><a href={href} target="_blank" rel="noopener">{title}<NewTab /></a></h3>
                    <p className="mono date">{date}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Closing */}
        <section className="h-close" aria-labelledby="closing-title">
          <svg className="closing-lines" viewBox="0 0 1200 600" preserveAspectRatio="none" aria-hidden="true">
            <path pathLength="1" d="M0 80C300 80 380 430 600 430" />
            <path pathLength="1" d="M0 540C260 540 420 430 600 430" />
            <path pathLength="1" d="M1200 40C900 40 820 430 600 430" />
            <path pathLength="1" d="M1200 500C940 500 760 430 600 430" />
          </svg>
          <div className="wrap">
            <h2 id="closing-title">What should we build for you?</h2>
            <p>Four short questions are enough to start.</p>
            <Link className="magnetic" href="/contact">
              <span>Book a Demo</span>
            </Link>
          </div>
        </section>
      </main>
      <HomeEffects />
    </>
  );
}
