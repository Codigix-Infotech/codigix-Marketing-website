import React from 'react';
import { Send, PhoneCall, BrainCircuit, Handshake } from 'lucide-react';

const steps = [
  { icon: Send, title: 'Application review', text: 'We review your resume and portfolio against the role.' },
  { icon: PhoneCall, title: 'Discovery conversation', text: 'A relaxed chat about your work and career goals.' },
  { icon: BrainCircuit, title: 'Practical discussion', text: 'Walk us through a real problem, including accuracy and privacy.' },
  { icon: Handshake, title: 'Offer & onboarding', text: 'Terms are explained clearly and role details confirmed.' },
];

export default function HiringProcess() {
  return (
    <ol id="process" className="relative space-y-5">
      <div className="pointer-events-none absolute bottom-6 left-[21px] top-6 w-px bg-gradient-to-b from-blue-300 via-indigo-300 to-red-300" />
      {steps.map(({ icon: Icon, title, text }, i) => (
        <li key={title} className="relative flex gap-4">
          <span className="relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-4 border-white bg-[#1a1053] text-white shadow-md">
            <Icon size={16} />
          </span>
          <div className="pt-0.5">
            <p className="text-[11px] font-bold uppercase tracking-widest text-[#e20b27]">Step {String(i + 1).padStart(2, '0')}</p>
            <h3 className="text-[15px] font-bold text-[#1a1053]">{title}</h3>
            <p className="text-[13px] leading-relaxed text-slate-700">{text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
