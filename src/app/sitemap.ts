import type { MetadataRoute } from 'next';
import { getPosts, getProjects, getServices } from '@/lib/cms';

const base = process.env.NEXT_PUBLIC_SITE_URL || 'https://allseasonsmasonry.com';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [services, projects, posts] = await Promise.all([getServices(), getProjects(), getPosts()]);
  const staticRoutes = ['', '/services', '/projects', '/blog', '/about', '/contact', '/for-contractors'].map(
    (path) => ({ url: `${base}${path}`, changeFrequency: 'weekly' as const, priority: path === '' ? 1 : 0.7 }),
  );
  return [
    ...staticRoutes,
    ...services.map((s) => ({ url: `${base}/services/${s.slug}`, changeFrequency: 'monthly' as const, priority: 0.6 })),
    ...projects.map((p) => ({ url: `${base}/projects/${p.slug}`, changeFrequency: 'monthly' as const, priority: 0.5 })),
    ...posts.map((p) => ({ url: `${base}/blog/${p.slug}`, changeFrequency: 'monthly' as const, priority: 0.5 })),
  ];
}
