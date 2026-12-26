import { jsonLd } from '@/lib/seo';
import { pageMetadata, serviceJsonLd } from '@/lib/page-seo';

const PATH = '/best-seo-services-in-pcmc';
const TITLE = "SEO Optimization Companies in Pimpri-Chinchwad";
const DESCRIPTION = "Compare SEO optimization companies in Pimpri-Chinchwad. See our technical audits, keyword research, on-page and local SEO work, then contact us to discuss your goals.";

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
