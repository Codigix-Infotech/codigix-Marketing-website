import { jsonLd } from '@/lib/seo';
import { pageMetadata, serviceJsonLd } from '@/lib/page-seo';

// Its metadata and structured data live here.
const PATH = '/ecommerce-marketing';
const TITLE = 'E-commerce Automation Company in Pune for Online Stores';
const DESCRIPTION = "Plan your store structure, product pages and catalogue content with an e-commerce automation team in Pune. Book a call to discuss your goals.";

export const generateMetadata = () =>
  pageMetadata({ title: TITLE, description: DESCRIPTION, path: PATH, keywords: ["e-commerce marketing","online store solutions","e-commerce SEO"] });

export default function Layout({ children }: { children: React.ReactNode }) {
  const schema = serviceJsonLd({ name: "E-commerce Marketing", serviceType: "e-commerce marketing", description: DESCRIPTION, path: PATH });
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(schema)} />
      {children}
    </>
  );
}
