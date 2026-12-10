import { jsonLd } from '@/lib/seo';
import { pageMetadata, serviceJsonLd } from '@/lib/page-seo';

// Its metadata and structured data live here.
const PATH = '/social-media-marketing';
const TITLE = 'Social Media Marketing & Management | Codigix Infotech';
const DESCRIPTION = "Plan and manage a consistent, relevant social media presence through content strategy, creative development, publishing and community management.";

export const generateMetadata = () =>
  pageMetadata({ title: TITLE, description: DESCRIPTION, path: PATH, keywords: ["social media marketing","social media management","social media content strategy"] });

export default function Layout({ children }: { children: React.ReactNode }) {
  const schema = serviceJsonLd({ name: "Social Media Marketing", serviceType: "social media marketing", description: DESCRIPTION, path: PATH });
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(schema)} />
      {children}
    </>
  );
}
