'use client';

import { useRef, useState } from 'react';
import {
  Briefcase, Building2, CheckCircle2, FileText, Link2, Linkedin, Loader2, Mail, Phone, Send, UploadCloud, User, X,
  type LucideIcon,
} from 'lucide-react';
import { submitPublic } from '@/lib/public-client';

const MAX_MB = 5;

const inputCls =
  'w-full rounded-xl border border-slate-300 bg-white py-3 pl-11 pr-4 text-sm text-slate-900 placeholder:text-slate-500 shadow-sm transition-all focus:border-indigo-500 focus:outline-none focus:ring-4 focus:ring-indigo-500/10';
const labelCls = 'mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-700';

function Field({
  id, label, icon: Icon, required, children,
}: { id: string; label: string; icon: LucideIcon; required?: boolean; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className={labelCls}>
        {label}
        {required && <span className="text-[#e20b27]"> *</span>}
      </label>
      <div className="relative">
        <Icon size={17} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" aria-hidden />
        {children}
      </div>
    </div>
  );
}

function Group({ title }: { title: string }) {
  return (
    <div className="flex items-center gap-3 pt-1">
      <span className="h-px w-6 bg-[#e20b27]" />
      <h3 className="!text-[11px] !font-extrabold uppercase !tracking-widest !text-[#e20b27]">{title}</h3>
      <span className="h-px flex-1 bg-slate-200" />
    </div>
  );
}

export default function ApplicationForm({ jobId, jobTitle }: { jobId?: number; jobTitle?: string }) {
  const [state, setState] = useState<'idle' | 'loading' | 'done'>('idle');
  const [error, setError] = useState('');
  const [fileName, setFileName] = useState('');
  const [fileSize, setFileSize] = useState('');
  const [cover, setCover] = useState('');
  const fileRef = useRef<HTMLInputElement>(null);

  function clearFile() {
    if (fileRef.current) fileRef.current.value = '';
    setFileName('');
    setFileSize('');
  }

  function onFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    setError('');
    if (!file) return clearFile();
    if (!/\.(pdf|docx?)$/i.test(file.name)) {
      setError('Resume must be a PDF, DOC or DOCX file');
      return clearFile();
    }
    if (file.size > MAX_MB * 1024 * 1024) {
      setError(`Resume must be smaller than ${MAX_MB} MB`);
      return clearFile();
    }
    setFileName(file.name);
    setFileSize(file.size > 1024 * 1024 ? `${(file.size / 1024 / 1024).toFixed(1)} MB` : `${Math.max(1, Math.round(file.size / 1024))} KB`);
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    if (jobId) data.set('job_id', String(jobId));
    setState('loading');
    setError('');
    try {
      await submitPublic('/jobs/apply', data);
      setState('done');
      form.reset();
      clearFile();
      setCover('');
    } catch (err) {
      setError((err as Error).message);
      setState('idle');
    }
  }

  if (state === 'done') {
    return (
      <div className="py-10 text-center" role="status">
        <span className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-500">
          <CheckCircle2 size={36} />
        </span>
        <h3 className="mb-2 !text-xl !font-semibold !text-[#1a1053]">Application received!</h3>
        <p className="mx-auto max-w-md text-slate-700">
          Thanks for applying{jobTitle ? ` for ${jobTitle}` : ''}. Our team reviews every application and will contact you if there&apos;s a fit.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <input aria-label="Website url" type="text" name="website_url" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

      <Group title="About you" />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Field id="app-name" label="Full name" icon={User} required>
          <input aria-label="Your full name" id="app-name" name="name" required maxLength={160} autoComplete="name" placeholder="Your full name" className={inputCls} />
        </Field>
        <Field id="app-email" label="Email" icon={Mail} required>
          <input aria-label="You@example.com" id="app-email" name="email" type="email" required autoComplete="email" placeholder="you@example.com" className={inputCls} />
        </Field>
        <Field id="app-phone" label="Phone" icon={Phone}>
          <input aria-label="Optional" id="app-phone" name="phone" type="tel" maxLength={40} autoComplete="tel" placeholder="Optional" className={inputCls} />
        </Field>
        <Field id="app-linkedin" label="LinkedIn" icon={Linkedin}>
          <input aria-label="Linkedin.com/in/yourname" id="app-linkedin" name="linkedin_url" type="url" placeholder="linkedin.com/in/yourname" className={inputCls} />
        </Field>
      </div>

      <Group title="Your experience" />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Field id="app-exp" label="Total experience" icon={Briefcase}>
          <input aria-label="E.g. 2 years" id="app-exp" name="experience" maxLength={80} placeholder="e.g. 2 years" className={inputCls} />
        </Field>
        <Field id="app-company" label="Current company" icon={Building2}>
          <input aria-label="Where you work now" id="app-company" name="current_company" maxLength={160} placeholder="Where you work now" className={inputCls} />
        </Field>
      </div>
      <Field id="app-portfolio" label="Portfolio / work samples" icon={Link2}>
        <input aria-label="Https://your portfolio.com" id="app-portfolio" name="portfolio_url" type="url" placeholder="https://your-portfolio.com" className={inputCls} />
      </Field>

      <Group title="Your application" />
      <div>
        <div className="mb-1.5 flex items-center justify-between">
          <label htmlFor="app-cover" className={`${labelCls} !mb-0`}>Why do you want to join Codigix?</label>
          <span className="text-xs text-slate-600">{cover.length}/5000</span>
        </div>
        <textarea aria-label="Cover letter"
          id="app-cover"
          name="cover_letter"
          rows={4}
          maxLength={5000}
          value={cover}
          onChange={(e) => setCover(e.target.value)}
          placeholder="Tell us a little about yourself and the kind of work you enjoy…"
          className="w-full resize-y rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-500 shadow-sm transition-all focus:border-indigo-500 focus:outline-none focus:ring-4 focus:ring-indigo-500/10"
        />
      </div>

      <div>
        <span className={labelCls}>
          Resume <span className="text-[#e20b27]">*</span>{' '}
          <span className="font-medium normal-case tracking-normal text-slate-600">(PDF, DOC or DOCX, max {MAX_MB} MB)</span>
        </span>
        {fileName ? (
          <div className="flex items-center gap-3 rounded-xl border border-emerald-200 bg-emerald-50/60 px-4 py-3.5">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white text-emerald-600 shadow-sm">
              <FileText size={20} />
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-slate-900">{fileName}</p>
              <p className="text-xs text-slate-600">{fileSize} · ready to upload</p>
            </div>
            <button type="button" onClick={clearFile} aria-label="Remove file" className="rounded-full p-1.5 text-slate-500 transition-colors hover:bg-white hover:text-[#e20b27]">
              <X size={16} />
            </button>
          </div>
        ) : (
          <label
            htmlFor="app-resume"
            className="flex cursor-pointer flex-col items-center gap-1.5 rounded-xl border-2 border-dashed border-slate-300 bg-slate-50/70 px-4 py-6 text-center transition-colors hover:border-indigo-400 hover:bg-indigo-50/40"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-indigo-600 shadow-sm">
              <UploadCloud size={22} />
            </span>
            <span className="text-sm font-semibold text-[#1a1053]">Click to upload your resume</span>
            <span className="text-xs text-slate-600">PDF, DOC or DOCX up to {MAX_MB} MB</span>
          </label>
        )}
        <input aria-label="Resume"
          ref={fileRef}
          id="app-resume"
          name="resume"
          type="file"
          required
          accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
          onChange={onFile}
          className="sr-only"
        />
      </div>

      {error && (
        <p role="alert" className="rounded-xl border border-red-100 bg-red-50 px-4 py-2.5 text-sm text-red-700">{error}</p>
      )}

      <button
        type="submit"
        disabled={state === 'loading'}
        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#1a1053] to-[#2a1a85] py-3.5 text-sm font-bold text-white shadow-lg shadow-[#1a1053]/20 transition-all hover:shadow-xl hover:brightness-110 disabled:opacity-70"
      >
        {state === 'loading' ? <Loader2 size={18} className="animate-spin" /> : <Send size={16} />}
        {state === 'loading' ? 'Submitting…' : 'Submit Application'}
      </button>

      <p className="text-center text-xs leading-relaxed text-slate-600">
        Please share only information relevant to your application, and do not include unnecessary sensitive personal information. Your details are used only to assess your application, in line with our{' '}
        <a href="/privacy" className="underline hover:text-[#1a1053]">Privacy Policy</a>.
      </p>
    </form>
  );
}
