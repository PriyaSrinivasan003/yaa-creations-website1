'use client';

// A small e-paper: two newspaper pages you turn like a real paper (buttons, dots, arrow keys, swipe).
// Page 1 holds The Economic Times and YourStory, page 2 holds readPrism.
// The text on these pages is a short summary written by Yaa Creations; each story links to the original.
import { useRef, useState } from 'react';

const ExtLink = ({ href, children }) => (
  <a className="np-read" href={href} target="_blank" rel="noopener">{children}<span aria-hidden="true"> →</span><span className="sr-only"> (opens in a new tab)</span></a>
);

const ET = 'https://economictimes.indiatimes.com/news/new-updates/farmers-son-from-small-tamil-nadu-village-builds-rs-1-5-crore-software-business-after-quitting-nine-year-chennai-it-career-starting-with-just-two-laptops/articleshow/135726070.cms';
const YS = 'https://yourstory.com/2026/09/yaa-creations-namakkal-software-startup-rs-1-5-crore-revenue';
const RP = 'https://www.readprism.news/story/6e896769-8be1-4eaa-b85a-1812bba44dc2';

const PAGES = [
  { label: 'Business and startups', short: 'The Economic Times and YourStory' },
  { label: 'The digest', short: 'readPrism' },
];

export default function NewsReader() {
  const [page, setPage] = useState(0);
  const [dir, setDir] = useState(1);
  const touch = useRef(null);
  const last = PAGES.length - 1;

  const go = (to) => {
    const next = Math.max(0, Math.min(last, to));
    if (next === page) return;
    setDir(next > page ? 1 : -1);
    setPage(next);
  };

  const onKey = (e) => {
    if (e.key === 'ArrowRight') go(page + 1);
    else if (e.key === 'ArrowLeft') go(page - 1);
  };
  const onTouchEnd = (e) => {
    if (touch.current === null) return;
    const dx = e.changedTouches[0].clientX - touch.current;
    touch.current = null;
    if (Math.abs(dx) > 60) go(page + (dx < 0 ? 1 : -1));
  };

  return (
    <section className="np" aria-labelledby="np-title" onKeyDown={onKey}>
      <header className="np-bar">
        <h2 id="np-title" className="band">Read it like the paper</h2>
        <p className="np-hint">Turn the page with the buttons, the arrow keys or a swipe.</p>
      </header>

      <div className="np-stage" data-dir={dir} onTouchStart={(e) => { touch.current = e.touches[0].clientX; }} onTouchEnd={onTouchEnd}>
        {/* ---------- Page 1 ---------- */}
        <article className={`np-page ${page === 0 ? 'is-current' : page > 0 ? 'is-turned' : 'is-waiting'}`} aria-label="Page 1: The Economic Times and YourStory" inert={page !== 0} aria-hidden={page !== 0}>
          <div className="np-folio"><span>Page 1</span><span className="np-section">Business and startups</span><span>Rasipuram, Tamil Nadu</span></div>
          <div className="np-grid two">
            <div className="np-story">
              <p className="np-pub">The Economic Times</p>
              <h3>From a nine-year Chennai IT career to a village software business</h3>
              <p className="np-by mono">11 November 2026 · Summary by Yaa Creations</p>
              <div className="np-cols">
                <p>Coming from a farming family in Tamil Nadu, Eswaran Arumugam grew up seeing how closely a household’s income depended on agriculture. He wanted a different road. After nine years at a software firm in Chennai, he went back to his home district and started a technology company of his own.</p>
                <p>That company, Yaa Creations, is now based in Rasipuram, in Namakkal district. The team has 26 people, its clients are in seven countries, and in 2025 it completed projects worth Rs 1.5 crore.</p>
                <p>The climb was not smooth. He began with borrowed money, two laptops and one small project. Then came money trouble, a hard search for new clients and the disruption of the Covid-19 pandemic. His debt reached about Rs 5 lakh before the business slowly turned around.</p>
                <p>The report also traces where he comes from: the village of Pallipatti, parents who ran a small grocery shop, a B.Sc and an MCA, and a first job in 2011 at a Chennai startup on Rs 3,500 a month.</p>
              </div>
              <ExtLink href={ET}>Read the full story in The Economic Times</ExtLink>
            </div>

            <div className="np-story">
              <p className="np-pub">YourStory</p>
              <h3>From a Namakkal village to seven countries</h3>
              <p className="np-by mono">September 2026 · Summary by Yaa Creations</p>
              <figure className="np-photo">
                <img src="/life/team.jpg" alt="The Yaa Creations team gathered in their office" width="800" height="600" loading="lazy" />
                <figcaption>The Yaa Creations team at the office in Rasipuram.</figcaption>
              </figure>
              <div className="np-cols one">
                <p>YourStory profiled the company in September 2026. Its report follows the move from a salaried developer’s job to running a business, and describes a start with borrowed money, two laptops and a small first project.</p>
                <p>The early years brought financial setbacks and a struggle to find clients, and then the pandemic. The company today has a 26-member team, clients in seven countries and projects worth Rs 1.5 crore completed in 2025.</p>
              </div>
              <ExtLink href={YS}>Read the full story on YourStory</ExtLink>
            </div>
          </div>
          <aside className="np-box" aria-label="At a glance">
            <b>At a glance</b>
            <dl>
              <div><dt>Team</dt><dd className="mono">26</dd></div>
              <div><dt>Countries with clients</dt><dd className="mono">7</dd></div>
              <div><dt>Projects completed in 2025</dt><dd className="mono">Rs 1.5 cr</dd></div>
            </dl>
          </aside>
        </article>

        {/* ---------- Page 2 ---------- */}
        <article className={`np-page ${page === 1 ? 'is-current' : 'is-waiting'}`} aria-label="Page 2: readPrism" inert={page !== 1} aria-hidden={page !== 1}>
          <div className="np-folio"><span>Page 2</span><span className="np-section">The digest</span><span>readPrism</span></div>
          <div className="np-grid digest">
            <div className="np-story">
              <p className="np-pub">readPrism</p>
              <h3>One brief from the reports on the Namakkal software story</h3>
              <p className="np-by mono">Online · Summary by Yaa Creations</p>
              <div className="np-cols">
                <p>readPrism, a news-summary site, gathered the reports from The Economic Times and The Times of India into a single brief. It describes a software entrepreneur from Namakkal district whose company has grown from a village base to serve clients in seven countries, across Asia, the Gulf and Europe.</p>
                <p>In its reading, the story matters as an example of a software business reaching global clients without moving to one of India’s big technology cities, something that speaks to rural economies and to talk about digital infrastructure.</p>
                <p>The site also notes that the coverage is mostly a profile. The reports give no financial statements or client names, so the scale of the business comes largely from the company’s own account.</p>
              </div>
              <ExtLink href={RP}>Read the brief on readPrism</ExtLink>
            </div>
            <aside className="np-side">
              <div className="np-box flat">
                <b>What readPrism says to watch</b>
                <ul>
                  <li>Whether revenue, headcount or client names are shared</li>
                  <li>Any support from Tamil Nadu or from startup incubators</li>
                  <li>Further expansion beyond the current seven countries</li>
                </ul>
              </div>
              <div className="np-box flat">
                <b>Reports it draws on</b>
                <ul>
                  <li>The Economic Times, 11 November</li>
                  <li>The Times of India, 11 November</li>
                </ul>
              </div>
              <p className="np-note">The points above are readPrism’s own reading of the reports, not facts reported by the papers.</p>
            </aside>
          </div>
        </article>
      </div>

      <footer className="np-controls">
        <button type="button" onClick={() => go(page - 1)} disabled={page === 0} aria-label="Previous page">← Previous</button>
        <div className="np-dots" role="group" aria-label="Pages">
          {PAGES.map((p, i) => (
            <button key={p.short} type="button" className={i === page ? 'on' : undefined} aria-current={i === page ? 'page' : undefined} aria-label={`Page ${i + 1}: ${p.short}`} onClick={() => go(i)}>
              <span className="mono">{i + 1}</span>
            </button>
          ))}
        </div>
        <button type="button" onClick={() => go(page + 1)} disabled={page === last} aria-label="Next page">Next →</button>
      </footer>
      <p className="np-foot" role="status">Page {page + 1} of {PAGES.length}: {PAGES[page].short}. These pages are short summaries written by Yaa Creations. Each links to the original story.</p>
    </section>
  );
}
