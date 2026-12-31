import Link from 'next/link';
import Counters from '@/components/Counters';
import ServicesFx from '@/components/ServicesFx';
import ServiceFigures from '@/components/ServiceFigures';
import { SERVICES, TECH_GROUPS } from '@/lib/services';

export const metadata = {
  alternates: { canonical: '/services' },
  title: 'Services | Yaa Creations',
  description: 'AI and machine learning, custom software, web and mobile apps, UI/UX design, maintenance and support, and staff augmentation from Yaa Creations.',
};

const PROCESS = [
  ['Discovery', 'In-depth consultation to understand your vision.'],
  ['Strategy', 'Solution design and the right technology choices.'],
  ['Development', 'Agile, iterative software creation.'],
  ['Testing', 'Quality assurance and performance validation.'],
  ['Deployment', 'Smooth implementation and system integration.'],
  ['Support', 'Ongoing maintenance and continuous improvement.'],
];

// Figures as published on yaacreations.com
const FACTS = [
  [100, '+', 'Successful projects delivered'],
  [95, '%', 'Client satisfaction rate'],
  [4, '+', 'Major industry sectors served'],
  [2019, '', 'Building software since'],
];

const pad = (n) => String(n + 1).padStart(2, '0');

export default function ServicesPage() {
  return (
    <>
      <main id="main" className="services">
        {/* Opening statement */}
        <section className="sx-hero graph">
          <div className="wrap">
          <p className="eyebrow">Services · {SERVICES.length} ways we work with you</p>
          <h1>We build. We run. We improve.</h1>
          <div className="sx-hero-foot">
            <p className="lede">Every business is different, so your software should be too. We are a strategic technology partner, not just a software company, serving Rasipuram, India, Singapore and Canada.</p>
            <Link className="btn btn-solid" href="/contact">Start with a brief <span aria-hidden="true">→</span></Link>
          </div>
          </div>
        </section>

        <section className="wrap sx-facts rule-grid" aria-label="Yaa Creations in numbers">
          {FACTS.map(([n, mark, label]) => (
            <p key={label}><strong className="mono"><span data-count={n}>{n}</span>{mark}</strong><span>{label}</span></p>
          ))}
        </section>

        {/* Index of everything we do */}
        <nav className="wrap sx-index" aria-label="Services">
          <h2 className="sx-index-title">Jump to a service</h2>
          <ol>
            {SERVICES.map((s, n) => (
              <li key={s.id}>
                <a href={`#${s.id}`}>
                  <span className="mono">{pad(n)}</span>
                  <b>{s.name}</b>
                  <em>{s.tagline}</em>
                  <span className="sx-go" aria-hidden="true">↓</span>
                </a>
              </li>
            ))}
          </ol>
        </nav>

        {/* One block per service */}
        {SERVICES.map((s, n) => (
          <section key={s.id} id={s.id} className="sx-svc" aria-labelledby={`${s.id}-title`}>
            <div className="wrap sx-grid">
              <header className="sx-side" data-rv="">
                <p className="eyebrow">Service {pad(n)}</p>
                {/* The service's figure, drawn in dots as you scroll (ServiceFigures). The small drawing is the fallback. */}
                <div className="sx-fig">
                  <canvas data-fig={s.id} aria-hidden="true" />
                  <img className="sx-art" src={`/services/${s.id}.svg`} alt="" loading="lazy" />
                </div>
                <h2 id={`${s.id}-title`}>{s.name}</h2>
                <p className="sx-tag">{s.tagline}</p>
                <p className="sx-intro">{s.intro}</p>
              </header>

              <div className="sx-main">
                <h3 className="sx-sub">What we offer</h3>
                <ul className="sx-offers">
                  {s.offers.map(([title, text], i) => (
                    <li key={title} data-rv="" style={{ '--d': `${i * 60}ms` }}>
                      <h4>{title}</h4>
                      <p>{text}</p>
                    </li>
                  ))}
                </ul>

                {s.steps && (
                  <div className="sx-steps" data-rv="">
                    <h3 className="sx-sub">How we work</h3>
                    <ol>
                      {s.steps.map((step, i) => (
                        <li key={step}>
                          <span className="eyebrow">Step {i + 1}</span>
                          <b>{step}</b>
                          <span>{s.stepNotes?.[i]}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                )}

                {s.perks && (
                  <div className="sx-perks" data-rv="">
                    <h3 className="sx-sub">{s.perksLabel}</h3>
                    <ul>{s.perks.map((p) => <li key={p}>{p}</li>)}</ul>
                  </div>
                )}
              </div>
            </div>
          </section>
        ))}

        {/* Process */}
        <section className="sx-process" aria-labelledby="process-title">
          <div className="wrap">
            <p className="eyebrow">Our development process</p>
            <h2 id="process-title">Six steps, no surprises.</h2>
            <ol className="sx-proc rule-grid">
              {PROCESS.map(([title, text], i) => (
                <li key={title} data-rv="" style={{ '--d': `${i * 90}ms` }}>
                  <span className="eyebrow">Step {i + 1}</span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Technology */}
        <section className="sx-tech" aria-labelledby="tech-title">
          <div className="wrap">
            <p className="eyebrow">Technology</p>
            <h2 id="tech-title">Technologies we excel in</h2>
            <div className="sx-tech-grid">
              {TECH_GROUPS.map(([group, items]) => (
                <div key={group} data-rv="">
                  <h3>{group}</h3>
                  <ul>
                    {items.map(([name, icon]) => (
                      <li key={name}><i><img src={`/tech/${icon}.svg`} alt="" width="24" height="24" loading="lazy" /></i>{name}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

      </main>
      <ServicesFx />
      <ServiceFigures />
      <Counters />
    </>
  );
}
