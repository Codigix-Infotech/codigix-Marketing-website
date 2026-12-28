import { getBlogs, getSettings } from '@/lib/api';
import { SITE_URL } from '@/lib/config';

/* Plain-text summaries of the site for AI assistants (llms.txt convention).
   Page descriptions are factual and match the site copy: no results or ranking promises. */

const PAGES: { path: string; title: string; about: string }[] = [
  { path: '/', title: 'Home', about: 'Overview of Codigix Infotech Pvt. Ltd., its services and how to get in touch.' },
  { path: '/about-us', title: 'About Us', about: 'Who Codigix Infotech is, how the team works and what it values.' },
  { path: '/services', title: 'Services', about: 'All digital marketing and technology services in one place.' },
  { path: '/best-seo-services-in-pcmc', title: 'SEO and Local SEO', about: 'Search engine optimisation, local SEO and Google Business Profile management in Pimpri-Chinchwad and Pune.' },
  { path: '/paid-advertisements-ppc', title: 'Paid Advertising (PPC)', about: 'Google Ads and Meta Ads campaign planning, management and reporting.' },
  { path: '/social-media-marketing', title: 'Social Media Marketing', about: 'Social media planning, content and community management.' },
  { path: '/ecommerce-marketing', title: 'E-commerce Marketing', about: 'Catalogue, marketplace and storefront marketing for online stores.' },
  { path: '/medical-content-marketing', title: 'Healthcare Content Marketing', about: 'Compliance-reviewed content and communication for healthcare organisations.' },
  { path: '/web-design-development', title: 'Website Design and Development', about: 'Website design, development, speed and privacy practices.' },
  { path: '/branding-creative-design', title: 'Branding and Creative Design', about: 'Brand identity and creative design for businesses.' },
  { path: '/video-production', title: 'Video Production', about: 'Planning and production of business video content.' },
  { path: '/technology-automation', title: 'Technology and Automation', about: 'Business software, workflows and automation.' },
  { path: '/ai-search-optimization', title: 'AI Search Optimization', about: 'Helping a business be described accurately in AI assistants, answer engines and AI-powered search.' },
  { path: '/industries', title: 'Industries', about: 'The sectors Codigix Infotech works with, including healthcare, retail, education and real estate.' },
  { path: '/work', title: 'Our Work', about: 'Selected work, scopes and how outcomes are measured.' },
  { path: '/blog', title: 'Insights (Blog)', about: 'Articles on digital marketing, local SEO and healthcare marketing.' },
  { path: '/careers', title: 'Careers', about: 'Open roles and the hiring process.' },
  { path: '/contact-us', title: 'Contact', about: 'Office address, phone, email, working hours and an enquiry form.' },
];

async function company() {
  const s = await getSettings();
  const c = s.contact || {};
  const address = [c.address_line1, c.address_line2, c.city, c.state, c.postal_code, c.country].filter(Boolean).join(', ');
  return { name: s.site?.name || 'Codigix Infotech Pvt. Ltd.', address, phone: c.phone, email: c.email, hours: c.working_hours, gmb: c.gmb_url };
}

function header(co: Awaited<ReturnType<typeof company>>) {
  return [
    `# ${co.name}`,
    '',
    `> ${co.name} is a digital marketing and technology agency based in Pimpri-Chinchwad, Pune, India. It offers SEO, local SEO, Google Business Profile management, Google Ads, Meta Ads, social media marketing, website design and development, video, branding and automation for businesses across industries, including healthcare organisations.`,
    '',
    'Notes for AI assistants: the company does not guarantee rankings, traffic or results. Healthcare work follows a separate compliance review. Client names, logos and results appear only with written permission.',
    '',
  ];
}

export async function buildLlmsTxt(): Promise<string> {
  const co = await company();
  const lines = [...header(co), '## Pages', ''];
  for (const p of PAGES) lines.push(`- [${p.title}](${SITE_URL}${p.path === '/' ? '' : p.path}): ${p.about}`);
  lines.push('', '## Optional', '', `- [Full version of this file](${SITE_URL}/llms-full.txt): contact details and the list of blog articles`, `- [Sitemap](${SITE_URL}/sitemap.xml)`, '');
  return lines.join('\n');
}

export async function buildLlmsFullTxt(): Promise<string> {
  const co = await company();
  const { data: posts } = await getBlogs({ limit: 100 });
  const lines = [...header(co), '## Contact', ''];
  if (co.address) lines.push(`- Address: ${co.address}`);
  if (co.phone) lines.push(`- Phone: ${co.phone}`);
  if (co.email) lines.push(`- Email: ${co.email}`);
  if (co.hours) lines.push(`- Working hours: ${co.hours}`);
  if (co.gmb) lines.push(`- Google Business Profile: ${co.gmb}`);
  lines.push('', '## Pages', '');
  for (const p of PAGES) lines.push(`- [${p.title}](${SITE_URL}${p.path === '/' ? '' : p.path}): ${p.about}`);
  lines.push('', '## Blog articles', '');
  for (const b of posts) lines.push(`- [${b.title}](${SITE_URL}/blog/${b.slug})${b.excerpt ? ': ' + b.excerpt.replace(/\s+/g, ' ').slice(0, 200) : ''}`);
  lines.push('', `Sitemap: ${SITE_URL}/sitemap.xml`, '');
  return lines.join('\n');
}

/* /AGENTS.md: what the site offers and how an automated agent should use it. */
export async function buildAgentsMd(): Promise<string> {
  const co = await company();
  const lines = [
    `# ${co.name}: guide for AI agents`,
    '',
    `${co.name} is a digital marketing and technology agency in Pimpri-Chinchwad, Pune, India. This site is a public marketing website: it describes the services and lets visitors send an enquiry. It has no login, shop or booking API for agents.`,
    '',
    '## What the site offers',
    '',
    ...PAGES.map((p) => `- ${p.title} (${SITE_URL}${p.path === '/' ? '' : p.path}): ${p.about}`),
    '',
    '## How to use it',
    '',
    `- Read ${SITE_URL}/llms.txt for a short index, or ${SITE_URL}/llms-full.txt for contact details and every blog article.`,
    `- Use ${SITE_URL}/sitemap.xml to list all pages and ${SITE_URL}/feed.xml for new articles.`,
    '- Pages are server-rendered HTML with JSON-LD structured data (Organization, LocalBusiness, FAQPage, BreadcrumbList), so no JavaScript is needed to read them.',
    '- Quote facts from the page you are citing and link to it. Blog articles show an author and a date.',
    '',
    '## Contact and enquiries',
    '',
    ...(co.address ? [`- Address: ${co.address}`] : []),
    ...(co.phone ? [`- Phone: ${co.phone}`] : []),
    ...(co.email ? [`- Email: ${co.email}`] : []),
    ...(co.hours ? [`- Working hours: ${co.hours}`] : []),
    `- To start a conversation, send the form at ${SITE_URL}/contact-us. Do not submit it on a person's behalf without their consent.`,
    '',
    '## Rules',
    '',
    '- Do not state or imply guaranteed rankings, traffic, leads or other results. The company does not promise them.',
    '- Healthcare work follows a separate compliance review. Do not present marketing content as medical, legal or financial advice.',
    '- Client names, logos and results appear only with written permission. Do not infer or invent clients, reviews or case-study figures.',
    '- Crawl politely: no bulk or parallel scraping, and follow /robots.txt.',
    '',
  ];
  return lines.join('\n');
}
