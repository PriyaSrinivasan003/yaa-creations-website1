// Home products: one card per product. A short introduction only: what it is, who it is for,
// and its store screenshots. The Products page has the details.
import Link from 'next/link';
import { PRODUCTS, SHOTS } from '@/lib/products';

const host = (url) => new URL(url).hostname.replace(/^www\./, '');

export default function Products() {
  return (
    <section className="h-section h-products mist" aria-labelledby="products-title">
      <div className="wrap">
        <header className="h-head">
          <h2 id="products-title">Five products of our own. <span>Designed, built and run by our team, live on Google Play and the App Store.</span></h2>
          <Link className="h-link" href="/products">All products <span aria-hidden="true">→</span></Link>
        </header>

        <ul className="hp-grid">
          {PRODUCTS.map((p) => {
            const stores = p.apps.some((a) => a.apple) ? 'Android and iOS' : 'Android';
            return (
              <li key={p.slug} className={`hp-card c-${p.slug}`}>
                <div className="hp-shots stage" aria-hidden="true">
                  <div>
                    {SHOTS[p.apps[0].id].slice(0, 3).map((s) => (
                      <img key={s.src} src={s.src} width={s.width} height={s.height} alt="" loading="lazy" decoding="async" />
                    ))}
                  </div>
                </div>
                <div className="hp-text">
                  <div className="hp-id">
                    <img src={`/apps/${p.apps[0].id}/icon.webp`} width="160" height="160" alt="" loading="lazy" decoding="async" />
                    <div>
                      <h3><Link className="cover" href={`/products#${p.slug}`}>{p.name}</Link></h3>
                      <p>{p.kind}</p>
                    </div>
                    <span className="hp-go" aria-hidden="true">→</span>
                  </div>
                  <p className="hp-hook">{p.hook}</p>
                  <p className="hp-meta">
                    <span>{p.apps.length > 1 ? `${p.apps.length} apps` : '1 app'} · {stores}</span>
                    {p.link && (
                      <a href={p.link} target="_blank" rel="noopener">
                        {host(p.link)} <span aria-hidden="true">↗</span><span className="sr-only"> (opens in a new tab)</span>
                      </a>
                    )}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
