"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, TrendingUp, Search, Video, Layout } from 'lucide-react';

const areas = [
  { icon: Search, label: 'SEO & Content' },
  { icon: TrendingUp, label: 'Performance Marketing' },
  { icon: Video, label: 'Social, Creative & Video' },
  { icon: Layout, label: 'Web & Technology' },
];

export default function CareersHero() {
  return (
    <section className="relative overflow-hidden border-b border-slate-200/70 bg-[#fafbfe] pt-32 pb-14 lg:pt-36 lg:pb-16">
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{ backgroundImage: 'linear-gradient(#e5e7eb 1px, transparent 1px), linear-gradient(90deg, #e5e7eb 1px, transparent 1px)', backgroundSize: '40px 40px' }}
      />
      <div className="container relative mx-auto max-w-4xl px-4 text-center sm:px-6">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-200/80 bg-white px-4 py-1.5 text-xs font-bold tracking-wide text-blue-700 shadow-sm">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            Careers at Codigix Infotech
          </span>
          <h1 className="mb-4 text-3xl tracking-tight text-[#1a1053] sm:text-4xl lg:text-[2.6rem]">
            Build, Create and Grow{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-[#e20b27]">with Codigix Infotech</span>
          </h1>
          <p className="mx-auto mb-7 max-w-2xl text-base leading-relaxed text-slate-700 sm:text-lg">
            We value people who enjoy solving problems, learning new tools and creating useful digital experiences. See where your skills could fit.
          </p>
          <div className="mb-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#open-roles"
              className="group inline-flex items-center gap-2 rounded-full bg-[#1a1053] px-7 py-3.5 text-sm font-bold text-white shadow-lg transition-all hover:bg-[#e20b27]"
            >
              Explore Open Roles <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#apply"
              className="rounded-full border border-slate-300 bg-white px-7 py-3.5 text-sm font-bold text-[#1a1053] transition-colors hover:border-indigo-300 hover:bg-indigo-50/40"
            >
              Send Your Profile
            </a>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-2">
            {areas.map(({ icon: Icon, label }) => (
              <span key={label} className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#1a1053] shadow-sm">
                <Icon size={13} className="text-indigo-500" /> {label}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
