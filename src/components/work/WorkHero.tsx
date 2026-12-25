"use client";

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, ClipboardCheck, LineChart, ShieldCheck, Layers } from 'lucide-react';

const points = [
  { icon: Layers, label: 'Clear scope', text: 'Deliverables and exclusions agreed upfront' },
  { icon: LineChart, label: 'Defined metrics', text: 'Baseline, period and source stated' },
  { icon: ShieldCheck, label: 'Client permission', text: 'Nothing published without written approval' },
  { icon: ClipboardCheck, label: 'Honest outcomes', text: 'Correlation never presented as causation' },
];

export default function WorkHero() {
  return (
    <section className="relative overflow-hidden pt-32 pb-16 lg:pt-40 lg:pb-24">
      <div className="absolute inset-0 -z-0 bg-[#fafbfe]">
        <div
          className="absolute inset-0 opacity-40"
          style={{ backgroundImage: 'linear-gradient(#e5e7eb 1px, transparent 1px), linear-gradient(90deg, #e5e7eb 1px, transparent 1px)', backgroundSize: '40px 40px' }}
        />
        <div className="absolute -top-40 -right-32 h-96 w-96 rounded-full bg-blue-400/20 blur-[100px]" />
        <div className="absolute top-24 -left-24 h-80 w-80 rounded-full bg-purple-400/20 blur-[90px]" />
        <div className="absolute bottom-0 left-1/2 h-48 w-[60%] -translate-x-1/2 rounded-full bg-[#e20b27]/[0.05] blur-[100px]" />
      </div>

      <div className="container relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-200/80 bg-white/80 px-4 py-1.5 text-xs font-bold tracking-wide text-blue-700 shadow-sm backdrop-blur">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            Our Work
          </span>

          <h1 className="mb-6 font-serif text-3xl leading-[1.15] tracking-tight text-[#1a1053] sm:text-4xl lg:text-[2.6rem]">
            Practical Digital Work.
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-[#e20b27]">
              Clear Scope. Honest Outcomes.
            </span>
          </h1>

          <p className="mx-auto mb-8 max-w-2xl text-lg leading-relaxed text-slate-500">
            Explore selected projects that show how we approach websites, campaigns, content and digital experiences.
            Each project explains the business context, work delivered and measurement approach, without overstating the agency&apos;s contribution.
          </p>

          <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="/contact-us"
              className="inline-flex items-center gap-2 rounded-full bg-[#1a1053] px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-[#1a1053]/20 transition-colors hover:bg-[#2a1a7a]"
            >
              Discuss Your Project <ArrowRight size={16} />
            </Link>
            <a
              href="#case-studies"
              className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-7 py-3 text-sm font-semibold text-[#1a1053] transition-colors hover:border-blue-400"
            >
              View Selected Work
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {points.map((p) => (
            <div
              key={p.label}
              className="flex items-start gap-3 rounded-2xl border border-slate-200/90 bg-white/90 p-4 shadow-sm backdrop-blur"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <p.icon size={18} />
              </span>
              <div>
                <div className="text-sm font-bold text-[#1a1053]">{p.label}</div>
                <div className="text-xs leading-snug text-slate-500">{p.text}</div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
