'use client';

// Home products: a switcher. The five names stand in a list; the chosen one opens on the stage beside it with its
// store screenshots fanned out, what it does and where to go next. It moves on by itself every few seconds until
// someone chooses. The Products page has the details.
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { PRODUCTS, SHOTS } from '@/lib/products';

const host = (url) => new URL(url).hostname.replace(/^www\./, '');
const STEP = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 };

export default function Products() {
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);
  const [seen, setSeen] = useState(false);
  const root = useRef(null);
  const tabs = useRef([]);

  // The timer only runs while the section is on screen.
  useEffect(() => {
    const watch = new IntersectionObserver(([entry]) => setSeen(entry.isIntersecting), { threshold: 0.35 });
    watch.observe(root.current);
    return () => watch.disconnect();
  }, []);

  const choose = (i) => {
    setAuto(false);
    setActive(i);
  };
  const onKey = (e) => {
    const last = PRODUCTS.length - 1;
    const next = e.key === 'Home' ? 0 : e.key === 'End' ? last : e.key in STEP ? (active + STEP[e.key] + last + 1) % (last + 1) : -1;
    if (next < 0) return;
    e.preventDefault();
    choose(next);
    tabs.current[next].focus();
  };

  return (
    <section className="h-section h-products mist" aria-labelledby="products-title">
      <div className="wrap">
        <header className="h-head">
          <h2 id="products-title">Five products of our own. <span>Designed, built and run by our team, live on Google Play and the App Store.</span></h2>
          <Link className="h-link" href="/products">All products <span aria-hidden="true">→</span></Link>
        </header>

        <div ref={root} className={`ps${auto ? ' is-auto' : ''}${seen ? ' is-seen' : ''}`}>
          <div className="ps-tabs" role="tablist" aria-label="Our products" onKeyDown={onKey}>
            {PRODUCTS.map((p, i) => (
              <button
                key={p.slug}
                ref={(el) => { tabs.current[i] = el; }}
                type="button"
                role="tab"
                id={`ps-tab-${p.slug}`}
                className={`ps-tab c-${p.slug}`}
                aria-selected={i === active}
                aria-controls={`ps-panel-${p.slug}`}
                tabIndex={i === active ? 0 : -1}
                onClick={() => choose(i)}
                onPointerEnter={(e) => e.pointerType === 'mouse' && setActive(i)}
              >
                <span className="ps-no mono" aria-hidden="true">0{i + 1}</span>
                <img src={`/apps/${p.apps[0].id}/icon.webp`} width="160" height="160" alt="" loading="lazy" decoding="async" />
                <span className="ps-name">{p.name}</span>
                <span className="ps-kind">{p.kind}</span>
                <span className="ps-arrow" aria-hidden="true">→</span>
                {/* The line fills while this product is showing; when it is full the next one opens */}
                {i === active && <i className="ps-bar" onAnimationEnd={() => setActive((i + 1) % PRODUCTS.length)} />}
              </button>
            ))}
          </div>

          <div className="ps-stage">
            {PRODUCTS.map((p, i) => {
              const app = p.apps[0];
              const stores = p.apps.some((a) => a.apple) ? 'Android and iOS' : 'Android';
              return (
                <article
                  key={p.slug}
                  role="tabpanel"
                  id={`ps-panel-${p.slug}`}
                  aria-labelledby={`ps-tab-${p.slug}`}
                  className={`ps-panel c-${p.slug}${i === active ? ' is-on' : ''}`}
                  inert={i !== active}
                >
                  <div className="ps-shots stage" aria-hidden="true">
                    <span className="ps-ghost">0{i + 1}</span>
                    {SHOTS[app.id].slice(0, 3).map((s) => (
                      <img key={s.src} src={s.src} width={s.width} height={s.height} alt="" loading="lazy" decoding="async" />
                    ))}
                  </div>
                  <div className="ps-info">
                    <div className="ps-lead">
                      <p className="ps-meta">{p.kind} · {p.apps.length > 1 ? `${p.apps.length} apps` : '1 app'} · {stores}</p>
                      <h3>{p.name}</h3>
                      <p className="ps-hook">{p.hook}</p>
                      <p className="ps-sum">{app.summary}</p>
                    </div>
                    <ul className="ps-points">
                      {app.features.map((f) => <li key={f}>{f}</li>)}
                    </ul>
                    <p className="ps-go">
                      <Link className="btn btn-solid btn-small" href={`/products#${p.slug}`}>See {p.name} <span aria-hidden="true">→</span></Link>
                      {p.link && (
                        <a className="h-link" href={p.link} target="_blank" rel="noopener">
                          {host(p.link)} <span aria-hidden="true">↗</span><span className="sr-only"> (opens in a new tab)</span>
                        </a>
                      )}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
