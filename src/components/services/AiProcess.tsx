import { Compass, Lightbulb, PenTool, Layers, Rocket, TrendingUp, Gift, Repeat } from 'lucide-react';

const PHASES = [
  { name: 'Understand', note: 'Know where you stand', span: 'bg-blue-50 border-blue-100' },
  { name: 'Create', note: 'Plan and build', span: 'bg-indigo-50 border-indigo-100' },
  { name: 'Launch and grow', note: 'Go live and improve', span: 'bg-rose-50 border-rose-100' },
];

const STAGES = [
  { icon: Compass, title: 'Discover', text: 'Review how your business appears in AI tools and search today.', gets: 'An AI visibility snapshot' },
  { icon: Lightbulb, title: 'Strategise', text: 'Agree the questions to track and which approaches matter most.', gets: 'A priority question list' },
  { icon: PenTool, title: 'Plan', text: 'Plan content, structured data and information changes.', gets: 'A content and data plan' },
  { icon: Layers, title: 'Build', text: 'Build answer-ready pages, schema and consistent business details.', gets: 'Answer-ready pages and schema' },
  { icon: Rocket, title: 'Activate', text: 'Publish, align profiles and fix technical gaps.', gets: 'Live updates and aligned profiles' },
  { icon: TrendingUp, title: 'Improve', text: 'Re-measure the same questions and refine each month.', gets: 'A plain-language monthly report' },
];

/** How We Work for AI Search: one connected flow of six stages in three phases, looping back to re-measure. */
export default function AiProcess() {
  return (
    <section className="border-y border-slate-200/70 bg-gradient-to-b from-[#f4f7fc] to-white py-20 lg:py-24">
      <div className="container mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-[#e20b27]">Our process</p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#1a1053] sm:text-4xl lg:text-5xl">How we work</h2>
          <p className="mt-3 text-slate-600">One connected flow: each stage hands its result to the next, and the last feeds the first.</p>
        </div>

        {/* desktop: connected horizontal flow */}
        <div className="hidden lg:block">
          <div className="grid grid-cols-3 gap-1.5">
            {PHASES.map((p, i) => (
              <div key={p.name} className={`border ${p.span} px-5 py-3 ${i === 0 ? 'rounded-l-2xl' : ''} ${i === 2 ? 'rounded-r-2xl' : ''}`}>
                <p className="text-[10.5px] font-bold uppercase tracking-widest text-slate-500">Phase {i + 1}</p>
                <p className="text-[17px] font-bold text-[#1a1053]">{p.name} <span className="ml-1 text-[12.5px] font-medium text-slate-500">· {p.note}</span></p>
              </div>
            ))}
          </div>

          <div className="relative mt-8">
            <div className="absolute left-[8.333%] right-[8.333%] top-7 h-0.5 rounded-full bg-gradient-to-r from-blue-300 via-indigo-300 to-rose-300" aria-hidden />
            <ol className="relative grid grid-cols-6 gap-3">
              {STAGES.map((s, i) => (
                <li key={s.title} className="flex flex-col items-center text-center">
                  <span className="relative grid h-14 w-14 place-items-center rounded-full bg-white text-[#1a1053] shadow-lg ring-4 ring-[#1a1053]/10">
                    <s.icon size={22} />
                    <span className="absolute -right-1 -top-1 grid h-6 w-6 place-items-center rounded-full bg-[#1a1053] text-[11px] font-bold text-white">{i + 1}</span>
                  </span>
                  <span className="h-5 w-px bg-slate-300" aria-hidden />
                  <div className="flex-1 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                    <h3 className="text-[16px] font-bold text-[#1a1053]">{s.title}</h3>
                    <p className="mt-1.5 text-[12.5px] leading-relaxed text-slate-600">{s.text}</p>
                    <p className="mt-3 inline-flex items-start gap-1.5 rounded-lg bg-indigo-50 px-2 py-1.5 text-left text-[11.5px] font-semibold leading-snug text-[#1a1053]"><Gift size={12} className="mt-0.5 shrink-0 text-indigo-600" />{s.gets}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* loop back */}
          <div className="relative mx-[8.333%] mt-6 h-12 rounded-b-3xl border-x-2 border-b-2 border-dashed border-indigo-300" aria-hidden>
            <span className="absolute -top-px left-1/2 flex -translate-x-1/2 translate-y-1/2 items-center gap-2 rounded-full border border-indigo-200 bg-white px-4 py-1.5 text-[12.5px] font-semibold text-[#1a1053] shadow-sm"><Repeat size={14} className="text-[#e20b27]" /> Re-measure, learn and repeat</span>
          </div>
        </div>

        {/* mobile / tablet: vertical connected list */}
        <ol className="relative lg:hidden">
          <span className="absolute bottom-6 left-6 top-6 w-0.5 bg-gradient-to-b from-blue-300 via-indigo-300 to-rose-300" aria-hidden />
          {STAGES.map((s, i) => (
            <li key={s.title} className="relative flex gap-4 pb-6 last:pb-0">
              <span className="relative z-10 grid h-12 w-12 shrink-0 place-items-center rounded-full bg-white text-[#1a1053] shadow-md ring-4 ring-[#1a1053]/10"><s.icon size={20} /></span>
              <div className="flex-1 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                <p className="text-[10.5px] font-bold uppercase tracking-widest text-slate-400">Stage {i + 1} · {PHASES[Math.floor(i / 2)].name}</p>
                <h3 className="text-[16px] font-bold text-[#1a1053]">{s.title}</h3>
                <p className="mt-1 text-[13.5px] leading-relaxed text-slate-600">{s.text}</p>
                <p className="mt-2.5 inline-flex items-center gap-1.5 rounded-lg bg-indigo-50 px-2.5 py-1 text-[12px] font-semibold text-[#1a1053]"><Gift size={13} className="text-indigo-600" />{s.gets}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
