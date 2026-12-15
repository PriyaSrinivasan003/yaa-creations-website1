// Home products: one colour card per product, as on the Products page. While you scroll, each card holds
// at the top and the next one slides up over it (plain CSS position: sticky, so it is smooth in every browser).
// A short introduction only: what it is, who it is for, three store screenshots. The Products page has the details.
import Link from 'next/link';
import { PRODUCTS, SHOTS } from '@/lib/products';

const host = (url) => new URL(url).hostname.replace(/^www\./, '');
const pad = (n) => String(n).padStart(2, '0');

export default function Products() {
  return (
    <section className="h-section h-products" aria-labelledby="products-title">
      <div className="wrap">
        <header className="h-head">
          <h2 id="products-title">Five products of our own. <span>Designed, built and run by our team, live on Google Play and the App Store.</span></h2>
          <Link className="h-link" href="/products">All products <span aria-hidden="true">→</span></Link>
        </header>

        <ol className="hp-stack">
          {PRODUCTS.map((p, i) => {
            const stores = p.apps.some((a) => a.apple) ? 'Android and iOS' : 'Android';
            return (
              <li key={p.slug} className={`hp-panel c-${p.slug}`} style={{ '--i': i }}>
                <article className="hp-card" aria-labelledby={`hp-${p.slug}`}>
                  <div className="hp-text">
                    <p className="hp-top"><span>{p.kind}</span><span className="mono">{pad(i + 1)} / {pad(PRODUCTS.length)}</span></p>
                    <h3 id={`hp-${p.slug}`} className="hp-name">{p.slug === 'yaaconnect' ? <>Yaa<span>Connect</span></> : p.name}</h3>
                    <p className="hp-hook">{p.hook}</p>
                    <p className="hp-meta">
                      <img src={`/apps/${p.apps[0].id}/icon.webp`} width="160" height="160" alt="" loading="lazy" decoding="async" />
                      {p.apps.length > 1 ? `${p.apps.length} apps` : '1 app'} · {stores}
                    </p>
                    <div className="hp-get">
                      <Link className="btn hp-btn" href={`/products#${p.slug}`}>Explore {p.name}<span className="sr-only"> on the Products page</span></Link>
                      {p.link && (
                        <a className="hp-site" href={p.link} target="_blank" rel="noopener">
                          {host(p.link)} <span aria-hidden="true">↗</span><span className="sr-only"> (opens in a new tab)</span>
                        </a>
                      )}
                    </div>
                  </div>
                  <div className="hp-shots" aria-hidden="true">
                    {SHOTS[p.apps[0].id].slice(0, 3).map((s) => (
                      <img key={s.src} src={s.src} width={s.width} height={s.height} alt="" loading="lazy" decoding="async" />
                    ))}
                  </div>
                </article>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
