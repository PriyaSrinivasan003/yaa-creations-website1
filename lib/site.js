// The public address of the site. Set NEXT_PUBLIC_SITE_URL when hosting somewhere else.
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://yaacreations.com').replace(/\/$/, '');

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
