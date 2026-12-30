import Link from 'next/link';
import Counters from '@/components/Counters';
import NewsReader from '@/components/NewsReader';
import LiteEmbed from '@/components/LiteEmbed';
import { LINKED } from '@/lib/press';

export const metadata = {
  alternates: { canonical: '/news' },
  title: "In the news | Yaa Creations",
  description: "Press coverage of Yaa Creations.",
};

// Headlines here are short descriptions of each article. The story text is written by Yaa Creations.
const COVERAGE = [
  {
    pub: 'The Times of India',
    date: '11 November 2026',
    title: 'A farmer’s son builds a Namakkal software firm with clients in seven countries',
    href: 'https://timesofindia.indiatimes.com/life-style/people/a-farmers-son-watched-his-villages-fortunes-depend-on-farming-today-his-namakkal-software-company-has-26-employees-clients-in-seven-countries-and-rs-1-5-crore-in-annual-project-revenue/articleshow/135701684.cms',
  },
  {
    pub: 'The Economic Times',
    date: '11 November 2026',
    title: 'From a nine-year Chennai IT career to a village software business',
    href: 'https://economictimes.indiatimes.com/news/new-updates/farmers-son-from-small-tamil-nadu-village-builds-rs-1-5-crore-software-business-after-quitting-nine-year-chennai-it-career-starting-with-just-two-laptops/articleshow/135726070.cms',
  },
  {
    pub: 'YourStory',
    date: 'September 2026',
    title: 'From a Namakkal village to seven countries',
    href: 'https://yourstory.com/2026/09/yaa-creations-namakkal-software-startup-rs-1-5-crore-revenue',
  },
  {
    pub: 'readPrism',
    title: 'Summary of the national coverage',
    href: 'https://www.readprism.news/story/6e896769-8be1-4eaa-b85a-1812bba44dc2',
  },
];

// Instagram posts about us. To add one, copy its reel id from the link and fill in the rest.
const REELS = [
  {
    id: 'Df4vlLvwZzu',
    account: 'wowtamofficial',
    date: '18 November 2026',
    caption: 'Social Media மூலம் வளர்ந்த பிசினஸ்!',
    meaning: 'A business that grew through social media!',
    about: 'An interview with Eswaran Arumugam of Yaa Creations.',
  },
];

const FACTS = [
  ['2019', 'Company founded'],
  ['2', 'Laptops at the start'],
  ['25+', 'People in the team'],
  ['7', 'Countries with clients'],
  ['5', 'Products of our own'],
];

const ROAD = [
  ['2011', 'Eswaran begins his software career in Chennai'],
  ['2019', 'Yaa Creations is founded'],
  ['2020', 'Office opens near home; the team faces the lockdown'],
  ['2021', 'A small team rebuilds, project by project'],
  ['2022', 'Team grows to 7'],
  ['2023–25', 'Team passes 20; work reaches overseas clients'],
  ['2026', 'Five products and seven countries'],
];

// The outlets that do not already have a card above
const ALSO = LINKED.filter(({ name }) => !COVERAGE.some(({ pub }) => pub === name));

export default function NewsPage() {
  return (
    <>
      <main id="main" className="newsroom">
        <div className="paper">
          <header className="masthead">
            <p className="ears">
              <span>Rasipuram, Tamil Nadu</span>
              <span>A press page by Yaa Creations</span>
              <span>Since 2019</span>
            </p>
            <p className="nameplate">Yaa Creations <em>in the News</em></p>
            <p className="folio">Press coverage, September to November 2026</p>
          </header>

          <div className="front">
            <article className="lead">
              <h1>A village story the nation <span>read.</span></h1>
              <p className="standfirst">He began with two laptops and a loan from his brother. The company is still in Namakkal district, and its clients are in seven countries.</p>
              <figure>
                <img src="/life/outing.jpg" alt="The Yaa Creations team standing together outdoors" width="800" height="450" />
                <figcaption>The Yaa Creations team on an outing.</figcaption>
              </figure>
              <p className="byline">Our story, written by Yaa Creations</p>
              <div className="columns">
                <p>Eswaran Arumugam, Co-Founder and CEO, comes from Pallipatti, a village in Namakkal district. He studied at a government school, went on to complete a B.Sc and MCA, and joined a Chennai software startup in 2011 on a salary of Rs 3,500.</p>
                <p>Over nine years he grew from Junior Software Developer to Technical Lead. He then started Yaa Creations with Rs 1 lakh from his brother and two laptops.</p>
                <p>Lockdowns, debt and an unpaid client nearly ended it. His family stood by him, new projects arrived, and the team grew year after year.</p>
                <p>What began in 2019 is now a team of more than 25 people, building web, mobile and AI solutions for clients in India and overseas. His belief: world-class software does not have to come from a big city or a big company.</p>
              </div>
            </article>

            <aside className="facts" aria-labelledby="facts-title">
              <h2 id="facts-title">By the numbers</h2>
              <dl>
                {FACTS.map(([number, label]) => (
                  <div key={label}>
                    <dt>{label}</dt>
                    <dd>{number}</dd>
                  </div>
                ))}
              </dl>
            </aside>

            <aside className="road" aria-labelledby="road-title">
              <h2 id="road-title">The road so far</h2>
              <ol>
                {ROAD.map(([year, text]) => (
                  <li key={year}><b className="mono">{year}</b> {text}</li>
                ))}
              </ol>
              <Link href="/journey">Walk through the journey →</Link>
            </aside>
          </div>

          <NewsReader />

          <section aria-labelledby="coverage-title">
            <h2 id="coverage-title" className="band">As covered by the press</h2>
            <div className="stories">
              {COVERAGE.map(({ pub, date, title, href }) => (
                <article key={pub}>
                  <p className="pub">{pub}</p>
                  <p className="mono when">{date || 'Online'}</p>
                  <h3>
                    <a href={href} target="_blank" rel="noopener">{title}<span className="sr-only"> (opens in a new tab)</span></a>
                  </h3>
                  <p className="more" aria-hidden="true">Read the full story →</p>
                </article>
              ))}
            </div>
          </section>

          <section aria-labelledby="reels-title">
            <h2 id="reels-title" className="band">On Instagram</h2>
            {REELS.map(({ id, account, date, caption, meaning, about }) => (
              <article key={id} className="reel">
                {/* Instagram's own player, so the video stays with its creator; it loads when the visitor presses play */}
                <LiteEmbed className="reel-player" src={`https://www.instagram.com/reel/${id}/embed/`} title={`Instagram reel by @${account}`} label="Play the reel" />
                <div className="reel-text">
                  <p className="pub">@{account}</p>
                  <p className="mono when">{date}</p>
                  <h3 lang="ta">{caption}</h3>
                  <p className="meaning">“{meaning}”</p>
                  <p>{about}</p>
                  <a className="btn reel-link" href={`https://www.instagram.com/reel/${id}/`} target="_blank" rel="noopener">Watch on Instagram<span className="sr-only"> (opens in a new tab)</span></a>
                </div>
              </article>
            ))}
          </section>

          <section aria-labelledby="also-title">
            <h2 id="also-title" className="band">Also featured in</h2>
            <ul className="also-list">
              {ALSO.map(({ id, name, href }) => (
                <li key={id}>{href ? <a href={href} target="_blank" rel="noopener">{name} <span aria-hidden="true">↗</span><span className="sr-only"> (opens in a new tab)</span></a> : name}</li>
              ))}
            </ul>
          </section>

          <div className="notice">
            <h2>Hear it from the founder.</h2>
            <Link className="btn btn-solid" href="/about#watch-title">Watch our story</Link>
          </div>
        </div>
      </main>
      <Counters />
    </>
  );
}
