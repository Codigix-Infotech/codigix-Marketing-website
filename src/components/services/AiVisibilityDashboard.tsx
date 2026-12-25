'use client';

import React, { useState } from 'react';
import { Check, X, Link2, Trophy, TrendingUp, Gauge, Bot, LayoutDashboard, ListChecks, Quote, Users, ArrowUpRight, Lightbulb, RefreshCw, Calendar } from 'lucide-react';

/** Illustrative AI-visibility dashboard. All figures are SAMPLE data used to explain how the measures are calculated. */
const ENGINES = ['ChatGPT', 'Gemini', 'Google AI Overviews'] as const;
const ENGINE_NAMED = [6, 9, 5]; // prompts (of 20) where the engine names the business
const TOTAL = 20;
const CITED = 4;
const READINESS = 62;

const PROMPTS: { q: string; r: [boolean, boolean, boolean]; cited: boolean }[] = [
  { q: 'Best digital marketing agency in Pune', r: [true, true, false], cited: true },
  { q: 'Who offers SEO services in Pimpri-Chinchwad?', r: [false, true, true], cited: true },
  { q: 'How much does SEO cost for a small business?', r: [false, false, false], cited: false },
  { q: 'Which agency builds business websites in Pune?', r: [true, true, false], cited: false },
  { q: 'What is local SEO and how does it work?', r: [false, true, false], cited: false },
  { q: 'Top agencies for social media management', r: [false, false, true], cited: true },
  { q: 'Is Google Ads worth it for a local business?', r: [true, false, false], cited: false },
  { q: 'Agency for video production in Pune', r: [false, true, true], cited: true },
];

const COMPETITORS = [
  { name: 'Your business', mentions: 20, you: true },
  { name: 'Competitor A', mentions: 34 },
  { name: 'Competitor B', mentions: 26 },
  { name: 'Competitor C', mentions: 20 },
];

const TREND = [18, 22, 26, 29, 33, 35];
const ENGINE_SERIES = [
  { name: 'ChatGPT', data: [8, 12, 16, 22, 27, 30], color: '#1a1053' },
  { name: 'Gemini', data: [20, 26, 31, 36, 42, 45], color: '#4f46e5' },
  { name: 'Google AI Overviews', data: [6, 10, 14, 18, 22, 25], color: '#e20b27' },
];
const SPARK = { mention: [20, 22, 26, 29, 31, 33], citation: [10, 12, 14, 16, 18, 20], sov: [14, 15, 17, 18, 19, 20], ready: [48, 52, 55, 58, 60, 62] };
const MONTHS = ['Month 1', 'Month 2', 'Month 3', 'Month 4', 'Month 5', 'Month 6'];

const mention = ENGINE_NAMED.map((n) => Math.round((n / TOTAL) * 100));
const mentionAvg = ENGINE_NAMED.reduce((a, b) => a + b, 0) / (TOTAL * 3) * 100; // 33.3
const citationRate = (CITED / TOTAL) * 100; // 20
const score = Math.round(0.5 * mentionAvg + 0.3 * citationRate + 0.2 * READINESS); // 35
const totalMentions = COMPETITORS.reduce((a, c) => a + c.mentions, 0);
const sov = Math.round((COMPETITORS[0].mentions / totalMentions) * 100);

const tabs = [
  ['overview', 'Overview', LayoutDashboard],
  ['prompts', 'Prompt tracking', ListChecks],
  ['citations', 'AI citations', Quote],
  ['competitors', 'Competitors', Users],
] as const;

const FIXES = [
  { t: 'Add a direct answer page for “How much does SEO cost?”', tag: 'AEO', tone: 'bg-indigo-50 text-indigo-700' },
  { t: 'Align company description across website and public profiles', tag: 'GEO', tone: 'bg-indigo-50 text-indigo-700' },
  { t: 'Add author names and sources to key service pages', tag: 'AIO', tone: 'bg-indigo-50 text-indigo-700' },
  { t: 'Shorten the enquiry form and speed up mobile pages', tag: 'SXO', tone: 'bg-indigo-50 text-indigo-700' },
];
const WEIGHTS = [
  { label: 'Mentions', weight: 50, value: mentionAvg, bar: 'bg-indigo-500' },
  { label: 'Citations', weight: 30, value: citationRate, bar: 'bg-indigo-600' },
  { label: 'Site readiness', weight: 20, value: READINESS, bar: 'bg-indigo-600' },
];

function Ring({ value, size = 120 }: { value: number; size?: number }) {
  const r = size / 2 - 10, c = 2 * Math.PI * r;
  return (
    <div className="relative shrink-0" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#e2e8f0" strokeWidth="10" />
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="url(#ringg)" strokeWidth="10" strokeLinecap="round" strokeDasharray={`${(value / 100) * c} ${c}`} />
        <defs><linearGradient id="ringg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#6366f1" /><stop offset="100%" stopColor="#e20b27" /></linearGradient></defs>
      </svg>
      <div className="absolute inset-0 grid place-items-center text-center"><div><div className="text-3xl font-bold tabular-nums text-[#1a1053]">{value}</div><div className="text-[10px] font-semibold uppercase tracking-wide text-slate-500">/ 100</div></div></div>
    </div>
  );
}

function Trend({ series, max = 50, ymax }: { series: { name: string; data: number[]; color: string }[]; max?: number; ymax?: number }) {
  const w = 640, h = 190;
  const top = ymax ?? max;
  const X = (i: number) => 34 + (i * (w - 96)) / (MONTHS.length - 1);
  const Y = (v: number) => h - 20 - (v / top) * (h - 40);
  const ticks = [0, top / 2, top];
  return (
    <svg viewBox={`0 0 ${w} ${h + 14}`} className="w-full" role="img" aria-label="Sample trend over six months">
      {ticks.map((g) => <g key={g}><line x1="34" x2={w - 10} y1={Y(g)} y2={Y(g)} stroke="#e2e8f0" strokeDasharray="3 3" /><text x="4" y={Y(g) + 3} fontSize="10" fill="#94a3b8">{g}{series.length > 1 ? '%' : ''}</text></g>)}
      {series.map((sr, si) => {
        const d = sr.data.map((v, i) => `${i ? 'L' : 'M'}${X(i)},${Y(v)}`).join(' ');
        return (
          <g key={sr.name}>
            {series.length === 1 && <path d={`${d} L${X(sr.data.length - 1)},${Y(0)} L${X(0)},${Y(0)} Z`} fill={sr.color} opacity="0.08" />}
            <path d={d} fill="none" stroke={sr.color} strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
            {sr.data.map((v, i) => <circle key={i} cx={X(i)} cy={Y(v)} r={i === sr.data.length - 1 ? 4.5 : 3} fill={i === sr.data.length - 1 ? sr.color : '#fff'} stroke={sr.color} strokeWidth="2" />)}
            <text x={X(sr.data.length - 1) + 8} y={Y(sr.data[sr.data.length - 1]) + 4} fontSize="11" fontWeight="700" fill={sr.color}>{sr.data[sr.data.length - 1]}{si >= 0 && series.length > 1 ? '%' : ''}</text>
          </g>
        );
      })}
      {MONTHS.map((m, i) => <text key={m} x={X(i)} y={h + 8} fontSize="10" textAnchor="middle" fill="#64748b">{m.replace('Month ', 'M')}</text>)}
    </svg>
  );
}

function Spark({ data }: { data: number[] }) {
  const w = 84, h = 28, mn = Math.min(...data), mx = Math.max(...data);
  const pts = data.map((v, i) => `${(i * w) / (data.length - 1)},${h - 3 - ((v - mn) / (mx - mn || 1)) * (h - 8)}`).join(' ');
  return <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} aria-hidden><polyline points={pts} fill="none" stroke="#4f46e5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}

const Stat = ({ label, value, sub, icon: Icon, tone, delta, spark }: { label: string; value: string; sub: string; icon: React.ElementType; tone: string; delta: string; spark: number[] }) => (
  <div className="rounded-xl border border-slate-200 bg-white p-4">
    <div className="flex items-center justify-between gap-2">
      <div className="flex items-center gap-2 text-xs font-semibold text-slate-500"><span className={`grid h-7 w-7 place-items-center rounded-lg ${tone}`}><Icon size={14} /></span>{label}</div>
      <span className="inline-flex items-center gap-0.5 rounded-full bg-indigo-50 px-1.5 py-0.5 text-[10.5px] font-bold text-indigo-700"><ArrowUpRight size={11} />{delta}</span>
    </div>
    <div className="mt-2 flex items-end justify-between gap-2">
      <div>
        <div className="text-2xl font-bold tabular-nums text-[#1a1053]">{value}</div>
        <div className="text-[11.5px] text-slate-500">{sub}</div>
      </div>
      <Spark data={spark} />
    </div>
  </div>
);

export default function AiVisibilityDashboard() {
  const [tab, setTab] = useState<(typeof tabs)[number][0]>('overview');
  const [view, setView] = useState<'score' | 'engines'>('score');
  return (
    <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-[0_20px_60px_-20px_rgba(26,16,83,0.25)]">
      {/* window bar */}
      <div className="flex flex-wrap items-center gap-3 border-b border-slate-200 bg-slate-50 px-5 py-3">
        <span className="flex gap-1.5"><i className="h-2.5 w-2.5 rounded-full bg-red-300" /><i className="h-2.5 w-2.5 rounded-full bg-amber-300" /><i className="h-2.5 w-2.5 rounded-full bg-emerald-300" /></span>
        <span className="text-sm font-semibold text-[#1a1053]">AI Search Visibility</span>
        <span className="rounded-full bg-indigo-100 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-indigo-700">Sample data</span>
        <span className="ml-auto text-xs text-slate-500">{TOTAL} prompts · 3 AI engines · Last 6 months</span>
      </div>
      <div className="md:grid md:grid-cols-[210px_1fr]">
        <nav className="flex gap-1 overflow-x-auto bg-[#1a1053] p-3 md:flex-col md:gap-1.5 md:p-4">
          <p className="hidden px-3 pb-2 pt-1 text-[10px] font-bold uppercase tracking-widest text-white/40 md:block">Reports</p>
          {tabs.map(([id, label, Icon]) => (
            <button key={id} onClick={() => setTab(id)} className={`flex items-center gap-2.5 whitespace-nowrap rounded-xl px-3.5 py-2.5 text-left text-[13px] font-semibold transition ${tab === id ? 'bg-white text-[#1a1053] shadow' : 'text-white/70 hover:bg-white/10 hover:text-white'}`}><Icon size={16} />{label}</button>
          ))}
          <div className="mt-auto hidden rounded-xl bg-white/10 p-3 text-[11.5px] leading-relaxed text-white/70 md:block">Every figure here is sample data to show how the measures work. It is not a client result.</div>
        </nav>
        <div className="min-w-0 bg-slate-50/50">
          <div className="flex flex-wrap items-center gap-2 border-b border-slate-200 bg-white px-5 py-2.5 text-[12px]">
            <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-2.5 py-1 font-semibold text-[#1a1053]"><span className="h-2 w-2 rounded-full bg-indigo-600" />Sample Business · Pune</span>
            <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-2.5 py-1 text-slate-600"><Calendar size={13} />Last 6 months</span>
            <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-2.5 py-1 text-slate-600">All engines</span>
            <span className="ml-auto inline-flex items-center gap-1.5 text-slate-500"><RefreshCw size={12} />Checked weekly (sample)</span>
          </div>
        <div className="p-5 sm:p-6">
        {tab === 'overview' && (
          <div className="space-y-5">
            <div className="grid gap-4 xl:grid-cols-[1.5fr_1fr]">
              <div className="rounded-2xl border border-slate-200 bg-white p-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500"><TrendingUp size={14} /> AI Visibility Score</div>
                    <div className="mt-1 flex items-end gap-3"><span className="text-4xl font-bold tabular-nums text-[#1a1053]">{score}</span><span className="mb-1 inline-flex items-center gap-1 rounded-full bg-indigo-50 px-2 py-0.5 text-[11px] font-bold text-indigo-700"><ArrowUpRight size={12} /> +{TREND[TREND.length - 1] - TREND[0]} pts in 6 months</span></div>
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-wide text-indigo-700">Sample</span>
                </div>
                <div className="mt-3 flex items-center justify-between gap-3">
                  <div className="inline-flex rounded-lg bg-slate-100 p-0.5 text-[12px] font-semibold">
                    {([['score', 'Score'], ['engines', 'By engine']] as const).map(([id, l]) => (
                      <button key={id} onClick={() => setView(id)} className={`rounded-md px-3 py-1 transition ${view === id ? 'bg-white text-[#1a1053] shadow-sm' : 'text-slate-500 hover:text-slate-800'}`}>{l}</button>
                    ))}
                  </div>
                  {view === 'engines' && (
                    <div className="hidden flex-wrap gap-3 text-[11.5px] text-slate-600 sm:flex">
                      {ENGINE_SERIES.map((e) => <span key={e.name} className="inline-flex items-center gap-1.5"><i className="h-2 w-2 rounded-full" style={{ background: e.color }} />{e.name}</span>)}
                    </div>
                  )}
                </div>
                <div className="mt-2">{view === 'score' ? <Trend series={[{ name: 'AI Visibility Score', data: TREND, color: '#4f46e5' }]} max={50} /> : <Trend series={ENGINE_SERIES} ymax={50} />}</div>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-5">
                <div className="text-sm font-bold text-[#1a1053]">How the score is built</div>
                <div className="mt-3 flex items-center gap-4"><Ring value={score} size={104} /><p className="text-[12.5px] leading-relaxed text-slate-500">A weighted blend of three measures, out of 100.</p></div>
                <div className="mt-4 space-y-3">
                  {WEIGHTS.map((w) => (
                    <div key={w.label}>
                      <div className="flex justify-between text-[12.5px]"><span className="font-medium text-slate-700">{w.label} <span className="text-slate-400">× {w.weight}%</span></span><span className="tabular-nums text-slate-600">{Math.round(w.value)} → <b className="text-[#1a1053]">{((w.value * w.weight) / 100).toFixed(1)}</b></span></div>
                      <div className="mt-1 h-2 overflow-hidden rounded-full bg-slate-100"><span className={`block h-full rounded-full ${w.bar}`} style={{ width: `${Math.min(100, w.value)}%` }} /></div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
              <Stat delta="+13 pts" spark={SPARK.mention} label="Mention rate" value={`${Math.round(mentionAvg)}%`} sub={`${ENGINE_NAMED.reduce((a, b) => a + b, 0)} of ${TOTAL * 3} checks`} icon={Bot} tone="bg-indigo-50 text-indigo-600" />
              <Stat delta="+10 pts" spark={SPARK.citation} label="Citation rate" value={`${citationRate}%`} sub={`${CITED} of ${TOTAL} prompts`} icon={Link2} tone="border border-indigo-200 bg-white text-indigo-700" />
              <Stat delta="+6 pts" spark={SPARK.sov} label="Share of voice" value={`${sov}%`} sub={`${COMPETITORS[0].mentions} of ${totalMentions} mentions`} icon={Trophy} tone="border border-indigo-200 bg-white text-indigo-700" />
              <Stat delta="+14 pts" spark={SPARK.ready} label="Site readiness" value={`${READINESS}/100`} sub="schema, content, speed" icon={Gauge} tone="border border-indigo-200 bg-white text-indigo-700" />
            </div>

            <div className="grid gap-4 lg:grid-cols-2">
              <div className="rounded-2xl border border-slate-200 bg-white p-5">
                <div className="mb-3 text-sm font-bold text-[#1a1053]">Mention rate by AI engine</div>
                <div className="space-y-3.5">
                  {ENGINES.map((e, i) => (
                    <div key={e}>
                      <div className="flex justify-between text-[13px]"><span className="font-medium text-slate-700">{e}</span><span className="tabular-nums text-slate-600"><b className="text-[#1a1053]">{mention[i]}%</b> · {ENGINE_NAMED[i]} of {TOTAL}</span></div>
                      <div className="mt-1.5 h-2.5 overflow-hidden rounded-full bg-slate-100"><span className="block h-full rounded-full bg-gradient-to-r from-indigo-500 to-[#e20b27]" style={{ width: `${mention[i]}%` }} /></div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-5">
                <div className="mb-3 flex items-center gap-1.5 text-sm font-bold text-[#1a1053]"><Lightbulb size={15} className="text-indigo-700" /> Priority fixes from the gaps</div>
                <ul className="space-y-2.5">
                  {FIXES.map((f) => (
                    <li key={f.t} className="flex items-start gap-2.5 text-[13px] leading-snug text-slate-700"><span className={`mt-0.5 shrink-0 rounded-md px-1.5 py-0.5 text-[10.5px] font-bold ${f.tone}`}>{f.tag}</span>{f.t}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}

        {tab === 'prompts' && (
          <div>
            <p className="mb-3 text-[13px] text-slate-600">Each prompt is a question real customers ask. It is put to every AI engine, and we record whether your business is named. Showing 8 of {TOTAL}.</p>
            <div className="overflow-x-auto rounded-xl border border-slate-200">
              <table className="w-full min-w-[640px] text-left text-[13px]">
                <thead className="bg-slate-50 text-xs text-slate-500"><tr><th className="p-3 font-semibold">Prompt</th>{ENGINES.map((e) => <th key={e} className="p-3 text-center font-semibold">{e}</th>)}</tr></thead>
                <tbody>
                  {PROMPTS.map((p) => (
                    <tr key={p.q} className="border-t border-slate-100">
                      <td className="p-3 text-slate-800">{p.q}</td>
                      {p.r.map((v, i) => <td key={i} className="p-3 text-center">{v ? <span className="inline-grid h-6 w-6 place-items-center rounded-full bg-indigo-50 text-indigo-700"><Check size={14} /></span> : <span className="inline-grid h-6 w-6 place-items-center rounded-full bg-slate-100 text-slate-400"><X size={14} /></span>}</td>)}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-xs text-slate-500">Prompts with no tick are the gaps: a missing answer page, unclear entity information or no supporting source.</p>
          </div>
        )}

        {tab === 'citations' && (
          <div className="grid gap-4 lg:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 p-5">
              <div className="text-sm font-bold text-[#1a1053]">Citation rate</div>
              <div className="mt-3 flex items-end gap-3"><span className="text-4xl font-bold tabular-nums text-[#1a1053]">{citationRate}%</span><span className="pb-1 text-xs text-slate-500">{CITED} of {TOTAL} prompts link to your website</span></div>
              <div className="mt-4 h-2.5 overflow-hidden rounded-full bg-slate-100"><span className="block h-full rounded-full bg-indigo-600" style={{ width: `${citationRate}%` }} /></div>
              <p className="mt-4 text-[13px] leading-relaxed text-slate-600">A <b>mention</b> means the AI names you. A <b>citation</b> means it also links to your page as a source. Citations show which pages AI tools trust.</p>
            </div>
            <div className="rounded-2xl border border-slate-200 p-5">
              <div className="text-sm font-bold text-[#1a1053]">Pages being cited (sample)</div>
              <ul className="mt-3 space-y-2.5 text-[13px]">
                {[['/services/seo', 3], ['/about', 2], ['/blog/local-seo-guide', 2], ['/contact', 1]].map(([u, n]) => (
                  <li key={u as string} className="flex items-center gap-3"><code className="flex-1 truncate rounded bg-slate-100 px-2 py-1 text-xs text-slate-700">{u}</code><span className="tabular-nums text-slate-600">{n} citations</span></li>
                ))}
              </ul>
              <p className="mt-3 text-xs text-slate-500">Pages never cited are the ones to rewrite with clearer answers and structured data.</p>
            </div>
          </div>
        )}

        {tab === 'competitors' && (
          <div className="rounded-2xl border border-slate-200 p-5">
            <div className="text-sm font-bold text-[#1a1053]">Share of voice: who AI names for your prompts</div>
            <div className="mt-4 space-y-3">
              {COMPETITORS.map((c) => {
                const pct = Math.round((c.mentions / totalMentions) * 100);
                return (
                  <div key={c.name} className="grid items-center gap-3 sm:grid-cols-[150px_1fr_130px]">
                    <span className={`text-[13px] ${c.you ? 'font-bold text-[#1a1053]' : 'text-slate-700'}`}>{c.name}</span>
                    <span className="h-3 overflow-hidden rounded-full bg-slate-100"><span className={`block h-full rounded-full ${c.you ? 'bg-gradient-to-r from-indigo-500 to-[#e20b27]' : 'bg-slate-400'}`} style={{ width: `${pct * 2.4}%` }} /></span>
                    <span className="text-[13px] tabular-nums text-slate-600"><b className="text-[#1a1053]">{pct}%</b> · {c.mentions} mentions</span>
                  </div>
                );
              })}
            </div>
            <p className="mt-4 text-xs text-slate-500">Share of voice = your mentions ÷ all brand mentions across tracked prompts and engines.</p>
          </div>
        )}
        </div>
        </div>
      </div>
    </div>
  );
}
