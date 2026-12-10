"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  ArrowRight, CheckCircle2, ChevronDown, Compass, Lightbulb, PenTool, Layers, Rocket, TrendingUp,
  Palette, Video, Workflow, FileText, Share2, LayoutTemplate, Calendar, Film, Scissors, Mic, Camera,
  Plug, Bell, BarChart3, Wrench, Map as MapIcon, Sparkles, ClipboardList, Settings2, Globe,
} from 'lucide-react';
import { jsonLd } from '@/lib/seo';

const ICONS = {
  compass: Compass, palette: Palette, video: Video, workflow: Workflow, file: FileText, share: Share2,
  layout: LayoutTemplate, calendar: Calendar, film: Film, scissors: Scissors, mic: Mic, camera: Camera,
  plug: Plug, bell: Bell, chart: BarChart3, wrench: Wrench, map: MapIcon, sparkles: Sparkles,
  clipboard: ClipboardList, settings: Settings2, globe: Globe, pen: PenTool, layers: Layers,
} as const;
export type ServiceIconName = keyof typeof ICONS;

export interface ServiceItem { title: string; desc?: string; icon: ServiceIconName }
export interface ServiceBadge { icon: ServiceIconName; label: string; value: string }
export interface ServiceFaq { q: string; a: string }
export interface ServiceRelated { href: string; label: string }

interface Props {
  eyebrow: string;
  headline: string;
  /** Last part of the headline, rendered with the gradient accent. */
  accent?: string;
  intro: string;
  badges: ServiceBadge[];
  whatWeDoTitle?: string;
  items: ServiceItem[];
  /** One-line focus for each of the six stages (Discover … Improve). */
  stageFocus: [string, string, string, string, string, string];
  note?: { title: string; body: string };
  faqs: ServiceFaq[];
  related: ServiceRelated[];
  schema?: object;
}

const STAGES = [
  { name: 'Discover', icon: Compass },
  { name: 'Strategise', icon: Lightbulb },
  { name: 'Create', icon: PenTool },
  { name: 'Build', icon: Layers },
  { name: 'Activate', icon: Rocket },
  { name: 'Improve', icon: TrendingUp },
];

const BADGE_POS = [
  'top-[26%] left-[2%] xl:left-[6%]',
  'bottom-[30%] left-[4%] xl:left-[9%]',
  'top-[28%] right-[2%] xl:right-[6%]',
  'bottom-[32%] right-[4%] xl:right-[9%]',
];
const BADGE_TONE = [
  'bg-indigo-50 text-indigo-600 border-indigo-100',
  'bg-blue-50 text-blue-600 border-blue-100',
  'bg-emerald-50 text-emerald-600 border-emerald-100',
  'bg-rose-50 text-[#e20b27] border-rose-100',
];

const fade = { initial: { opacity: 0, y: 24 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: 0.15 }, transition: { duration: 0.5 } };

/** Shared layout for the service pages: hero, what we do, how we work, note, FAQ, related services, CTA. */
export default function ServicePageTemplate({
  eyebrow, headline, accent, intro, badges, whatWeDoTitle = 'What We Do', items, stageFocus, note, faqs, related, schema,
}: Props) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const lead = accent && headline.endsWith(accent) ? headline.slice(0, headline.length - accent.length).trimEnd() : headline;
  const tail = accent && headline.endsWith(accent) ? accent : '';

  return (
    <div className="min-h-screen bg-[#fafcff] text-slate-800 selection:bg-[#e20b27] selection:text-white">
      {schema && <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(schema)} />}

      {/* HERO */}
      <section className="relative pt-36 pb-24 lg:pt-44 lg:pb-32 bg-gradient-to-b from-[#f8fafe] via-white to-[#f4f7fc] overflow-hidden border-b border-slate-200/80">
        <div
          className="absolute inset-0 z-0 pointer-events-none opacity-[0.03]"
          style={{ backgroundImage: 'linear-gradient(#1a1053 1px, transparent 1px), linear-gradient(90deg, #1a1053 1px, transparent 1px)', backgroundSize: '36px 36px' }}
        />
        <div className="absolute top-1/4 -left-32 w-[600px] h-[600px] bg-blue-500/8 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute top-1/3 -right-32 w-[600px] h-[600px] bg-[#e20b27]/8 rounded-full blur-[140px] pointer-events-none" />

        <div className="absolute inset-0 z-10 pointer-events-none overflow-hidden container mx-auto" aria-hidden>
          {badges.slice(0, 4).map((b, i) => {
            const Icon = ICONS[b.icon];
            return (
              <motion.div
                key={b.label}
                animate={{ y: [0, i % 2 ? 15 : -15, 0] }}
                transition={{ duration: 6 + i * 0.6, repeat: Infinity, ease: 'easeInOut', delay: i * 0.5 }}
                className={`absolute ${BADGE_POS[i]} hidden lg:flex items-center gap-2.5 px-4 py-2.5 bg-white/90 backdrop-blur-md rounded-2xl border border-slate-200/80 shadow-[0_15px_30px_rgba(26,16,83,0.08)]`}
              >
                <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 border ${BADGE_TONE[i]}`}>
                  <Icon size={16} />
                </div>
                <div>
                  <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider leading-none mb-1">{b.label}</p>
                  <p className="text-sm text-[#1a1053] font-extrabold leading-none">{b.value}</p>
                </div>
              </motion.div>
            );
          })}
        </div>

        <div className="container mx-auto px-4 sm:px-6 relative z-20 text-center max-w-4xl">
          <motion.div {...fade}>
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-slate-200 text-[#1a1053] text-xs font-bold uppercase tracking-widest shadow-sm">
              <span className="w-2 h-2 rounded-full bg-[#e20b27]" />
              {eyebrow}
            </span>
            <h1 className="mt-6 mx-auto max-w-4xl text-4xl sm:text-5xl lg:text-[60px] font-extrabold text-[#1a1053] tracking-tight leading-[1.1]">
              {lead}
              {tail && (
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-[#e20b27] mt-3">{tail}</span>
              )}
            </h1>
            <p className="mt-6 text-base sm:text-lg text-slate-600 leading-relaxed max-w-3xl mx-auto">{intro}</p>
            <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/contact" className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-[#1a1053] text-white font-bold text-sm shadow-lg hover:bg-[#241570] transition-colors">
                Let&apos;s Discuss Your Goals <ArrowRight className="w-4 h-4" />
              </Link>
              <a href="#what-we-do" className="inline-flex items-center justify-center px-8 py-4 rounded-full border border-slate-300 bg-white text-[#1a1053] font-bold text-sm hover:border-indigo-300 hover:bg-indigo-50/40 transition-colors">
                Explore What We Do
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* WHAT WE DO */}
      <section id="what-we-do" className="py-20 lg:py-28 relative bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-[1360px]">
          <motion.div {...fade} className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-700 text-xs font-semibold uppercase tracking-wider mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              What We Do
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#1a1053] tracking-tight leading-[1.15]">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-[#e20b27]">{whatWeDoTitle}</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <ul className="lg:col-span-7 space-y-4">
              {items.map((item, idx) => {
                const Icon = ICONS[item.icon];
                return (
                  <motion.li
                    key={item.title}
                    {...fade}
                    transition={{ duration: 0.45, delay: idx * 0.05 }}
                    className="group flex gap-5 items-start p-5 rounded-2xl bg-[#fafcff] hover:bg-white border border-slate-200/80 hover:border-indigo-300 hover:-translate-y-0.5 transition-all duration-300 hover:shadow-[0_10px_30px_rgba(99,102,241,0.08)]"
                  >
                    <div className="w-12 h-12 rounded-xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-700 font-mono font-bold shrink-0 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                      {String(idx + 1).padStart(2, '0')}
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-[#1a1053] group-hover:text-indigo-700 transition-colors flex items-center gap-2">
                        <Icon className="w-4 h-4 text-indigo-500 shrink-0" aria-hidden />
                        {item.title}
                      </h3>
                      {item.desc && <p className="mt-1 text-sm text-slate-600 leading-relaxed">{item.desc}</p>}
                    </div>
                  </motion.li>
                );
              })}
            </ul>

            <motion.aside {...fade} className="lg:col-span-5 lg:sticky lg:top-28 rounded-3xl bg-gradient-to-br from-[#0e0a30] via-[#1a1053] to-[#201060] p-8 sm:p-10 text-white shadow-2xl border border-indigo-500/20 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/15 rounded-full blur-3xl pointer-events-none" />
              <div className="relative">
                <div className="w-12 h-12 rounded-xl bg-white/10 border border-white/10 flex items-center justify-center mb-5">
                  <CheckCircle2 className="w-6 h-6 text-emerald-400" />
                </div>
                <h3 className="text-2xl font-extrabold tracking-tight text-white">{note?.title ?? 'Built Around Your Business'}</h3>
                <p className="mt-3 text-sm sm:text-base text-indigo-100/85 leading-relaxed">
                  {note?.body ?? 'We plan the work around your audience, objectives and the platforms you use.'}
                </p>
                <ul className="mt-6 space-y-2.5">
                  {badges.map((b) => (
                    <li key={b.label} className="flex items-center gap-2.5 text-sm text-indigo-50">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" aria-hidden /> {b.value}
                    </li>
                  ))}
                </ul>
                <div className="mt-7 pt-6 border-t border-white/10">
                  <Link href="/contact" className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 font-bold text-sm text-[#1a1053] hover:bg-indigo-50 transition-colors">
                    Request a Discussion <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </motion.aside>
          </div>
        </div>
      </section>

      {/* HOW WE WORK */}
      <section className="py-20 lg:py-24 bg-gradient-to-b from-[#f4f7fc] to-white border-y border-slate-200/70">
        <div className="container mx-auto px-4 sm:px-6 max-w-6xl">
          <motion.div {...fade} className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-xs font-bold uppercase tracking-widest text-[#e20b27]">Our Process</p>
            <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-[#1a1053] tracking-tight">How We Work</h2>
            <p className="mt-3 text-slate-600">A clear sequence from understanding your business to reviewing the work against what we agreed.</p>
          </motion.div>
          <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {STAGES.map((s, i) => {
              const Icon = s.icon;
              return (
                <motion.li key={s.name} {...fade} transition={{ duration: 0.45, delay: (i % 3) * 0.07 }} className="relative p-6 rounded-2xl bg-white border border-slate-200/80 shadow-sm">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#1a1053] text-white flex items-center justify-center">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Stage {String(i + 1).padStart(2, '0')}</p>
                      <h3 className="text-base font-bold text-[#1a1053] leading-tight">{s.name}</h3>
                    </div>
                  </div>
                  <p className="mt-4 text-sm text-slate-600 leading-relaxed">{stageFocus[i]}</p>
                </motion.li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 lg:py-24 bg-[#fafcff]">
        <div className="container mx-auto px-4 sm:px-6 max-w-3xl">
          <motion.div {...fade} className="text-center mb-10">
            <p className="text-xs font-bold uppercase tracking-widest text-[#e20b27]">Got Questions?</p>
            <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-[#1a1053] tracking-tight">Frequently Asked Questions</h2>
          </motion.div>
          <div className="space-y-3">
            {faqs.map((f, i) => {
              const open = openFaq === i;
              return (
                <div key={f.q} className={`rounded-2xl border bg-white transition-colors ${open ? 'border-indigo-300 shadow-sm' : 'border-slate-200'}`}>
                  <h3>
                    <button
                      type="button"
                      onClick={() => setOpenFaq(open ? null : i)}
                      aria-expanded={open}
                      aria-controls={`faq-panel-${i}`}
                      id={`faq-btn-${i}`}
                      className="w-full flex items-center justify-between gap-4 text-left px-5 py-4 font-bold text-[#1a1053]"
                    >
                      <span>{f.q}</span>
                      <ChevronDown className={`w-5 h-5 shrink-0 text-slate-400 transition-transform ${open ? 'rotate-180' : ''}`} />
                    </button>
                  </h3>
                  <div id={`faq-panel-${i}`} role="region" aria-labelledby={`faq-btn-${i}`} hidden={!open} className="px-5 pb-5 text-sm text-slate-600 leading-relaxed">
                    {f.a}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* RELATED */}
      <section className="py-16 bg-white border-t border-slate-200/70">
        <div className="container mx-auto px-4 sm:px-6 max-w-5xl text-center">
          <h2 className="text-2xl font-extrabold text-[#1a1053]">Related Services</h2>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            {related.map((r) => (
              <Link key={r.href} href={r.href} className="px-5 py-2.5 rounded-full border border-slate-200 bg-[#fafcff] text-sm font-semibold text-[#1a1053] hover:border-indigo-300 hover:bg-white hover:shadow-sm transition-all">
                {r.label}
              </Link>
            ))}
            <Link href="/services" className="px-5 py-2.5 rounded-full bg-[#1a1053] text-sm font-semibold text-white hover:bg-[#241570] transition-colors">
              All Services →
            </Link>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="pb-24 pt-4 bg-white">
        <div className="container mx-auto px-4 sm:px-6 max-w-5xl">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0e0a30] via-[#1a1053] to-[#201060] p-10 sm:p-14 text-center shadow-2xl">
            <div className="absolute -top-20 -right-20 w-72 h-72 bg-[#e20b27]/20 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -bottom-24 -left-16 w-72 h-72 bg-blue-500/20 rounded-full blur-3xl pointer-events-none" />
            <div className="relative">
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">Tell Us About Your Business</h2>
              <p className="mt-3 text-indigo-100/80 max-w-xl mx-auto">Share your objectives and we will discuss scope, timelines and next steps.</p>
              <Link href="/contact" className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 font-bold text-[#1a1053] hover:bg-indigo-50 transition-colors">
                Let&apos;s Discuss Your Goals <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
