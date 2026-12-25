'use client';

import { useState } from 'react';
import { ArrowRight, ShieldCheck, Check, MessageCircleQuestion, Fingerprint, Sparkles, MousePointerClick } from 'lucide-react';
import { GUIDE, SECTORS, buildExample } from './ai-search-guide';

const LINE = {
  aeo: 'Clear, direct answers to the questions your customers ask.',
  geo: 'Accurate, consistent information about your brand for AI tools.',
  aio: 'Content and technical readiness for AI-powered search results.',
  sxo: 'A search experience that turns visits into enquiries.',
} as const;

const ICON = { aeo: MessageCircleQuestion, geo: Fingerprint, aio: Sparkles, sxo: MousePointerClick } as const;
const ASK = {
  aeo: '“What is the best option for my need?”',
  geo: '“Who is this company and what do they do?”',
  aio: '“Which sources can I trust for this topic?”',
  sxo: '“Can I quickly find what I came for?”',
} as const;
const SOFT = { aeo: 'bg-indigo-50', geo: 'bg-indigo-50', aio: 'bg-indigo-50', sxo: 'bg-indigo-50' } as const;

const PATH = [
  { key: 'geo', title: 'Get your basics right', text: 'One clear, consistent description of your business everywhere.' },
  { key: 'aeo', title: 'Answer customer questions', text: 'Add short, direct answers and FAQs to your key pages.' },
  { key: 'aio', title: 'Build depth and trust', text: 'Expand topics, show expertise and fix technical issues.' },
  { key: 'sxo', title: 'Turn visits into enquiries', text: 'Make pages fast, clear and easy to act on.' },
] as const;

/** The four approaches as a card grid. */
export default function AiApproaches() {
  const [active, setActive] = useState(0);
  const [sec, setSec] = useState(0);
  const g = GUIDE[active];
  const ActiveIcon = ICON[g.key];
  return (
    <section id="what-we-do" className="scroll-mt-24 bg-white py-20 lg:py-24">
      <div className="container mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-[#e20b27]">What we do</p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#1a1053] sm:text-4xl lg:text-5xl">
            Four approaches to <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-[#e20b27] bg-clip-text text-transparent">AI search</span>
          </h2>
          <p className="mt-4 text-slate-600">Four focused services that help AI tools find, understand and recommend your business.</p>
        </div>

        <div className="grid overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-[0_24px_60px_-30px_rgba(26,16,83,0.35)] lg:grid-cols-[320px_1fr]">
          {/* selector */}
          <div role="tablist" aria-label="AI search approaches" className="flex gap-2 overflow-x-auto bg-slate-50 p-3 lg:flex-col lg:gap-2 lg:border-r lg:border-slate-200 lg:p-4">
            {GUIDE.map((x, i) => {
              const I = ICON[x.key];
              const on = i === active;
              return (
                <button key={x.key} role="tab" aria-selected={on} onClick={() => setActive(i)} className={`flex min-w-[210px] items-center gap-3.5 rounded-2xl p-3.5 text-left transition lg:min-w-0 ${on ? 'bg-white shadow-md ring-1 ring-slate-200' : 'hover:bg-white/70'}`}>
                  <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-xl ${on ? 'border border-indigo-200 bg-indigo-50/60 text-indigo-700' : 'border border-slate-200 bg-white text-slate-400'}`}><I size={22} /></span>
                  <span className="min-w-0">
                    <span className={`block text-lg font-extrabold leading-none ${on ? 'text-[#1a1053]' : 'text-slate-500'}`}>{x.short}</span>
                    <span className="mt-1 block text-[12.5px] leading-snug font-medium text-slate-500">{x.objective}</span>
                  </span>
                </button>
              );
            })}
          </div>

          {/* detail */}
          <div role="tabpanel" key={g.key} className="p-5 sm:p-6">
            <div className="flex items-center gap-3">
              <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-indigo-200 bg-white text-indigo-700`}><ActiveIcon size={20} /></span>
              <div>
                <h3 className="text-xl font-bold leading-tight text-[#1a1053]">{g.name}</h3>
                <p className="text-[13.5px] text-slate-600">{LINE[g.key]}</p>
              </div>
            </div>

            <ol className="mt-4 flex flex-wrap gap-1.5">
              {g.steps.map((st, i) => (
                <li key={st} className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 py-1 pl-1 pr-3 text-[12.5px] font-medium text-slate-700">
                  <span className={`grid h-5 w-5 place-items-center rounded-full border border-indigo-200 bg-white text-[10px] font-bold text-[#1a1053]`}>{i + 1}</span>{st}
                </li>
              ))}
            </ol>

            <div className="mt-4 rounded-xl border border-indigo-100 bg-indigo-50/50 p-4">
              <div className="flex flex-wrap gap-1">
                {SECTORS.map((x, i) => (
                  <button key={x.name} onClick={() => setSec(i)} className={`rounded-full px-2.5 py-0.5 text-[11.5px] font-semibold transition ${i === sec ? 'bg-[#1a1053] text-white' : 'bg-white text-slate-600 ring-1 ring-slate-200 hover:ring-indigo-300'}`}>{x.name}</button>
                ))}
              </div>
              <div className="mt-3 grid gap-2 md:grid-cols-[1fr_auto_1fr] md:items-stretch">
                {buildExample(g.key, SECTORS[sec]).slice(1).flatMap(([k, v], i) => [
                  ...(i ? [<span key="arr" className="hidden items-center text-indigo-300 md:flex"><ArrowRight size={16} /></span>] : []),
                  <div key={k} className="rounded-lg bg-white px-3.5 py-2.5 ring-1 ring-slate-200">
                    <p className="text-[10.5px] font-bold uppercase tracking-wider text-[#e20b27]">{k}</p>
                    <p className="mt-0.5 text-[13px] leading-snug text-[#1a1053]">{v}</p>
                  </div>,
                ])}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-14 rounded-3xl bg-[#1a1053] px-6 py-10 sm:px-10">
          <div className="text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-red-300">Simple path</p>
            <h3 className="mt-2 text-2xl font-bold text-white sm:text-3xl">How to improve your website, step by step</h3>
          </div>
          <ol className="relative mt-9 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <div className="pointer-events-none absolute left-[12.5%] right-[12.5%] top-6 hidden border-t-2 border-dashed border-white/25 lg:block" />
            {PATH.map((p, i) => {
              const g = GUIDE.find((x) => x.key === p.key)!;
              return (
                <li key={p.key} className="relative text-center">
                  <span className={`relative mx-auto grid h-12 w-12 place-items-center rounded-full bg-gradient-to-br ${g.gradient} text-sm font-bold text-white ring-4 ring-[#1a1053]`}>{i + 1}</span>
                  <p className="mt-3 text-[11px] font-bold uppercase tracking-widest text-white/60">{g.short}</p>
                  <h4 className="mt-1 text-[16px] font-bold text-white">{p.title}</h4>
                  <p className="mx-auto mt-1.5 max-w-[15rem] text-[13.5px] leading-relaxed text-white/75">{p.text}</p>
                </li>
              );
            })}
          </ol>
          <p className="mt-8 text-center text-[13px] text-white/70">Then track, learn and repeat. Results vary and are never guaranteed.</p>
        </div>

        <div className="mx-auto mt-8 flex max-w-3xl items-start gap-3 rounded-2xl border border-indigo-200/70 bg-indigo-50/60 p-4">
          <ShieldCheck size={20} className="mt-0.5 shrink-0 text-indigo-700" />
          <p className="text-[13.5px] leading-relaxed text-slate-700"><b className="text-[#1a1053]">Honest expectations.</b> AI tools and search engines decide what they show, and answers can vary between runs. We improve clarity, structure, quality and experience and report the trend. We do not guarantee rankings, citations or placement in AI answers.</p>
        </div>
      </div>
    </section>
  );
}
