import Link from 'next/link';
import PageHero from '@/components/ui/PageHero';
import { pageMetadata } from '@/lib/page-seo';

export const generateMetadata = () =>
  pageMetadata({
    title: 'Our Work | Codigix Infotech',
    description:
      'How Codigix Infotech documents websites, campaigns, content and digital projects: business context, work delivered and measurement approach, without overstating the agency\'s contribution.',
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
      <PageHero
        title="Practical Digital Work."
        gradientText="Clear Scope. Measurable Learning."
        subtitle="Explore selected projects that show how we approach websites, campaigns, content and digital experiences. Each project explains the business context, work delivered and measurement approach without overstating the agency's contribution."
      />

      <section className="py-16 lg:py-20">
        <div className="container mx-auto px-4 sm:px-6 max-w-4xl">
          <h2 className="text-3xl font-serif text-[#1a1053] mb-3">How we document our work</h2>
          <p className="text-slate-500 leading-relaxed mb-8">
            Every case study we publish follows the same structure, so you can see what was agreed, what was done and how it was measured.
          </p>
          <div className="overflow-hidden rounded-2xl border border-slate-200">
            <table className="w-full text-left text-sm">
              <thead className="bg-[#1a1053] text-white">
                <tr>
                  <th className="px-5 py-3 font-semibold">Section</th>
                  <th className="px-5 py-3 font-semibold">What it covers</th>
                </tr>
              </thead>
              <tbody>
                {template.map((row, idx) => (
                  <tr key={row.section} className={idx % 2 ? 'bg-[#fafbfe]' : 'bg-white'}>
                    <td className="px-5 py-3 font-semibold text-[#1a1053] align-top">{row.section}</td>
                    <td className="px-5 py-3 text-slate-600">{row.content}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="pb-24">
        <div className="container mx-auto px-4 sm:px-6 max-w-4xl rounded-3xl bg-[#1a1053] p-10 text-center">
          <h2 className="text-3xl font-serif text-white mb-3">Case studies are published with client permission</h2>
          <p className="text-slate-300 mb-6">Enquire about our work and we will share relevant examples for your sector.</p>
          <Link href="/contact" className="inline-block rounded-full bg-white px-8 py-3 font-semibold text-[#1a1053] hover:bg-slate-100">
            Enquire About Our Work
          </Link>
        </div>
      </section>
    </div>
  );
}
