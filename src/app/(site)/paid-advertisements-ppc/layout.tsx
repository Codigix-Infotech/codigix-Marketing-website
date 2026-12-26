import { jsonLd } from '@/lib/seo';
import { pageMetadata, serviceJsonLd } from '@/lib/page-seo';

const PATH = '/paid-advertisements-ppc';
const TITLE = "Paid Advertising Services in Pimpri-Chinchwad for Google & Meta";
const DESCRIPTION = "Our paid advertising services cover Meta Ads on Facebook and Instagram, with clear audience settings and landing pages built for your campaigns. Contact us to start.";

export const generateMetadata = () =>
  pageMetadata({ title: TITLE, description: DESCRIPTION, path: PATH, keywords: ["Google Ads management","Meta Ads management","PPC","paid advertising"] });

export default function Layout({ children }: { children: React.ReactNode }) {
  const schema = serviceJsonLd({ name: "Paid Advertising / PPC", serviceType: "Pay-per-click advertising", description: DESCRIPTION, path: PATH });
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(schema)} />
      {children}
    </>
  );
}
