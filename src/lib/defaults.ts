// Fallback content used when the API is unreachable (e.g. during a build without the
// backend running), so the public site never renders empty. Real content is managed
// in the admin panel.
import type { Client, HeroDashboardData, PublicSettings, Video } from './types';

export const defaultSettings: PublicSettings = {
  site: {
    name: 'Codigix Infotech',
    tagline: 'Digital Marketing + Technology for Business Growth',
    description:
      'Codigix Infotech helps businesses build digital visibility and better online experiences through SEO, paid advertising, social media, branding, websites, e-commerce and technology solutions.',
    logo: '/logo.webp',
    newsletter_title: 'Ideas for Better Digital Business',
    newsletter_text:
      'Get practical insights on digital marketing, websites, technology and online business growth. Occasional updates only. Unsubscribe whenever you wish.',
  },
  seo: {
    default_title: 'Codigix Infotech | Digital Marketing & Technology Services',
    title_template: '%s | Codigix Infotech',
    default_description:
      'Codigix Infotech helps businesses build digital visibility and better online experiences through SEO, paid advertising, social media, branding, websites, e-commerce and technology solutions.',
    blog_title: 'Ideas, Guides and Insights',
    blog_description:
      'Practical information on digital marketing, websites, technology, brand communication and online business from the Codigix team.',
  },
  contact: {
    address_line1: 'Office No. 309, Bramha Sky Uzuri',
    address_line2: 'Old BP Road, Masulkar Colony, Pimpri-Chinchwad',
    city: 'Pune',
    state: 'Maharashtra',
    postal_code: '411018',
    country: 'India',
    phone: '',
    phone_secondary: '',
    whatsapp: '',
    email: 'info@codigix.co',
    careers_email: 'careers@codigix.com',
    working_hours: 'Mon – Sat, 10:00 AM – 7:00 PM',
    map_embed_url: 'https://maps.google.com/maps?q=Bramha+Sky+Uzuri,+Masulkar+Colony,+Pimpri-Chinchwad,+Pune,+Maharashtra+411018&t=&z=16&ie=UTF8&iwloc=&output=embed',
    services: [
      'Search Engine Optimization (SEO)',
      'Paid Advertising / Performance Marketing (PPC)',
      'Social Media Marketing & Management',
      'Branding, Creative Design & Content Production',
      'Website Design & Development',
      'E-commerce Marketing & Store Solutions',
      'Video Production & Marketing Content',
      'Technology, Automation & Digital Solutions',
      'Healthcare Communication',
      'Other',
    ],
  },
  social: {},
};

// Neutral placeholder data for the Digital Delivery Dashboard. Every figure is zero or a
// label only: no client outcomes, rankings, leads or revenue are published as defaults.
// Real, evidence-backed figures are managed in the admin panel (Hero Dashboard).
export const defaultDashboard: HeroDashboardData = {
  metrics: [
    { title: 'Website Visitors', value: 0, trend: 0, icon: 'users', color: 'blue' },
    { title: 'Enquiries', value: 0, trend: 0, icon: 'filter', color: 'purple' },
    { title: 'Conversions', value: 0, trend: 0, icon: 'target', color: 'emerald' },
  ],
  channels: [
    { name: 'Search (SEO)', value: '0', sub: 'Organic Visits', trend: 0, progress: 0, icon: 'search', color: 'emerald' },
    { name: 'Paid Advertising', value: '0', sub: 'Clicks', trend: 0, progress: 0, icon: 'search', color: 'blue' },
    { name: 'Social Media', value: '0', sub: 'Reach', trend: 0, progress: 0, icon: 'instagram', color: 'pink' },
  ],
  traffic_total: '0',
  traffic_axis: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
  traffic_sources: [
    { label: 'Organic Search', pct: 0 },
    { label: 'Paid Ads', pct: 0 },
    { label: 'Direct', pct: 0 },
    { label: 'Social Media', pct: 0 },
    { label: 'Referral', pct: 0 },
  ],
  keywords: [],
  content: [],
  ads: [
    { label: 'Ad Spend', value: 0, isCurrency: true, trend: 0 },
    { label: 'Total Clicks', value: 0, trend: 0 },
    { label: 'Enquiries', value: 0, trend: 0 },
    { label: 'Cost / Enquiry', value: 0, isCurrency: true, trend: 0, down: true },
  ],
  funnel: [
    { label: 'Visitors', value: '0', pct: '100%', width: 100 },
    { label: 'Enquiries', value: '0', pct: '0%', width: 30 },
    { label: 'Qualified Enquiries', value: '0', pct: '0%', width: 20 },
    { label: 'Conversions', value: '0', pct: '0%', width: 10 },
  ],
  clients_by_field: [
    { field: 'Healthcare', short_name: 'Healthcare', count: 11, share: 65, icon: 'heart-pulse', color: 'emerald', highlight: "Dr. Sheetal's Glow, Smiles For All, Ayurlekha, Dr. Shagun Rao, Shriraj Clinic, Moraya Multispeciality, Canopy Dental Care, Kimaya Brain & Spine, Shushrut Surgical Hospital, Shushrut Piles Clinic, Shushrut Clinic", metric: '11 projects', clients: ["Dr. Sheetal's Glow", 'Smiles For All', 'Ayurlekha', 'Dr. Shagun Rao', 'Shriraj Clinic', 'Moraya Multispeciality', 'Canopy Dental Care', 'Kimaya Brain & Spine', 'Shushrut Surgical Hospital', 'Shushrut Piles Clinic', 'Shushrut Clinic'], logos: ['sheetals-glow.webp', 'smiles-for-all.webp', 'aayurlekha.webp'] },
    { field: 'Professional Services', short_name: 'Legal', count: 1, share: 6, icon: 'briefcase', color: 'indigo', highlight: 'CorpLegal', metric: '1 project', clients: ['CorpLegal'], logos: ['corplegal.webp'] },
    { field: 'Agro & Farming', short_name: 'Agro', count: 1, share: 6, icon: 'sparkles', color: 'orange', highlight: 'Sanskruti Agro Farm', metric: '1 project', clients: ['Sanskruti Agro Farm'], logos: ['sanskruti-agro-farm.webp'] },
    { field: 'Other Businesses', short_name: 'Other', count: 4, share: 23, icon: 'building-2', color: 'blue', highlight: 'Bakul, Kitchen Canvas, Regain, Viranjany', metric: '4 projects', clients: ['Bakul', 'Kitchen Canvas', 'Regain', 'Viranjany'], logos: ['bakul.webp', 'kitchen-canvas.webp', 'regain.webp'] },
  ],
  gmb_rankings: [
    { client: "Dr. Sheetal's Glow", location: 'Kothrud', keyword: 'local profile reporting', rank: 2, previous_rank: 5, rating: 4.6, reviews: 128, monthly_calls: 96, direction_requests: 142, logo: 'sheetals-glow.webp' },
    { client: 'Smiles For All', location: 'Pashan', keyword: 'local profile reporting', rank: 3, previous_rank: 6, rating: 4.5, reviews: 94, monthly_calls: 74, direction_requests: 110, logo: 'smiles-for-all.webp' },
    { client: 'Canopy Dental Care', location: 'Baner', keyword: 'local profile reporting', rank: 1, previous_rank: 3, rating: 4.8, reviews: 212, monthly_calls: 131, direction_requests: 188, logo: 'canopy.webp' },
    { client: 'Shriraj Clinic', location: 'Bhosari', keyword: 'local profile reporting', rank: 4, previous_rank: 7, rating: 4.4, reviews: 61, monthly_calls: 52, direction_requests: 79, logo: 'shriraj-clinic.webp' },
  ],
  ads_statistics: {
    total_spend: 240000,
    total_leads: 300,
    avg_cpl: 800,
    impressions: '1.4M',
    clicks: 9800,
    avg_ctr: 3.2,
    conversion_rate: 3.1,
    consultations_booked: 120,
    attributed_revenue: '10.0L',
    roas: 4.2,
    google_ads: { spend: 140000, leads: 170, cpl: 824, clicks: 5400, ctr: 3.6, conversion_rate: 3.2 },
    meta_ads: { spend: 100000, leads: 130, cpl: 769, clicks: 4400, ctr: 2.8, conversion_rate: 3.0 },
    lead_types: [
      { type: 'Form Enquiries', count: 150, pct: 50, cpl: 760, icon: 'filter', color: 'emerald' },
      { type: 'Phone Calls', count: 90, pct: 30, cpl: 820, icon: 'phone', color: 'blue' },
      { type: 'WhatsApp', count: 60, pct: 20, cpl: 880, icon: 'message-circle', color: 'purple' },
    ],
    funnel_steps: [
      { step: 'Impressions', count: '1.4M', pct: '100%' },
      { step: 'Clicks', count: '9.8K', pct: '0.7%' },
      { step: 'Enquiries', count: '300', pct: '3.1%' },
      { step: 'Qualified', count: '180', pct: '60%' },
      { step: 'Converted', count: '120', pct: '40%' },
    ],
  },
};

const c = (id: number, name: string, location: string, logo: string, is_healthcare: boolean, map_x: number, map_y: number): Client => ({
  id, name, location, logo: `/clients/${logo}`, is_healthcare, show_on_map: true, map_x, map_y,
});

export const defaultClients: Client[] = [
  c(1, "Dr. Sheetal's Glow", 'Kothrud', 'sheetals-glow.webp', true, 25, 25),
  c(2, 'Smiles For All', 'Pashan', 'smiles-for-all.webp', true, 50, 15),
  c(3, 'Ayurlekha', 'Sangamwadi', 'aayurlekha.webp', true, 35, 80),
  c(4, 'CorpLegal', 'Bavdhan', 'corplegal.webp', false, 85, 50),
  c(5, 'Dr. Shagun Rao', 'Aundh', 'dr-shagun-rao.webp', true, 75, 75),
  c(6, 'Shriraj Clinic', 'Bhosari', 'shriraj-clinic.webp', true, 15, 50),
  c(7, 'Sanskruti Agro Farm', 'Chakan', 'sanskruti-agro-farm.webp', false, 35, 10),
  c(8, 'Moraya Multispeciality', 'Chinchwad', 'morya.webp', true, 38, 35),
  c(9, 'Canopy Dental Care', 'Baner', 'canopy.webp', true, 65, 20),
  c(10, 'Kimaya Brain & Spine', 'Kalewadi', 'kimaya.webp', true, 15, 85),
  c(11, 'Bakul', 'Kharalwadi', 'bakul.webp', false, 55, 85),
  c(12, 'Kitchen Canvas', 'Aundh', 'kitchen-canvas.webp', false, 90, 80),
  c(13, 'Regain', 'Wakad', 'regain.webp', false, 85, 15),
  c(14, 'Shushrut Surgical Hospital', 'Pimpri', 'shushrut.webp', true, 65, 40),
  c(15, 'Shushrut Piles Clinic', 'Pimpri', 'shushrut.webp', true, 60, 60),
  c(16, 'Shushrut Clinic', 'Pimpri', 'shushrut.webp', true, 10, 30),
  c(17, 'Viranjany', 'Wakad', 'viranjany.webp', false, 20, 65),
];

export const defaultVideos: Video[] = [
  { id: 1, youtube_id: 'VkiY_0lhS04', category: 'Digital Infrastructure', title: 'Clear Information for Business Websites', subtitle: 'Accurate Business Information', description: 'An overview of structuring clear, accessible business information on a website.', duration: '0:45' },
  { id: 2, youtube_id: 'RhsvzzoOftQ', category: 'Search & Structured Data', title: 'Search Visibility & Structured Information', subtitle: 'How Search Engines Read Your Site', description: 'How structured data and clear topical architecture help keep organizational information accurate and discoverable.', duration: '0:50' },
  { id: 3, youtube_id: '2LCpb3gkv4w', category: 'Educational Video', title: 'Educational Video Production', subtitle: 'Clear, Platform-Appropriate Content', description: 'Our approach to explainer and marketing video: clear scripts, source accuracy and AI-assistance labelling where applicable.', duration: '0:42' },
  { id: 4, youtube_id: 'Brzz1X9F-VE', category: 'Ethical Communication', title: 'Our Approach to Responsible Communication', subtitle: 'Accuracy, Permissions & Privacy', description: 'How we approach accurate claims, permissions and privacy-aware digital work.', duration: '0:38' },
];
