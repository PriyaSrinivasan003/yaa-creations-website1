'use client';

// Our products, one section each: name, the app's screenshots, what it does and where to get it.
// Product data lives in lib/products.js.
import { useEffect, useRef, useState } from 'react';
import { PRODUCTS, SHOTS } from '@/lib/products';

function Store({ href, store, app }) {
  return (
    <a className="btn pp-store" href={href} target="_blank" rel="noopener">
      {store === 'Google Play' ? (
        <svg className="pp-play" viewBox="0 0 24 24" aria-hidden="true">
          <path fill="#4285f4" stroke="#4285f4" d="M3.6 2.2v19.6L12.6 12z" />
          <path fill="#34a853" stroke="#34a853" d="M3.6 2.2l12.6 7L12.6 12z" />
          <path fill="#ea4335" stroke="#ea4335" d="M3.6 21.800l12.600-7L12.600 12z" />
          <path fill="#fbbc04" stroke="#fbbc04" d="M16.200 9.200l4.900 2.800-4.900 2.800L12.600 12z" />
        </svg>
      ) : (
        <svg className="pp-apple" viewBox="0 0 24 24" aria-hidden="true"><path d="M12.152 6.896c-.948 0-2.415-1.078-3.960-1.040-2.040.027-3.910 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.090 1.013 1.454 2.208 3.090 3.792 3.039 1.520-.065 2.090-.987 3.935-.987 1.831 0 2.350.987 3.960.948 1.637-.026 2.676-1.480 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.220-4.857-.026-3.040 2.480-4.494 2.597-4.559-1.429-2.090-3.623-2.324-4.390-2.376-2-.156-3.675 1.090-4.610 1.090zM15.530 3.830c.843-1.012 1.400-2.427 1.245-3.830-1.207.052-2.662.805-3.532 1.818-.780.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701" /></svg>
      )}
      {store}
      <span className="sr-only"> listing for {app} (opens in a new tab)</span>
    </a>
  );
}

function Product({ p }) {
  const [current, setCurrent] = useState(0);
  const rail = useRef(null);
  const app = p.apps[current];
  const shots = [...SHOTS[app.id], ...(app.more ?? [])];

  // A newly chosen app starts at its first picture.
  useEffect(() => { rail.current.scrollLeft = 0; }, [current]);

  const slide = (direction) => {
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    rail.current.scrollBy({ left: direction * rail.current.clientWidth * 0.7, behavior: calm ? 'auto' : 'smooth' });
  };

  return (
    <section className={`pp c-${p.slug}`} aria-labelledby={`${p.slug}-title`}>
      <div className="pp-inner">
        <div className="pp-art">
          <ul className="rail stage" ref={rail} tabIndex={0} aria-label={`${app.name} screenshots`}>
            {shots.map((s) => (
              <li key={s.src}><img src={s.src} width={s.width} height={s.height} alt={s.alt} loading="lazy" /></li>
            ))}
          </ul>
          <div className="rail-keys">
            <button type="button" onClick={() => slide(-1)} aria-label={`Earlier ${app.name} screenshots`}>←</button>
            <button type="button" onClick={() => slide(1)} aria-label={`More ${app.name} screenshots`}>→</button>
          </div>
        </div>

        <div className="pp-text">
          <p className="eyebrow pp-kind">{p.kind}</p>
          <h2 id={`${p.slug}-title`}>{p.name}</h2>
          <p className="pp-hook">{p.hook}</p>
          {p.apps.length > 1 && (
            <div className="pp-tabs" role="group" aria-label={`${p.name} apps`}>
              {p.apps.map((a, i) => (
                <button key={a.id} type="button" aria-pressed={i === current} onClick={() => setCurrent(i)}>{a.tab}</button>
              ))}
            </div>
          )}
          <div className="pp-app">
            <img src={`/apps/${app.id}/icon.webp`} width="160" height="160" alt="" loading="lazy" />
            <div>
              <h3>{app.name}</h3>
              <p>{app.summary}</p>
            </div>
          </div>
          <ul className="pp-list">{app.features.map((f) => <li key={f}>{f}</li>)}</ul>
          <div className="pp-get">
            <Store href={app.play} store="Google Play" app={app.name} />
            {app.apple && <Store href={app.apple} store="App Store" app={app.name} />}
          </div>
          <div className="pp-more">
          <button type="button" className="h-link pp-ask" onClick={() => window.dispatchEvent(new CustomEvent('yc-assist', { detail: `Tell me about ${app.name}. Who is it for and what are its main features?` }))}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l1.9 4.6L18.5 9.5l-4.6 1.9L12 16l-1.9-4.6L5.5 9.5l4.6-1.9z" /></svg>
            Ask AI about {app.name}
          </button>
          {p.link && <a className="h-link" href={p.link} target="_blank" rel="noopener">{p.linkText} <span aria-hidden="true">→</span><span className="sr-only"> (opens in a new tab)</span></a>}
          </div>
        </div>
      </div>
    </section>
  );
}

export default function ProductShowcase() {
  const root = useRef(null);

  // Each set of pictures rises into place the first time its section arrives.
  useEffect(() => {
    const seen = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add('is-in');
        seen.unobserve(e.target);
      });
    }, { threshold: 0.2 });
    root.current.querySelectorAll('.pp').forEach((el) => seen.observe(el));
    return () => seen.disconnect();
  }, []);

  return (
    <div ref={root} className="products">
      <header className="p-intro graph">
        <div className="wrap">
          <h1>Five products of our own.</h1>
          <p className="lede">Seven apps on Google Play, five of them on the App Store too.</p>
          <nav className="rule-grid" aria-label="Products">
            {PRODUCTS.map((p) => (
              <a key={p.slug} className="thumb" href={`#${p.slug}`}>
                <img src={`/apps/${p.apps[0].id}/icon.webp`} width="160" height="160" alt="" />
                {p.name}
              </a>
            ))}
          </nav>
        </div>
      </header>

      {PRODUCTS.map((p) => [
        <span key={`${p.slug}-anchor`} id={p.slug} className="anchor" />,
        <Product key={p.slug} p={p} />,
      ])}
    </div>
  );
}
