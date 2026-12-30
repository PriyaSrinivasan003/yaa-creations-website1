import Link from 'next/link';
import JourneyEffects from '@/components/JourneyEffects';

export const metadata = {
  alternates: { canonical: '/journey' },
  title: "Our Journey, 2019 to 2026 | Yaa Creations",
  description: "Yaa Creations from 2019 to 2026: from Rasipuram to the World.",
};

export default function JourneyPage() {
  return (
    <>
      <main id="main">
        <section className="trail night graph" aria-labelledby="journey-title">
          <div className="track">
            <svg className="wire wire-dim" aria-hidden="true">
              <path />
            </svg>
            <svg className="wire wire-lit" aria-hidden="true">
              <path />
            </svg>
            <div className="panel intro">
              <p className="eyebrow">Our Journey</p>
              <h1 id="journey-title">It started small, in <span className="accent">Rasipuram.</span></h1>
              <span className="node seed is-lit" aria-hidden="true" />
              <p className="before">In <span className="mono">2011</span>, Eswaran begins his software career in Chennai. In <span className="mono">2019</span>, with two laptops, Yaa Creations begins.</p>
              <p className="hint">Scroll to follow the line.</p>
            </div>
            <ol className="years">
              <li className="panel year" id="y2019">
                <figure className="photo has-img">
                  <img src="/life/lamp.jpg" width="1200" height="1599" loading="lazy" style={{ objectPosition: '50% 25%' }} alt="A traditional lamp being lit in front of the Yaa Creations logo at the office" />
                </figure>
                <span className="node" aria-hidden="true" />
                <div className="story">
                  <h2 className="mono">2019</h2>
                  <p>Yaa Creations is founded.</p>
                </div>
              </li>
              <li className="panel year" id="y2020">
                <figure className="photo has-img">
                  <img src="/life/team.jpg" width="1600" height="1200" loading="lazy" style={{ objectPosition: '50% 60%' }} alt="The Yaa Creations team standing together inside the office" />
                </figure>
                <span className="node" aria-hidden="true" />
                <div className="story">
                  <h2 className="mono">2020</h2>
                  <p>Office opens near home; the team faces the lockdown.</p>
                </div>
              </li>
              <li className="panel year" id="y2021">
                <figure className="photo has-img">
                  <img src="/life/outing.jpg" width="1600" height="1200" loading="lazy" style={{ objectPosition: '50% 70%' }} alt="The Yaa Creations team on an outing, gathered outside under a tiled roof" />
                </figure>
                <span className="node" aria-hidden="true" />
                <div className="story">
                  <h2 className="mono">2021</h2>
                  <p>A small team rebuilds, project by project.</p>
                </div>
              </li>
              <li className="panel year" id="y2022">
                <figure className="photo has-img">
                  <img src="/life/teamlunch.jpg" width="1600" height="1200" loading="lazy" style={{ objectPosition: '50% 75%' }} alt="The Yaa Creations team outside a hotel after a team lunch" />
                </figure>
                <span className="node" aria-hidden="true" />
                <div className="story">
                  <h2 className="mono">2022</h2>
                  <p>Team grows to 7.</p>
                </div>
              </li>
              <li className="panel year" id="y2023">
                <figure className="photo has-img">
                  <img src="/journey/2024-anniversary.jpg" width="1600" height="1200" loading="lazy" alt="The Yaa Creations team gathered around a cake at the company's 5th anniversary celebration in 2024" />
                </figure>
                <span className="node" aria-hidden="true" />
                <div className="story">
                  <h2 className="mono range">2023–25</h2>
                  <p>Team passes 20; work reaches overseas clients. In 2024 the team celebrates five years.</p>
                </div>
              </li>
              <li className="panel year" id="y2026">
                <figure className="photo has-img">
                  <img src="/life/pongal.jpg" width="1600" height="1200" loading="lazy" style={{ objectPosition: '50% 30%' }} alt="The Yaa Creations team in traditional dress celebrating Pongal 2026 at the office" />
                </figure>
                <span className="node" aria-hidden="true" />
                <div className="story">
                  <h2 className="mono">2026</h2>
                  <p>Five products and seven countries.</p>
                </div>
              </li>
            </ol>
            <div className="panel finale">
              <span className="node" aria-hidden="true" />
              <h2>From Rasipuram to the World.</h2>
              <canvas className="map" role="img" aria-label="World map with lines from Rasipuram to India, Sri Lanka, Singapore, Malaysia, Qatar, Germany and Canada" />
              <ul className="lit-list">
                <li>India</li>
                <li>Sri Lanka</li>
                <li>Singapore</li>
                <li>Malaysia</li>
                <li>Qatar</li>
                <li>Germany</li>
                <li>Canada</li>
              </ul>
              <Link className="btn btn-solid" href="/contact">Book a Demo</Link>
            </div>
          </div>
          <nav className="year-nav" aria-label="Jump to a year">
            <button type="button" className="mono" data-year="2019">2019</button>
            <button type="button" className="mono" data-year="2020">2020</button>
            <button type="button" className="mono" data-year="2021">2021</button>
            <button type="button" className="mono" data-year="2022">2022</button>
            <button type="button" className="mono" data-year="2023">2023–25</button>
            <button type="button" className="mono" data-year="2026">2026</button>
          </nav>
        </section>
      </main>
      <JourneyEffects />
    </>
  );
}
