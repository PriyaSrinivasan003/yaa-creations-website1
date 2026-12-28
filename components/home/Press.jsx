// Home: the press section, set as a newspaper front page. Each outlet at the foot opens its article.
// It unfolds along the centre crease as it scrolls in (see HomeEffects).
import Link from 'next/link';
import { PRESS } from '@/lib/press';

// The names, set in type to echo each outlet's own masthead.
const MARK = {
  yourstory: 'YOURSTORY',
  toi: 'TOI',
  et: 'ET',
  goodreturns: <>good<b>₹</b>eturns</>,
  oneindia: 'Oneindia',
  readprism: <><i />read<b>Prism</b>.news</>,
  kranti: <span lang="hi">कैपिटल<br />क्रांति</span>,
  moneycontrol: <><b>money</b><b>control</b></>,
  timesindia: 'Times India',
  msn: 'msn',
  dailyhunt: 'dailyhunt',
  tamiltech: <><b lang="ta">தமிழ்</b>Tech</>,
  money9: <>MONEY<b>9</b></>,
  foxdaily: 'The Fox Daily',
  dakshin: 'Dakshin',
  pinnacle: <>DAILY<br />PINNACLE</>,
};

export default function Press() {
  return (
    <section className="h-press" aria-labelledby="press-title">
      <div className="pr-page">
        <div className="pr-sheet" aria-hidden="true" />
        <div className="wrap">
          <div className="pr-ears">
            <span>Rasipuram, Tamil Nadu</span>
            <span>A press page by Yaa Creations</span>
            <span>Since 2019</span>
          </div>
          <p className="pr-nameplate">Yaa Creations in the News</p>
          <div className="pr-folio">
            <span>Press coverage, September to November 2026</span>
            <Link href="/news">All coverage <span aria-hidden="true">→</span></Link>
          </div>

          <h2 id="press-title">A village story <em>the nation read.</em></h2>
          <p className="pr-standfirst">He began with two laptops and a loan from his brother. The company is still in Namakkal district, and its clients are in seven countries.</p>

          <div className="pr-front">
            <div className="pr-story">
              <p className="pr-by">Our story, written by Yaa Creations</p>
              <div className="pr-cols">
                <p>Eswaran Arumugam comes from Pallipatti, a village in Namakkal district. He studied at a government school, went on to complete a B.Sc and MCA, and joined a Chennai software startup in 2011 on a salary of Rs 3,500.</p>
                <p>Over nine years he grew from Junior Software Developer to Technical Lead. He then started Yaa Creations with Rs 1 lakh from his brother and two laptops.</p>
                <p>Lockdowns, debt and an unpaid client nearly ended it. His family stood by him, new projects arrived, and the team grew year after year.</p>
                <p>What began in 2019 is now a team of more than 25 people, building web, mobile and AI solutions for clients in India and overseas.</p>
              </div>
            </div>
            <figure className="pr-photo">
              <img src="/eswaran.jpg" alt="Eswaran Arumugam" width="400" height="400" loading="lazy" />
              <figcaption>Eswaran Arumugam, Co-Founder and CEO of Yaa Creations.</figcaption>
            </figure>
            <aside className="pr-thanks">
              <h3>Thank you for <span>the recognition!</span></h3>
              <p>We are truly grateful to every news channel, publication and social media community that shared the journey of <b>Yaa Creations</b> and our founder, <b>Eswaran Arumugam</b>.</p>
            </aside>
          </div>

          <h3 className="pr-band">As covered by the press</h3>
          <ul className="pr-wall" aria-label="Media coverage">
            {PRESS.map(({ id, name, href }) => {
              const mark = <span className={`pr-mark m-${id}`} aria-hidden="true">{MARK[id]}</span>;
              return (
                <li key={id}>
                  {href ? (
                    <a href={href} target="_blank" rel="noopener">
                      {mark}
                      <span className="sr-only">{name}: </span>
                      <span className="pr-go">Read the story <span aria-hidden="true">↗</span></span>
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  ) : (
                    <div>{mark}<span className="sr-only">{name}</span></div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
