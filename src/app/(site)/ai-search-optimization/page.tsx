import ServicePageTemplate, { type ServiceItem } from '@/components/services/ServicePageTemplate';
import AiVisibilityDashboard from '@/components/services/AiVisibilityDashboard';
import AiProcess from '@/components/services/AiProcess';
import AiMeasure from '@/components/services/AiMeasure';
import AiApproaches from '@/components/services/AiApproaches';
import AiSearchHero from '@/components/services/AiSearchHero';
import AiVisibilityMap from '@/components/services/AiVisibilityMap';
import { GUIDE } from '@/components/services/ai-search-guide';
import { pageMetadata, serviceJsonLd } from '@/lib/page-seo';

const PATH = '/ai-search-optimization';
const TITLE = 'AI Search Optimization: ChatGPT, Gemini & AI Overviews | Codigix Infotech';
const DESCRIPTION = "Improve your brand's visibility across ChatGPT, Gemini and Google AI Overviews through structured data, clear content architecture and authoritative business information. No guaranteed rankings or citations.";

export const generateMetadata = () => pageMetadata({ title: TITLE, description: DESCRIPTION, path: PATH });

const ICON = { aeo: 'clipboard', geo: 'globe', aio: 'sparkles', sxo: 'compass' } as const;

const items: ServiceItem[] = GUIDE.map((g) => ({
  icon: ICON[g.key],
  title: `${g.short}: ${g.name}`,
  desc: `Primary objective: ${g.objective}.`,
}));

export default function Page() {
  const schema = serviceJsonLd({ name: 'AI Search Optimization', serviceType: 'AI search optimization (AEO, GEO, AIO, SXO)', description: DESCRIPTION, path: PATH });
  return (
    <ServicePageTemplate
      eyebrow="New · AI Search Optimization"
      headline="Be Visible in ChatGPT, Gemini and AI Overviews from Pimpri-Chinchwad"
      accent="ChatGPT, Gemini and AI Overviews"
      intro="Improve your brand's visibility across ChatGPT, Gemini and Google AI Overviews through structured data, clear content architecture and authoritative business information."
      badges={[
        { icon: 'layers', label: 'Foundation', value: 'Structured Data' },
        { icon: 'layout', label: 'Content', value: 'Clear Architecture' },
        { icon: 'globe', label: 'Brand', value: 'Authoritative Information' },
        { icon: 'chart', label: 'Reporting', value: 'Visibility Tracking' },
      ]}
      whatWeDoTitle="Four Approaches to AI Search"
      whatWeDoIntro="People now find businesses through AI assistants and answer engines as well as search engines. Codigix Infotech, a digital marketing company in Pimpri-Chinchwad, approaches this in four ways. Each has a different objective, and together they make a business discoverable, understandable, trustworthy and able to convert visitors."
      items={items}
      stageFocus={[
        'Review how your business appears in AI tools and search today.',
        'Agree the questions to track and which approaches matter most.',
        'Plan content, structured data and information changes.',
        'Build answer-ready pages, schema and consistent business details.',
        'Publish, align profiles and fix technical gaps.',
        'Re-measure the same questions and refine each month.',
      ]}
      note={{ title: 'Honest expectations', body: 'AI tools and search engines decide what they show, and answers can vary between runs. We improve clarity, structure, quality and experience and report the trend. We do not guarantee rankings, citations or placement in AI answers.' }}
      faqs={[
        { q: 'Is this different from SEO services?', a: 'SEO is still the foundation. These approaches build on it for AI assistants, answer engines and AI-powered search, and add measurement of visibility inside AI answers.' },
        { q: 'Can you guarantee we will appear in ChatGPT, Gemini or AI Overviews?', a: 'No. These tools decide what to show, and answers can differ between runs. We improve clarity, structure and trust signals and report honestly.' },
        { q: 'Do we need all four approaches?', a: 'Not necessarily. After a review we recommend what fits your goals and budget.' },
        { q: 'Are the dashboard numbers real client results?', a: 'No. The dashboard uses sample data to explain how each measure is calculated.' },
        { q: 'What do you need from us?', a: 'Access to your website or content system, your main services and locations, and where available analytics and Search Console. Scope and responsibilities are agreed first.' },
      ]}
      related={[
        { href: '/best-seo-services-in-pcmc', label: 'SEO Services' },
        { href: '/web-design-development', label: 'Website Design & Development' },
        { href: '/branding-creative-design', label: 'Branding & Creative' },
      ]}
      schema={schema}
      hero={<AiSearchHero />}
      whatWeDoSection={<AiApproaches />}
      processSection={<AiProcess />}
      afterProcess={
        <>
          <AiMeasure />
          <section className="border-t border-slate-200/70 bg-white py-16 lg:py-20">
            <div className="container mx-auto max-w-6xl px-4 sm:px-6">
              <div className="mx-auto mb-10 max-w-2xl text-center">
                <p className="text-xs font-bold uppercase tracking-widest text-[#e20b27]">Sample dashboard</p>
                <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#1a1053] sm:text-4xl">What the tracking looks like</h2>
                <p className="mt-3 text-slate-600">Explore the sample dashboard from Codigix Infotech, a digital marketing agency in Pimpri-Chinchwad, to see prompts, citations and competitors.</p>
              </div>
              <AiVisibilityDashboard />
              <p className="mt-3 text-center text-xs text-slate-500">Sample data for illustration only. Not a client result and not a promise of future performance.</p>
            </div>
          </section>
        </>
      }
    >
      <AiVisibilityMap />
    </ServicePageTemplate>
  );
}
