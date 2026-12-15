import { SITE_URL, PAGES } from '@/lib/site';

export default function sitemap() {
  return PAGES.map(([path, priority, changeFrequency]) => ({
    url: `${SITE_URL}${path === '/' ? '' : path}`,
    lastModified: new Date(),
    changeFrequency,
    priority,
  }));
}
