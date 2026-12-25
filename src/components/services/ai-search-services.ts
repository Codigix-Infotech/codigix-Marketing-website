/** The four AI-search services, used by the nav, services page, home page, footer and sitemap. */
export interface AiSearchService {
  key: 'geo' | 'aeo' | 'aio' | 'sxo';
  short: string;
  name: string;
  href: string;
  tagline: string;
  desc: string;
  points: string[];
  gradient: string;
  tone: string; // tailwind classes for chips
}

export const AI_SEARCH_SERVICES: AiSearchService[] = [
  {
    key: 'geo', short: 'GEO', name: 'Generative Engine Optimization', href: '/ai-search-optimization#what-we-do',
    tagline: 'Be understood by AI assistants',
    desc: 'Structure your content, entities and brand information so generative AI tools can understand and reference your business accurately.',
    points: ['Entity & brand clarity', 'Structured, citable content', 'Source and mention review'],
    gradient: 'from-blue-600 via-indigo-600 to-[#e20b27]', tone: 'bg-indigo-50 text-indigo-700 border-indigo-200',
  },
  {
    key: 'aeo', short: 'AEO', name: 'Answer Engine Optimization', href: '/ai-search-optimization#what-we-do',
    tagline: 'Give clear answers to real questions',
    desc: 'Create direct, well-structured answers to the questions your customers ask, ready for featured snippets, voice and answer engines.',
    points: ['Question & intent research', 'FAQ and answer-ready content', 'Schema markup'],
    gradient: 'from-blue-600 via-indigo-600 to-[#e20b27]', tone: 'bg-indigo-50 text-indigo-700 border-indigo-200',
  },
  {
    key: 'aio', short: 'AIO', name: 'AI Optimization', href: '/ai-search-optimization#what-we-do',
    tagline: 'Prepare for AI-powered search',
    desc: 'Review how your site and content appear in AI-powered search experiences such as AI Overviews, and improve the signals they rely on.',
    points: ['AI search visibility review', 'Content quality & trust signals', 'Technical readiness'],
    gradient: 'from-blue-600 via-indigo-600 to-[#e20b27]', tone: 'bg-indigo-50 text-indigo-700 border-indigo-200',
  },
  {
    key: 'sxo', short: 'SXO', name: 'Search Experience Optimization', href: '/ai-search-optimization#what-we-do',
    tagline: 'Turn search visits into enquiries',
    desc: 'Combine SEO with user experience so the people who find you get a fast, clear page that helps them take the next step.',
    points: ['Intent-to-page matching', 'UX and speed improvements', 'Conversion path review'],
    gradient: 'from-blue-600 via-indigo-600 to-[#e20b27]', tone: 'bg-indigo-50 text-indigo-700 border-indigo-200',
  },
];
