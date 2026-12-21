import Link from 'next/link';
import Hero from '@/components/home/Hero';
import Products from '@/components/home/Products';
import TechStack from '@/components/TechStack';
import Clients from '@/components/Clients';
import PublicWork from '@/components/home/PublicWork';
import LifeStrip from '@/components/home/LifeStrip';
import HomeEffects from '@/components/HomeEffects';

export const metadata = {
  alternates: { canonical: '/' },
  title: 'Yaa Creations: AI and software, from Rasipuram to the World',
  description: 'Yaa Creations builds AI-powered products and custom software. Started in 2019 in Rasipuram, Tamil Nadu.',
};

const STORY = 'In 2019, Yaa Creations began in Rasipuram with two laptops. Today the team builds AI products and custom software, with clients in seven countries.';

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

        {/* Motto */}
        <section className="h-motto" aria-label="Our motto">
          <div className="wrap">
            <blockquote lang="ta">
              <p>ஊர் சிறியதாக இருக்கலாம்...</p>
              <p className="h-motto-b">எங்கள் கனவுகள் உலகளாவியது!</p>
            </blockquote>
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
