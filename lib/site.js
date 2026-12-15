// The public address of the site, used for link previews, the sitemap and canonical links.
// Set NEXT_PUBLIC_SITE_URL to the real domain. On Vercel the production domain is picked up automatically.
const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL && `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || vercel || 'https://yaacreations.com').replace(/\/$/, '');
// Every page, for the sitemap: [path, priority, change frequency]
export const PAGES = [
  ['/', 1, 'weekly'],
  ['/products', 0.9, 'monthly'],
  ['/services', 0.9, 'monthly'],
  ['/about', 0.8, 'monthly'],
  ['/contact', 0.8, 'yearly'],
  ['/journey', 0.6, 'yearly'],
  ['/news', 0.6, 'monthly'],
  ['/life', 0.5, 'monthly'],
  ['/privacy-policy', 0.2, 'yearly'],
  ['/terms-and-conditions', 0.2, 'yearly'],
];
