import { Database, LayoutTemplate, BadgeCheck, ArrowRight } from 'lucide-react';
import { JOURNEY } from './ai-search-guide';
import Link from 'next/link';

const inputs = [
  { icon: Database, title: 'Structured data', text: 'Schema and markup AI tools can read reliably.' },
  { icon: LayoutTemplate, title: 'Clear content architecture', text: 'Answer-ready pages organised by topic.' },
  { icon: BadgeCheck, title: 'Authoritative business information', text: 'Accurate, consistent facts about your business.' },
];
const engines = [
  { n: 'ChatGPT', t: 'AI chat answers and recommendations', c: 'bg-indigo-600' },
  { n: 'Gemini', t: "Google's AI assistant", c: 'bg-blue-600' },
  { n: 'Google AI Overviews', t: 'AI summaries at the top of search', c: 'bg-indigo-600' },
];

/** Visual explanation of how AI tools find your business, plus the journey from found to converted. */
export default function AiVisibilityMap() {
  return (
    <section className="border-t border-slate-200/70 bg-gradient-to-b from-white to-[#f4f7fc] py-16 lg:py-20">
      <div className="container mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-[#e20b27]">How it works</p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#1a1053] sm:text-4xl">How AI tools find and describe your business</h2>
          <p className="mt-3 text-slate-600">We improve the information AI tools rely on. They then have better material to work with when someone asks about your category.</p>
        </div>

        <div className="mb-10">
          <h3 className="mb-4 text-center text-lg font-bold text-[#1a1053]">From found to converted</h3>
          <ol className="grid gap-3 md:grid-cols-5">
            {JOURNEY.map((j) => (
              <li key={j.who} className="rounded-2xl border border-slate-200 bg-white p-4">
                <div className="flex items-center justify-between"><span className="text-[11px] font-bold uppercase tracking-widest text-[#e20b27]">{j.tag}</span><span className="rounded-full bg-[#1a1053] px-2.5 py-0.5 text-[11px] font-bold text-white">{j.who}</span></div>
                <p className="mt-2 text-[13px] leading-relaxed text-slate-600">{j.text}</p>
                {j.href && <Link href={j.href} className="mt-2 inline-flex items-center gap-1 text-[12px] font-semibold text-[#1a1053] hover:text-[#e20b27]">Our SEO service <ArrowRight size={12} /></Link>}
              </li>
            ))}
          </ol>
        </div>

        <div className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-[0_20px_60px_rgba(26,16,83,0.06)] sm:p-8">
          <div className="grid items-start gap-0 lg:grid-cols-[1fr_280px_1fr]">
            {/* inputs */}
            <div>
              <div className="mb-3 flex h-6 items-center text-[11px] font-bold uppercase tracking-widest text-slate-400">What we improve</div>
              <div className="space-y-4">
                {inputs.map(({ icon: I, title, text }) => (
                  <div key={title} className="relative flex h-24 items-center gap-3 rounded-2xl border border-slate-200 bg-[#fafcff] p-4">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-indigo-200 bg-white text-indigo-700"><I size={19} /></span>
                    <div><h3 className="text-[14.5px] font-bold leading-tight text-[#1a1053]">{title}</h3><p className="mt-0.5 text-[12.5px] leading-snug text-slate-600">{text}</p></div>
                    <span className="absolute -right-[7px] top-1/2 hidden h-3.5 w-3.5 -translate-y-1/2 rounded-full bg-indigo-600 ring-4 ring-white lg:block" />
                  </div>
                ))}
              </div>
            </div>

            {/* connectors + hub */}
            <div className="relative">
              <div className="mb-3 hidden h-6 lg:block" />
              {/* desktop: real connection lines */}
              <div className="relative hidden h-[312px] lg:block">
                <svg viewBox="0 0 280 312" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden>
                  <defs>
                    <linearGradient id="mapL" x1="0" x2="1"><stop offset="0%" stopColor="#4f46e5" /><stop offset="100%" stopColor="#1a1053" /></linearGradient>
                    <linearGradient id="mapR" x1="0" x2="1"><stop offset="0%" stopColor="#1a1053" /><stop offset="100%" stopColor="#e20b27" /></linearGradient>
                  </defs>
                  {[
                    'M0,48 C70,48 60,156 98,156', 'M0,156 L98,156', 'M0,264 C70,264 60,156 98,156',
                    'M182,156 C220,156 210,48 280,48', 'M182,156 L280,156', 'M182,156 C220,156 210,264 280,264',
                  ].map((d, i) => (
                    <g key={d}>
                      <path d={d} fill="none" stroke={i < 3 ? 'url(#mapL)' : 'url(#mapR)'} strokeOpacity="0.25" strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
                      <path d={d} fill="none" stroke={i < 3 ? '#4f46e5' : '#e20b27'} strokeWidth="2.5" strokeDasharray="5 9" strokeLinecap="round" vectorEffect="non-scaling-stroke">
                        <animate attributeName="stroke-dashoffset" from="28" to="0" dur="1.6s" repeatCount="indefinite" />
                      </path>
                    </g>
                  ))}
                </svg>
                <div className="absolute left-1/2 top-[156px] flex -translate-x-1/2 -translate-y-1/2 flex-col items-center">
                  <span className="grid h-28 w-28 place-items-center rounded-full bg-white shadow-[0_0_0_10px_rgba(26,16,83,0.06),0_12px_30px_rgba(26,16,83,0.15)] ring-1 ring-slate-200"><img width={345} height={408} loading="lazy" decoding="async" src="/codigix-mark.png" alt="Codigix" className="h-16 w-auto" /></span>
                  <span className="mt-4 whitespace-nowrap rounded-full bg-[#1a1053] px-3 py-1 text-[11px] font-semibold text-white">Improved by Codigix</span>
                </div>
              </div>
              {/* mobile: vertical flow */}
              <div className="flex flex-col items-center py-1 lg:hidden">
                <span className="h-8 w-0.5 bg-gradient-to-b from-indigo-300 to-indigo-600" />
                <span className="grid h-24 w-24 place-items-center rounded-full bg-white shadow-[0_0_0_8px_rgba(26,16,83,0.06)] ring-1 ring-slate-200"><img width={345} height={408} loading="lazy" decoding="async" src="/codigix-mark.png" alt="Codigix" className="h-14 w-auto" /></span>
                <span className="mt-3 rounded-full bg-[#1a1053] px-3 py-1 text-[11px] font-semibold text-white">Improved by Codigix</span>
                <span className="mt-2 h-8 w-0.5 bg-gradient-to-b from-[#1a1053] to-[#e20b27]" />
              </div>
            </div>

            {/* engines */}
            <div>
              <div className="mb-3 flex h-6 items-center text-[11px] font-bold uppercase tracking-widest text-slate-400">Where you can appear</div>
              <div className="space-y-4">
                {engines.map((e) => (
                  <div key={e.n} className="relative flex h-24 items-center gap-3 rounded-2xl border border-slate-200 bg-[#fafcff] p-4">
                    <span className="absolute -left-[7px] top-1/2 hidden h-3.5 w-3.5 -translate-y-1/2 rounded-full bg-[#e20b27] ring-4 ring-white lg:block" />
                    <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-indigo-200 bg-white text-indigo-700 text-sm font-bold`}>{e.n[0]}</span>
                    <div><h3 className="text-[14.5px] font-bold leading-tight text-[#1a1053]">{e.n}</h3><p className="mt-0.5 text-[12.5px] leading-snug text-slate-600">{e.t}</p></div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
