'use client';

import { useState } from 'react';
import { CheckCircle2, Loader2 } from 'lucide-react';
import { submitPublic } from '@/lib/public-client';

const INDUSTRIES = [
  'Healthcare',
  'Retail & E-commerce',
  'Education & Training',
  'Real Estate & Infrastructure',
  'Hospitality, Catering & Events',
  'Professional Services',
  'Manufacturing, B2B & Technology',
  'Agro, Tourism & Lifestyle',
  'Other',
];

const input =
  'w-full bg-slate-50/80 hover:bg-slate-50 border border-slate-200/90 rounded-xl px-4 py-2.5 sm:py-3 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/25 focus:border-blue-500 focus:bg-white transition-all';
const inputCompact =
  'w-full bg-slate-50/80 hover:bg-slate-50 border border-slate-200/90 rounded-lg px-3 py-1.5 sm:py-2 text-xs sm:text-[13px] text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/25 focus:border-blue-500 focus:bg-white transition-all';
const label = 'block text-xs font-semibold text-slate-700 mb-1';
const labelCompact = 'block text-[11px] font-semibold text-slate-700 mb-0.5';

export default function ContactForm({
  services = [],
  compact = false,
}: {
  services?: string[];
  compact?: boolean;
}) {
  const inputClass = compact ? inputCompact : input;
  const labelClass = compact ? labelCompact : label;
  const [state, setState] = useState<'idle' | 'loading' | 'done'>('idle');
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    const { industry, preferred_contact, message: brief, ...rest } = data;
    // The API stores name, email, phone, company, service and message; industry and the
    // preferred contact method travel with the message so nothing is lost.
    const extras = [
      industry ? `Industry: ${industry}` : '',
      preferred_contact ? `Preferred contact method: ${preferred_contact}` : '',
    ].filter(Boolean).join('\n');
    const body = { ...rest, message: extras ? `${brief}\n\n---\n${extras}` : brief };
    setState('loading');
    setError('');
    try {
      const res = await submitPublic('/contact', { ...body, source_page: window.location.pathname });
      setMessage(res.message || 'Thank you! We will be in touch shortly.');
      setState('done');
      form.reset();
    } catch (err) {
      setError((err as Error).message);
      setState('idle');
    }
  }

  if (state === 'done') {
    return (
      <div className="text-center py-10" role="status">
        <CheckCircle2 size={48} className="mx-auto text-emerald-500 mb-4" />
        <h3 className="text-xl font-semibold text-[#1a1053] mb-2">Message sent!</h3>
        <p className="text-slate-500 mb-6">{message}</p>
        <button onClick={() => setState('idle')} className="text-sm font-semibold text-primary-accent hover:underline">
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className={compact ? 'space-y-2' : 'space-y-4'} noValidate={false}>
      {/* Honeypot: hidden from people, filled by bots */}
      <input type="text" name="website_url" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <div className={`grid grid-cols-1 sm:grid-cols-2 ${compact ? 'gap-2' : 'gap-4'}`}>
        <div>
          <label htmlFor="first_name" className={labelClass}>Name *</label>
          <input id="first_name" name="first_name" required maxLength={120} autoComplete="name" className={inputClass} placeholder="Your full name" />
        </div>
        <div>
          <label htmlFor="company" className={labelClass}>Business / Organisation Name</label>
          <input id="company" name="company" maxLength={160} autoComplete="organization" className={inputClass} placeholder="Your business name" />
        </div>
      </div>
      <div className={`grid grid-cols-1 sm:grid-cols-2 ${compact ? 'gap-2' : 'gap-4'}`}>
        <div>
          <label htmlFor="email" className={labelClass}>Work Email *</label>
          <input id="email" name="email" type="email" required autoComplete="email" className={inputClass} placeholder="you@company.com" />
        </div>
        <div>
          <label htmlFor="phone" className={labelClass}>Phone Number (optional)</label>
          <input id="phone" name="phone" type="tel" maxLength={40} autoComplete="tel" className={inputClass} placeholder="Optional" />
        </div>
      </div>
      <div className={`grid grid-cols-1 sm:grid-cols-2 ${compact ? 'gap-2' : 'gap-4'}`}>
        <div>
          <label htmlFor="industry" className={labelClass}>Industry</label>
          <select id="industry" name="industry" className={inputClass} defaultValue="">
            <option value="">Select industry</option>
            {INDUSTRIES.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="service" className={labelClass}>Service of Interest</label>
          <select id="service" name="service" className={inputClass} defaultValue="">
            <option value="">Select service</option>
            {services.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>
      </div>
      <div>
        <label htmlFor="preferred_contact" className={labelClass}>Preferred Contact Method</label>
        <select id="preferred_contact" name="preferred_contact" className={inputClass} defaultValue="">
          <option value="">Select method</option>
          <option value="Email">Email</option>
          <option value="Phone call">Phone call</option>
          <option value="WhatsApp">WhatsApp</option>
        </select>
      </div>
      <div>
        <label htmlFor="message" className={labelClass}>Brief Description of Requirements *</label>
        <textarea
          id="message"
          name="message"
          rows={compact ? 2 : 3}
          required
          minLength={5}
          maxLength={5000}
          className={inputClass}
          placeholder="Tell us a little about your business and what you want to improve..."
        ></textarea>
      </div>
      <p className="text-[11px] text-slate-500 leading-snug">
        By submitting this form, you agree that Codigix Infotech may use the information you provide to respond to your enquiry, in accordance with our <a href="/privacy" className="underline">Privacy Policy</a>. Do not submit confidential, sensitive or unnecessary personal information through this form. Healthcare organisations: please do not send patient records, diagnostic reports, clinical photographs or sensitive health information here.
      </p>
      {error && <p role="alert" className="text-xs text-red-600 bg-red-50 border border-red-100 rounded-lg px-3 py-1.5">{error}</p>}
      <button
        type="submit"
        disabled={state === 'loading'}
        className={`w-full bg-[#1a1053] hover:bg-blue-600 text-white font-bold ${compact ? 'py-2.5 text-xs sm:text-sm' : 'py-3 text-sm'} rounded-xl transition-all shadow-md shadow-indigo-950/20 hover:shadow-lg hover:shadow-blue-600/25 disabled:opacity-70 inline-flex items-center justify-center gap-2 cursor-pointer`}
      >
        {state === 'loading' && <Loader2 size={16} className="animate-spin" />}
        {state === 'loading' ? 'Sending…' : 'Send Enquiry'}
      </button>
    </form>
  );
}
