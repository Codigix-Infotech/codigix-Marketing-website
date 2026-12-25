import { jsonLd } from '@/lib/seo';
import { pageMetadata, serviceJsonLd } from '@/lib/page-seo';

// Its metadata and structured data live here.
const PATH = '/medical-content-marketing';
const TITLE = 'Medical Marketing Companies: Content Support for Clinics';
const DESCRIPTION = "Our medical content marketing workflow checks claims, patient information and permissions before anything goes live. Contact Codigix to talk through your healthcare communication needs.";

export const generateMetadata = () =>
  pageMetadata({ title: TITLE, description: DESCRIPTION, path: PATH, keywords: ["healthcare website support","healthcare communication","healthcare website design"] });

export default function Layout({ children }: { children: React.ReactNode }) {
  const schema = serviceJsonLd({ name: "Healthcare Communication", serviceType: "healthcare communication", description: DESCRIPTION, path: PATH });
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(schema)} />
      {children}
    </>
  );
}
