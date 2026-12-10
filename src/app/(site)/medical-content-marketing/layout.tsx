import { jsonLd } from '@/lib/seo';
import { pageMetadata, serviceJsonLd } from '@/lib/page-seo';

// Its metadata and structured data live here.
const PATH = '/medical-content-marketing';
const TITLE = 'Healthcare Website & Communication Support | Codigix Infotech';
const DESCRIPTION = "Website structure, factual institutional information and educational content workflows for healthcare organisations, reviewed against applicable professional, privacy and platform requirements.";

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
