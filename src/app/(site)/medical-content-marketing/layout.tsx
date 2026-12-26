import { jsonLd } from '@/lib/seo';
import { pageMetadata, serviceJsonLd } from '@/lib/page-seo';

// Its metadata and structured data live here.
const PATH = '/medical-content-marketing';
const TITLE = 'Medical Marketing Companies: Content for Clinics';
const DESCRIPTION = "Find how a medical marketing company in Pimpri-Chinchwad can build accurate, trust-building content that educates patients and helps your clinic get found online.";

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
