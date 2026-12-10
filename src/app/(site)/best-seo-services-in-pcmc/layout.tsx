import { jsonLd } from '@/lib/seo';
import { pageMetadata, serviceJsonLd } from '@/lib/page-seo';

const PATH = '/best-seo-services-in-pcmc';
const TITLE = "SEO Services | Search Visibility & Local SEO | Codigix Infotech";
const DESCRIPTION = "Technical SEO audits, keyword research, on-page optimisation, content planning and local SEO to help your website be understood and discovered. Rankings cannot be guaranteed.";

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
