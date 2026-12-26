import { jsonLd } from '@/lib/seo';
import { pageMetadata, serviceJsonLd } from '@/lib/page-seo';

// Its metadata and structured data live here.
const PATH = '/web-design-development';
const TITLE = 'Website Design & Development Services | Codigix Infotech';
const DESCRIPTION = "Responsive, user-focused websites planned around usability, content structure, performance, maintainability and appropriate privacy practices.";

export const generateMetadata = () =>
  pageMetadata({ title: TITLE, description: DESCRIPTION, path: PATH, keywords: ["website design and development","responsive website design","business website development"] });

export default function Layout({ children }: { children: React.ReactNode }) {
  const schema = serviceJsonLd({ name: "Website Design & Development", serviceType: "website design & development", description: DESCRIPTION, path: PATH });
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(schema)} />
      {children}
    </>
  );
}
