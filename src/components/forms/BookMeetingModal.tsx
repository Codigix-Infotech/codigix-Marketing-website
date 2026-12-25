'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CalendarCheck, Check, ChevronDown, Loader2, X } from 'lucide-react';
import { submitPublic } from '@/lib/public-client';

export const OPEN_MEETING_EVENT = 'open-book-meeting';

/** Opens the "Book a Business Meeting" form from anywhere (buttons call this). */
export function openBookMeeting() {
  if (typeof window !== 'undefined') window.dispatchEvent(new Event(OPEN_MEETING_EVENT));
}

const FALLBACK_SERVICES = [
  'Search Engine Optimization (SEO)',
  'Google Ads / Paid Advertising',
  'Social Media Marketing',
  'Website Design & Development',
  'Branding & Creative Design',
  'Video & Content Production',
  'AI Search Optimization',
  'Healthcare Marketing',
];
const TIMES = ['9:30 AM', '10:30 AM', '11:30 AM', '12:30 PM', '1:30 PM', '2:30 PM', '3:30 PM', '4:30 PM', '5:30 PM'];
const MODES = ['Online (Google Meet)', 'Phone call', 'In person (Pune office)'];

const inputCls =
  'w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-[13px] text-slate-800 outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100';
const labelCls = 'mb-1 block text-xs font-semibold text-[#1a1053]';

export default function BookMeetingModal({ services }: { services?: string[] }) {
  const options = useMemo(() => (services && services.length ? services : FALLBACK_SERVICES), [services]);
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [done, setDone] = useState('');
  const [picked, setPicked] = useState<string[]>([]);
  const [dropOpen, setDropOpen] = useState(false);
  const dropRef = useRef<HTMLDivElement>(null);
  const [form, setForm] = useState({ name: '', email: '', phone: '', company: '', designation: '', date: '', time: '', mode: MODES[0], message: '', website_url: '' });
  const today = new Date().toISOString().slice(0, 10);

  useEffect(() => {
    const onOpen = () => { setOpen(true); setDone(''); setError(''); setDropOpen(false); };
    window.addEventListener(OPEN_MEETING_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_MEETING_EVENT, onOpen);
  }, []);

  useEffect(() => {
    if (!dropOpen) return;
    const onDown = (e: MouseEvent) => { if (dropRef.current && !dropRef.current.contains(e.target as Node)) setDropOpen(false); };
    document.addEventListener('mousedown', onDown);
    return () => document.removeEventListener('mousedown', onDown);
  }, [dropOpen]);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => { document.body.style.overflow = prev; window.removeEventListener('keydown', onKey); };
  }, [open]);

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));
  const toggle = (s: string) => setPicked((p) => (p.includes(s) ? p.filter((x) => x !== s) : [...p, s]));

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    if (!picked.length) return setError('Please select at least one service.');
    if (new Date(`${form.date}T00:00:00`).getDay() === 0) return setError('We are closed on Sundays — please pick another date.');
    setBusy(true);
    try {
      const res = await submitPublic('/meetings', {
        name: form.name, email: form.email, phone: form.phone, company: form.company, designation: form.designation,
        services: picked, meeting_date: form.date, meeting_time: form.time, meeting_mode: form.mode, message: form.message,
        website_url: form.website_url, source_page: window.location.pathname,
      });
      setDone(res.message || 'Your meeting request has been received.');
      setPicked([]);
      setForm({ name: '', email: '', phone: '', company: '', designation: '', date: '', time: '', mode: MODES[0], message: '', website_url: '' });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-end justify-center bg-[#0b0830]/60 p-0 backdrop-blur-sm sm:items-center sm:p-6"
          onMouseDown={(e) => e.target === e.currentTarget && setOpen(false)}
          role="dialog" aria-modal="true" aria-label="Book a business meeting"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 24 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative max-h-[96vh] w-full max-w-4xl overflow-y-auto rounded-t-3xl bg-white shadow-2xl sm:rounded-3xl"
            data-lenis-prevent
          >
            <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-slate-100 bg-white/95 px-6 py-3 backdrop-blur">
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-xl border border-indigo-200 bg-indigo-50 text-indigo-700"><CalendarCheck size={18} /></span>
                <div>
                  <h2 className="text-lg font-semibold leading-tight text-[#1a1053]">Book a Business Meeting</h2>
                  <p className="text-xs text-slate-500">Choose a time and the services you want to discuss.</p>
                </div>
              </div>
              <button type="button" onClick={() => setOpen(false)} aria-label="Close" className="grid h-9 w-9 place-items-center rounded-full text-slate-500 hover:bg-slate-100"><X size={18} /></button>
            </div>

            {done ? (
              <div className="px-6 py-14 text-center">
                <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-emerald-100 text-emerald-600"><Check size={26} /></span>
                <h3 className="mt-4 text-xl font-semibold text-[#1a1053]">Request received</h3>
                <p className="mx-auto mt-2 max-w-sm text-sm text-slate-500">{done}</p>
                <button type="button" onClick={() => setOpen(false)} className="mt-6 rounded-full bg-[#1a1053] px-6 py-2.5 text-sm font-semibold !text-white">Close</button>
              </div>
            ) : (
              <form onSubmit={submit} className="px-6 pb-5 pt-4">
                <input aria-label="Website url" type="text" name="website_url" tabIndex={-1} autoComplete="off" value={form.website_url} onChange={set('website_url')} className="hidden" aria-hidden="true" />

                <div className="grid gap-x-8 gap-y-4 md:grid-cols-2">
                  {/* Left: what & when */}
                  <div className="space-y-4">
                    <div ref={dropRef} className="relative">
                      <span className={labelCls}>Services to discuss <span className="text-[#e20b27]">*</span></span>
                      <button type="button" onClick={() => setDropOpen((v) => !v)} aria-haspopup="listbox" aria-expanded={dropOpen}
                        className={`${inputCls} flex items-center justify-between gap-2 text-left`}>
                        <span className={`truncate ${picked.length ? 'text-slate-800' : 'text-slate-400'}`}>
                          {picked.length ? (picked.length === 1 ? picked[0] : `${picked.length} services selected`) : 'Select one or more services'}
                        </span>
                        <ChevronDown size={16} className={`shrink-0 text-slate-400 transition-transform ${dropOpen ? 'rotate-180' : ''}`} />
                      </button>
                      {picked.length > 1 && (
                        <p className="mt-1 line-clamp-2 text-[11px] leading-snug text-slate-500">{picked.join(' · ')}</p>
                      )}
                      {dropOpen && (
                        <ul role="listbox" aria-multiselectable="true" className="absolute left-0 right-0 z-20 mt-1 max-h-56 overflow-y-auto rounded-xl border border-slate-200 bg-white p-1.5 shadow-xl" data-lenis-prevent>
                          {options.map((sv) => {
                            const on = picked.includes(sv);
                            return (
                              <li key={sv} role="option" aria-selected={on}>
                                <label className={`flex cursor-pointer items-center gap-2.5 rounded-lg px-2.5 py-2 text-[13px] transition ${on ? 'bg-indigo-50 text-[#1a1053]' : 'text-slate-700 hover:bg-slate-50'}`}>
                                  <input type="checkbox" checked={on} onChange={() => toggle(sv)} className="h-4 w-4 shrink-0 rounded border-slate-300 accent-[#1a1053]" />
                                  <span className="leading-tight">{sv}</span>
                                </label>
                              </li>
                            );
                          })}
                        </ul>
                      )}
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className={labelCls} htmlFor="bm-date">Preferred date <span className="text-[#e20b27]">*</span></label>
                        <input id="bm-date" type="date" required min={today} value={form.date} onChange={set('date')} className={inputCls} />
                      </div>
                      <div>
                        <label className={labelCls} htmlFor="bm-time">Preferred time <span className="text-[#e20b27]">*</span></label>
                        <select id="bm-time" required value={form.time} onChange={set('time')} className={inputCls}>
                          <option value="">Select time</option>
                          {TIMES.map((t) => <option key={t}>{t}</option>)}
                        </select>
                      </div>
                    </div>
                    <div>
                      <span className={labelCls}>Meeting type</span>
                      <div className="grid grid-cols-3 gap-2">
                        {MODES.map((m) => (
                          <button key={m} type="button" onClick={() => setForm((f) => ({ ...f, mode: m }))} aria-pressed={form.mode === m}
                            className={`rounded-xl border px-2 py-2 text-[11.5px] font-semibold leading-tight transition ${form.mode === m ? 'border-indigo-400 bg-indigo-50 text-[#1a1053] ring-2 ring-indigo-100' : 'border-slate-200 bg-white text-slate-600 hover:border-indigo-300'}`}>
                            {m}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div>
                      <label className={labelCls} htmlFor="bm-msg">Anything we should know?</label>
                      <textarea aria-label="Goals, current challenges, questions…" id="bm-msg" rows={2} maxLength={3000} value={form.message} onChange={set('message')} className={`${inputCls} resize-none`} placeholder="Goals, current challenges, questions…" />
                    </div>
                  </div>

                  {/* Right: who */}
                  <div className="space-y-3.5">
                    <div><label className={labelCls} htmlFor="bm-name">Full name <span className="text-[#e20b27]">*</span></label><input aria-label="Your name" id="bm-name" required maxLength={160} value={form.name} onChange={set('name')} className={inputCls} placeholder="Your name" /></div>
                    <div><label className={labelCls} htmlFor="bm-email">Email <span className="text-[#e20b27]">*</span></label><input aria-label="You@company.com" id="bm-email" type="email" required value={form.email} onChange={set('email')} className={inputCls} placeholder="you@company.com" /></div>
                    <div><label className={labelCls} htmlFor="bm-phone">Phone / WhatsApp <span className="text-[#e20b27]">*</span></label><input aria-label="+91 …" id="bm-phone" type="tel" required maxLength={40} value={form.phone} onChange={set('phone')} className={inputCls} placeholder="+91 …" /></div>
                    <div className="grid grid-cols-2 gap-3">
                      <div><label className={labelCls} htmlFor="bm-company">Company / clinic</label><input aria-label="Business name" id="bm-company" maxLength={160} value={form.company} onChange={set('company')} className={inputCls} placeholder="Business name" /></div>
                      <div><label className={labelCls} htmlFor="bm-desig">Your role</label><input aria-label="E.g. owner" id="bm-desig" maxLength={120} value={form.designation} onChange={set('designation')} className={inputCls} placeholder="e.g. Owner" /></div>
                    </div>
                  </div>
                </div>

                {error && <p role="alert" className="mt-3 rounded-xl border border-red-200 bg-red-50 px-4 py-2 text-sm text-red-700">{error}</p>}

                <div className="mt-4 flex flex-col-reverse items-stretch gap-3 border-t border-slate-100 pt-3.5 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-[11px] text-slate-400">Used only to arrange this meeting · Mon – Sat, 9:30 AM – 6:30 PM</p>
                  <button type="submit" disabled={busy} className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#1a1053] to-[#2b1b80] px-7 py-2.5 text-sm font-semibold !text-white shadow-lg disabled:opacity-60">
                    {busy ? <><Loader2 size={15} className="animate-spin" /> Sending…</> : <>Request meeting <CalendarCheck size={15} /></>}
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
