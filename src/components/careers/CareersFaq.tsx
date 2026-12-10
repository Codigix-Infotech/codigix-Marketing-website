import React from 'react';
import { HelpCircle } from 'lucide-react';

const faqs = [
  {
    q: 'How do I apply?',
    a: 'Use the application form on this page, or write to the careers email shown above with your resume and examples of your work. We only list roles that are actively open; if none matches, you can still send your profile.',
  },
  {
    q: 'Are all roles listed here currently open?',
    a: 'Only verified, currently open vacancies are published in the Current Openings section. If none is shown, there is no published vacancy at the moment.',
  },
  {
    q: 'What happens after I apply?',
    a: 'Our team reviews applications against the role requirements and contacts shortlisted candidates. Role-specific details such as location, work mode and selection steps are shared on the vacancy or during the conversation.',
  },
  {
    q: 'How is my personal data handled?',
    a: 'We use the details you submit only to consider your application, in accordance with our Privacy Policy. Please do not include unnecessary sensitive personal information in your application.',
  },
];

export default function CareersFaq() {
  return (
    <section className="py-20 bg-slate-50 border-t border-slate-200/80">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-slate-200 text-xs font-bold uppercase tracking-wider text-[#1a1053] mb-3 shadow-sm">
            <HelpCircle size={13} className="text-[#e20b27]" />
            Candidate Questions
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1a1053] tracking-tight">
            Frequently Asked <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-[#e20b27]">Questions</span>
          </h2>
          <p className="text-slate-500 mt-2 text-sm sm:text-base">
            Answers about applying to Codigix Infotech.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <details
              key={i}
              className="group bg-white border border-slate-200/80 rounded-2xl p-6 open:shadow-lg open:border-indigo-200 transition-all duration-200"
              open={i === 0}
            >
              <summary className="flex items-center justify-between gap-4 cursor-pointer list-none font-bold text-base sm:text-lg text-[#1a1053]">
                <span>{faq.q}</span>
                <span className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 font-bold group-open:rotate-45 group-open:bg-[#1a1053] group-open:text-white transition-all shrink-0">
                  +
                </span>
              </summary>
              <p className="mt-4 text-slate-600 text-sm sm:text-base leading-relaxed pt-3 border-t border-slate-100">
                {faq.a}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
