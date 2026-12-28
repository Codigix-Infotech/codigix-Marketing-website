import ServicePageTemplate, { type ServiceItem } from '@/components/services/ServicePageTemplate';
import { pageMetadata, serviceJsonLd } from '@/lib/page-seo';

const PATH = '/technology-automation';
const TITLE = 'Workflow Automation Services in Pimpri-Chinchwad for Growing Businesses';
const DESCRIPTION = 'Find out where your workflows lose time and which website integrations and automations fit your scope. Talk to the Codigix Infotech team in Pimpri-Chinchwad today.';

export const generateMetadata = () => pageMetadata({ title: TITLE, description: DESCRIPTION, path: PATH });

const items: ServiceItem[] = [
  { icon: 'map', title: 'Workflow discovery and process mapping', desc: 'Understand how enquiries, information and tasks move today.' },
  { icon: 'plug', title: 'Website forms and enquiry-routing integrations', desc: 'Send enquiries to the right place in the agreed way.' },
  { icon: 'settings', title: 'CRM or business-tool integrations, where supported', desc: 'Connect the tools you already use, where we can support them.' },
  { icon: 'bell', title: 'Automated notifications and routine task workflows', desc: 'Reduce manual follow-up on routine steps.' },
  { icon: 'chart', title: 'Analytics and reporting setup', desc: 'Set up measurement so progress can be reviewed.' },
  { icon: 'wrench', title: 'Maintenance, documentation and handover', desc: 'Document what was built and hand it over clearly.' },
];

export default function Page() {
  const schema = serviceJsonLd({ name: 'Technology, Automation & Digital Solutions', serviceType: 'Technology and workflow automation', description: DESCRIPTION, path: PATH });
  return (
    <ServicePageTemplate
      eyebrow="Technology, Automation & Digital Solutions"
      headline="Connect Your Everyday Digital Workflows"
      accent="Everyday Digital Workflows"
      intro="Businesses often use multiple tools to manage enquiries, information and routine tasks. We assess workflow requirements and explore practical website integrations, automation and digital process improvements within the agreed technical scope."
      badges={[
        { icon: 'map', label: 'Discovery', value: 'Process Mapping' },
        { icon: 'plug', label: 'Integrations', value: 'Forms & Enquiry Routing' },
        { icon: 'bell', label: 'Automation', value: 'Routine Workflows' },
        { icon: 'chart', label: 'Reporting', value: 'Analytics Setup' },
      ]}
      whatWeDoTitle="Digital Marketing and Workflow Solutions for Businesses in Pimpri-Chinchwad"
      items={items}
      stageFocus={[
        'Map the current workflow and what the business needs from it.',
        'Agree the technical scope, tools and priorities.',
        'Design the workflow, forms and notifications.',
        'Build and configure the agreed integrations.',
        'Test, release and hand over with documentation.',
        'Review how the workflow performs and refine it.',
      ]}
      note={{ title: 'Within agreed scope', body: 'We work within the technical scope agreed for each project, and only on the tools and integrations we can support. Scope, responsibilities and handover are defined before work begins.' }}
      faqs={[
        { q: 'What kind of workflows can you help with?', a: 'Common examples are website forms, enquiry routing, automated notifications and routine task workflows, within the scope we agree.' },
        { q: 'Can you connect our existing tools?', a: 'Where the tools are supported, we can set up integrations. We confirm what is feasible during discovery.' },
        { q: 'Will we get documentation?', a: 'Yes. Maintenance, documentation and handover are part of the service.' },
        { q: 'How do we start?', a: 'Tell us about your current tools and what you want to improve, and we can discuss scope and next steps.' },
      ]}
      related={[
        { href: '/web-design-development', label: 'Website Design & Development' },
        { href: '/ecommerce-marketing', label: 'E-commerce Solutions' },
        { href: '/best-seo-services-in-pcmc', label: 'SEO Services' },
      ]}
      schema={schema}
    />
  );
}
