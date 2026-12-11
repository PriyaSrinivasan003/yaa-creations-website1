import Counters from '@/components/Counters';

export const metadata = {
  title: "Careers | Yaa Creations",
  description: "Do big-city work, close to home.",
};

export default function CareersPage() {
  return (
    <>
      <main id="main">
        <section className="wrap page-hero">
          <p className="eyebrow">Careers</p>
          <h1>Do big-city work, close to <span className="accent">home.</span></h1>
          <p className="lede">We study new technology every day, discuss it as a team and build with it.</p>
          <a className="btn btn-solid" href="mailto:hr@yaacreations.com">Write to hr@yaacreations.com</a>
        </section>
        <section className="section light" aria-labelledby="stack-title">
          <div className="wrap">
            <header className="section-head">
              <p className="eyebrow">Technology</p>
              <h2 id="stack-title">What you could work with</h2>
            </header>
            <ul className="tech">
              <li>React</li>
              <li>Angular</li>
              <li>.NET</li>
              <li>Node.js</li>
              <li>React Native</li>
              <li>Flutter</li>
              <li>Python</li>
              <li>Java</li>
              <li>PHP</li>
              <li>C#</li>
              <li>MySQL</li>
              <li>PostgreSQL</li>
              <li>MongoDB</li>
              <li>AWS</li>
              <li>Azure</li>
              <li>Google Cloud</li>
            </ul>
          </div>
        </section>
      </main>
      <Counters />
    </>
  );
}
