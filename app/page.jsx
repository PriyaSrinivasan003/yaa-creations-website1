import Link from 'next/link';
import Hero from '@/components/home/Hero';
import JourneyPath from '@/components/home/JourneyPath';
import Products from '@/components/home/Products';
import TechStack from '@/components/TechStack';
import Clients from '@/components/Clients';
import PublicWork from '@/components/home/PublicWork';
import LifeStrip from '@/components/home/LifeStrip';
import Press from '@/components/home/Press';
import HomeEffects from '@/components/HomeEffects';

export const metadata = {
  alternates: { canonical: '/' },
  title: 'Yaa Creations: AI and software, from Rasipuram to the World',
  description: 'Yaa Creations builds AI-powered products and custom software. Started in 2019 in Rasipuram, Tamil Nadu.',
};

const STORY = 'In 2019, Yaa Creations began in Rasipuram with two laptops. Today the team builds AI products and custom software, with clients in seven countries.';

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

        {/* Motto: English first, the Tamil original shows on hover or focus (touch screens show both) */}
        <section className="h-motto" aria-label="Our motto">
          <div className="wrap">
            <blockquote tabIndex={0}>
              <div className="h-motto-en">
                <p>The town may be small...</p>
                <p className="h-motto-b">but our dreams are global!</p>
              </div>
              <div className="h-motto-ta" lang="ta">
                <p>ஊர் சிறியதாக இருக்கலாம்...</p>
                <p className="h-motto-b">எங்கள் கனவுகள் உலகளாவியது!</p>
              </div>
            </blockquote>
          </div>
        </section>

        <JourneyPath />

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

        <Press />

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
