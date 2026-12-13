'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { gsap, prefersReduced } from '@/lib/motion';

const format = new Intl.DateTimeFormat('en-IN', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', hour12: false });

const PRODUCTS = [
  ['/products#docmotez', 'DocMotez'],
  ['/products#docdentq', 'Doc DentQ'],
  ['/products#yaaconnect', 'YaaConnect'],
  ['/products#turfylock', 'TurfyLock'],
  ['/products#aarudam', 'Aarudam AI'],
];
const COMPANY = [
  ['/about', 'About'],
  ['/journey', 'Journey'],
  ['/services', 'Services'],
  ['/news', 'News'],
  ['/life', 'Life at Yaa'],
];

// Replace each url with the company's own profile link.
const SOCIALS = [
  ['Instagram', 'https://www.instagram.com/', <><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" /></>],
  ['LinkedIn', 'https://www.linkedin.com/', <><path d="M4 9.5h3.5V20H4zM13 20v-6a2.5 2.5 0 0 1 5 0v6M13 9.5h3.2v1.6" /><circle cx="5.7" cy="5.2" r="1.6" fill="currentColor" stroke="none" /></>],
  ['Facebook', 'https://www.facebook.com/', <path d="M14 21v-8h2.8l.5-3.3H14V7.6c0-1 .5-1.6 1.7-1.6h1.7V3.2C17 3.1 16 3 15 3c-2.5 0-4 1.5-4 4.1v2.6H8.2V13H11v8z" />],
  ['YouTube', 'https://www.youtube.com/', <><rect x="2.5" y="5.5" width="19" height="13" rx="4" /><path d="M10 9.3v5.4l4.6-2.7z" fill="currentColor" stroke="none" /></>],
  ['X', 'https://x.com/', <path d="M4 4l16 16M20 4L4 20" />],
];

// Far to near. Each layer moves at its own speed, which gives the scene its depth.
const LAYERS = ['far', 'hills', 'fields', 'front'];

export default function Footer() {
  const pathname = usePathname();
  const footer = useRef(null);
  const [time, setTime] = useState('');

  // The time in Rasipuram.
  useEffect(() => {
    const tick = () => setTime(format.format(new Date()));
    tick();
    const timer = setInterval(tick, 15000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const el = footer.current;
    const scene = el.querySelector('.footer-scene');

    // Lines draw and the landscape rises when the footer arrives, afresh on each page.
    const arrive = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      el.classList.add('is-seen');
      arrive.disconnect();
    }, { threshold: 0.12 });
    arrive.observe(el);
    if (prefersReduced()) return () => arrive.disconnect();

    // Scrolling travels into the landscape; the mouse shifts the point of view.
    let depth = 0, side = 0, target = 0;
    const frame = () => {
      const r = scene.getBoundingClientRect();
      depth += (gsap.utils.clamp(0, 1, (innerHeight - r.top) / r.height) - depth) * 0.08;
      side += (target - side) * 0.05;
      scene.style.setProperty('--p', depth.toFixed(4));
      scene.style.setProperty('--mx', side.toFixed(4));
    };
    const watch = new IntersectionObserver(([entry]) => {
      gsap.ticker.remove(frame);
      scene.classList.toggle('is-live', entry.isIntersecting);
      if (entry.isIntersecting) gsap.ticker.add(frame);
    });
    watch.observe(scene);
    const move = (e) => e.pointerType === 'mouse' && (target = (e.clientX / innerWidth) * 2 - 1);
    el.addEventListener('pointermove', move);

    return () => {
      arrive.disconnect();
      watch.disconnect();
      gsap.ticker.remove(frame);
      el.removeEventListener('pointermove', move);
    };
  }, [pathname]);

  return (
    <footer key={pathname} ref={footer} className="site-footer">
      <div className="footer-card">
        <i className="rule rule-top" aria-hidden="true" />
        <i className="rule rule-left" aria-hidden="true" />
        <i className="rule rule-right" aria-hidden="true" />

        <div className="footer-grid">
          <div className="footer-brand">
            <img src="/logo.svg" alt="Yaa Creations. We Make IT Happen" width="220" height="64" />
            <p>AI-powered products and custom software, built in Namakkal district.</p>
            <div className="footer-cta">
              <a className="pill pill-solid" href="https://wa.me/919080185828" target="_blank" rel="noopener">WhatsApp us</a>
              <Link className="pill" href="/contact">Book a Demo</Link>
            </div>
            <ul className="footer-social" aria-label="Social media">
              {SOCIALS.map(([name, href, icon]) => (
                <li key={name}>
                  <a href={href} target="_blank" rel="noopener" aria-label={`${name} (opens in a new tab)`}>
                    <svg viewBox="0 0 24 24" aria-hidden="true">{icon}</svg>
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <nav className="footer-col" aria-label="Products">
            <h2>Products</h2>
            {PRODUCTS.map(([href, label]) => <Link key={href} href={href}>{label}</Link>)}
          </nav>
          <nav className="footer-col" aria-label="Company">
            <h2>Company</h2>
            {COMPANY.map(([href, label]) => <Link key={href} href={href}>{label}</Link>)}
          </nav>
          <div className="footer-col footer-reach">
            <h2>Reach us</h2>
            <a href="tel:+919080185828">+91 90801 85828</a>
            <a href="mailto:info@yaacreations.com">info@yaacreations.com</a>
            <p>Rasipuram, Namakkal district,<br />Tamil Nadu, India</p>
          </div>
        </div>

        <div className="footer-scene">
          <p className="footer-big">From <span>Rasipuram</span> to the World.</p>
          <div className="art" aria-hidden="true">
            <div className="layer layer-sun"><i /></div>
            {LAYERS.slice(0, 2).map((name) => (
              <div key={name} className={`layer layer-${name}`}><img src={`/footer/${name}.svg`} alt="" loading="lazy" /></div>
            ))}
            {/* Connection lines leaving the village */}
            <div className="layer layer-fields">
              <img src="/footer/fields.svg" alt="" loading="lazy" />
              <svg viewBox="0 0 1600 400">
                {[
                  'M800 245C690 120 420 105 150 150',
                  'M800 245C760 155 640 118 470 114',
                  'M800 245C850 145 990 115 1130 116',
                  'M800 245C920 145 1180 112 1460 160',
                ].map((d) => (
                  <g key={d}>
                    <path className="arc" pathLength="1" d={d} />
                    <path className="spark" pathLength="1" d={d} />
                  </g>
                ))}
                <circle className="home" cx="800" cy="245" r="6" />
              </svg>
            </div>
            <div className="layer layer-front"><img src="/footer/front.svg" alt="" loading="lazy" /></div>
          </div>
          {[1, 2, 3].map((n) => (
            <svg key={n} className={`bird bird-${n}`} viewBox="0 0 40 16" aria-hidden="true"><path d="M2 12Q11 1 20 11Q29 1 38 12" /></svg>
          ))}
        </div>

        <div className="footer-base">
          <span>© <span className="mono">2026</span> Yaa Creations. We Make IT Happen.</span>
          <span className="footer-clock" hidden={!time}>Time in Rasipuram <time className="mono">{time}</time> <abbr title="India Standard Time">IST</abbr></span>
          <span className="footer-legal"><Link href="/privacy-policy">Privacy Policy</Link> <Link href="/terms-and-conditions">Terms and Conditions</Link></span>
          <a className="to-top" href="#main">Back to top <span aria-hidden="true">↑</span></a>
        </div>
      </div>
    </footer>
  );
}
