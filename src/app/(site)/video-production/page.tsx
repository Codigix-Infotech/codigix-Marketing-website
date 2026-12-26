import ServicePageTemplate, { type ServiceItem } from '@/components/services/ServicePageTemplate';
import { pageMetadata, serviceJsonLd } from '@/lib/page-seo';

const PATH = '/video-production';
const TITLE = 'Video Production Services in Pune | Codigix Infotech';
const DESCRIPTION = 'We plan and produce platform-appropriate video content to explain products, introduce services, document events and communicate business updates.';

export const generateMetadata = () => pageMetadata({ title: TITLE, description: DESCRIPTION, path: PATH });

const items: ServiceItem[] = [
  { icon: 'sparkles', title: 'Concept development and script planning', desc: 'Shape the idea and the script before anything is shot.' },
  { icon: 'film', title: 'Brand, product, service and event videos', desc: 'Videos that introduce the business, explain an offer or document an event.' },
  { icon: 'video', title: 'Short-form vertical video and explainers', desc: 'Formats designed for social platforms and quick explanations.' },
  { icon: 'mic', title: 'Interview and founder-led content, subject to consent', desc: "Conversation-led content, recorded with the participants' consent." },
  { icon: 'scissors', title: 'Editing, subtitles, graphics and format adaptation', desc: 'Polish the footage and adapt it for each platform.' },
  { icon: 'chart', title: 'Publishing recommendations and performance review', desc: 'Suggest where to publish and review how the content performed.' },
];

export default function Page() {
  const schema = serviceJsonLd({ name: 'Video Production & Marketing Content', serviceType: 'Digital marketing video production for businesses in Pune and Pimpri-Chinchwad', description: DESCRIPTION, path: PATH });
  return (
    <ServicePageTemplate
      eyebrow="Video Production & Marketing Content"
      headline="Explain Your Business Through Engaging Video"
      accent="Engaging Video"
      intro="Video can help explain a product, introduce a service, document an event or communicate a business update. As a digital marketing company in Pune, Codigix Infotech supports planning and production of platform-appropriate video content."
      badges={[
        { icon: 'sparkles', label: 'Planning', value: 'Concept & Script' },
        { icon: 'camera', label: 'Production', value: 'Brand & Event Video' },
        { icon: 'video', label: 'Formats', value: 'Short-Form & Explainers' },
        { icon: 'scissors', label: 'Post-Production', value: 'Edit & Subtitles' },
      ]}
      whatWeDoTitle="Video Production & Business Content Services"
      items={items}
      stageFocus={[
        'Understand the message, audience and where the video will be used.',
        'Agree the concept, format and publishing approach.',
        'Write scripts and plan the shoot.',
        'Produce, edit and add graphics and subtitles.',
        'Adapt and publish for the relevant platforms.',
        'Review performance and recommend next steps.',
      ]}
      note={{ title: 'Content standard', body: 'We obtain permissions for people, locations, music, footage and trademarks, record interviews and founder-led content with consent, and do not present fabricated testimonials or synthetic material as real client work.' }}
      faqs={[
        { q: 'What kinds of video do you produce?', a: 'Brand, product, service and event videos, as well as short-form vertical video and explainers.' },
        { q: 'Do you help with scripts?', a: 'Yes. Concept development and script planning are part of the service.' },
        { q: 'Can you edit footage we already have?', a: 'We can support editing, subtitles, graphics and format adaptation, depending on the scope we agree.' },
        { q: 'Can you advise on where to publish?', a: 'Yes. We give publishing recommendations and review performance against the objectives we agreed.' },
      ]}
      related={[
        { href: '/social-media-marketing', label: 'Social Media Marketing' },
        { href: '/branding-creative-design', label: 'Branding & Creative' },
        { href: '/paid-advertisements-ppc', label: 'Paid Advertising' },
      ]}
      schema={schema}
    />
  );
}
