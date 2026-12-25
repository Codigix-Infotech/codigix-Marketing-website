/** Content for the AI Search page: AEO, GEO, AIO and SXO (SEO has its own service page). */
export interface GuideSection {
  key: 'aeo' | 'geo' | 'aio' | 'sxo';
  short: string;
  name: string;
  objective: string;
  what: string;
  steps: string[];
  activities: { title: string; items: string[] }[];
  tone: string; // chip classes
  gradient: string;
}

export const GUIDE: GuideSection[] = [
  {
    key: 'aeo', short: 'AEO', name: 'Answer Engine Optimization', objective: 'Get Chosen as the Answer',
    what: 'AEO is the process of creating clear, direct, well-structured answers to the questions your customers ask, so search features, voice assistants and answer engines can present them. It focuses on the exact wording of questions and on putting the answer first.',
    steps: ['Question research', 'Intent mapping', 'Answer-ready content', 'Structure and formatting', 'Schema markup', 'Review and refine'],
    activities: [
      { title: 'Question research', items: ['Collect questions from search, sales and support', 'Group them by topic and intent', 'Prioritise the questions that matter to the business'] },
      { title: 'Answer content', items: ['Write short, direct answers before the detail', 'Build FAQ, comparison and how-to sections', 'Keep answers accurate and consistent with the offer'] },
      { title: 'Structure and markup', items: ['Clear headings, lists and tables', 'FAQ and how-to schema where relevant and allowed', 'Internal links to the supporting page'] },
    ],
    tone: 'bg-indigo-50 text-indigo-700 border-indigo-200', gradient: 'from-blue-600 via-indigo-600 to-[#e20b27]',
  },
  {
    key: 'geo', short: 'GEO', name: 'Generative Engine Optimization', objective: 'Get Understood and Referenced by AI',
    what: 'GEO makes sure generative AI tools such as ChatGPT and Gemini have clear, consistent and accurate information about who you are, what you offer and where. It covers your brand entity, factual content, structured data and the sources these tools draw from.',
    steps: ['Entity and brand audit', 'Information alignment', 'Citable content', 'Structured data', 'Source and mention review', 'Re-check and refine'],
    activities: [
      { title: 'Entity and brand clarity', items: ['One consistent name, description, services and locations', 'A clear About page and organisation schema', 'Profiles and listings aligned with the website'] },
      { title: 'Citable content', items: ['Factual, specific and well-sourced pages', 'Clear definitions and plain-language explanations', 'Original information worth referencing'] },
      { title: 'Mention review', items: ['Ask AI tools about your category and brand', 'Record what is said and where it comes from', 'Correct gaps and inaccuracies at the source'] },
    ],
    tone: 'bg-indigo-50 text-indigo-700 border-indigo-200', gradient: 'from-blue-600 via-indigo-600 to-[#e20b27]',
  },
  {
    key: 'aio', short: 'AIO', name: 'AI Optimization', objective: 'Get Included in AI-Powered Results',
    what: 'AIO prepares your website and content for AI-powered search experiences such as AI Overviews. It strengthens content depth, trust and authorship signals and technical readiness, so your pages are useful and reliable sources for these systems.',
    steps: ['AI visibility review', 'Topic and content planning', 'Content depth improvements', 'Trust and authorship signals', 'Technical readiness', 'Monitoring and reporting'],
    activities: [
      { title: 'Content depth', items: ['Cover each topic thoroughly with connected pages', 'Plan topic clusters and internal links', 'Add original examples, data and experience'] },
      { title: 'Trust signals', items: ['Named authors and clear expertise', 'About, contact and policy pages', 'Accurate dates, sources and claims'] },
      { title: 'Technical readiness', items: ['Crawl access and sensible robots rules', 'Fast, mobile-friendly, well-structured pages', 'Valid structured data across key pages'] },
    ],
    tone: 'bg-indigo-50 text-indigo-700 border-indigo-200', gradient: 'from-blue-600 via-indigo-600 to-[#e20b27]',
  },
  {
    key: 'sxo', short: 'SXO', name: 'Search Experience Optimization', objective: 'Get Chosen and Converted',
    what: 'SXO brings SEO and user experience together. Once a visitor arrives, the page should match what they were looking for, load quickly, be easy to use and make the next step obvious, so visits turn into enquiries or sales.',
    steps: ['Journey and intent review', 'Behaviour analysis', 'Layout and content changes', 'Speed and mobile fixes', 'Call-to-action and forms', 'Test and measure'],
    activities: [
      { title: 'Intent match', items: ['Match each page to the question that brought the visitor', 'Put the most useful information first', 'Remove content that distracts from the goal'] },
      { title: 'Experience', items: ['Clear layout and readable content', 'Fast loading and mobile-first design', 'Accessible navigation and forms'] },
      { title: 'Conversion path', items: ['Clear calls to action', 'Short, simple enquiry forms', 'Analytics to see where visitors drop off'] },
    ],
    tone: 'bg-indigo-50 text-indigo-700 border-indigo-200', gradient: 'from-blue-600 via-indigo-600 to-[#e20b27]',
  },
];

export const JOURNEY = [
  { tag: 'Found', who: 'SEO', text: 'Your website is crawlable, relevant and ranks for the right searches.', href: '/best-seo-services-in-pcmc' },
  { tag: 'Answered', who: 'AEO', text: 'Your pages give clear, direct answers to customer questions.' },
  { tag: 'Understood', who: 'GEO', text: 'AI tools hold accurate, consistent information about your brand.' },
  { tag: 'Included', who: 'AIO', text: 'Your content is deep and trustworthy enough for AI-powered results.' },
  { tag: 'Converted', who: 'SXO', text: 'Visitors find what they need and take the next step.' },
];

/** One sentence per process stage (Discover, Strategise, Create, Build, Activate, Improve) for each approach. */
export const STAGE_TEXT: Record<GuideSection['key'], [string, string, string, string, string, string]> = {
  aeo: ['Collect the questions customers ask across search, sales and support.', 'Map each question to its intent and decide which ones to answer first.', 'Write short, direct, accurate answers with supporting detail.', 'Structure pages with clear headings, lists, tables and schema markup.', 'Publish the answers and link them to the supporting pages.', 'Review how the answers perform and refine the wording over time.'],
  geo: ['Review how your brand, services and locations are described online today.', 'Agree the accurate information that should appear everywhere.', 'Create factual, citable pages and a clear About and services structure.', 'Add organisation schema and align profiles and listings.', 'Publish and correct inaccuracies at their source.', 'Ask AI tools again, record what changed and keep refining.'],
  aio: ['Review how your pages currently show up in AI-powered search.', 'Plan topic clusters and the pages that need more depth.', 'Expand content with original information, examples and clear authorship.', 'Fix crawl access, speed, structure and structured data.', 'Publish improved pages and strengthen trust and about-page signals.', 'Monitor visibility and report the trend in plain language.'],
  sxo: ['Review the visitor journey and why people leave before enquiring.', 'Match each key page to the search intent that brings visitors to it.', 'Redesign layout and content so the key information comes first.', 'Improve speed, mobile use, calls to action and forms.', 'Release the changes and check everything works on every device.', 'Measure behaviour and conversions, then test further improvements.'],
};

/** Sectors we work with, used to show worked examples for different kinds of business. */
export interface Sector { name: string; business: string; question: string; topic: string; action: string }
export const SECTORS: Sector[] = [
  { name: 'Healthcare', business: 'Local clinic or hospital', question: 'Which clinic offers family health check-ups in Pune?', topic: 'health check-up', action: 'appointment request' },
  { name: 'Retail & E-commerce', business: 'Online fashion store', question: 'Where can I buy cotton kurtis online with easy returns?', topic: 'product category', action: 'checkout' },
  { name: 'Education & Training', business: 'Coaching institute', question: 'Which institute offers the best IELTS coaching in Pune?', topic: 'course', action: 'admission enquiry' },
  { name: 'Real Estate', business: 'Residential property developer', question: 'Which builders have 2 BHK projects in Pimpri-Chinchwad?', topic: 'project', action: 'site-visit booking' },
  { name: 'Hospitality & Events', business: 'Banquet and catering company', question: 'Which caterer handles wedding events in Pune?', topic: 'event package', action: 'quote request' },
  { name: 'Professional Services', business: 'Accounting and tax consultancy', question: 'Who can help a small business with GST filing in Pune?', topic: 'service', action: 'consultation request' },
  { name: 'Manufacturing & B2B', business: 'Industrial equipment supplier', question: 'Who supplies CNC machine parts in Pune?', topic: 'product', action: 'quote request' },
  { name: 'Agro & Tourism', business: 'Agro-tourism resort', question: 'Which farm stays near Pune are good for families?', topic: 'stay package', action: 'booking' },
];

/** Worked example for an approach, written for a given sector. */
export function buildExample(key: GuideSection['key'], s: Sector): [string, string][] {
  const biz: [string, string] = ['Business', s.business];
  switch (key) {
    case 'aeo':
      return [biz, ['Customer question', `“${s.question}”`], ['What we create', `A short, direct answer on the ${s.topic} page, followed by detail, an FAQ block and FAQ schema`]];
    case 'geo':
      return [biz, ['Issue found', 'Different descriptions and service lists on the website and on public profiles'], ['What we do', 'Agree one accurate description, update the profiles, add organisation schema and publish a clear services page']];
    case 'aio':
      return [biz, ['Issue found', `Thin ${s.topic} pages with no author, no supporting guides and unclear company details`], ['What we do', 'Plan a topic cluster, expand the key pages, add author and company details and fix technical gaps']];
    default:
      return [biz, ['Issue found', `Visitors reach the ${s.topic} page from search but leave before the ${s.action}`], ['What we do', `Rework the layout, speed up loading, simplify the ${s.action} form and add proof points`]];
  }
}
