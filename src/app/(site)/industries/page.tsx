import PageAnswers from "@/components/seo/PageAnswers";
import Link from 'next/link';
import { ArrowRight, Stethoscope, ShoppingBag, GraduationCap, Building2, UtensilsCrossed, Briefcase, Factory, Mountain, SearchCheck, PenTool, Cpu, ShieldCheck, Check, type LucideIcon } from 'lucide-react';
import { pageMetadata } from '@/lib/page-seo';

export const generateMetadata = () =>
  pageMetadata({
    title: 'Digital Marketing for Industry-Specific Campaigns in Pune',
    description:
      'Find the digital marketing agency approach that fits your industry, from healthcare and retail to real estate and B2B. Explore sector solutions and talk to our team.',
    path: '/industries',
  });

const icons: LucideIcon[] = [Stethoscope, ShoppingBag, GraduationCap, Building2, UtensilsCrossed, Briefcase, Factory, Mountain];

const industries = [
  {
    name: 'Healthcare',
    headline: 'Clear, Compliant Digital Presence for Healthcare',
    description:
      'Clear websites, accurate service information and privacy-aware enquiry forms, with all content reviewed against applicable professional and sector rules.',
    services: 'Websites, factual content workflows, privacy-aware forms, technical SEO',
    href: '/medical-content-marketing',
    cta: 'Explore healthcare communication',
  },
  {
    name: 'Retail & E-commerce',
    headline: 'Get Your Products Found, Compared and Bought Online',
    description: 'Search-friendly product pages, online storefronts, shopping and social campaigns, and customer communication that keeps buyers moving to checkout.',
    services: 'E-commerce, SEO, paid campaigns, social content',
    href: '/ecommerce-marketing',
    cta: 'Explore e-commerce solutions',
  },
  {
    name: 'Education & Training',
    headline: 'Help Students and Parents Find the Right Course',
    description: 'Course and institution websites, admission-season campaigns, helpful content and simple enquiry journeys.',
    services: 'Websites, content, social media, campaigns, enquiry journeys',
  },
  {
    name: 'Real Estate & Infrastructure',
    headline: 'Turn Project Interest into Site-Visit Enquiries',
    description: 'Project websites, location-based search visibility, walkthrough video and lead forms that route buyer enquiries to your sales team.',
    services: 'Project websites, local SEO, paid campaigns, video, lead forms',
  },
  {
    name: 'Hospitality, Catering & Events',
    headline: 'Fill Your Venue with the Right Audience',
    description: 'Visual storytelling, venue and event portfolios, social content and booking enquiry workflows that make it easy to say yes.',
    services: 'Social media, video, websites, portfolio and enquiry workflows',
  },
  {
    name: 'Professional Services',
    headline: 'Build Credibility Before the First Conversation',
    description: 'Authority-building websites, expert content and search visibility that help prospects understand your services and trust your expertise.',
    services: 'Websites, SEO, content, branding, paid campaigns',
  },
  {
    name: 'Manufacturing, B2B & Technology',
    headline: 'Reach the Right Buyers with a Clear B2B Presence',
    description: 'Corporate websites, product catalogues, search and content that explain your capabilities and generate qualified business enquiries.',
    services: 'Corporate websites, catalogues, SEO, content, enquiry workflows',
  },
  {
    name: 'Agro, Tourism & Lifestyle',
    headline: 'Put Your Places, Products and Experiences on the Map',
    description: 'Experience-led content, destination pages, local search, video and social media that help travellers and buyers discover you.',
    services: 'Websites, video, social media, local search, campaigns',
  },
];

const steps = [
  { icon: SearchCheck, title: 'Understand the business', text: 'Audience, operating model, goals and any sector rules that apply.' },
  { icon: PenTool, title: 'Shape the right mix', text: 'Websites, content, search, campaigns and automation chosen for the need, not a fixed package.' },
  { icon: Cpu, title: 'Build and measure', text: 'Deliver the agreed scope and report against metrics defined at the start.' },
];

const slug = (name: string) => name.split(' ')[0].toLowerCase().replace(/[^a-z]/g, '');

const tones = [
  { chip: 'bg-emerald-50 text-emerald-700 border-emerald-100', icon: 'bg-emerald-50 text-emerald-600 group-hover:bg-emerald-600', bar: 'from-emerald-400 to-emerald-600', panel: 'from-emerald-50 via-white to-white', text: 'text-emerald-600', solid: 'bg-emerald-600' },
  { chip: 'bg-rose-50 text-rose-700 border-rose-100', icon: 'bg-rose-50 text-rose-600 group-hover:bg-rose-600', bar: 'from-rose-400 to-rose-600', panel: 'from-rose-50 via-white to-white', text: 'text-rose-600', solid: 'bg-rose-600' },
  { chip: 'bg-blue-50 text-blue-700 border-blue-100', icon: 'bg-blue-50 text-blue-600 group-hover:bg-blue-600', bar: 'from-blue-400 to-blue-600', panel: 'from-blue-50 via-white to-white', text: 'text-blue-600', solid: 'bg-blue-600' },
  { chip: 'bg-indigo-50 text-indigo-700 border-indigo-100', icon: 'bg-indigo-50 text-indigo-600 group-hover:bg-indigo-600', bar: 'from-indigo-400 to-indigo-600', panel: 'from-indigo-50 via-white to-white', text: 'text-indigo-600', solid: 'bg-indigo-600' },
  { chip: 'bg-amber-50 text-amber-700 border-amber-100', icon: 'bg-amber-50 text-amber-600 group-hover:bg-amber-600', bar: 'from-amber-400 to-amber-600', panel: 'from-amber-50 via-white to-white', text: 'text-amber-600', solid: 'bg-amber-600' },
  { chip: 'bg-purple-50 text-purple-700 border-purple-100', icon: 'bg-purple-50 text-purple-600 group-hover:bg-purple-600', bar: 'from-purple-400 to-purple-600', panel: 'from-purple-50 via-white to-white', text: 'text-purple-600', solid: 'bg-purple-600' },
  { chip: 'bg-sky-50 text-sky-700 border-sky-100', icon: 'bg-sky-50 text-sky-600 group-hover:bg-sky-600', bar: 'from-sky-400 to-sky-600', panel: 'from-sky-50 via-white to-white', text: 'text-sky-600', solid: 'bg-sky-600' },
  { chip: 'bg-teal-50 text-teal-700 border-teal-100', icon: 'bg-teal-50 text-teal-600 group-hover:bg-teal-600', bar: 'from-teal-400 to-teal-600', panel: 'from-teal-50 via-white to-white', text: 'text-teal-600', solid: 'bg-teal-600' },
];

const shortName = ['Healthcare', 'Retail & E-commerce', 'Education', 'Real Estate', 'Hospitality & Events', 'Professional Services', 'Manufacturing & B2B', 'Agro & Tourism'];

const matrixCols = ['Websites', 'SEO', 'Paid Ads', 'Social', 'Video', 'Content & Brand', 'Enquiry Workflows'];
const matrix: number[][] = [
  [1, 1, 0, 0, 0, 1, 0],
  [1, 1, 1, 1, 0, 0, 0],
  [1, 0, 1, 1, 0, 1, 1],
  [1, 1, 1, 0, 1, 0, 1],
  [1, 0, 0, 1, 1, 0, 1],
  [1, 1, 1, 0, 0, 1, 0],
  [1, 1, 0, 0, 0, 1, 1],
  [1, 1, 1, 1, 1, 0, 0],
];

const highlights = [
  { value: '8', label: 'Sector groups' },
  { value: '7', label: 'Service areas' },
  { value: '3', label: 'Step approach' },
  { value: 'Extra', label: 'Regulated review' },
];

export default function IndustriesPage() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* Hero */}
      <section className="relative overflow-hidden pt-32 pb-16 lg:pt-40 lg:pb-20">
        <div className="absolute inset-0 bg-white">
          <div className="absolute inset-0 opacity-40" style={{ backgroundImage: 'linear-gradient(#e5e7eb 1px, transparent 1px), linear-gradient(90deg, #e5e7eb 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
        </div>
        <div className="container relative mx-auto max-w-5xl px-4 sm:px-6 text-center">
          <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-200/80 bg-white/80 px-4 py-1.5 text-xs font-bold tracking-wide text-blue-700 shadow-sm">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            Industries We Work With
          </span>
          <h1 className="mb-6 font-serif tracking-tight text-3xl leading-[1.15] tracking-tight text-[#1a1053] sm:text-4xl lg:text-[2.6rem]">
            Digital Solutions for
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-[#e20b27]">
              Different Business Needs
            </span>
          </h1>
          <p className="mx-auto max-w-2xl text-lg leading-relaxed text-slate-700">
            SEO, paid advertising, websites, social media and video, planned around how customers in your sector search, compare and enquire.
          </p>

          <div className="mx-auto mt-8 flex max-w-3xl flex-wrap justify-center gap-2">
            {industries.map((i, idx) => {
              const Icon = icons[idx];
              return (
                <a
                  key={i.name}
                  href={`#${slug(i.name)}`}
                  className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#1a1053] shadow-sm transition-all hover:-translate-y-0.5 hover:border-indigo-300 hover:shadow-md"
                >
                  <Icon size={13} className="text-indigo-500" />
                  {shortName[idx]}
                </a>
              );
            })}
          </div>

          <div className="mx-auto mt-10 grid max-w-3xl grid-cols-2 gap-px overflow-hidden rounded-2xl border border-slate-200/90 bg-slate-200/90 shadow-sm sm:grid-cols-4">
            {highlights.map((h) => (
              <div key={h.label} className="bg-white px-4 py-4">
                <p className="text-2xl font-extrabold text-[#1a1053]">{h.value}</p>
                <p className="mt-0.5 text-[11px] font-semibold uppercase tracking-wider text-slate-700">{h.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industry cards */}
      <section className="pt-10 pb-16 lg:pb-24">
        <div className="container mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-indigo-700">
              <span className="h-2 w-2 rounded-full bg-[#e20b27]" />
              8 Sector Groups
            </span>
            <h2 className="font-serif tracking-tight text-3xl text-[#1a1053] lg:text-5xl">
              Where we <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-[#e20b27]">support businesses across industries with digital marketing services in Pimpri-Chinchwad and Pune, from SEO and Google Business Profile management to Google Ads and social media marketing</span>
            </h2>
            <p className="mt-3 text-lg text-slate-700">Find your sector to see how Codigix Infotech plans digital marketing, SEO, website and enquiry journeys around your customers.</p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-6">
            {industries.map((i, idx) => {
              const Icon = icons[idx];
              const tone = tones[idx % tones.length];
              const tags = i.services.split(', ');
              const wide = idx >= industries.length - 2;
              return (
                <article
                  key={i.name}
                  id={slug(i.name)}
                  className={`group relative flex h-full scroll-mt-28 flex-col overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-indigo-300 hover:shadow-[0_24px_60px_rgba(26,16,83,0.14)] ${wide ? 'lg:col-span-3' : 'lg:col-span-2'}`}
                >
                  <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${tone.bar}`} />
                  <div className={`flex flex-1 flex-col p-6 sm:p-7 ${wide ? 'lg:grid lg:grid-cols-[1.1fr_1fr] lg:gap-8' : ''}`}>
                    <div className="flex flex-col">
                      <div className="mb-5 flex items-center gap-4">
                        <span className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br text-white shadow-lg transition-transform duration-300 group-hover:-rotate-3 group-hover:scale-105 ${tone.bar}`}>
                          <Icon size={26} />
                        </span>
                        <div className="min-w-0 flex-1">
                          <p className={`text-xs font-extrabold uppercase tracking-widest ${tone.text}`}>{i.name}</p>
                          <p className="mt-0.5 text-xs font-semibold text-slate-600">Sector {String(idx + 1).padStart(2, '0')} of 08</p>
                        </div>
                      </div>
                      <h3 className={`mb-3 font-serif font-semibold tracking-tight leading-snug text-[#1a1053] ${wide ? 'text-2xl' : 'text-xl'}`}>{i.headline}</h3>
                      <p className="mb-6 text-[15px] leading-relaxed text-slate-800">{i.description}</p>
                      <div className={`mt-auto flex-wrap items-center gap-3 ${wide ? 'hidden lg:flex' : 'hidden'}`}>
                        <Link href="/contact-us" className="inline-flex items-center gap-2 rounded-full bg-[#1a1053] px-5 py-2.5 text-sm font-bold text-white shadow-md transition-all hover:bg-[#e20b27] hover:gap-3">
                          Discuss your business <ArrowRight size={15} />
                        </Link>
                        {i.href && (
                          <Link href={i.href} className={`inline-flex items-center gap-1 text-sm font-bold hover:underline ${tone.text}`}>
                            {i.cta} <ArrowRight size={13} />
                          </Link>
                        )}
                      </div>
                    </div>

                    <div className="mt-1 flex flex-col">
                      <div className={`rounded-2xl bg-gradient-to-br p-4 ring-1 ring-slate-200/70 ${tone.panel}`}>
                        <p className="mb-3 text-[11px] font-extrabold uppercase tracking-widest text-slate-600">What we typically deliver</p>
                        <ul className="space-y-2.5">
                          {tags.map((t) => (
                            <li key={t} className="flex items-start gap-2 text-sm font-semibold text-[#1a1053]">
                              <span className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full text-white ${tone.solid}`}>
                                <Check size={10} strokeWidth={3} />
                              </span>
                              {t.charAt(0).toUpperCase() + t.slice(1)}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className={`mt-auto flex flex-col gap-3 border-t border-slate-100 pt-5 ${wide ? 'mt-5 lg:hidden' : 'mt-5'}`}>
                      <Link href="/contact-us" className="inline-flex items-center justify-center gap-2 rounded-full bg-[#1a1053] px-5 py-2.5 text-sm font-bold text-white shadow-md transition-all hover:bg-[#e20b27]">
                        Discuss your business <ArrowRight size={15} />
                      </Link>
                      {i.href && (
                        <Link href={i.href} className={`inline-flex items-center justify-center gap-1 text-sm font-bold hover:underline ${tone.text}`}>
                          {i.cta} <ArrowRight size={13} />
                        </Link>
                      )}
                      {!i.href && !wide && <span className="hidden h-5 md:block" aria-hidden />}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Service matrix */}
      <section className="border-t border-slate-200/70 bg-white py-16 lg:py-20">
        <div className="container mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-[#e20b27]">Service Mix</p>
            <h2 className="mt-2 font-serif tracking-tight text-3xl text-[#1a1053] lg:text-4xl">
              Typical services <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-[#e20b27]">by sector</span>
            </h2>
            <p className="mt-3 text-slate-700">A starting point, not a fixed package. The final mix depends on your goals.</p>
          </div>
          <div className="overflow-x-auto rounded-2xl border border-slate-200/90 bg-white shadow-sm">
            <table className="w-full min-w-[720px] text-sm">
              <thead>
                <tr className="bg-[#1a1053] text-white">
                  <th className="px-5 py-3.5 text-left text-xs font-bold uppercase tracking-wider">Sector</th>
                  {matrixCols.map((c) => (
                    <th key={c} className="px-3 py-3.5 text-center text-[11px] font-bold uppercase tracking-wider">{c}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {matrix.map((row, r) => (
                  <tr key={shortName[r]} className="border-t border-slate-100 even:bg-slate-50/60">
                    <td className="px-5 py-3 font-semibold text-[#1a1053]">{shortName[r]}</td>
                    {row.map((on, c) => (
                      <td key={c} className="px-3 py-3 text-center">
                        {on ? (
                          <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-emerald-50 text-emerald-600"><Check size={14} /></span>
                        ) : (
                          <span className="text-slate-400">–</span>
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* How we adapt */}
      <section className="relative overflow-hidden border-y border-slate-200/70 bg-gradient-to-b from-[#f8faff] via-white to-[#f8faff] py-16 lg:py-24">
        <div className="container relative mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-200/80 bg-white px-4 py-1.5 text-xs font-bold tracking-wide text-blue-700 shadow-sm">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              Our Approach
            </span>
            <h2 className="mb-3 font-serif tracking-tight text-3xl text-[#1a1053] lg:text-5xl">
              How we adapt to{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-[#e20b27]">each sector</span>
            </h2>
            <p className="text-lg text-slate-700">One proven process, tuned to your audience and the rules you operate under.</p>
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
                  <p className="text-sm leading-relaxed text-slate-700">{st.text}</p>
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
              <p className="text-sm leading-relaxed text-slate-800">
                Healthcare and similar fields follow a separate review for factual accuracy, credentials, privacy and applicable professional rules before anything is published.
              </p>
            </div>
          </div>
        </div>
      </section>
      <PageAnswers path="/industries" />
    </div>
  );
}
