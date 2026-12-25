'use client';

import { useState } from 'react';
import {
  CheckCircle2,
  Loader2,
  User,
  Building2,
  Mail,
  Phone,
  Briefcase,
  Layers,
  ChevronDown,
  Send,
  MessageCircle,
  type LucideIcon,
} from 'lucide-react';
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

const CONTACT_METHODS = [
  { value: 'Email', icon: Mail },
  { value: 'Phone call', icon: Phone },
  { value: 'WhatsApp', icon: MessageCircle },
];

const MAX_MESSAGE = 5000;

const field =
  'w-full rounded-xl border border-slate-200 bg-white py-3.5 pl-11 pr-4 text-sm text-slate-800 shadow-sm placeholder:text-slate-400 hover:border-slate-300 focus:border-blue-500 focus:outline-none focus:ring-4 focus:ring-blue-500/10 transition-all';
const labelCls = 'mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600';

function Field({
  id,
  label,
  icon: Icon,
  children,
}: {
  id: string;
  label: string;
  icon: LucideIcon;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className={labelCls}>{label}</label>
      <div className="relative">
        <Icon size={17} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
        {children}
      </div>
    </div>
  );
}

export default function ContactForm({
  services = [],
}: {
  services?: string[];
  compact?: boolean;
}) {
  const [state, setState] = useState<'idle' | 'loading' | 'done'>('idle');
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [method, setMethod] = useState('');
  const [brief, setBrief] = useState('');

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    const { industry, preferred_contact, message: text, ...rest } = data;
    // The API stores name, email, phone, company, service and message; industry and the
    // preferred contact method travel with the message so nothing is lost.
    const extras = [
      industry ? `Industry: ${industry}` : '',
      preferred_contact ? `Preferred contact method: ${preferred_contact}` : '',
    ].filter(Boolean).join('\n');
    const body = { ...rest, message: extras ? `${text}\n\n---\n${extras}` : text };
    setState('loading');
    setError('');
    try {
      const res = await submitPublic('/contact', { ...body, source_page: window.location.pathname });
      setMessage(res.message || 'Thank you! We will be in touch shortly.');
      setState('done');
      form.reset();
      setMethod('');
      setBrief('');
    } catch (err) {
      setError((err as Error).message);
      setState('idle');
    }
  }

  if (state === 'done') {
    return (
      <div className="py-12 text-center" role="status">
        <span className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-emerald-50">
          <CheckCircle2 size={44} className="text-emerald-500" />
        </span>
        <h3 className="mb-2 text-2xl font-bold text-[#1a1053]">Message sent!</h3>
        <p className="mx-auto mb-6 max-w-sm text-slate-500">{message}</p>
        <button onClick={() => setState('idle')} className="text-sm font-semibold text-blue-700 hover:underline">
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-6">
      {/* Honeypot: hidden from people, filled by bots */}
      <input aria-label="Website url" type="text" name="website_url" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-[#1a1053]">Send us an enquiry</h2>
          <p className="mt-1 text-sm text-slate-500">Fields marked * are required.</p>
        </div>
        <span className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#1a1053] text-white sm:flex">
          <Send size={20} />
        </span>
      </div>

      {/* About you */}
      <fieldset className="space-y-4">
        <legend className="mb-1 flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest text-[#e20b27]">
          <span className="h-px w-6 bg-[#e20b27]" /> About you
        </legend>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field id="first_name" label="Name *" icon={User}>
            <input aria-label="Your full name" id="first_name" name="first_name" required maxLength={120} autoComplete="name" className={field} placeholder="Your full name" />
          </Field>
          <Field id="company" label="Business / Organisation" icon={Building2}>
            <input aria-label="Your business name" id="company" name="company" maxLength={160} autoComplete="organization" className={field} placeholder="Your business name" />
          </Field>
          <Field id="email" label="Work Email *" icon={Mail}>
            <input aria-label="You@company.com" id="email" name="email" type="email" required autoComplete="email" className={field} placeholder="you@company.com" />
          </Field>
          <Field id="phone" label="Phone (optional)" icon={Phone}>
            <input aria-label="Optional" id="phone" name="phone" type="tel" maxLength={40} autoComplete="tel" className={field} placeholder="Optional" />
          </Field>
        </div>
      </fieldset>

      {/* About your need */}
      <fieldset className="space-y-4">
        <legend className="mb-1 flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest text-[#e20b27]">
          <span className="h-px w-6 bg-[#e20b27]" /> What you need
        </legend>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field id="industry" label="Industry" icon={Briefcase}>
            <select aria-label="Industry" id="industry" name="industry" className={`${field} appearance-none pr-10`} defaultValue="">
              <option value="">Select industry</option>
              {INDUSTRIES.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
            <ChevronDown size={16} className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-400" />
          </Field>
          <Field id="service" label="Service of Interest" icon={Layers}>
            <select aria-label="Service" id="service" name="service" className={`${field} appearance-none pr-10`} defaultValue="">
              <option value="">Select service</option>
              {services.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
            <ChevronDown size={16} className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-400" />
          </Field>
        </div>

        <div>
          <span className={labelCls}>Preferred contact method</span>
          <input type="hidden" name="preferred_contact" value={method} />
          <div className="grid grid-cols-3 gap-2" role="radiogroup" aria-label="Preferred contact method">
            {CONTACT_METHODS.map(({ value, icon: Icon }) => {
              const active = method === value;
              return (
                <button
                  key={value}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => setMethod(active ? '' : value)}
                  className={`flex items-center justify-center gap-2 rounded-xl border px-3 py-3 text-sm font-semibold transition-all ${
                    active
                      ? 'border-[#1a1053] bg-[#1a1053] text-white shadow-md'
                      : 'border-slate-200 bg-white text-slate-600 hover:border-blue-300 hover:text-[#1a1053]'
                  }`}
                >
                  <Icon size={16} />
                  {value}
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <div className="mb-1.5 flex items-center justify-between">
            <label htmlFor="message" className="text-xs font-semibold uppercase tracking-wide text-slate-600">
              Brief description of requirements *
            </label>
            <span className="text-[11px] text-slate-400">{brief.length}/{MAX_MESSAGE}</span>
          </div>
          <textarea aria-label="Message"
            id="message"
            name="message"
            rows={5}
            required
            minLength={5}
            maxLength={MAX_MESSAGE}
            value={brief}
            onChange={(e) => setBrief(e.target.value)}
            className="w-full resize-y rounded-xl border border-slate-200 bg-white px-4 py-3.5 text-sm text-slate-800 shadow-sm placeholder:text-slate-400 hover:border-slate-300 focus:border-blue-500 focus:outline-none focus:ring-4 focus:ring-blue-500/10 transition-all"
            placeholder="Tell us a little about your business and what you want to improve..."
          />
        </div>
      </fieldset>

      {error && (
        <p role="alert" className="rounded-xl border border-red-100 bg-red-50 px-4 py-2.5 text-sm text-red-600">{error}</p>
      )}

      <button
        type="submit"
        disabled={state === 'loading'}
        className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#1a1053] to-[#2d1b8a] py-4 text-sm font-bold text-white shadow-lg shadow-indigo-950/20 transition-all hover:shadow-xl hover:shadow-indigo-950/30 hover:brightness-110 disabled:opacity-70"
      >
        {state === 'loading' ? <Loader2 size={17} className="animate-spin" /> : <Send size={17} />}
        {state === 'loading' ? 'Sending…' : 'Send Enquiry'}
      </button>

      <p className="text-center text-[11px] leading-relaxed text-slate-500">
        By submitting this form, you agree that Codigix Infotech may use the information you provide to respond to your enquiry, in accordance with our{' '}
        <a href="/privacy" className="underline">Privacy Policy</a>. Do not submit confidential, sensitive or unnecessary personal information. Healthcare organisations: please do not send patient records, diagnostic reports, clinical photographs or sensitive health information here.
      </p>
    </form>
  );
}
