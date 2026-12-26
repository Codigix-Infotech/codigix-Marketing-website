import { MetadataRoute } from 'next';
import fs from 'fs';
import path from 'path';
import { getBlogSitemap, getJobs } from '@/lib/api';
import { SITE_URL } from '@/lib/config';

export const revalidate = 3600;

type Freq = MetadataRoute.Sitemap[number]['changeFrequency'];

// Known pages keep their tuned priority / frequency. Any NEW page folder added under
// src/app/(site) is picked up automatically (see discoverPages) with the defaults below.
const tuned: Record<string, { changeFrequency: Freq; priority: number }> = {
  '': { changeFrequency: 'weekly', priority: 1 },
  '/about-us': { changeFrequency: 'monthly', priority: 0.8 },
  '/services': { changeFrequency: 'monthly', priority: 0.8 },
  '/best-seo-services-in-pcmc': { changeFrequency: 'monthly', priority: 0.8 },
  '/paid-advertisements-ppc': { changeFrequency: 'monthly', priority: 0.8 },
  '/social-media-marketing': { changeFrequency: 'monthly', priority: 0.8 },
  '/ecommerce-marketing': { changeFrequency: 'monthly', priority: 0.8 },
  '/medical-content-marketing': { changeFrequency: 'monthly', priority: 0.8 },
  '/web-design-development': { changeFrequency: 'monthly', priority: 0.8 },
  '/branding-creative-design': { changeFrequency: 'monthly', priority: 0.8 },
  '/video-production': { changeFrequency: 'monthly', priority: 0.8 },
  '/technology-automation': { changeFrequency: 'monthly', priority: 0.8 },
  '/ai-search-optimization': { changeFrequency: 'monthly', priority: 0.8 },
  '/industries': { changeFrequency: 'monthly', priority: 0.7 },
  '/work': { changeFrequency: 'monthly', priority: 0.7 },
  '/blog': { changeFrequency: 'daily', priority: 0.8 },
  '/careers': { changeFrequency: 'weekly', priority: 0.6 },
  '/contact-us': { changeFrequency: 'yearly', priority: 0.7 },
  '/privacy': { changeFrequency: 'yearly', priority: 0.3 },
  '/terms': { changeFrequency: 'yearly', priority: 0.3 },
  '/cookies': { changeFrequency: 'yearly', priority: 0.3 },
};

// Pages that should not be listed (utility / thin pages).
const EXCLUDE = new Set(['/newsletter', '/newsletter/unsubscribe', '/disclaimer']);

const SITE_DIR = path.join(process.cwd(), 'src', 'app', '(site)');

/** Walks src/app/(site) and returns every static page folder (has page.tsx, no [dynamic] segment). */
function discoverPages(): { path: string; updated: Date }[] {
  const out: { path: string; updated: Date }[] = [];
  const walk = (dir: string, route: string) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      if (!entry.isDirectory() || entry.name.startsWith('[') || entry.name.startsWith('_') || entry.name.startsWith('@')) continue;
      const sub = entry.name.startsWith('(') ? route : `${route}/${entry.name}`; // route groups add no URL segment
      const file = path.join(dir, entry.name, 'page.tsx');
      if (fs.existsSync(file)) out.push({ path: sub, updated: fs.statSync(file).mtime });
      walk(path.join(dir, entry.name), sub);
    }
  };
  try {
    const home = path.join(SITE_DIR, 'page.tsx');
    if (fs.existsSync(home)) out.push({ path: '', updated: fs.statSync(home).mtime });
    walk(SITE_DIR, '');
  } catch {
    /* source folder not available: fall back to the tuned list below */
  }
  return out;
}

function staticEntries(): MetadataRoute.Sitemap {
  const now = new Date();
  const found = discoverPages().filter((p) => !EXCLUDE.has(p.path));
  const pages = found.length ? found : Object.keys(tuned).map((k) => ({ path: k, updated: now }));
  return pages
    .sort((a, b) => (tuned[b.path]?.priority ?? 0.6) - (tuned[a.path]?.priority ?? 0.6) || a.path.localeCompare(b.path))
    .map((p) => ({
      url: `${SITE_URL}${p.path}`,
      lastModified: p.updated, // the page file's last change, so lastmod only moves when the page does
      changeFrequency: tuned[p.path]?.changeFrequency ?? 'monthly',
      priority: tuned[p.path]?.priority ?? 0.6,
    }));
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [blog, jobs] = await Promise.all([getBlogSitemap(), getJobs()]);

  return [
    ...staticEntries(),
    ...blog.categories.map((c) => ({
      url: `${SITE_URL}/blog/category/${c.slug}`,
      lastModified: new Date(c.updated_at),
      changeFrequency: 'weekly' as const,
      priority: 0.6,
    })),
    ...blog.data.map((p) => ({
      url: `${SITE_URL}/blog/${p.slug}`,
      lastModified: new Date(p.updated_at),
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
    ...jobs.map((j) => ({
      url: `${SITE_URL}/careers/${j.slug}`,
      lastModified: new Date(j.updated_at),
      changeFrequency: 'weekly' as const,
      priority: 0.5,
    })),
  ];
}
