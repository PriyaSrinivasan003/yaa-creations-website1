import Link from 'next/link';
import Counters from '@/components/Counters';
import ServicesFx from '@/components/ServicesFx';
import { SERVICES, TECH_GROUPS } from '@/lib/services';

export const metadata = {
  title: "Services | Yaa Creations",
  description: "AI and machine learning, custom software, web and mobile apps, UI/UX design, maintenance and support, and staff augmentation from Yaa Creations.",
};

const PROCESS = [
  ['Discovery', 'In-depth consultation to understand your vision.'],
  ['Strategy', 'Solution design and the right technology choices.'],
  ['Development', 'Agile, iterative software creation.'],
  ['Testing', 'Quality assurance and performance validation.'],
  ['Deployment', 'Smooth implementation and system integration.'],
  ['Support', 'Ongoing maintenance and continuous improvement.'],
];

// Human meets machine: warm and cool node clusters reaching toward a glowing core (SVG + CSS).
function AiStage() {
  const L = [[40, 150], [90, 90], [95, 210], [150, 140], [160, 250], [205, 190], [210, 85], [250, 150]];
  const R = [[560, 150], [510, 90], [505, 210], [450, 140], [440, 250], [395, 190], [390, 85], [350, 150]];
  const link = (pts, tone) => pts.slice(0, -1).map((a, i) => [a, pts[(i * 3 + 2) % pts.length], tone]).concat(pts.map((a) => [a, [300, 150], tone]));
  const lines = [...link(L, 'w'), ...link(R, 'c')];
  const chips = ['Predict', 'Automate', 'Understand', 'See'];
  return (
    <div className="ai-stage" data-rv="" aria-hidden="true">
      <div className="ai-copy">
        <p className="ai-kicker">Human insight · machine intelligence</p>
        <h3>Where your know-how meets <span>intelligent software.</span></h3>
        <ul>{chips.map((c) => <li key={c}>{c}</li>)}</ul>
      </div>
      <div className="ai-scene">
        <svg viewBox="0 0 600 300" preserveAspectRatio="xMidYMid slice">
          <defs>
            <radialGradient id="aiCore"><stop offset="0" stopColor="#fff" /><stop offset=".35" stopColor="#ffd9a0" /><stop offset="1" stopColor="#ff8e01" stopOpacity="0" /></radialGradient>
          </defs>
          {lines.map(([a, b, t], i) => (
            <line key={i} className={`ai-l ${t}`} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} style={{ '--k': i }} />
          ))}
          {L.map(([x, y], i) => <circle key={`l${i}`} className="ai-n w" cx={x} cy={y} r={i % 3 ? 4 : 6} style={{ '--k': i }} />)}
          {R.map(([x, y], i) => <circle key={`r${i}`} className="ai-n c" cx={x} cy={y} r={i % 3 ? 4 : 6} style={{ '--k': i }} />)}
          <circle className="ai-halo" cx="300" cy="150" r="70" fill="url(#aiCore)" />
          <circle className="ai-core" cx="300" cy="150" r="14" />
          <circle className="ai-ring" cx="300" cy="150" r="30" />
          <circle className="ai-ring r2" cx="300" cy="150" r="30" />
        </svg>
        <span className="ai-tag ai-t1">Your data</span>
        <span className="ai-tag ai-t2">Trained model</span>
      </div>
    </div>
  );
}

// Floating app-window scene for the Custom Software section (pure CSS).
function Win({ cls, children }) {
  return (
    <div className={`cw ${cls}`}>
      <div className="cw-bar"><i /><i /><i /></div>
      <div className="cw-body">{children}</div>
    </div>
  );
}
function CustomStage() {
  return (
    <div className="cs-stage" data-rv="" aria-hidden="true">
      <div className="cs-copy">
        <h3>Software shaped around <span>your</span> business.</h3>
        <p>Dashboards, portals and platforms, designed and built piece by piece to fit how you work.</p>
        <ul><li>Discovery</li><li>Design</li><li>Build</li><li>Launch</li></ul>
      </div>
      <div className="cs-scene">
        <i className="cs-shadow" />
        <Win cls="cw-main">
          <div className="cw-nav"><b /><span /><span /><em>Log in</em></div>
          <div className="cw-grid">
            <div className="cw-tile cw-wide"><u className="cw-pic" /><div className="cw-lines"><b /><i /><i /><em>Open</em></div></div>
            <div className="cw-tile"><div className="cw-lines"><b /><i /><i /></div></div>
            <div className="cw-tile cw-dark"><u className="cw-pic" /></div>
            <div className="cw-tile"><u className="cw-pic" /><div className="cw-lines"><b /><i /></div></div>
            <div className="cw-tile cw-dark"><div className="cw-lines"><b /><i /></div></div>
          </div>
        </Win>
        <Win cls="cw-a"><div className="cw-user"><u /><div className="cw-lines"><b /><i /></div></div><div className="cw-lines"><i /><i /></div></Win>
        <Win cls="cw-b"><div className="cw-lines"><b /><i /></div></Win>
        <Win cls="cw-c"><div className="cw-dots"><u /><u /><u /></div><div className="cw-lines"><i /></div></Win>
        <Win cls="cw-d"><div className="cw-bars"><u /><u /><u /><u /><u /></div></Win>
        <Win cls="cw-e"><u className="cw-pic" /><div className="cw-lines"><i /><em>Connect</em></div></Win>
      </div>
    </div>
  );
}

// Animated phone mockup for the Mobile Apps section (pure CSS, no client JS).
function MobileStage() {
  const chips = ['Native iOS & Android', 'Cross-platform', 'Secure by design', 'App store ready'];
  return (
    <div className="mx-stage" data-rv="" aria-hidden="true">
      <div className="mx-copy">
        <h3>Apps people <span>keep</span> on their home screen.</h3>
        <p>Fast, polished and built to scale.</p>
      </div>
      <div className="mx-scene">
        <i className="mx-disc" />
        <i className="mx-bubble"><b /><b /></i>
        <i className="mx-dot mx-d1" /><i className="mx-dot mx-d2" /><i className="mx-dot mx-d3" />
        <i className="mx-x">+</i>
        <div className="mx-phone">
          <span className="mx-notch" />
          <div className="mx-screen">
            <div className="mx-top"><b /><span /></div>
            <div className="mx-hero"><em /><em /><u>Get started</u></div>
            <div className="mx-feed">
              <div className="mx-card"><b /><i /><i /></div>
              <div className="mx-card"><b /><i /><i /></div>
              <div className="mx-card"><b /><i /><i /></div>
              <div className="mx-card"><b /><i /><i /></div>
            </div>
            <div className="mx-tabs"><i /><i /><i className="mx-fab" /><i /><i /></div>
          </div>
        </div>
        {chips.map((c, i) => (
          <span key={c} className={`mx-chip mx-c${i + 1}`}><svg viewBox="0 0 16 16"><path d="M3 8.500l3.200 3.200L13 4.800" /></svg>{c}</span>
        ))}
      </div>
    </div>
  );
}

export default function ServicesPage() {
  return (
    <>
      <main id="main" className="services">
        <section className="wrap page-hero sv-hero">
          <p className="eyebrow">Services</p>
          <div className="sv-hero-grid">
            <h1>The craft behind <span className="accent">your software.</span></h1>
            <div>
              <p className="lede">Our days are made of discovery calls, design reviews, clean code and careful releases. We build, run and improve software with the same care, project after project.</p>
              <p className="sv-sign">This is Yaa Creations.</p>
            </div>
          </div>
        </section>

        <nav className="svc-nav" aria-label="Services">
          {SERVICES.map((s) => <a key={s.id} href={`#${s.id}`}>{s.name}</a>)}
        </nav>

        {SERVICES.map((s, n) => (
          <section key={s.id} id={s.id} className={n % 2 ? 'svc svc-alt' : 'svc'} aria-labelledby={`${s.id}-title`}>
            <div className="wrap">
              <header className="svc-head" data-rv="">
                <div className="svc-art">
                  <span className="svc-no mono" aria-hidden="true">{String(n + 1).padStart(2, '0')}</span>
                  <img src={`/services/${s.id}.svg`} alt="" loading="lazy" />
                </div>
                <div>
                  <h2 id={`${s.id}-title`}>{s.name}</h2>
                  <p className="svc-tag">{s.tagline}</p>
                  <p className="svc-intro">{s.intro}</p>
                </div>
              </header>

              {s.id === 'ai' && <AiStage />}
              {s.id === 'mobile' && <MobileStage />}
              {s.id === 'custom' && <CustomStage />}

              <ul className="svc-offers" data-rv="">
                {s.offers.map(([title, text], i) => (
                  <li key={title} style={{ '--d': `${i * 80}ms` }}>
                    <span className="svc-tick" aria-hidden="true"><svg viewBox="0 0 16 16"><path d="M3 8.5l3.200 3.200L13 4.800" /></svg></span>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </li>
                ))}
              </ul>

              {s.steps && (
                <div className="svc-steps" data-rv="">
                  <h3 className="svc-sub">How we work</h3>
                  <ol>
                    {s.steps.map((step, i) => (
                      <li key={step} style={{ '--d': `${i * 90}ms` }}>
                        <span className="mono">{i + 1}</span>
                        <b>{step}</b>
                        <span>{s.stepNotes?.[i]}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              )}

              {s.perks && (
                <div className="svc-perks" data-rv="">
                  <h3 className="svc-sub">{s.perksLabel}</h3>
                  <ul>{s.perks.map((p) => <li key={p}>{p}</li>)}</ul>
                </div>
              )}
            </div>
          </section>
        ))}

        <section className="section svc-process" aria-labelledby="process-title">
          <div className="wrap">
            <header className="section-head">
              <p className="eyebrow">Our development process</p>
              <h2 id="process-title">Six steps, no surprises.</h2>
            </header>
            <ol className="proc" data-rv="">
              {PROCESS.map(([title, text], i) => (
                <li key={title} style={{ '--d': `${i * 120}ms` }}>
                  <span className="proc-dot mono">{i + 1}</span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="section light" aria-labelledby="tech-title">
          <div className="wrap">
            <header className="section-head">
              <p className="eyebrow">Technology</p>
              <h2 id="tech-title">Technologies we excel in</h2>
            </header>
            <div className="tech-groups">
              {TECH_GROUPS.map(([group, items]) => (
                <div key={group} data-rv="">
                  <h3>{group}</h3>
                  <ul className="tg-icons">
                    {items.map(([name, icon]) => (
                      <li key={name}>
                        <i><img src={`/tech/${icon}.svg`} alt="" width="24" height="24" loading="lazy" /></i>
                        {name}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section cta-band">
          <div className="wrap">
            <h2>What should we build for you?</h2>
            <Link className="btn btn-solid" href="/contact">Book a Demo</Link>
          </div>
        </section>
      </main>
      <ServicesFx />
      <Counters />
    </>
  );
}
