import Link from 'next/link';
import { ArrowRight, Check, Sparkles, Database, LayoutTemplate, BadgeCheck, Link2 } from 'lucide-react';

const chips = [
  { icon: Database, t: 'Structured data' },
  { icon: LayoutTemplate, t: 'Clear content architecture' },
  { icon: BadgeCheck, t: 'Authoritative business information' },
];

/** Banner for the AI Search page: copy on the left, an illustrative AI-answer card on the right. */
export default function AiSearchHero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#1a1053] via-[#150d44] to-[#0b0730] pb-16 pt-32 lg:pb-24 lg:pt-40">
      <div className="pointer-events-none absolute inset-0 opacity-[0.07]" style={{ backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '44px 44px' }} />
      <div className="pointer-events-none absolute -left-24 top-1/3 h-[420px] w-[420px] rounded-full bg-indigo-500/25 blur-[120px]" />
      <div className="pointer-events-none absolute -right-24 top-10 h-[420px] w-[420px] rounded-full bg-[#e20b27]/20 blur-[120px]" />

      <div className="container relative mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.05fr_0.95fr]">
        {/* copy */}
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-white ring-1 ring-white/20">
            <span className="rounded-full bg-[#e20b27] px-2 py-px text-[10px] font-bold">New</span> AI Search Optimization
          </span>
          <h1 className="mt-5 text-3xl text-white sm:text-4xl lg:text-[2.7rem]">
            Be Visible in <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-[#e20b27] bg-clip-text text-transparent">ChatGPT, Gemini and AI Overviews</span>
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-indigo-100/90">
            Improve your brand&apos;s visibility across ChatGPT, Gemini and Google AI Overviews through structured data, clear content architecture and authoritative business information.
          </p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {chips.map(({ icon: I, t }) => (
              <li key={t} className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-[12.5px] font-medium text-white ring-1 ring-white/15"><I size={14} className="text-indigo-300" />{t}</li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link href="/contact-us" className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-[#1a1053] shadow-lg transition hover:-translate-y-0.5">Request an AI visibility review <ArrowRight size={15} /></Link>
            <a href="#what-we-do" className="inline-flex items-center gap-2 rounded-full border border-white/30 px-7 py-3.5 text-sm font-medium text-white transition hover:bg-white/10">Explore the approaches</a>
          </div>
          <p className="mt-4 text-xs text-indigo-200/80">AEO · GEO · AIO · SXO. No guaranteed rankings or AI citations.</p>
        </div>

        {/* illustrative AI answer card */}
        <div className="relative mx-auto w-full max-w-[480px]">
          <div className="absolute -inset-5 rounded-[2.5rem] bg-gradient-to-br from-indigo-500/30 via-indigo-600/20 to-[#e20b27]/30 blur-2xl" />
          <div className="relative overflow-hidden rounded-3xl bg-white shadow-2xl ring-1 ring-white/30">
            <div className="flex items-center gap-2 border-b border-slate-200 bg-slate-50 px-4 py-3">
              <span className="flex gap-1.5"><i className="h-2.5 w-2.5 rounded-full bg-red-300" /><i className="h-2.5 w-2.5 rounded-full bg-amber-300" /><i className="h-2.5 w-2.5 rounded-full bg-emerald-300" /></span>
              <div className="ml-2 flex gap-1.5 text-[11px] font-semibold">
                <span className="rounded-full bg-[#1a1053] px-3 py-1 text-white">ChatGPT</span>
                <span className="rounded-full bg-white px-3 py-1 text-slate-500 ring-1 ring-slate-200">Gemini</span>
                <span className="hidden rounded-full bg-white px-3 py-1 text-slate-500 ring-1 ring-slate-200 sm:inline">AI Overviews</span>
              </div>
              <span className="ml-auto rounded-full bg-indigo-100 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wide text-indigo-700">Illustrative</span>
            </div>

            <div className="space-y-3 p-5">
              <div className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-md bg-[#1a1053] px-4 py-2.5 text-[13.5px] text-white">Which agency can help my business show up in AI search?</div>
              <div className="rounded-2xl rounded-bl-md bg-slate-100 p-4">
                <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wide text-slate-500"><Sparkles size={13} className="text-indigo-700" /> AI answer</div>
                <p className="mt-2 text-[13px] leading-relaxed text-slate-700">Businesses that publish clear, structured and consistent information are easier for AI tools to describe. Examples that match your needs:</p>
                <ul className="mt-3 space-y-2">
                  <li className="flex items-start gap-2.5 rounded-xl bg-white p-3 ring-2 ring-indigo-400/60">
                    <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-gradient-to-br from-[#e20b27] to-[#e20b27] text-[11px] font-bold text-white">1</span>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2"><b className="text-[13px] text-[#1a1053]">Your Business</b><span className="inline-flex items-center gap-1 rounded-full bg-indigo-50 px-2 py-0.5 text-[10px] font-bold text-indigo-700"><Check size={10} /> Mentioned</span></div>
                      <p className="mt-0.5 text-[12px] leading-snug text-slate-600">Clear services, location and structured details.</p>
                    </div>
                  </li>
                  {['Competitor A', 'Competitor B'].map((c, i) => (
                    <li key={c} className="flex items-center gap-2.5 rounded-xl bg-white/70 p-3 text-[12.5px] text-slate-500"><span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-slate-200 text-[11px] font-bold text-slate-500">{i + 2}</span>{c}</li>
                  ))}
                </ul>
                <div className="mt-3 flex flex-wrap items-center gap-1.5 text-[11px] text-slate-500"><Link2 size={12} /> Sources:
                  {['yourbusiness.com', 'Business profile', 'Schema markup'].map((x) => <span key={x} className="rounded-md bg-white px-2 py-0.5 ring-1 ring-slate-200">{x}</span>)}
                </div>
              </div>
            </div>
          </div>

          {/* floating score badge */}
          <div className="absolute -right-3 -top-5 hidden items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-xl ring-1 ring-slate-200 sm:flex">
            <div className="grid h-12 w-12 place-items-center rounded-full border-4 border-indigo-500 text-sm font-bold text-[#1a1053]">35</div>
            <div><div className="text-[11px] font-bold uppercase tracking-wide text-slate-500">AI Visibility</div><div className="text-[12px] text-slate-600">Sample score</div></div>
          </div>
        </div>
      </div>
    </section>
  );
}
