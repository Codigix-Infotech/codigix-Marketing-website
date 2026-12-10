import Link from 'next/link';
import PageHero from '@/components/ui/PageHero';
import { pageMetadata } from '@/lib/page-seo';

export const generateMetadata = () =>
  pageMetadata({
    title: 'Industries We Work With | Codigix Infotech',
    description:
      'Digital marketing and technology services adapted to the audience, operating model and regulatory environment of businesses across healthcare, retail, education, real estate, hospitality, professional services, manufacturing and more.',
    path: '/industries',
  });

const industries = [
  {
    name: 'Healthcare',
    headline: 'Digital Information and Website Support for Healthcare Organisations',
    description:
      'Websites, factual institutional information, educational content workflows and healthcare communication reviewed against applicable professional and sector rules.',
    services: 'Websites, factual content workflows, privacy-aware forms, technical SEO',
    href: '/medical-content-marketing',
    cta: 'Explore healthcare communication',
  },
  {
    name: 'Retail & E-commerce',
    headline: 'Help Customers Discover and Shop Your Products Online',
    description: 'Product discovery, online storefronts, catalogue presentation, paid campaigns and customer communication.',
    services: 'E-commerce, SEO, paid campaigns, social content',
    href: '/ecommerce-marketing',
    cta: 'Explore e-commerce solutions',
  },
  {
    name: 'Education & Training',
    headline: 'Make Your Courses and Institution Easier to Explore',
    description: 'Course information, institution websites, enquiry journeys, content and campaign support.',
    services: 'Websites, content, social media, campaigns, enquiry journeys',
  },
  {
    name: 'Real Estate & Infrastructure',
    headline: 'Present Your Projects with Clear Digital Experiences',
    description: 'Project information, location-based visibility, enquiry pathways and digital presentation.',
    services: 'Project websites, local SEO, paid campaigns, video, lead forms',
  },
  {
    name: 'Hospitality, Catering & Events',
    headline: 'Bring Your Venue, Experiences and Services Online',
    description: 'Brand storytelling, service pages, event portfolios, social content and enquiry workflows.',
    services: 'Social media, video, websites, portfolio and enquiry workflows',
  },
  {
    name: 'Professional Services',
    headline: 'Communicate Your Expertise with a Strong Digital Presence',
    description: 'Websites, service information, thought leadership and relevant search visibility.',
    services: 'Websites, SEO, content, branding, paid campaigns',
  },
  {
    name: 'Manufacturing, B2B & Technology',
    headline: 'Make Your Capabilities Clear to the Right Business Audience',
    description: 'Product and capability communication, lead enquiry journeys, catalogues and corporate websites.',
    services: 'Corporate websites, catalogues, SEO, content, enquiry workflows',
  },
  {
    name: 'Agro, Tourism & Lifestyle',
    headline: 'Showcase Experiences, Places and Products Online',
    description: 'Experience-led content, destination information, social media and website solutions.',
    services: 'Websites, video, social media, local search, campaigns',
  },
];

export default function IndustriesPage() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      <PageHero
        title="Digital Solutions for"
        gradientText="Different Business Needs"
        subtitle="We work with businesses across sectors. The strategy, content and technology mix is adapted to each organisation's audience, operating model and regulatory environment."
      />

      <section className="py-16 lg:py-20">
        <div className="container mx-auto px-4 sm:px-6 max-w-6xl grid gap-6 md:grid-cols-2">
          {industries.map((i) => (
            <article key={i.name} className="flex flex-col rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
              <p className="text-xs font-bold uppercase tracking-widest text-[#e20b27] mb-2">{i.name}</p>
              <h2 className="text-2xl font-serif text-[#1a1053] mb-3">{i.headline}</h2>
              <p className="text-slate-500 leading-relaxed mb-4">{i.description}</p>
              <p className="text-sm text-slate-600 mb-6">
                <span className="font-semibold text-[#1a1053]">Relevant services: </span>
                {i.services}
              </p>
              <div className="mt-auto flex flex-wrap gap-4">
                <Link href="/contact" className="font-semibold text-blue-700 hover:underline">
                  Tell Us About Your Business →
                </Link>
                {i.href && (
                  <Link href={i.href} className="font-semibold text-slate-600 hover:underline">
                    {i.cta}
                  </Link>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="pb-24">
        <div className="container mx-auto px-4 sm:px-6 max-w-4xl rounded-3xl bg-[#1a1053] p-10 text-center">
          <h2 className="text-3xl font-serif text-white mb-3">Don&apos;t see your sector?</h2>
          <p className="text-slate-300 mb-6">Tell us about your business and what you want to improve. We will discuss a suitable next step.</p>
          <Link href="/contact" className="inline-block rounded-full bg-white px-8 py-3 font-semibold text-[#1a1053] hover:bg-slate-100">
            Tell Us About Your Business
          </Link>
        </div>
      </section>
    </div>
  );
}
