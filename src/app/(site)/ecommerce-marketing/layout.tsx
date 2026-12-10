import { jsonLd } from '@/lib/seo';
import { pageMetadata, serviceJsonLd } from '@/lib/page-seo';

// Its metadata and structured data live here.
const PATH = '/ecommerce-marketing';
const TITLE = 'E-commerce Marketing & Online Store Solutions | Codigix Infotech';
const DESCRIPTION = "Improve storefront presentation and plan marketing around your catalogue and customers, from product pages and SEO to campaigns and analytics.";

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
