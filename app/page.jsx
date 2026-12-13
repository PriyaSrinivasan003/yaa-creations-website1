import Link from 'next/link';
import Hero from '@/components/home/Hero';
import Products from '@/components/home/Products';
import TechStack from '@/components/TechStack';
import ClientsMarquee from '@/components/ClientsMarquee';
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

const TIMELINE = [
  ['2019', 'Yaa Creations is founded, with two laptops.'],
  ['2022', 'The team grows to 7.'],
  ['2023–25', 'The team passes 20 and work reaches overseas clients.'],
  ['2026', 'Five products and seven countries.'],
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
            <div className="h-bento">
              <article className="h-card tilt card-ai">
                <div className="flow" aria-hidden="true">
                  <svg viewBox="0 0 600 260" preserveAspectRatio="none">
                    {['M110 130H250', 'M350 130C420 130 400 40 480 40', 'M350 130H480', 'M350 130C420 130 400 220 480 220'].map((d) => (
                      <g key={d}><path d={d} /><path className="pulse" pathLength="1" d={d} /></g>
                    ))}
                  </svg>
                  <span className="fnode in">Your data</span>
                  <span className="fnode core"><img src="/mark.svg" alt="" />Model</span>
                  <span className="fnode out o1">Prediction</span>
                  <span className="fnode out o2">Automation</span>
                  <span className="fnode out o3">Assistant</span>
                </div>
                <div>
                  <h3>AI & Machine Learning</h3>
                  <p>Add prediction, automation and smart assistants to your business.</p>
                </div>
              </article>
              {SERVICES.map(([id, name, text]) => (
                <article key={id} className={`h-card tilt card-${id}`}>
                  <img className="art" src={`/services/${id}.svg`} alt="" loading="lazy" />
                  <div>
                    <h3>{name}</h3>
                    <p>{text}</p>
                  </div>
                </article>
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

        {/* Journey */}
        <section className="h-section h-journey" id="journey" aria-labelledby="journey-title">
          <div className="wrap">
            <header className="h-head">
              <h2 id="journey-title">From one town, outward. <span>Seven years on one line.</span></h2>
              <Link className="h-link" href="/journey">Read the full journey <span aria-hidden="true">→</span></Link>
            </header>
            <div className="h-timeline">
              <div className="h-timeline-line" aria-hidden="true" />
              <ol>
                {TIMELINE.map(([year, text]) => (
                  <li key={year}>
                    <time className="mono">{year}</time>
                    <p>{text}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* Public sector work, with clients underneath */}
        <section className="h-section h-public" aria-labelledby="public-title">
          <div className="wrap">
            <header className="h-head">
              <h2 id="public-title">Built for public service. <span>Work for a city corporation and a government hospital.</span></h2>
            </header>
            <div className="h-duo">
              <article className="h-card">
                <div className="visual survey" aria-hidden="true">
                  <div className="sheet">
                    <b>Student survey</b>
                    <p><i className="on" />Learning difficulties</p>
                    <p><i className="on" />Plans after school</p>
                    <p><i />Submit</p>
                  </div>
                  <div className="bars"><i /><i /><i /><i /><i /></div>
                </div>
                <h3>Tiruppur Municipal Corporation</h3>
                <p>A survey system for Class 10 and 12 students in government schools, capturing learning difficulties and plans after school.</p>
              </article>
              <article className="h-card">
                <div className="visual pass" aria-hidden="true">
                  <div className="badge">
                    <b>Attendant pass</b>
                    <div className="qr">
                      <svg viewBox="0 0 21 21">
                        <path d="M0 0h7v7H0zM2 2v3h3V2zM14 0h7v7h-7zM16 2v3h3V2zM0 14h7v7H0zM2 16v3h3v-3zM9 1h2v3H9zM12 3h1v4h-1zM8 6h3v2H8zM1 9h3v2H1zM5 8h2v4H5zM9 9h4v2H9zM15 9h2v3h-2zM19 8h2v4h-2zM8 12h2v3H8zM11 13h4v2h-4zM17 13h3v2h-3zM9 17h2v4H9zM13 16h2v3h-2zM16 18h5v2h-5zM18 16h3v1h-3z" fillRule="evenodd" />
                      </svg>
                      <i className="scan" />
                    </div>
                    <span>Entry recorded</span>
                  </div>
                </div>
                <h3>Salem Medical College Hospital</h3>
                <p>QR identity cards for patient attendants, recording who enters and when, to improve hospital security.</p>
              </article>
            </div>
          </div>
          <ClientsMarquee />
        </section>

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
