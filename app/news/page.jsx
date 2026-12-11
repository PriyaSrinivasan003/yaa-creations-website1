import Link from 'next/link';
import Counters from '@/components/Counters';

export const metadata = {
  title: "In the news | Yaa Creations",
  description: "Press coverage of Yaa Creations.",
};

export default function NewsPage() {
  return (
    <>
      <main id="main">
        <section className="wrap page-hero">
          <p className="eyebrow">In the news</p>
          <h1>A village story the nation <span className="accent">read.</span></h1>
        </section>
        <section className="section light">
          <div className="wrap">
            <div className="press-grid">
              <article>
                <p className="pub">The Times of India</p>
                <h3>
                  <a href="https://timesofindia.indiatimes.com/life-style/people/a-farmers-son-watched-his-villages-fortunes-depend-on-farming-today-his-namakkal-software-company-has-26-employees-clients-in-seven-countries-and-rs-1-5-crore-in-annual-project-revenue/articleshow/135701684.cms" target="_blank" rel="noopener">A farmer’s son builds a Namakkal software firm with clients in seven countries<span className="sr-only"> (opens in a new tab)</span></a>
                </h3>
                <p className="mono date">11 November 2026</p>
              </article>
              <article>
                <p className="pub">The Economic Times</p>
                <h3>
                  <a href="https://economictimes.indiatimes.com/news/new-updates/farmers-son-from-small-tamil-nadu-village-builds-rs-1-5-crore-software-business-after-quitting-nine-year-chennai-it-career-starting-with-just-two-laptops/articleshow/135726070.cms" target="_blank" rel="noopener">From a nine-year Chennai IT career to a village software business<span className="sr-only"> (opens in a new tab)</span></a>
                </h3>
                <p className="mono date">11 November 2026</p>
              </article>
              <article>
                <p className="pub">YourStory</p>
                <h3>
                  <a href="https://yourstory.com/2026/09/yaa-creations-namakkal-software-startup-rs-1-5-crore-revenue" target="_blank" rel="noopener">From a Namakkal village to seven countries<span className="sr-only"> (opens in a new tab)</span></a>
                </h3>
                <p className="mono date">September 2026</p>
              </article>
              <article>
                <p className="pub">readPrism</p>
                <h3>
                  <a href="https://www.readprism.news/story/6e896769-8be1-4eaa-b85a-1812bba44dc2" target="_blank" rel="noopener">Summary of the national coverage<span className="sr-only"> (opens in a new tab)</span></a>
                </h3>
              </article>
            </div>
            <p className="also"><strong>Also featured in:</strong> Moneycontrol, Goodreturns, Oneindia, Times India, MSN, Dailyhunt, TamilTech, Money9, The Fox Daily, Dakshin News, Daily Pinnacle and Capital Kranti.</p>
          </div>
        </section>
        <section className="section">
          <div className="wrap">
            <h2>Hear it from the founder.</h2>
            <p className="actions after">
              <Link className="btn btn-solid" href="/about#watch-title">Watch our story</Link>
            </p>
          </div>
        </section>
      </main>
      <Counters />
    </>
  );
}
