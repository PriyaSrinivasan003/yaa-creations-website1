import Link from 'next/link';
import Counters from '@/components/Counters';

export const metadata = {
  title: "Services | Yaa Creations",
  description: "AI and machine learning, custom software, web and mobile apps, UI/UX, support and staff augmentation.",
};

export default function ServicesPage() {
  return (
    <>
      <main id="main">
        <section className="wrap page-hero">
          <p className="eyebrow">Services</p>
          <h1>What we <span className="accent">make.</span></h1>
          <p className="lede">Seven ways we can work with you.</p>
        </section>
        <section className="section">
          <div className="wrap service-list">
            <article>
              <img src="/services/ai.svg" alt="" loading="lazy" />
              <h2>AI & Machine Learning</h2>
              <p>Add prediction, automation and smart assistants to your business.</p>
            </article>
            <article>
              <img src="/services/custom.svg" alt="" loading="lazy" />
              <h2>Custom Software</h2>
              <p>Build systems around the way you work.</p>
            </article>
            <article>
              <img src="/services/web.svg" alt="" loading="lazy" />
              <h2>Web Applications</h2>
              <p>Fast, secure apps that grow with you.</p>
            </article>
            <article>
              <img src="/services/mobile.svg" alt="" loading="lazy" />
              <h2>Mobile Apps</h2>
              <p>Android and iOS apps people enjoy using.</p>
            </article>
            <article>
              <img src="/services/uiux.svg" alt="" loading="lazy" />
              <h2>UI/UX Design</h2>
              <p>Clear screens designed around real users.</p>
            </article>
            <article>
              <img src="/services/support.svg" alt="" loading="lazy" />
              <h2>Maintenance & Support</h2>
              <p>Keep your software secure and up to date.</p>
            </article>
            <article>
              <img src="/services/staff.svg" alt="" loading="lazy" />
              <h2>Staff Augmentation</h2>
              <p>Add our developers to your team.</p>
            </article>
          </div>
        </section>
        <section className="section light" aria-labelledby="tech-title">
          <div className="wrap">
            <header className="section-head">
              <p className="eyebrow">Technology</p>
              <h2 id="tech-title">What we build with</h2>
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
