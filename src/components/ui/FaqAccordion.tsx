"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, HelpCircle, MessageCircle, Plus } from 'lucide-react';

export interface FaqItem {
  q: string;
  a: React.ReactNode;
}

interface FaqAccordionProps {
  faqs: FaqItem[];
  badge?: string;
  titleLead?: string;
  titleGradient?: string;
  subtitle?: string;
  ctaTitle?: string;
  ctaText?: string;
  ctaLabel?: string;
  ctaHref?: string;
  id?: string;
}

export default function FaqAccordion({
  faqs,
  badge = 'Got Questions?',
  titleLead = 'Frequently Asked',
  titleGradient = 'Questions',
  subtitle = 'Straight answers to the questions we hear most often.',
  ctaTitle = 'Still have questions?',
  ctaText = 'Tell us about your business and we will point you in the right direction.',
  ctaLabel = 'Talk to Our Team',
  ctaHref = '/contact-us',
  id,
}: FaqAccordionProps) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id={id} className="relative overflow-hidden bg-gradient-to-b from-white to-[#f8faff] py-20 lg:py-28">
      <div className="absolute -left-24 top-20 h-72 w-72 rounded-full bg-blue-200/30 blur-3xl pointer-events-none" />
      <div className="absolute -right-24 bottom-10 h-72 w-72 rounded-full bg-purple-200/30 blur-3xl pointer-events-none" />

      <div className="container relative mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left: intro + help card */}
          <div className="lg:col-span-4 lg:sticky lg:top-28">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-indigo-700">
              <HelpCircle className="h-3.5 w-3.5" />
              {badge}
            </div>
            <h2 className="mb-4 text-3xl font-extrabold leading-tight tracking-tight text-[#1a1053] sm:text-4xl lg:text-[2.6rem]">
              {titleLead}{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-[#e20b27]">
                {titleGradient}
              </span>
            </h2>
            <p className="mb-8 text-base leading-relaxed text-slate-600">{subtitle}</p>

            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#1a1053] to-[#2d1b8a] p-6">
              <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[#e20b27]/25 blur-2xl" />
              <span className="relative mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-white">
                <MessageCircle className="h-5 w-5" />
              </span>
              <h3 className="relative mb-1.5 text-lg font-bold !text-white">{ctaTitle}</h3>
              <p className="relative mb-5 text-sm leading-relaxed !text-slate-200">{ctaText}</p>
              <Link
                href={ctaHref}
                className="relative inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-[#1a1053] transition-colors hover:bg-slate-100"
              >
                {ctaLabel} <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* Right: accordion */}
          <div className="space-y-3 lg:col-span-8">
            {faqs.map((faq, idx) => {
              const isOpen = open === idx;
              return (
                <div
                  key={idx}
                  className={`relative overflow-hidden rounded-2xl border transition-all duration-300 ${
                    isOpen
                      ? 'border-indigo-300 bg-white shadow-[0_10px_30px_rgba(79,70,229,0.10)]'
                      : 'border-slate-200/90 bg-white/80 hover:border-slate-300 hover:bg-white'
                  }`}
                >
                  <span
                    className={`absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-blue-600 via-indigo-600 to-[#e20b27] transition-opacity ${
                      isOpen ? 'opacity-100' : 'opacity-0'
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center gap-4 p-5 text-left sm:p-6"
                  >
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-xs font-bold transition-colors ${
                        isOpen ? 'bg-[#1a1053] text-white' : 'bg-slate-100 text-slate-500'
                      }`}
                    >
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="flex-1 text-sm font-bold leading-snug text-[#1a1053] sm:text-base">{faq.q}</span>
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                        isOpen ? 'rotate-45 bg-[#e20b27] text-white' : 'bg-slate-100 text-slate-500'
                      }`}
                    >
                      <Plus className="h-4 w-4" />
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: 'easeInOut' }}
                      >
                        <div className="px-5 pb-6 pl-[4.75rem] pr-6 text-sm leading-relaxed text-slate-600 sm:pr-8">
                          {faq.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
