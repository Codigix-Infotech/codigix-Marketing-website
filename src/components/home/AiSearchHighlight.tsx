import Link from 'next/link';
import { AI_SEARCH_SERVICES } from '@/components/services/ai-search-services';
import { ArrowRight, Sparkles, Database, LayoutTemplate, BadgeCheck } from 'lucide-react';

const features = [
  { icon: Database, title: 'Structured data', text: 'Schema and markup so AI tools can read your business details reliably.' },
  { icon: LayoutTemplate, title: 'Clear content architecture', text: 'Pages and answers organised the way people and AI assistants look for them.' },
  { icon: BadgeCheck, title: 'Authoritative business information', text: 'Accurate, consistent facts about who you are, what you offer and where.' },
];

const engines = [
  { name: 'ChatGPT', note: 'Answers and recommendations in AI chat', dot: 'bg-indigo-600' },
  { name: 'Gemini', note: 'Google\'s AI assistant', dot: 'bg-blue-600' },
  { name: 'Google AI Overviews', note: 'AI summaries at the top of search', dot: 'bg-indigo-600' },
];

/** Home page highlight: AI Search as one new service. */
export default function AiSearchHighlight() {
  return (
    <section className="relative overflow-hidden bg-[#1a1053] py-14 lg:py-16">
      <div className="pointer-events-none absolute inset-0 opacity-[0.07]" style={{ backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '44px 44px' }} />
      <div className="container relative mx-auto grid items-center gap-10 px-4 lg:grid-cols-[1fr_1.1fr]">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-white ring-1 ring-white/20">
            <span className="rounded-full bg-[#e20b27] px-2 py-px text-[10px] font-bold">New</span> Service
          </span>
          <h2 className="mt-4 text-3xl text-white sm:text-4xl">
            <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-[#e20b27] bg-clip-text text-transparent">AI Search</span> Optimization
          </h2>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-indigo-100/90">
            Improve your brand&apos;s visibility across ChatGPT, Gemini and Google AI Overviews through structured data, clear content architecture and authoritative business information.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link href="/ai-search-optimization" className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-[#1a1053] shadow-lg transition hover:-translate-y-0.5">
              <Sparkles size={15} /> Explore AI Search <ArrowRight size={15} />
            </Link>
            <span className="text-xs text-indigo-200/80">No guaranteed rankings or AI citations.</span>
          </div>

          <div className="mt-8">
            <div className="mb-3 text-[11px] font-bold uppercase tracking-widest text-indigo-200">Services included</div>
            <div className="grid gap-2.5 sm:grid-cols-2">
              {AI_SEARCH_SERVICES.map((svc) => (
                <Link key={svc.key} href={svc.href} className="group flex items-center gap-3 rounded-xl bg-white/10 px-3.5 py-3 ring-1 ring-white/15 transition hover:bg-white/20">
                  <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-white/30 text-[11px] font-bold text-white`}>{svc.short}</span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[13px] font-semibold leading-tight text-white">{svc.name}</span>
                    <span className="block text-[11px] leading-snug text-indigo-200/90">{svc.tagline}</span>
                  </span>
                  <ArrowRight size={14} className="shrink-0 text-indigo-200 transition group-hover:translate-x-0.5 group-hover:text-white" />
                </Link>
              ))}
            </div>
          </div>
        </div>
        {/* Visibility map: what we improve -> your business -> where it shows up */}
        <div className="relative rounded-3xl bg-white/[0.06] p-5 ring-1 ring-white/15 sm:p-6">
          <div className="mb-4 flex items-center justify-between text-[11px] font-bold uppercase tracking-widest text-indigo-200">
            <span>What we improve</span><span className="hidden sm:inline">Your business</span><span>Where you appear</span>
          </div>
          <div className="grid items-center gap-3 sm:grid-cols-[1fr_auto_1fr] sm:gap-0">
            <div className="space-y-3 sm:space-y-3">
              {features.map(({ icon: Icon, title, text }) => (
                <div key={title} className="relative flex gap-3 rounded-2xl bg-white p-3.5 shadow-lg sm:h-[88px] sm:items-center">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-indigo-200 bg-white text-indigo-700"><Icon size={18} /></span>
                  <div className="min-w-0"><h3 className="text-[13.5px] font-bold leading-tight text-[#1a1053]">{title}</h3><p className="mt-0.5 text-[11.5px] leading-snug text-slate-600">{text}</p></div>
                </div>
              ))}
            </div>

            {/* connectors + hub */}
            <div className="relative mx-auto flex h-24 w-full items-center justify-center sm:mx-0 sm:h-[288px] sm:w-[120px]">
              <svg viewBox="0 0 120 288" className="absolute inset-0 hidden h-full w-full sm:block" preserveAspectRatio="none" aria-hidden>
                {[44, 144, 244].map((y) => (
                  <g key={y} fill="none" stroke="#a5b4fc" strokeWidth="1.5" strokeDasharray="4 4">
                    <path d={`M0,${y} C45,${y} 40,144 60,144`} />
                    <path d={`M120,${y} C75,${y} 80,144 60,144`} />
                  </g>
                ))}
              </svg>
              <span className="absolute bottom-0 top-0 left-1/2 w-px bg-gradient-to-b from-indigo-300 via-indigo-600 to-indigo-300 sm:hidden" />
              <span className="relative grid h-20 w-20 place-items-center rounded-full bg-white shadow-[0_0_0_8px_rgba(255,255,255,0.12)]"><img width={345} height={408} loading="lazy" decoding="async" src="/codigix-mark.png" alt="Codigix" className="h-11 w-auto" /></span>
            </div>

            <div className="space-y-3">
              {engines.map(({ name, note, dot }) => (
                <div key={name} className="relative flex items-center gap-3 rounded-2xl bg-white p-3.5 shadow-lg sm:h-[88px]">
                  <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl text-sm font-bold text-white ${dot}`}>{name[0]}</span>
                  <div className="min-w-0"><h3 className="text-[13.5px] font-bold leading-tight text-[#1a1053]">{name}</h3><p className="mt-0.5 text-[11.5px] leading-snug text-slate-600">{note}</p></div>
                </div>
              ))}
            </div>
          </div>
          <p className="mt-4 text-center text-[11px] text-indigo-200/80">Clear, structured information gives AI tools better material to work with. They decide what to show.</p>
        </div>
      </div>
    </section>
  );
}
