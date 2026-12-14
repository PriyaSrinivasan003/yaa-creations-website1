// Home: a loose collage of real moments from the office, linking to the full gallery.
import Link from 'next/link';

const SHOTS = [
  ['/life/anniversary.jpg', '5th Anniversary', 'Five years of building together', '50% 45%'],
  ['/life/pongal.jpg', 'Pongal 2026', 'Tradition at the heart of our office', '50% 40%'],
  ['/life/team.jpg', 'The Yaa family', 'Everyone together at the office', '50% 45%'],
  ['/life/outing.jpg', 'Team outing', 'Good food, better conversations', '50% 50%'],
  ['/life/movie.jpg', 'Movie day', 'A team outing to the cinema', '50% 60%'],
];

export default function LifeStrip() {
  return (
    <section className="h-section h-life" aria-labelledby="life-title">
      <div className="wrap">
        <header className="h-head">
          <h2 id="life-title">Life at Yaa. <span>Work hard. Celebrate harder.</span></h2>
          <Link className="h-link" href="/life">See the full gallery <span aria-hidden="true">→</span></Link>
        </header>
        <ul className="life-collage">
          {SHOTS.map(([src, title, text, focus], i) => (
            <li key={src} className={`shot s${i + 1}`}>
              <img src={src} alt={`${title}: ${text}`} width="800" height="600" loading="lazy" style={{ objectPosition: focus }} />
              <span className="cap"><b>{title}</b>{text}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
