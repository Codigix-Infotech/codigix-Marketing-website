import React from 'react';
import { TrendingUp, Wrench, Stethoscope, Users2, Laptop, GraduationCap } from 'lucide-react';

const perks = [
  { icon: TrendingUp, title: 'Meaningful work', text: 'Real projects across industries, with clear ownership of your deliverables.', tone: 'bg-blue-50 text-blue-600' },
  { icon: Wrench, title: 'Professional tools', text: 'The SEO, design, video and development tools your role needs.', tone: 'bg-purple-50 text-purple-600' },
  { icon: Stethoscope, title: 'Responsible practice', text: 'Accurate claims, permissions and privacy-aware habits, with extra review for regulated work.', tone: 'bg-emerald-50 text-emerald-600' },
  { icon: GraduationCap, title: 'Learning on the job', text: 'Peer review and shared knowledge as part of everyday work.', tone: 'bg-amber-50 text-amber-600' },
  { icon: Laptop, title: 'Clear work set-up', text: 'Location and hybrid or remote expectations are stated on each vacancy.', tone: 'bg-rose-50 text-[#e20b27]' },
  { icon: Users2, title: 'Growth through good work', text: 'Work is reviewed against agreed objectives, and growth paths are discussed openly.', tone: 'bg-indigo-50 text-indigo-600' },
];

export default function CultureAndPerks() {
  return (
    <section id="culture" className="scroll-mt-24 bg-white py-14 lg:py-20">
      <div className="container mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-[#e20b27]">Life at Codigix</p>
          <h2 className="mt-2 text-3xl text-[#1a1053] lg:text-4xl">
            Designed for people who value{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-[#e20b27]">quality and integrity</span>
          </h2>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {perks.map(({ icon: Icon, title, text, tone }) => (
            <div key={title} className="flex gap-4 rounded-2xl border border-slate-200/90 bg-white p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:border-indigo-200 hover:shadow-md">
              <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${tone}`}>
                <Icon size={20} />
              </span>
              <div>
                <h3 className="mb-1 text-base font-bold text-[#1a1053]">{title}</h3>
                <p className="text-sm leading-relaxed text-slate-700">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
