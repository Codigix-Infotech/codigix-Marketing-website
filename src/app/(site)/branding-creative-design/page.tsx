import ServicePageTemplate, { type ServiceItem } from '@/components/services/ServicePageTemplate';
import { pageMetadata, serviceJsonLd } from '@/lib/page-seo';

const PATH = '/branding-creative-design';
const TITLE = 'Branding, Creative Design & Content Services';
const DESCRIPTION = 'Explore branding, brand identity, social media creative and content services built around your audience and goals in Pimpri-Chinchwad and Pune, from Codigix Infotech.';

export const generateMetadata = () => pageMetadata({ title: TITLE, description: DESCRIPTION, path: PATH });

const items: ServiceItem[] = [
  { icon: 'compass', title: 'Brand discovery and communication direction', desc: "Start from the brand's positioning, audience and objectives." },
  { icon: 'palette', title: 'Visual identity support and brand asset development', desc: 'Build and organise the assets that make the brand recognisable.' },
  { icon: 'share', title: 'Social media and campaign creative design', desc: 'Creative for posts, carousels and campaigns across channels.' },
  { icon: 'layout', title: 'Brochures, presentations, catalogues and digital collateral', desc: 'Clear collateral for sales, events and everyday communication.' },
  { icon: 'file', title: 'Website copy, product descriptions and business profiles', desc: 'Written communication that explains what the business offers.' },
  { icon: 'calendar', title: 'Content calendars, scripts and editorial planning', desc: 'Plan what to publish and when, in line with agreed objectives.' },
  { icon: 'layers', title: 'Creative adaptation for relevant platforms and formats', desc: 'Adapt approved creative to the formats each platform needs.' },
];

export default function Page() {
  const schema = serviceJsonLd({ name: 'Branding, Creative Design & Content', serviceType: 'Branding and creative design services in Pimpri-Chinchwad', description: DESCRIPTION, path: PATH });
  return (
    <ServicePageTemplate
      eyebrow="Branding, Creative Design & Content"
      headline="Give Your Brand a Clear, Consistent Voice in Pimpri-Chinchwad and Pune with Codigix Infotech"
      accent="Clear, Consistent Voice"
      intro="A consistent brand experience helps customers recognise and understand a business. We support visual and written communication across digital touchpoints, using the brand's positioning, audience and objectives as the starting point."
      badges={[
        { icon: 'compass', label: 'Direction', value: 'Brand Discovery' },
        { icon: 'palette', label: 'Identity', value: 'Visual Assets' },
        { icon: 'share', label: 'Creative', value: 'Campaign Design' },
        { icon: 'pen', label: 'Content', value: 'Copy & Planning' },
      ]}
      whatWeDoLead="Branding, Creative Design"
      whatWeDoTitle="& Content Services"
      whatWeDoIntro="From brand direction to everyday creative, planned around your audience and objectives."
      feature={{
        badge: 'Brand Consistency',
        title: 'More Than a Logo —',
        accent: 'A Consistent Brand Experience',
        lead: 'A brand should be recognisable and clear at every touchpoint for businesses in Pimpri-Chinchwad and Pune:',
        points: [
          { big: 'Clear', small: 'A defined audience, offer and message' },
          { big: 'Consistent', small: 'Matching visual and written style across channels' },
          { big: 'Authentic', small: 'Approved assets and permitted content only' },
        ],
        body: "We support visual and written communication across digital touchpoints, starting from the brand's positioning, audience and objectives.",
        note: 'Note: We obtain permission for people, locations, music, footage and trademarks where needed.',
        checklistTitle: 'Brand Asset Checklist',
        checklist: [
          { label: 'Positioning & Messaging', value: 'Agreed' },
          { label: 'Visual Assets', value: 'Organised' },
          { label: 'Platform Formats', value: 'Adapted' },
          { label: 'Permissions', value: 'Where needed' },
        ],
        tags: ['Clear Direction', 'Consistent Assets', 'Authentic Content'],
      }}
      items={items}
      stageFocus={[
        'Understand the brand, audience, offer and objectives.',
        'Agree communication direction, channels and deliverables.',
        'Develop copy, design and creative assets.',
        'Prepare collateral, templates and digital assets for use.',
        'Publish and adapt creative across the relevant platforms.',
        'Review the work against agreed objectives and refine.',
      ]}
      note={{ title: 'Content standard', body: 'We use authentic visuals and approved assets, and obtain permission for people, locations, music, footage, trademarks and user-generated content where needed. We do not fabricate testimonials, reviews or engagement.' }}
      faqs={[
        { q: 'What do you need from us to start?', a: 'A brief overview of your business, audience and objectives, plus any existing brand assets you want us to work with.' },
        { q: 'Can you work with our existing brand?', a: 'Yes. We can build on existing brand assets and guidelines, or support the development of new ones, depending on your requirements.' },
        { q: 'Do you handle both design and copy?', a: 'Yes. We support visual design as well as written content such as website copy, product descriptions and business profiles.' },
        { q: 'Can the creative be adapted for different platforms?', a: 'Yes. We adapt approved creative to the formats and requirements of the relevant platforms.' },
      ]}
      related={[
        { href: '/social-media-marketing', label: 'Social Media Marketing' },
        { href: '/web-design-development', label: 'Website Design & Development' },
        { href: '/video-production', label: 'Video Production' },
      ]}
      schema={schema}
    />
  );
}
