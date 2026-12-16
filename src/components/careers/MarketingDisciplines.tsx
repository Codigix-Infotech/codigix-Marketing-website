import React from 'react';
import { TrendingUp, Search, Video, Layout, Users } from 'lucide-react';

const families = [
  { icon: Search, title: 'SEO & Content', text: 'Technical and on-page SEO, content briefs and reporting.' },
  { icon: TrendingUp, title: 'Performance Marketing', text: 'Google and Meta campaigns, tracking and optimisation.' },
  { icon: Video, title: 'Social, Creative & Video', text: 'Content planning, design, scripting and editing.' },
  { icon: Layout, title: 'Web & Technology', text: 'UI/UX, development, testing and integrations.' },
  { icon: Users, title: 'Client Strategy & Accounts', text: 'Briefing, coordination, timelines and review.' },
];

export default function MarketingDisciplines() {
  return (
    <section id="disciplines" className="scroll-mt-24 border-y border-slate-200/70 bg-[#fafbfe] py-14 lg:py-20">
      <div className="container mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-[#e20b27]">Where you could fit</p>
          <h2 className="mt-2 text-3xl text-[#1a1053] lg:text-4xl">
            Pick your arena in{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-[#e20b27]">digital marketing</span>
          </h2>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {families.map(({ icon: Icon, title, text }) => (
            <div key={title} className="group rounded-2xl border border-slate-200/90 bg-white p-5 text-center shadow-sm transition-all hover:-translate-y-1 hover:border-indigo-200 hover:shadow-lg">
              <span className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#1a1053] text-white transition-colors group-hover:bg-[#e20b27]">
                <Icon size={22} />
              </span>
              <h3 className="mb-1.5 text-[15px] font-bold leading-snug text-[#1a1053]">{title}</h3>
              <p className="text-[13px] leading-relaxed text-slate-700">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
