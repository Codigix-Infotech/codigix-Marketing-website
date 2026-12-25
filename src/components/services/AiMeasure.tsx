import { MessageSquareText, Radar, Gauge, Wrench, AtSign, Link2, PieChart } from 'lucide-react';

const FLOW = [
  { icon: MessageSquareText, title: 'Agree the questions', text: '20 to 100 real questions your customers ask.' },
  { icon: Radar, title: 'Ask every AI engine', text: 'ChatGPT, Gemini and Google AI Overviews, on a schedule.' },
  { icon: Gauge, title: 'Score the answers', text: 'Are you named, linked, or is someone else?' },
  { icon: Wrench, title: 'Fix and re-measure', text: 'Gaps become a priority list, reported in plain language.' },
];

const METRICS = [
  { icon: AtSign, name: 'Mention rate', top: 'Answers that name your business', bottom: 'Answers checked', eg: '20 of 60 checks', val: '33%', tone: 'from-indigo-600 to-blue-600' },
  { icon: Link2, name: 'Citation rate', top: 'Answers that link to your website', bottom: 'Answers checked', eg: '4 of 20 questions', val: '20%', tone: 'from-blue-600 to-[#e20b27]' },
  { icon: PieChart, name: 'Share of voice', top: 'Your mentions', bottom: 'All brand mentions tracked', eg: '20 of 100 mentions', val: '20%', tone: 'from-blue-600 to-[#e20b27]' },
];

/** How AI visibility is measured: flow + the three metrics. All figures are illustrative. */
export default function AiMeasure() {
  return (
    <section className="bg-slate-50 py-20 lg:py-24">
      <div className="container mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-[#e20b27]">How visibility is measured</p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#1a1053] sm:text-4xl lg:text-5xl">
            Track the questions <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-[#e20b27] bg-clip-text text-transparent">your customers ask</span>
          </h2>
          <p className="mt-4 text-slate-600">We turn AI visibility into numbers you can follow month by month.</p>
        </div>

        <ol className="relative grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <div className="pointer-events-none absolute left-[12.5%] right-[12.5%] top-7 hidden border-t-2 border-dashed border-slate-300 lg:block" />
          {FLOW.map((f, i) => (
            <li key={f.title} className="relative text-center">
              <span className="relative mx-auto grid h-14 w-14 place-items-center rounded-full bg-[#1a1053] text-white shadow-lg ring-4 ring-slate-50"><f.icon size={22} /></span>
              <p className="mt-3 text-[11px] font-bold uppercase tracking-widest text-slate-400">Step {i + 1}</p>
              <h3 className="mt-1 text-[16px] font-bold text-[#1a1053]">{f.title}</h3>
              <p className="mx-auto mt-1.5 max-w-[14rem] text-[13.5px] leading-relaxed text-slate-600">{f.text}</p>
            </li>
          ))}
        </ol>

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {METRICS.map((m) => (
            <div key={m.name} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-indigo-200 bg-white text-indigo-700"><m.icon size={18} /></span>
                <div className="min-w-0 flex-1">
                  <h3 className="text-[15px] font-bold leading-tight text-[#1a1053]">{m.name}</h3>
                  <p className="text-[11.5px] text-slate-500">Sample · {m.eg}</p>
                </div>
                <p className="text-2xl font-extrabold tabular-nums text-[#1a1053]">{m.val}</p>
              </div>
              <p className="mt-3 rounded-lg bg-slate-50 px-3 py-2 text-center text-[12.5px] text-slate-600"><b className="font-semibold text-[#1a1053]">{m.top}</b> ÷ {m.bottom.toLowerCase()}</p>
            </div>
          ))}
        </div>
        <p className="mt-6 text-center text-xs text-slate-500">Figures are illustrative only. They are not a client result or a promise.</p>
      </div>
    </section>
  );
}
