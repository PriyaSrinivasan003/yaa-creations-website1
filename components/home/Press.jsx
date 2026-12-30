// Home: the press coverage, laid out as a newspaper front page. Each linked outlet opens its article.
import Link from 'next/link';
import { LINKED } from '@/lib/press';

// The names, set in type to echo each outlet's own masthead (styled in styles/home.css).
const MARK = {
  yourstory: 'YOURSTORY',
  toi: 'TOI',
  et: 'ET',
  goodreturns: <>good<b>₹</b>eturns</>,
  oneindia: 'Oneindia',
  readprism: <><i />read<b>Prism</b>.news</>,
  kranti: <span lang="hi">कैपिटल<br />क्रांति</span>,
  moneycontrol: <><b>money</b><b>control</b></>,
  msn: 'msn',
  dailyhunt: 'dailyhunt',
  money9: <>MONEY<b>9</b></>,
  foxdaily: 'The Fox Daily',
  dakshin: 'Dakshin',
  pinnacle: <>DAILY<br />PINNACLE</>,
};

export default function Press() {
  return (
    <section className="h-section h-press mist" aria-labelledby="press-title">
      <div className="wrap">
        <article className="pr-paper">
          <header className="pr-mast">
            <p className="pr-ear">Rasipuram,<br />Tamil Nadu</p>
            <p className="pr-name">Yaa Creations <i>in the</i> News</p>
            <p className="pr-ear pr-ear-r">Press edition<br />2026</p>
          </header>
          <div className="pr-dateline">
            <ul>
              <li>Founded 2019</li>
              <li>25+ people</li>
              <li>7 countries</li>
              <li>5 products</li>
            </ul>
            <Link href="/news">All coverage <span aria-hidden="true">→</span></Link>
          </div>

          <div className="pr-lead">
            <div>
              <h2 id="press-title">A village story the nation read.</h2>
              <p className="pr-deck">He began with two laptops and a loan from his brother. The company is still in Namakkal district, and its clients are in seven countries.</p>
            </div>
            <p className="pr-stamp" aria-hidden="true"><span>Featured in</span><b>{LINKED.length}</b><span>publications</span></p>
          </div>

          <div className="pr-front">
            <figure className="pr-photo">
              <div><img src="/eswaran.jpg" alt="Eswaran Arumugam" width="400" height="400" loading="lazy" /></div>
              <figcaption>Eswaran Arumugam, Co-Founder and CEO of Yaa Creations.</figcaption>
            </figure>
            <div className="pr-story">
              <p>Eswaran Arumugam comes from Pallipatti, a village in Namakkal district. He studied at a government school, went on to complete a B.Sc and MCA, and joined a Chennai software startup in 2011 on a salary of Rs 3,500.</p>
              <p>Over nine years he grew from Junior Software Developer to Technical Lead. He then started Yaa Creations with Rs 1 lakh from his brother and two laptops.</p>
              <p>Lockdowns, debt and an unpaid client nearly ended it. His family stood by him, new projects arrived, and the team grew year after year.</p>
              <p>What began in 2019 is now a team of more than 25 people, building web, mobile and AI solutions for clients in India and overseas.</p>
            </div>
            <aside className="pr-thanks">
              <h3>Thank you for the recognition!</h3>
              <p>We are truly grateful to every news channel, publication and social media community that shared the journey of <b>Yaa Creations</b> and our founder, <b>Eswaran Arumugam</b>.</p>
            </aside>
          </div>

          <h3 className="pr-band"><span>As covered by the press</span></h3>
          <ul className="pr-wall" aria-label="Media coverage">
            {LINKED.map(({ id, name, href }) => {
              const mark = <span className={`pr-mark m-${id}`} aria-hidden="true">{MARK[id]}</span>;
              return (
                <li key={id}>
                  {href ? (
                    <a href={href} target="_blank" rel="noopener">
                      {mark}
                      <span className="sr-only">{name}</span>
                      <span className="pr-go" aria-hidden="true">↗</span>
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  ) : (
                    <div>{mark}<span className="sr-only">{name}</span></div>
                  )}
                </li>
              );
            })}
          </ul>
        </article>
      </div>
    </section>
  );
}
