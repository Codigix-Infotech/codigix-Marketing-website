'use client';

import React, { useState } from 'react';
import {
  MapPin,
  Phone,
  MessageCircle,
  Mail,
  Clock,
  Copy,
  Check,
  ArrowUpRight,
  ShieldCheck,
  Award,
  Navigation,
} from 'lucide-react';
import ContactForm from '@/components/forms/ContactForm';
import type { ContactSettings } from '@/lib/types';

interface ContactMapSplitProps {
  contact: ContactSettings;
  clients?: any[];
}

const buildAddress = (c: ContactSettings) =>
  [c.address_line1, c.address_line2, c.city, c.state && c.postal_code ? `${c.state} ${c.postal_code}` : c.state || c.postal_code]
    .filter(Boolean)
    .join(', ');

const steps = [
  { n: '01', title: 'You send an enquiry', text: 'Tell us about your business and what you want to improve.' },
  { n: '02', title: 'We review it', text: 'The right person on our team reads it and prepares questions.' },
  { n: '03', title: 'We discuss next steps', text: 'A short call or meeting to agree scope, timeline and approach.' },
];

export default function ContactMapSplit({ contact }: ContactMapSplitProps) {
  const [copied, setCopied] = useState(false);
  const ADDRESS = buildAddress(contact);
  const DIRECTIONS = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(`Codigix Infotech, ${ADDRESS}`)}`;

  const phone = contact.phone || '';
  const whatsapp = (contact.whatsapp || phone).replace(/[^\d]/g, '');
  const email = contact.email || '';

  const copyAddress = () => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(ADDRESS);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const rowCls =
    'group flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-3 transition-colors hover:bg-white/10';
  const iconCls = 'flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/10 text-white';

  return (
    <section className="relative overflow-hidden pt-32 pb-16 lg:pt-40 lg:pb-24">
      {/* Background */}
      <div className="absolute inset-0 bg-[#fafbfe]">
        <div
          className="absolute inset-0 opacity-40"
          style={{ backgroundImage: 'linear-gradient(#e5e7eb 1px, transparent 1px), linear-gradient(90deg, #e5e7eb 1px, transparent 1px)', backgroundSize: '40px 40px' }}
        />
        <div className="absolute -top-40 -right-32 h-96 w-96 rounded-full bg-blue-400/20 blur-[100px]" />
        <div className="absolute top-24 -left-24 h-80 w-80 rounded-full bg-purple-400/20 blur-[90px]" />
      </div>

      <div className="container relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-200/80 bg-white/80 px-4 py-1.5 text-xs font-semibold text-emerald-800 shadow-sm">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-600" />
            </span>
            Our office open Mon–Sat, 9:30 AM – 6:30 PM
          </span>
          <h1 className="mb-4 font-serif text-3xl leading-[1.15] tracking-tight text-[#1a1053] sm:text-4xl lg:text-[2.6rem]">
            <span className="sr-only">Codigix Infotech: </span>Let&apos;s Talk About Your{' '}
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-[#e20b27]">
              Business Goals.
            </span>
          </h1>
          <p className="mx-auto max-w-2xl text-lg leading-relaxed text-slate-500">
            Tell us about your business, what you want to improve and the kind of support you are looking for. Our team will review your enquiry and discuss a suitable next step.
          </p>
        </div>

        <div className="grid items-start gap-8 lg:grid-cols-12">
          {/* Form card */}
          <div className="lg:col-span-7">
            <div className="relative overflow-hidden rounded-3xl border border-slate-200/90 bg-white p-6 shadow-[0_20px_60px_-20px_rgba(26,16,83,0.18)] sm:p-8">
              <div className="absolute right-0 top-0 h-40 w-40 rounded-bl-full bg-gradient-to-bl from-blue-500/10 via-purple-500/5 to-transparent" />
              <div className="relative">
                <div className="mb-6 flex flex-wrap items-center gap-2 text-[11px] font-medium text-slate-600">
                  <span className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1"><Clock size={12} className="text-emerald-600" /> Prompt response</span>
                  <span className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1"><ShieldCheck size={12} className="text-blue-600" /> Privacy-aware handling</span>
                  <span className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1"><Award size={12} className="text-purple-600" /> Our team</span>
                </div>
                <ContactForm services={contact.services} />
              </div>
            </div>
          </div>

          {/* Side column */}
          <div className="space-y-6 lg:col-span-5 lg:sticky lg:top-28">
            {/* Direct contact */}
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#1a1053] to-[#2d1b8a] p-6 sm:p-7">
              <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[#e20b27]/25 blur-3xl" />
              <div className="absolute -bottom-16 -left-16 h-56 w-56 rounded-full bg-blue-400/20 blur-3xl" />
              <div className="relative">
                <h2 className="mb-1 text-xl font-bold !text-white">Reach us directly</h2>
                <p className="mb-5 text-sm !text-slate-200">Prefer to talk? Use any of these.</p>

                <div className="space-y-2.5">
                  {phone && (
                    <a href={`tel:${phone.replace(/[^+\d]/g, '')}`} className={rowCls}>
                      <span className={iconCls}><Phone size={18} /></span>
                      <span className="flex-1">
                        <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-300">Call</span>
                        <span className="block text-sm font-semibold text-white">{phone}</span>
                      </span>
                      <ArrowUpRight size={16} className="text-slate-300 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </a>
                  )}
                  {whatsapp && (
                    <a
                      href={`https://wa.me/${whatsapp}?text=${encodeURIComponent('Hello Codigix team, I would like to discuss my business goals.')}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={rowCls}
                    >
                      <span className={iconCls}><MessageCircle size={18} /></span>
                      <span className="flex-1">
                        <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-300">WhatsApp</span>
                        <span className="block text-sm font-semibold text-white">Start a chat</span>
                      </span>
                      <ArrowUpRight size={16} className="text-slate-300 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </a>
                  )}
                  {email && (
                    <a href={`mailto:${email}`} className={rowCls}>
                      <span className={iconCls}><Mail size={18} /></span>
                      <span className="flex-1">
                        <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-300">Email</span>
                        <span className="block text-sm font-semibold text-white">{email}</span>
                      </span>
                      <ArrowUpRight size={16} className="text-slate-300 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </a>
                  )}
                  <div className={rowCls + ' cursor-default'}>
                    <span className={iconCls}><MapPin size={18} /></span>
                    <span className="flex-1">
                      <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-300">Office</span>
                      <span className="block text-sm leading-snug text-white">{ADDRESS}</span>
                    </span>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  <a
                    href={DIRECTIONS}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-semibold text-[#1a1053] hover:bg-slate-100"
                  >
                    <Navigation size={14} /> Get directions
                  </a>
                  <button
                    type="button"
                    onClick={copyAddress}
                    className="inline-flex items-center gap-2 rounded-full border border-white/25 px-4 py-2 text-xs font-semibold text-white hover:bg-white/10"
                  >
                    {copied ? <><Check size={14} /> Copied</> : <><Copy size={14} /> Copy address</>}
                  </button>
                  <a
                    href="#find-us"
                    className="inline-flex items-center gap-2 rounded-full border border-white/25 px-4 py-2 text-xs font-semibold text-white hover:bg-white/10"
                  >
                    View map
                  </a>
                </div>
              </div>
            </div>

            {/* What happens next */}
            <div className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-sm sm:p-7">
              <h2 className="mb-4 text-lg font-bold text-[#1a1053]">What happens next</h2>
              <ol className="space-y-4">
                {steps.map((s) => (
                  <li key={s.n} className="flex gap-4">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-xs font-bold text-[#1a1053]">{s.n}</span>
                    <div>
                      <div className="text-sm font-bold text-[#1a1053]">{s.title}</div>
                      <div className="text-xs leading-relaxed text-slate-500">{s.text}</div>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
