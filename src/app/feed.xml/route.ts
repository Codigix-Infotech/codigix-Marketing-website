import { getBlogs, getSettings } from '@/lib/api';
import { SITE_URL } from '@/lib/config';

export const revalidate = 3600;

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** RSS 2.0 feed of the latest blog articles. */
export async function GET() {
  const [{ data: posts }, { site }] = await Promise.all([getBlogs({ limit: 30 }), getSettings()]);
  const name = site.name || 'Codigix Infotech';
  const items = posts
    .map((p) => {
      const url = `${SITE_URL}/blog/${p.slug}`;
      const date = new Date(p.published_at);
      return [
        '<item>',
        `<title>${esc(p.title)}</title>`,
        `<link>${url}</link>`,
        `<guid isPermaLink="true">${url}</guid>`,
        isNaN(date.getTime()) ? '' : `<pubDate>${date.toUTCString()}</pubDate>`,
        p.category_name ? `<category>${esc(p.category_name)}</category>` : '',
        p.excerpt ? `<description>${esc(p.excerpt)}</description>` : '',
        '</item>',
      ]
        .filter(Boolean)
        .join('');
    })
    .join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
<title>${esc(name)} Insights</title>
<link>${SITE_URL}/blog</link>
<description>${esc(site.description || 'Articles on digital marketing, local SEO and healthcare marketing.')}</description>
<language>en-IN</language>
<atom:link href="${SITE_URL}/feed.xml" rel="self" type="application/rss+xml" />
${items}
</channel>
</rss>
`;
  return new Response(xml, {
    headers: { 'Content-Type': 'application/rss+xml; charset=utf-8', 'Cache-Control': 'public, max-age=3600, s-maxage=3600' },
  });
}
