// Shared by every page: fonts, styles, loader, page transition, cursor, menu and footer.
import fs from 'node:fs';
import path from 'node:path';
import '@fontsource/jetbrains-mono/400.css';
import '@fontsource/jetbrains-mono/500.css';
import '@/styles/main.css';
import '@/styles/footer.css';
import '@/styles/journey.css';
import '@/styles/contact.css';
import '@/styles/gallery.css';
import '@/styles/home.css';
import '@/styles/news.css';
import '@/styles/products.css';
import '@/styles/services.css';
import '@/styles/about.css';
import '@/styles/polish.css';
import SiteEffects from '@/components/SiteEffects';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export const metadata = {
  icons: { icon: '/mark.svg' },
};

export const viewport = {
  themeColor: '#0B0F0E',
  viewportFit: 'cover',
};

// The logo is inlined so the loader can draw its paths.
const mark = fs.readFileSync(path.join(process.cwd(), 'public/mark.svg'), 'utf8');

// Runs before first paint so the loader never flashes.
const boot = `(function (d) {
  d.classList.add('js');
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  try { if (!sessionStorage.getItem('yc-seen')) d.classList.add('loading'); } catch (e) {}
  // Failsafe: never leave the page covered if a script fails.
  setTimeout(function () { d.classList.remove('loading'); }, 5000);
})(document.documentElement);`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://api.fontshare.com" />
        <link rel="preconnect" href="https://cdn.fontshare.com" crossOrigin="" />
        <link rel="stylesheet" href="https://api.fontshare.com/v2/css?f[]=clash-display@500,600,700&f[]=satoshi@400,500,700&display=swap" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bodoni+Moda:ital,opsz,wght@0,6..96,400..900;1,6..96,400..700&family=Kaushan+Script&display=swap" />
        <script dangerouslySetInnerHTML={{ __html: boot }} />
      </head>
      <body>
        <div className="loader" aria-hidden="true" dangerouslySetInnerHTML={{ __html: mark }} />
        <div className="curtain" aria-hidden="true"><img src="/mark.svg" alt="" /></div>
        <div className="cursor-dot" aria-hidden="true" />
        <div className="cursor-ring" aria-hidden="true" />
        <SiteEffects />
        <a className="skip" href="#main">Skip to content</a>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
