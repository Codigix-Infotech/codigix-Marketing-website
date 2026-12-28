"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CalendarCheck, MessageSquareText, SearchCheck, Route } from 'lucide-react';
import { openBookMeeting } from '@/components/forms/BookMeetingModal';
import Link from 'next/link';

const STEPS = [
  { icon: MessageSquareText, title: 'Tell us your goals', text: 'Share your business, audience and what you want to improve in SEO, Google Business Profile, Google Ads or social media.' },
  { icon: SearchCheck, title: 'We review & advise', text: 'Our team reviews your enquiry and suggests a suitable approach.' },
  { icon: Route, title: 'Agree a clear plan', text: 'Scope, timelines and reporting agreed before work begins.' },
];

export default function CtaSection() {
  return (
    <section className="relative bg-[#fafbfe] px-4 py-16 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="relative mx-auto max-w-[1200px] overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#1a1053] via-[#241672] to-[#3a1a8a] shadow-[0_30px_70px_-25px_rgba(26,16,83,0.55)]"
      >
        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#e20b27]/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-28 left-1/3 h-72 w-72 rounded-full bg-blue-500/20 blur-3xl" />
        <div className="pointer-events-none absolute inset-0 opacity-[0.07]" style={{ backgroundImage: 'linear-gradient(#fff 1px,transparent 1px),linear-gradient(90deg,#fff 1px,transparent 1px)', backgroundSize: '36px 36px' }} />

        <div className="relative grid items-center gap-10 px-6 py-12 sm:px-10 lg:grid-cols-[1.05fr_1fr] lg:px-14 lg:py-14">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-semibold !text-white">
              <span className="h-1.5 w-1.5 rounded-full bg-[#e20b27]" /> Plan Your Next Digital Marketing Step in Pimpri-Chinchwad
            </span>
            <h2 className="mt-5 text-3xl font-medium leading-[1.12] !text-white sm:text-4xl lg:text-[44px]">
              Let&apos;s Talk About <br />
              <span className="bg-gradient-to-r from-sky-300 via-indigo-200 to-rose-300 bg-clip-text text-transparent">Your Business Goals</span>
            </h2>
            <p className="mt-4 max-w-md text-[15px] font-light leading-relaxed !text-indigo-100/90">
              Tell us a little about your business and the kind of support you&apos;re looking for. Our team will review your enquiry and discuss a suitable next step.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-4">
              <Link href="/contact-us" className="group inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold !text-[#1a1053] shadow-lg transition-transform hover:-translate-y-0.5">
                Let&apos;s Discuss Your Goals <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
              </Link>
              <button type="button" onClick={openBookMeeting} className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3 text-sm font-semibold !text-white transition hover:bg-white/20">
                <CalendarCheck size={16} /> Book a Digital Marketing Consultation
              </button>
              <Link href="/services" className="text-sm font-medium !text-white/90 underline-offset-4 hover:underline">
                Explore Our Services →
              </Link>
            </div>
          </div>

          <ol className="relative space-y-3">
            <span aria-hidden className="absolute bottom-6 left-[27px] top-6 w-px bg-gradient-to-b from-white/30 via-white/15 to-transparent" />
            {STEPS.map((s, i) => (
              <motion.li
                key={s.title}
                initial={{ opacity: 0, x: 16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 + i * 0.12, duration: 0.5 }}
                className="relative flex items-start gap-4 rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-sm"
              >
                <span className="relative z-10 grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-white/25 bg-white/10 !text-white">
                  <s.icon size={18} />
                </span>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider !text-rose-200">Step {i + 1}</p>
                  <h3 className="text-[15px] font-semibold leading-snug !text-white">{s.title}</h3>
                  <p className="mt-0.5 text-[13px] font-light leading-snug !text-indigo-100/85">{s.text}</p>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </motion.div>
    </section>
  );
}
