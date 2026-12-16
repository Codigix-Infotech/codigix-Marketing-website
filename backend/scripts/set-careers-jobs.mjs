/**
 * Replaces the careers openings with the four current roles:
 *   HR Executive (1+ yr), SEO Executive (2+ yrs), SEO Manager (4+ yrs), Social Media Manager (2+ yrs).
 *
 *   node scripts/set-careers-jobs.mjs <API host> <admin email> <admin password>
 *   e.g. node scripts/set-careers-jobs.mjs http://localhost:5000 admin@codigix.co "your-password"
 *
 * - Every other job is set to "closed" (NOT deleted), so it disappears from the careers page while any
 *   applications already received stay linked to it. Re-open one later from Admin > Jobs if needed.
 * - Safe to run twice: roles that already exist (same slug) are updated instead of duplicated.
 * - The API host is the backend (the one that answers /api/health), not the website address.
 */
const [apiHost, email, password] = process.argv.slice(2);
if (!apiHost || !email || !password) {
  console.error('Usage: node scripts/set-careers-jobs.mjs <API host> <admin email> <admin password>');
  process.exit(1);
}
const API = apiHost.replace(/\/+$/, '').replace(/\/api$/, '') + '/api';

const common = {
  location: 'Pune, Maharashtra',
  employment_type: 'Full-time',
  openings: 1,
  status: 'open',
};

const roles = [
  {
    ...common,
    title: 'HR Executive',
    slug: 'hr-executive-pune',
    department: 'Human Resources',
    experience: '1+ years',
    sort_order: 1,
    summary:
      'Support recruitment, onboarding and day-to-day HR operations for our Pune digital marketing and technology team.',
    description:
      '<p>Codigix Infotech is a Pune-based digital marketing and technology company. We are looking for an HR Executive with 1+ years of experience to help us hire the right people, welcome them well and keep everyday HR work organised.</p>' +
      '<h2>About the role</h2>' +
      '<p>You will work with team leads to understand open roles, source and screen candidates, coordinate interviews and look after the employee experience from offer to onboarding. You will also keep HR records, attendance and leave information accurate and up to date.</p>',
    responsibilities: [
      'Source candidates through job portals, LinkedIn, referrals and our careers page for marketing, SEO, creative and technology roles.',
      'Screen resumes, run first-round conversations and coordinate interviews with team leads.',
      'Draft clear, accurate job descriptions and help keep our careers listings up to date.',
      'Prepare offer letters and manage onboarding, documentation and joining formalities.',
      'Maintain employee records, attendance, leave and basic payroll inputs accurately.',
      'Support employee engagement activities and handle day-to-day employee queries.',
      'Keep HR documents and processes consistent with company policy and applicable regulations.',
    ],
    requirements: [
      '1+ years of experience in HR, recruitment or talent acquisition.',
      'Hands-on experience with job portals and LinkedIn sourcing.',
      'Good written and spoken communication, and a professional, approachable manner.',
      'Good organisation skills, with attention to detail in records and documentation.',
      'Working knowledge of MS Office or Google Workspace, and basic HR record keeping.',
      'Understanding of the Pune job market and of digital marketing or IT roles is an advantage.',
    ],
    benefits: [
      'Work closely with leadership on hiring and team growth.',
      'Clear role expectations and regular feedback.',
      'A learning-focused team in Pune.',
    ],
    meta_title: 'HR Executive Job in Pune (1+ Years) | Codigix Infotech',
    meta_description:
      'Apply for an HR Executive job in Pune at Codigix Infotech. 1+ years of experience in recruitment, onboarding and HR operations for a digital marketing and technology team.',
  },
  {
    ...common,
    title: 'SEO Executive',
    slug: 'seo-executive',
    department: 'SEO & Content',
    experience: '2+ years',
    sort_order: 2,
    summary:
      'Plan and carry out on-page, technical and local SEO for client websites, with clear reporting in Google Search Console and GA4.',
    description:
      '<p>Codigix Infotech is hiring an SEO Executive with 2+ years of experience to improve how client websites are found on Google. You will work on keyword research, on-page and technical SEO, content briefs, local SEO and reporting for clients across industries.</p>' +
      '<h2>About the role</h2>' +
      '<p>You will own the day-to-day SEO work on a set of client accounts: finding what customers search for, improving page titles, content and site structure, fixing technical issues and reporting honestly on progress. We do not promise rankings; we focus on quality, relevance and steady, well-documented improvement.</p>',
    responsibilities: [
      'Carry out keyword and search-intent research and map keywords to pages.',
      'Optimise on-page elements: titles, meta descriptions, headings, internal links, images and schema markup.',
      'Run technical SEO audits (crawlability, indexing, site speed, Core Web Vitals, mobile usability) and coordinate fixes with developers.',
      'Write SEO content briefs and review content for relevance, accuracy and E-E-A-T.',
      'Manage local SEO work: Google Business Profile updates, citations and review-response guidance.',
      'Support ethical off-page work such as quality link outreach and directory listings.',
      'Track performance in Google Search Console and GA4, and prepare clear monthly reports.',
    ],
    requirements: [
      '2+ years of hands-on SEO experience, ideally in an agency or with multiple websites.',
      'Good working knowledge of on-page, technical and local SEO.',
      'Experience with Google Search Console, GA4 and tools such as Screaming Frog, Ahrefs or Semrush.',
      'Basic understanding of HTML, CMS platforms (WordPress or similar) and structured data.',
      'Clear written communication and the ability to explain SEO findings to non-technical clients.',
      'An ethical approach: no black-hat tactics and no guaranteed-ranking claims.',
    ],
    benefits: [
      'Work on varied client websites across industries.',
      'Professional SEO tools for your role.',
      'Peer review and shared learning inside the team.',
    ],
    meta_title: 'SEO Executive Job in Pune (2+ Years) | Codigix Infotech',
    meta_description:
      'SEO Executive job in Pune at Codigix Infotech. 2+ years of experience in on-page, technical and local SEO, keyword research, GA4 and Google Search Console reporting.',
  },
  {
    ...common,
    title: 'SEO Manager',
    slug: 'seo-manager-pune',
    department: 'SEO & Content',
    experience: '4+ years',
    sort_order: 3,
    summary:
      'Lead SEO strategy and the SEO team across client accounts, from technical audits and content planning to reporting and client communication.',
    description:
      '<p>Codigix Infotech is looking for an SEO Manager with 4+ years of experience to lead search strategy and guide our SEO team. You will shape how we plan, deliver and report SEO for clients, and stay hands-on where it matters.</p>' +
      '<h2>About the role</h2>' +
      '<p>You will set the SEO approach for each client account, review the work of SEO executives and content writers, and be the senior voice with clients on goals, timelines and results. We value realistic expectations and transparent reporting over guarantees.</p>',
    responsibilities: [
      'Define SEO strategy for each client: goals, keyword and content plans, technical priorities and timelines.',
      'Lead and mentor SEO executives and content writers, and review their work for quality and accuracy.',
      'Oversee technical SEO audits, site migrations, structured data and Core Web Vitals improvements with development teams.',
      'Plan topic clusters, pillar pages and content calendars aligned with search intent.',
      'Direct local SEO and Google Business Profile strategy for location-based clients.',
      'Own reporting: set KPIs, track organic traffic, visibility and enquiries, and present clear insights to clients.',
      'Keep the team current with search engine updates and apply best practice responsibly.',
      'Work with the performance marketing and web teams so SEO fits the wider digital plan.',
    ],
    requirements: [
      '4+ years of SEO experience, including time leading projects or a small team.',
      'Strong command of technical, on-page, off-page and local SEO.',
      'Proven experience planning content strategy and managing SEO for multiple websites.',
      'Expert use of Google Search Console, GA4, Screaming Frog, Ahrefs and Semrush (or equivalents).',
      'Strong client communication and reporting skills, with the confidence to set realistic expectations.',
      'Experience in regulated or sensitive sectors such as healthcare, and an ethical, compliance-aware approach, is an advantage.',
    ],
    benefits: [
      'A leadership role with real ownership of SEO delivery.',
      'Professional tools and room to shape our SEO processes.',
      'A collaborative team in Pune.',
    ],
    meta_title: 'SEO Manager Job in Pune (4+ Years) | Codigix Infotech',
    meta_description:
      'SEO Manager job in Pune at Codigix Infotech. 4+ years of experience leading technical, on-page and local SEO strategy, content planning and client reporting for a growing agency team.',
  },
  {
    ...common,
    title: 'Social Media Manager',
    slug: 'social-media-manager-pune',
    department: 'Social Media & Creative',
    experience: '2+ years',
    sort_order: 4,
    summary:
      'Plan, create and manage social media content and campaigns for client brands, with clear reporting on reach and engagement.',
    description:
      '<p>Codigix Infotech is hiring a Social Media Manager with 2+ years of experience to plan and manage social media for client brands. You will turn business goals into content calendars, coordinate design and video, publish consistently and report on what is working.</p>' +
      '<h2>About the role</h2>' +
      '<p>You will manage social accounts end to end: strategy, content planning, copywriting, coordination with designers and video editors, publishing, community replies and reporting. For regulated sectors such as healthcare, content follows a separate review for accuracy and permissions.</p>',
    responsibilities: [
      'Build monthly content calendars for Instagram, Facebook, LinkedIn and YouTube aligned to each client\'s goals.',
      'Write platform-ready captions, scripts and post copy that are clear, accurate and on-brand.',
      'Brief designers and video editors, and review creative before it is published.',
      'Publish and schedule content, and respond to comments and messages professionally.',
      'Support paid social campaigns with creative and audience input, together with the performance marketing team.',
      'Track reach, engagement, followers and enquiries, and prepare clear monthly reports.',
      'Follow platform policies, and obtain permissions for people, music, footage and user-generated content where needed.',
    ],
    requirements: [
      '2+ years of experience managing social media for brands or clients.',
      'Strong copywriting and content planning skills.',
      'Working knowledge of Meta Business Suite, LinkedIn and YouTube Studio, and scheduling or analytics tools.',
      'Good eye for visual design and short-form video, and experience briefing creative teams.',
      'Understanding of social media analytics, hashtags, platform trends and social SEO.',
      'Careful, honest communication: no fabricated reviews, testimonials or engagement.',
    ],
    benefits: [
      'Work with brands from different industries.',
      'Creative tools and support from design and video teams.',
      'Regular feedback and peer review.',
    ],
    meta_title: 'Social Media Manager Job in Pune (2+ Years) | Codigix Infotech',
    meta_description:
      'Social Media Manager job in Pune at Codigix Infotech. 2+ years of experience in content planning, copywriting, Instagram, Facebook, LinkedIn and YouTube management, and reporting.',
  },
];

async function call(path, { method = 'GET', body, token } = {}) {
  const res = await fetch(API + path, {
    method,
    headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}) },
    body: body ? JSON.stringify(body) : undefined,
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(`${method} ${path} -> ${res.status} ${JSON.stringify(json).slice(0, 300)}`);
  return json;
}

const { token } = await call('/auth/login', { method: 'POST', body: { email, password } });
const existing = (await call('/admin/jobs?limit=500', { token })).data;
const wanted = new Set(roles.map((r) => r.slug));

// 1. Close every other job (kept in the database, hidden from the careers page).
for (const job of existing) {
  if (wanted.has(job.slug) || job.status === 'closed') continue;
  await call(`/admin/jobs/${job.id}`, { method: 'PUT', token, body: { status: 'closed' } });
  console.log('closed ', job.slug);
}

// 2. Create or update the four current roles.
for (const role of roles) {
  const found = existing.find((j) => j.slug === role.slug);
  if (found) {
    await call(`/admin/jobs/${found.id}`, { method: 'PUT', token, body: role });
    console.log('updated', role.slug);
  } else {
    await call('/admin/jobs', { method: 'POST', token, body: role });
    console.log('added  ', role.slug);
  }
}
console.log('Done. Careers page now lists:', roles.map((r) => r.title).join(', '));
