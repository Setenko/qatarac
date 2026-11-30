import type { MetadataRoute } from 'next';

const paths = [
  '', '/about', '/services', '/contact', '/faq', '/book-service',
  '/services/ac-repair', '/services/ac-cleaning', '/services/ac-maintenance',
  '/services/ac-gas-filling', '/services/capacitor-replacement',
  '/services/compressor-replacement', '/services/duct-ac-servicing',
  '/services/split-ac-servicing', '/services/window-ac-servicing',
];

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, '');
  if (!origin) return [];
  return paths.map((path) => ({
    url: `${origin}${path || '/'}`,
    lastModified: new Date(),
    changeFrequency: path === '' ? 'weekly' : 'monthly',
    priority: path === '' ? 1 : path.startsWith('/services/') ? 0.8 : 0.6,
  }));
}
