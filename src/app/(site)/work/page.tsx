import PageAnswers from "@/components/seo/PageAnswers";
import WorkHero from '@/components/work/WorkHero';
import ClientShowcaseSection from '@/components/services/ClientShowcaseSection';
import { pageMetadata } from '@/lib/page-seo';

export const generateMetadata = () =>
  pageMetadata({
    title: 'Digital Marketing Agency in Pimpri-Chinchwad: Scope and Work',
    description:
      'Wondering how a digital marketing agency in Pune works? Review real projects with stated baselines and periods, then request a conversation about your goals.',
    path: '/work',
  });

const template = [
  { section: 'Project overview', content: 'Approved client/sector description and project period' },
  { section: 'Objective', content: 'The business problem or objective agreed at the start' },
  { section: 'Scope', content: 'Services, deliverables and exclusions' },
  { section: 'Execution', content: 'Key activities and implementation details' },
  { section: 'Measurement', content: 'Metric definition, baseline, period and source' },
  { section: 'Outcome', content: 'Evidence-supported result; distinguish correlation from causation' },
  { section: 'Client approval', content: 'Written permission for name, logo, screenshots and data' },
];

export default function WorkPage() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      <WorkHero />

      <ClientShowcaseSection
        badgeText="Selected Work, Shown with Client Permission"
        headingPrefix="Businesses Across Industries in Pune and Pimpri-Chinchwad"
        headingGradient="Work With Codigix Infotech for Digital Marketing in Pimpri-Chinchwad"
        strategicAdvantageTitle="How We Work"
      />

      <section className="relative py-16 lg:py-24 bg-white overflow-hidden">
        <div className="absolute -top-24 right-0 h-72 w-72 rounded-full bg-blue-100/40 blur-3xl pointer-events-none" />
        <div className="container relative mx-auto px-4 sm:px-6 max-w-6xl">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="inline-flex items-center gap-2 rounded-full bg-blue-50 border border-blue-200/80 px-4 py-1.5 text-xs font-bold text-blue-700 tracking-wide mb-4">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              Our Case Study Framework
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-[#1a1053] leading-tight mb-4">
              How we{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-[#e20b27]">
                document our work
              </span>
            </h2>
            <p className="text-slate-500 text-lg leading-relaxed">
              Every case study we publish follows the same seven-part structure, so you can see what was agreed, what was done and how it was measured.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {template.map((row, idx) => (
              <div
                key={row.section}
                className="group relative rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-xl"
              >
                <div className="mb-4 flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#1a1053] text-sm font-bold text-white transition-colors group-hover:bg-[#e20b27]">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="h-px flex-1 ml-4 bg-gradient-to-r from-slate-200 to-transparent" />
                </div>
                <h3 className="text-lg font-bold text-[#1a1053] mb-1.5">{row.section}</h3>
                <p className="text-sm leading-relaxed text-slate-600">{row.content}</p>
              </div>
            ))}
            <div className="rounded-2xl bg-gradient-to-br from-[#1a1053] to-[#2d1b8a] p-6 text-white flex flex-col justify-center">
              <h3 className="text-lg font-bold mb-1.5 !text-white">Evidence over claims</h3>
              <p className="text-sm leading-relaxed !text-slate-200">
                We separate what we delivered from what the business achieved, and never present correlation as causation.
              </p>
            </div>
          </div>
        </div>
      </section>
      <PageAnswers path="/work" />
    </div>
  );
}
