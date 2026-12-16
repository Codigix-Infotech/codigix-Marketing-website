"use client";

import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MapPin, Navigation, Clock, Copy, Check, ExternalLink, Plus, Phone, Mail } from 'lucide-react';
import type { ContactSettings } from '@/lib/types';

const LAT = 18.6298;
const LNG = 73.7997;
const ADDRESS = 'Office No. 309, Bramha Sky Uzuri, Old BP Road, Masulkar Colony, Pimpri-Chinchwad, Pune, Maharashtra 411018';

export default function ContactMapAccordion({ contact }: { contact: ContactSettings }) {
  const [open, setOpen] = useState<number | null>(0);
  const [copied, setCopied] = useState<string | null>(null);
  const [view, setView] = useState<'m' | 'k'>('m');

  const query = encodeURIComponent('Bramha Sky Uzuri, Masulkar Colony, Pimpri-Chinchwad, Pune 411018');
  const customEmbed = Boolean(contact.map_embed_url);
  const embed = contact.map_embed_url || `https://maps.google.com/maps?q=${query}&t=${view}&z=17&ie=UTF8&output=embed`;
  const googleMaps = `https://www.google.com/maps/search/?api=1&query=${query}`;
  const directions = `https://www.google.com/maps/dir/?api=1&destination=${LAT},${LNG}`;
  const appleMaps = `https://maps.apple.com/?daddr=${LAT},${LNG}&q=Codigix%20Infotech`;
  const osm = `https://www.openstreetmap.org/?mlat=${LAT}&mlon=${LNG}#map=17/${LAT}/${LNG}`;

  const copy = (key: string, text: string) => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(text);
      setCopied(key);
      setTimeout(() => setCopied(null), 2000);
    }
  };

  const linkCls =
    'flex w-full items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-[#1a1053] transition-all hover:border-blue-400 hover:bg-blue-50/50 hover:shadow-sm';

  const items = [
    {
      icon: MapPin,
      title: 'Office Address',
      hint: 'Where to find us',
      body: (
        <div className="space-y-3">
          <p className="text-sm leading-relaxed text-slate-600">{ADDRESS}</p>
          <div className="flex flex-wrap gap-2">
            <a href={googleMaps} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-[#1a1053] px-4 py-2 text-xs font-semibold !text-white hover:bg-[#2a1a7a]">
              Open in Google Maps <ExternalLink size={13} />
            </a>
            <button type="button" onClick={() => copy('addr', ADDRESS)} className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-[#1a1053] hover:border-blue-400">
              {copied === 'addr' ? <><Check size={13} className="text-emerald-600" /> Copied</> : <><Copy size={13} /> Copy address</>}
            </button>
          </div>
        </div>
      ),
    },
    {
      icon: Navigation,
      title: 'Get Directions',
      hint: 'Open in your maps app',
      body: (
        <div className="grid gap-2">
          <a href={directions} target="_blank" rel="noopener noreferrer" className={linkCls}>
            <span>Google Maps directions</span><ExternalLink size={15} />
          </a>
          <a href={appleMaps} target="_blank" rel="noopener noreferrer" className={linkCls}>
            <span>Apple Maps</span><ExternalLink size={15} />
          </a>
          <a href={osm} target="_blank" rel="noopener noreferrer" className={linkCls}>
            <span>OpenStreetMap</span><ExternalLink size={15} />
          </a>
          <button type="button" onClick={() => copy('coords', `${LAT}, ${LNG}`)} className={linkCls}>
            <span className="font-mono text-xs">{LAT}° N, {LNG}° E</span>
            {copied === 'coords' ? <span className="inline-flex items-center gap-1 text-emerald-600"><Check size={15} /> Copied</span> : <Copy size={15} />}
          </button>
        </div>
      ),
    },
    {
      icon: Clock,
      title: 'Office Hours & Contact',
      hint: 'Mon – Sat, 10:00 AM – 7:00 PM',
      body: (
        <div className="space-y-2.5 text-sm text-slate-600">
          <p>Monday to Saturday, 10:00 AM – 7:00 PM. Please contact us before visiting so the right person is available.</p>
          {contact.phone && (
            <a href={`tel:${contact.phone.replace(/[^+\d]/g, '')}`} className={linkCls}>
              <span className="inline-flex items-center gap-2"><Phone size={15} /> {contact.phone}</span>
            </a>
          )}
          {contact.email && (
            <a href={`mailto:${contact.email}`} className={linkCls}>
              <span className="inline-flex items-center gap-2"><Mail size={15} /> {contact.email}</span>
            </a>
          )}
        </div>
      ),
    },
  ];

  return (
    <section id="find-us" className="bg-white py-16 lg:py-24 border-t border-slate-200/70 scroll-mt-0">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-200/80 bg-blue-50 px-4 py-1.5 text-xs font-bold tracking-wide text-blue-700">
            <MapPin size={13} /> Find Us
          </span>
          <h2 className="mb-3 font-serif text-3xl text-[#1a1053] lg:text-5xl">
            Visit Our{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-[#e20b27]">Pune Office</span>
          </h2>
          <p className="text-lg text-slate-500">Find the office on the map, get directions in your preferred app, or check when we are available.</p>
        </div>

        <div className="grid items-stretch gap-6 lg:grid-cols-12">
          {/* Accordion */}
          <div className="space-y-3 lg:col-span-5">
            {items.map((it, i) => {
              const isOpen = open === i;
              const Icon = it.icon;
              return (
                <div
                  key={it.title}
                  className={`relative overflow-hidden rounded-2xl border transition-all duration-300 ${isOpen ? 'border-indigo-300 bg-white shadow-[0_10px_30px_rgba(79,70,229,0.10)]' : 'border-slate-200/90 bg-slate-50/60 hover:bg-white'}`}
                >
                  <span className={`absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-blue-600 via-indigo-600 to-[#e20b27] transition-opacity ${isOpen ? 'opacity-100' : 'opacity-0'}`} />
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center gap-4 p-5 text-left"
                  >
                    <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-colors ${isOpen ? 'bg-[#1a1053] text-white' : 'border border-slate-200 bg-white text-blue-600'}`}>
                      <Icon size={20} />
                    </span>
                    <span className="flex-1">
                      <span className="block text-base font-bold text-[#1a1053]">{it.title}</span>
                      <span className="block text-xs text-slate-500">{it.hint}</span>
                    </span>
                    <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${isOpen ? 'rotate-45 bg-[#e20b27] text-white' : 'bg-slate-100 text-slate-500'}`}>
                      <Plus size={16} />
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
                        <div className="px-5 pb-6 pt-1">{it.body}</div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* Interactive map */}
          <div className="relative min-h-[420px] overflow-hidden rounded-3xl border border-slate-200 bg-slate-100 shadow-lg lg:col-span-7">
            <iframe
              key={embed}
              src={embed}
              title="Codigix Infotech office location"
              className="absolute inset-0 h-full w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />

            {/* Map / Satellite toggle */}
            {!customEmbed && (
              <div className="absolute right-4 top-4 flex rounded-xl border border-slate-200 bg-white/95 p-0.5 shadow-md backdrop-blur">
                {([['m', 'Map'], ['k', 'Satellite']] as const).map(([k, label]) => (
                  <button
                    key={k}
                    type="button"
                    onClick={() => setView(k)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${view === k ? 'bg-[#1a1053] text-white' : 'text-slate-600 hover:text-[#1a1053]'}`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
