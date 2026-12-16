import Link from 'next/link';
import { ArrowRight, Stethoscope, ShoppingBag, GraduationCap, Building2, UtensilsCrossed, Briefcase, Factory, Mountain, SearchCheck, PenTool, Cpu, ShieldCheck, type LucideIcon } from 'lucide-react';
import { pageMetadata } from '@/lib/page-seo';

export const generateMetadata = () =>
  pageMetadata({
    title: 'Industries We Work With | Codigix Infotech',
    description:
      'Digital marketing and technology services adapted to the audience, operating model and regulatory environment of businesses across healthcare, retail, education, real estate, hospitality, professional services, manufacturing and more.',
    path: '/industries',
  });

const icons: LucideIcon[] = [Stethoscope, ShoppingBag, GraduationCap, Building2, UtensilsCrossed, Briefcase, Factory, Mountain];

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

const steps = [
  { icon: SearchCheck, title: 'Understand the business', text: 'Audience, operating model, goals and any sector rules that apply.' },
  { icon: PenTool, title: 'Shape the right mix', text: 'Websites, content, search, campaigns and automation chosen for the need, not a fixed package.' },
  { icon: Cpu, title: 'Build and measure', text: 'Deliver the agreed scope and report against metrics defined at the start.' },
];

const slug = (name: string) => name.split(' ')[0].toLowerCase().replace(/[^a-z]/g, '');

export default function IndustriesPage() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* Hero */}
      <section className="relative overflow-hidden pt-32 pb-20 lg:pt-40 lg:pb-28">
        <div className="absolute inset-0 bg-[#fafbfe]">
          <div className="absolute inset-0 opacity-40" style={{ backgroundImage: 'linear-gradient(#e5e7eb 1px, transparent 1px), linear-gradient(90deg, #e5e7eb 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
          <div className="absolute -top-40 -right-32 h-96 w-96 rounded-full bg-blue-400/20 blur-[100px]" />
          <div className="absolute top-24 -left-24 h-80 w-80 rounded-full bg-purple-400/20 blur-[90px]" />
        </div>
        <div className="container relative mx-auto max-w-5xl px-4 sm:px-6 text-center">
          <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-200/80 bg-white/80 px-4 py-1.5 text-xs font-bold tracking-wide text-blue-700 shadow-sm">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            Industries We Work With
          </span>
          <h1 className="mb-6 font-serif text-4xl leading-[1.1] tracking-tight text-[#1a1053] lg:text-6xl">
            Digital Solutions for
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-[#e20b27]">
              Different Business Needs
            </span>
          </h1>
          <p className="mx-auto max-w-2xl text-lg leading-relaxed text-slate-500">
            We work with businesses across sectors. The strategy, content and technology mix is adapted to each organisation&apos;s audience, operating model and regulatory environment.
          </p>
        </div>
      </section>

      {/* Industry cards */}
      <section className="pt-4 pb-16 lg:pb-24">
        <div className="container mx-auto max-w-6xl px-4 sm:px-6 grid gap-5 md:grid-cols-2">
          {industries.map((i, idx) => {
            const Icon = icons[idx];
            const tags = i.services.split(', ');
            return (
              <article
                key={i.name}
                id={slug(i.name)}
                className="group relative flex scroll-mt-28 gap-5 overflow-hidden rounded-3xl border border-slate-200/90 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-xl sm:p-7"
              >
                <div className="absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-blue-600 via-indigo-600 to-[#e20b27] opacity-0 transition-opacity group-hover:opacity-100" />
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#1a1053] text-white transition-colors group-hover:bg-[#e20b27]">
                  <Icon size={24} />
                </span>
                <div className="flex min-w-0 flex-1 flex-col">
                  <div className="mb-2 flex items-center justify-between gap-3">
                    <p className="text-xs font-bold uppercase tracking-widest text-[#e20b27]">{i.name}</p>
                    <span className="text-sm font-bold text-slate-300">{String(idx + 1).padStart(2, '0')}</span>
                  </div>
                  <h2 className="mb-2 font-serif text-xl leading-snug text-[#1a1053]">{i.headline}</h2>
                  <p className="mb-4 text-sm leading-relaxed text-slate-500">{i.description}</p>
                  <p className="mb-5 text-xs leading-relaxed text-slate-500">
                    <span className="font-semibold text-[#1a1053]">Services: </span>
                    {tags.join(' · ')}
                  </p>
                  <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
                    <Link href="/contact" className="inline-flex items-center gap-1.5 font-semibold text-blue-700 transition-all hover:gap-2.5">
                      Discuss your business <ArrowRight size={15} />
                    </Link>
                    {i.href && (
                      <Link href={i.href} className="font-medium text-slate-500 hover:text-[#1a1053] hover:underline">
                        {i.cta}
                      </Link>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* How we adapt */}
      <section className="relative overflow-hidden border-y border-slate-200/70 bg-gradient-to-b from-[#f8faff] via-white to-[#f8faff] py-16 lg:py-24">
        <div className="absolute -left-24 top-10 h-72 w-72 rounded-full bg-blue-200/30 blur-3xl" />
        <div className="absolute -right-24 bottom-10 h-72 w-72 rounded-full bg-purple-200/30 blur-3xl" />
        <div className="container relative mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-200/80 bg-white px-4 py-1.5 text-xs font-bold tracking-wide text-blue-700 shadow-sm">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              Our Approach
            </span>
            <h2 className="mb-3 font-serif text-3xl text-[#1a1053] lg:text-5xl">
              How we adapt to{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-[#e20b27]">each sector</span>
            </h2>
            <p className="text-lg text-slate-500">One approach, tuned to your audience and the rules you operate under.</p>
          </div>

          <div className="relative grid gap-6 md:grid-cols-3">
            <div className="pointer-events-none absolute left-[16%] right-[16%] top-7 hidden h-px bg-gradient-to-r from-blue-300 via-indigo-300 to-red-300 md:block" />
            {steps.map((st, i) => (
              <div key={st.title} className="group relative text-center">
                <div className="relative z-10 mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full border-4 border-white bg-[#1a1053] text-lg font-bold text-white shadow-lg transition-colors group-hover:bg-[#e20b27]">
                  {i + 1}
                </div>
                <div className="rounded-2xl border border-slate-200/90 bg-white p-7 shadow-sm transition-all duration-300 group-hover:-translate-y-1 group-hover:border-blue-300 group-hover:shadow-xl">
                  <span className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600 transition-colors group-hover:bg-blue-600 group-hover:text-white">
                    <st.icon size={22} />
                  </span>
                  <h3 className="mb-2 text-lg font-bold text-[#1a1053]">{st.title}</h3>
                  <p className="text-sm leading-relaxed text-slate-500">{st.text}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mx-auto mt-12 flex max-w-4xl flex-col items-start gap-4 rounded-2xl border border-amber-200 bg-gradient-to-r from-amber-50 to-white p-6 sm:flex-row sm:items-center">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-600">
              <ShieldCheck size={24} />
            </span>
            <div>
              <h3 className="mb-1 text-base font-bold text-[#1a1053]">Regulated sectors get an extra review</h3>
              <p className="text-sm leading-relaxed text-slate-600">
                Healthcare and similar fields follow a separate review for factual accuracy, credentials, privacy and applicable professional rules before anything is published.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
