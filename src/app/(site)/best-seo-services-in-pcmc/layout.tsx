import { jsonLd } from '@/lib/seo';
import { pageMetadata, serviceJsonLd } from '@/lib/page-seo';

const PATH = '/best-seo-services-in-pcmc';
const TITLE = "SEO Services | Search Visibility & Local SEO | Codigix Infotech";
const DESCRIPTION = "Explore our SEO services in PCMC, including technical audits, keyword research, on-page work and local SEO to help your website get found. Contact us to discuss your goals.";

export const generateMetadata = () =>
  pageMetadata({ title: TITLE, description: DESCRIPTION, path: PATH, keywords: ["SEO services","technical SEO","local SEO","Google Business Profile"] });

export default function Layout({ children }: { children: React.ReactNode }) {
  const schema = serviceJsonLd({ name: "SEO Services", serviceType: "Search Engine Optimization", description: DESCRIPTION, path: PATH });
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(schema)} />
      {children}
    </>
  );
}
