'use client';

// Our products, one bold colour section each: big name, the app's screenshots, what it does and where to get it.
// Product data lives in lib/products.js.
import { useEffect, useRef, useState } from 'react';
import { PRODUCTS, SHOTS } from '@/lib/products';

function Store({ href, store, app }) {
  return (
    <a className="btn pp-store" href={href} target="_blank" rel="noopener">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d={store === 'Google Play' ? 'M6 4l13 8-13 8z' : 'M12 4v11m-5-4l5 5 5-5M5 20h14'} /></svg>
      {store}
      <span className="sr-only"> listing for {app} (opens in a new tab)</span>
    </a>
  );
}

function Product({ p, number }) {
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
        <p className="pp-top"><span>{p.kind}</span><span className="mono">{number} / {PRODUCTS.length}</span></p>
        <h2 id={`${p.slug}-title`}>{p.slug === 'yaaconnect' ? <>Yaa<span>Connect</span></> : p.name}</h2>

        <div className="pp-art">
          <ul className="rail" ref={rail} tabIndex={0} aria-label={`${app.name} screenshots`}>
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
          <button type="button" className="pp-ask" onClick={() => window.dispatchEvent(new CustomEvent('yc-assist', { detail: `Tell me about ${app.name}. Who is it for and what are its main features?` }))}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l1.9 4.6L18.5 9.5l-4.6 1.9L12 16l-1.9-4.6L5.5 9.5l4.6-1.9z" /></svg>
            Ask AI about {app.name}
          </button>
          {p.link && <a className="pp-site" href={p.link} target="_blank" rel="noopener">{p.linkText} <span aria-hidden="true">→</span><span className="sr-only"> (opens in a new tab)</span></a>}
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

    // A section taller than the screen scrolls through fully before the next one slides over it.
    const sections = [...root.current.querySelectorAll('.pp')];
    const fit = () => sections.forEach((el) => { el.style.setProperty('--hold', `${Math.min(0, window.innerHeight - el.offsetHeight)}px`); });
    const resizes = new ResizeObserver(fit);
    sections.forEach((el) => resizes.observe(el));
    window.addEventListener('resize', fit);
    return () => {
      seen.disconnect();
      resizes.disconnect();
      window.removeEventListener('resize', fit);
    };
  }, []);

  return (
    <div ref={root} className="products">
      <header className="p-intro">
        <h1>Five products of our <span>own.</span></h1>
        <p>Seven apps on Google Play, five of them on the App Store too.</p>
        <nav aria-label="Products">
          {PRODUCTS.map((p) => {
            const first = SHOTS[p.apps[0].id][0];
            return (
              <a key={p.slug} className={`thumb c-${p.slug}`} href={`#${p.slug}`}>
                <span className="thumb-art" aria-hidden="true"><img src={first.src} width={first.width} height={first.height} alt="" /></span>
                <span>{p.name}</span>
              </a>
            );
          })}
        </nav>
      </header>

      {PRODUCTS.map((p, i) => [
        // A still anchor before each section, because the sections themselves stick while scrolling.
        <span key={`${p.slug}-anchor`} id={p.slug} className="anchor" />,
        <Product key={p.slug} p={p} number={i + 1} />,
      ])}
    </div>
  );
}
