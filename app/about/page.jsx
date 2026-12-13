import Link from 'next/link';
import Counters from '@/components/Counters';

export const metadata = {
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

export default function AboutPage() {
  return (
    <>
      <main id="main">
        <div className="about-hero">
        <section className="wrap page-hero">
          <p className="eyebrow">About us</p>
          <h1>Two laptops, then a <span className="accent">team.</span></h1>
          <p className="lede">What began in 2019 with two laptops is now a team of more than 25 people. From Namakkal district, we build web, mobile and AI solutions for clients in India and overseas. We are small enough to work like a family and ambitious enough to compete with much larger firms.</p>
          <Link className="btn btn-line" href="/journey">See Our Journey</Link>
        </section>
        </div>
        <section className="counters light" aria-label="Yaa Creations in numbers">
          <dl className="wrap counter-grid">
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
        <section className="section" aria-labelledby="ceo-title">
          <div className="wrap split">
            <figure className="portrait">
              <img src="/eswaran.jpg" alt="Eswaran Arumugam, Co-Founder and CEO" width="400" height="400" loading="lazy" />
            </figure>
            <div className="prose">
              <p className="eyebrow">Meet our CEO</p>
              <h2 id="ceo-title">Eswaran Arumugam</h2>
              <p className="role">Co-Founder and CEO</p>
              <p>Eswaran comes from Pallipatti, a village in Namakkal district. He studied at a government school, went on to complete a B.Sc and MCA, and joined a Chennai software startup in 2011 on a salary of Rs 3,500. Over nine years he grew from Junior Software Developer to Technical Lead.</p>
              <p>He started Yaa Creations with Rs 1 lakh from his brother and two laptops. Lockdowns, debt and an unpaid client nearly ended it. His family stood by him, new projects arrived, and the team grew year after year.</p>
              <blockquote>
                <p>World-class software does not have to come from a big city or a big company.</p>
                <footer>His belief</footer>
              </blockquote>
            </div>
          </div>
        </section>
        <section className="section watch" aria-labelledby="watch-title">
          <div className="wrap">
            <header className="section-head">
              <p className="eyebrow">Watch our story</p>
              <h2 id="watch-title">Hear it from the founder.</h2>
            </header>
            <p className="lede">How a small team in Namakkal district came to serve clients across the world.</p>
            <iframe src="https://www.youtube-nocookie.com/embed/eGi2Mj1xJn8" title="Yaa Creations interview" loading="lazy" allow="encrypted-media; picture-in-picture; fullscreen" allowFullScreen />
            <p className="actions">
              <a className="btn btn-line" href="https://youtu.be/eGi2Mj1xJn8" target="_blank" rel="noopener">Watch on YouTube</a>
              <a className="btn btn-line" href="https://www.instagram.com/reel/Df4vlLvwZzu/" target="_blank" rel="noopener">Watch the reel on Instagram</a>
            </p>
          </div>
        </section>
        <section className="section industries" aria-labelledby="industries-title">
          <div className="wrap">
            <header className="section-head industries-head">
              <h2 id="industries-title">Industries We Serve</h2>
              <i className="bar" aria-hidden="true" />
            </header>
            <ul className="industry-grid">
              {INDUSTRIES.map(([name, text, icon]) => (
                <li key={name}>
                  <span className="ring"><svg viewBox="0 0 24 24" aria-hidden="true" {...ICON}>{icon}</svg></span>
                  <div>
                    <h3>{name}</h3>
                    <p>{text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>
        <section className="section public" aria-labelledby="public-title">
          <div className="wrap">
            <header className="section-head">
              <p className="eyebrow">Public sector work</p>
              <h2 id="public-title">Built for public service</h2>
            </header>
            <div className="duo">
              <article>
                <h3>Tiruppur Municipal Corporation</h3>
                <p>A survey system for Class 10 and 12 students in government schools, capturing learning difficulties and plans after school.</p>
              </article>
              <article>
                <h3>Salem Medical College Hospital</h3>
                <p>QR identity cards for patient attendants, recording who enters and when, to improve hospital security.</p>
              </article>
            </div>
          </div>
        </section>
        <section className="section cta-band">
          <div className="wrap">
            <h2>What should we build for you?</h2>
            <Link className="btn btn-solid" href="/contact">Book a Demo</Link>
          </div>
        </section>
      </main>
      <Counters />
    </>
  );
}
