import 'server-only';
import { API_URL } from './config';
import { defaultClients, defaultDashboard, defaultSettings, defaultVideos } from './defaults';
import { CURRENT_JOBS } from './jobs-data';
import type {
  BlogCategory,
  BlogDetailResponse,
  BlogSummary,
  Client,
  Faq,
  HeroDashboardData,
  Job,
  JobSummary,
  PageMeta,
  PublicSettings,
  Testimonial,
  Video,
} from './types';

// Server-side data access for the public site. Every request is cached with ISR and
// tagged so the backend can purge it instantly after an admin edit (see /api/revalidate).
const REVALIDATE_SECONDS = 300;
const SERVER_API_URL = (process.env.API_INTERNAL_URL || API_URL).replace(/\/$/, '');

class NotFoundError extends Error {}

async function get<T>(path: string, tags: string[], revalidate = REVALIDATE_SECONDS): Promise<T> {
  const res = await fetch(`${SERVER_API_URL}/api/public${path}`, {
    next: { revalidate, tags },
    signal: AbortSignal.timeout(8000),
  });
  if (res.status === 404) throw new NotFoundError(path);
  if (!res.ok) throw new Error(`API ${res.status} for ${path}`);
  return res.json() as Promise<T>;
}

/** Return the fallback when the API is down, so pages still render. */
async function safe<T>(fn: () => Promise<T>, fallback: T, label: string): Promise<T> {
  try {
    return await fn();
  } catch (err) {
    console.warn(`[api] ${label} unavailable, using fallback:`, (err as Error).message);
    return fallback;
  }
}

function merge<T extends object>(base: T, value: Partial<T> | null | undefined): T {
  if (!value) return base;
  const result = { ...base };
  for (const [k, v] of Object.entries(value)) {
    if (v !== undefined && v !== null && v !== '') {
      (result as any)[k] = v;
    }
  }
  return result;
}

export async function getSettings(): Promise<PublicSettings> {
  return safe(
    async () => {
      const { data } = await get<{ data: Partial<PublicSettings> }>('/settings', ['settings']);
      const contactMerged = merge(defaultSettings.contact, data.contact);
      if (contactMerged.address_line1?.includes('Tech Park')) {
        contactMerged.address_line1 = defaultSettings.contact.address_line1;
        contactMerged.address_line2 = defaultSettings.contact.address_line2;
        contactMerged.postal_code = defaultSettings.contact.postal_code;
      }
      // Seed placeholders (the sample phone numbers) are never published; fall back to the real details.
      for (const key of ['phone', 'phone_secondary', 'whatsapp'] as const) {
        const digits = String(contactMerged[key] || '').replace(/\D/g, '');
        if (digits.endsWith('9876543210') || digits.endsWith('8446276449')) {
          contactMerged[key] = defaultSettings.contact[key];
        }
      }
      if (contactMerged.careers_email === 'careers@codigix.com') {
        contactMerged.careers_email = defaultSettings.contact.careers_email;
      }
      return {
        site: merge(defaultSettings.site, data.site),
        seo: merge(defaultSettings.seo, data.seo),
        contact: contactMerged,
        social: merge(defaultSettings.social, data.social),
      };
    },
    defaultSettings,
    'settings'
  );
}

export async function getDashboard(): Promise<HeroDashboardData> {
  return safe(
    async () => {
      const { data } = await get<{ data: Partial<HeroDashboardData> }>('/dashboard', ['dashboard']);
      // The home dashboard shows illustrative sample data only (per the content review); previously
      // stored CMS figures are not published, so only the neutral defaults are used.
      // Client names and local-profile figures may be entered in the admin dashboard editor.
      const merged = merge(defaultDashboard, {
        clients_by_field: data?.clients_by_field,
        gmb_rankings: data?.gmb_rankings,
      });
      if (merged.keywords?.some((k) => /erp|crm|manufacturing/i.test(k.keyword))) {
        merged.keywords = defaultDashboard.keywords;
      }
      if (merged.content?.some((c) => /erp|manufacturing/i.test(c.title))) {
        merged.content = defaultDashboard.content;
      }
      return merged;
    },
    defaultDashboard,
    'dashboard'
  );
}

export const getClients = () =>
  safe(async () => (await get<{ data: Client[] }>('/clients', ['clients'])).data, defaultClients, 'clients');

// Featured on the home video carousel, shown first, whatever the CMS list holds.
const FEATURED_VIDEOS: Video[] = [
  { id: 9011, youtube_id: 'YJeua-y3j-o', category: 'Creative Video', title: 'Codigix Infotech Creativity', subtitle: 'Where Ideas Take Shape', description: 'Codigix Infotech creativity brings your brand story to life in a short, scroll-friendly video.', duration: null },
  { id: 9007, youtube_id: '3vDgxXlpAms', category: 'Creative Video', title: 'Codigix Infotech Creativity', subtitle: 'Creativity in Motion', description: 'Codigix Infotech creativity turns an idea into a short video made to hold attention.', duration: null },
  { id: 9001, youtube_id: 'KYnZkQZXyx0', category: 'Client Testimonial', title: 'Client Testimonial', subtitle: 'In Their Own Words', description: 'A client shares their experience of working with Codigix Infotech.', duration: null },
  { id: 9002, youtube_id: 'gPN2Y-ujxcY', category: 'Client Testimonial', title: 'Client Testimonial', subtitle: 'Client Experience', description: 'Another client shares their experience of working with Codigix Infotech.', duration: null },
  { id: 9003, youtube_id: 'IHRSE75LEAI', category: 'Creative Video', title: 'Codigix Infotech Creativity', subtitle: 'Ideas, Framed Well', description: 'See how Codigix Infotech creativity shapes a message into clear, engaging visuals.', duration: null },
  { id: 9004, youtube_id: 'sfZ0Ne8wlBc', category: 'Creative Video', title: 'Codigix Infotech Creativity', subtitle: 'A Story in Seconds', description: 'Short-form storytelling where Codigix Infotech creativity meets your brand voice.', duration: null },
  { id: 9005, youtube_id: 'kNmgcz2e8VY', category: 'Creative Video', title: 'Codigix Infotech Creativity', subtitle: 'Detail You Can See', description: 'The styling, framing and finishing touches Codigix Infotech creativity brings to every shoot.', duration: null },
  { id: 9006, youtube_id: 'IbOtlJQ30SU', category: 'Creative Video', title: 'Codigix Infotech Creativity', subtitle: 'Made to Be Noticed', description: 'Scroll-friendly video from Codigix Infotech, designed around your brand and audience.', duration: null },
  { id: 9008, youtube_id: 'hwrveOm4oJU', category: 'Creative Video', title: 'Codigix Infotech Creativity', subtitle: 'Your Brand, Brought to Life', description: 'Codigix Infotech creativity gives your products, events and people a visual identity.', duration: null },
  { id: 9009, youtube_id: 'jLnRbo7tjFI', category: 'Creative Video', title: 'Codigix Infotech Creativity', subtitle: 'From Concept to Camera', description: 'A short look at how Codigix Infotech creativity moves from the first idea to the final cut.', duration: null },
  { id: 9010, youtube_id: '4hVw8BSBNdU', category: 'Creative Video', title: 'Codigix Infotech Creativity', subtitle: 'Creative in Every Frame', description: 'Planned, shot and edited with Codigix Infotech creativity, for the platforms your customers use.', duration: null },
];

// Temporarily hidden from the site (kept in FEATURED_VIDEOS above). Remove an id from this list to show it again.
const HIDDEN_YOUTUBE_IDS = new Set(['KYnZkQZXyx0', 'gPN2Y-ujxcY']);

export const getVideos = () =>
  safe(async () => (await get<{ data: Video[] }>('/videos', ['videos'])).data, defaultVideos, 'videos').then((list) =>
    [
      ...FEATURED_VIDEOS,
      ...list.filter((v) => !FEATURED_VIDEOS.some((f) => ((f.youtube_id && f.youtube_id === v.youtube_id) || (f.instagram_id && f.instagram_id === v.instagram_id)))),
    ].filter((v) => !(v.youtube_id && HIDDEN_YOUTUBE_IDS.has(v.youtube_id))),
  );

export const getTestimonials = () =>
  safe(async () => (await get<{ data: Testimonial[] }>('/testimonials', ['testimonials'])).data, [], 'testimonials');

export const getFaqs = (page = 'home') =>
  safe(async () => (await get<{ data: Faq[] }>(`/faqs?page=${encodeURIComponent(page)}`, ['faqs'])).data, [], 'faqs');

/* ---------------- Blog ---------------- */
export interface BlogQuery {
  page?: number;
  limit?: number;
  category?: string;
  tag?: string;
  search?: string;
  featured?: boolean;
  exclude?: string;
}

export async function getBlogs(q: BlogQuery = {}): Promise<{ data: BlogSummary[]; meta: PageMeta }> {
  const params = new URLSearchParams();
  if (q.page) params.set('page', String(q.page));
  if (q.limit) params.set('limit', String(q.limit));
  if (q.category) params.set('category', q.category);
  if (q.tag) params.set('tag', q.tag);
  if (q.search) params.set('search', q.search);
  if (q.featured) params.set('featured', '1');
  if (q.exclude) params.set('exclude', q.exclude);
  return safe(
    () => get(`/blogs?${params}`, ['blogs']),
    { data: [], meta: { total: 0, page: 1, limit: q.limit || 9, pages: 1 } },
    'blogs'
  );
}

export const getBlogCategories = () =>
  safe(async () => (await get<{ data: BlogCategory[] }>('/blogs/categories', ['blogs'])).data, [], 'blog categories');

export const getBlogTags = () =>
  safe(async () => (await get<{ data: { name: string; count: number }[] }>('/blogs/tags', ['blogs'])).data, [], 'blog tags');

/**
 * Returns null only when the post really does not exist (or is not yet published).
 * Any other failure (API or database down) is re-thrown: a 404 would tell Google the article
 * is gone, whereas an error keeps serving the last cached copy (ISR) or shows the error page.
 */
export async function getBlog(slug: string): Promise<BlogDetailResponse | null> {
  try {
    return await get<BlogDetailResponse>(`/blogs/${encodeURIComponent(slug)}`, ['blogs', `blog:${slug}`]);
  } catch (err) {
    if (err instanceof NotFoundError) return null;
    console.warn(`[api] blog ${slug} unavailable:`, (err as Error).message);
    throw err;
  }
}

export const getBlogSitemap = () =>
  safe(
    () =>
      get<{ data: { slug: string; updated_at: string }[]; categories: { slug: string; updated_at: string }[] }>(
        '/blogs/sitemap',
        ['blogs']
      ),
    { data: [], categories: [] },
    'blog sitemap'
  );

/* ---------------- Careers ---------------- */
// Only the current openings are listed; admin-panel edits to these slugs override the built-in copy.
export const getJobs = () =>
  safe(
    async () => {
      const remote = (await get<{ data: JobSummary[] }>('/jobs', ['jobs'])).data;
      return CURRENT_JOBS.map((j) => remote.find((r) => r.slug === j.slug) || j) as JobSummary[];
    },
    CURRENT_JOBS as JobSummary[],
    'jobs'
  );

export async function getJob(slug: string): Promise<Job | null> {
  const builtIn = CURRENT_JOBS.find((j) => j.slug === slug) || null;
  if (!CURRENT_JOBS.some((j) => j.slug === slug)) return null;
  try {
    return (await get<{ data: Job }>(`/jobs/${encodeURIComponent(slug)}`, ['jobs'])).data;
  } catch (err) {
    if (!(err instanceof NotFoundError)) console.warn(`[api] job ${slug} unavailable:`, (err as Error).message);
    return builtIn;
  }
}
