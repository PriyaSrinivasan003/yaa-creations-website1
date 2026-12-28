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
import '@/styles/assistant.css';
import '@/styles/notfound.css';
import SiteEffects from '@/components/SiteEffects';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import AssistantChat from '@/components/AssistantChat';
import { PRODUCTS } from '@/lib/products';
import { SITE_URL } from '@/lib/site';

export const metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: 'Yaa Creations',
  description: 'Yaa Creations builds AI-powered products and custom software. Started in 2019 in Rasipuram, Tamil Nadu.',
  keywords: ['Yaa Creations', 'software company Tamil Nadu', 'AI development', 'custom software', 'mobile app development', 'web development', 'HRMS', 'telemedicine app', 'Rasipuram', 'Namakkal'],
  authors: [{ name: 'Yaa Creations' }],
  creator: 'Yaa Creations',
  icons: { icon: [{ url: '/mark.svg', type: 'image/svg+xml' }, { url: '/icon-192.png', sizes: '192x192', type: 'image/png' }], apple: '/apple-icon.png' },
  openGraph: {
    type: 'website',
    siteName: 'Yaa Creations',
    locale: 'en_IN',
    images: [{ url: '/og-image.jpg', width: 1200, height: 630, type: 'image/jpeg', alt: 'Yaa Creations logo. AI products and custom software, from Rasipuram to the World' }],
  },
  twitter: { card: 'summary_large_image' },
  formatDetection: { telephone: false },
};

// Structured data so search engines understand the company and its products.
const CATEGORY = { 'HR software': 'BusinessApplication', Healthcare: 'MedicalApplication', 'Dental clinics': 'MedicalApplication', Sports: 'SportsApplication' };
const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#org`,
      name: 'Yaa Creations',
      url: SITE_URL,
      logo: `${SITE_URL}/logo-original.png`,
      foundingDate: '2019',
      slogan: 'From Rasipuram to the World',
      email: 'info@yaacreations.com',
      telephone: '+91-90801-85828',
      address: { '@type': 'PostalAddress', addressLocality: 'Rasipuram', addressRegion: 'Tamil Nadu', addressCountry: 'IN' },
      areaServed: ['IN', 'LK', 'SG', 'MY', 'QA', 'DE', 'CA'],
      contactPoint: { '@type': 'ContactPoint', telephone: '+91-90801-85828', contactType: 'sales', availableLanguage: ['English', 'Tamil'] },
    },
    ...PRODUCTS.flatMap((p) => p.apps.map((a) => ({
      '@type': 'SoftwareApplication',
      name: a.name,
      description: a.summary,
      applicationCategory: CATEGORY[p.kind] || 'LifestyleApplication',
      operatingSystem: a.apple ? 'Android, iOS' : 'Android',
      url: `${SITE_URL}/products#${p.slug}`,
      downloadUrl: a.play,
      publisher: { '@id': `${SITE_URL}/#org` },
    }))),
  ],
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
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bodoni+Moda:ital,opsz,wght@0,6..96,400..900;1,6..96,400..700&family=Kaushan+Script&family=UnifrakturMaguntia&display=swap" />
        <script dangerouslySetInnerHTML={{ __html: boot }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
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
        <AssistantChat />
      </body>
    </html>
  );
}
