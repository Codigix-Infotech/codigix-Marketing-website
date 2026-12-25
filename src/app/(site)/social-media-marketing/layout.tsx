import { jsonLd } from '@/lib/seo';
import { pageMetadata, serviceJsonLd } from '@/lib/page-seo';

// Its metadata and structured data live here.
const PATH = '/social-media-marketing';
const TITLE = 'Social Media Marketing Services for Pimpri-Chinchwad Brands';
const DESCRIPTION = "From Instagram marketing to community guidelines, our social media services keep your brand relevant and consistent. Book a call to explore options.";

export const generateMetadata = () =>
  pageMetadata({ title: TITLE, description: DESCRIPTION, path: PATH, keywords: ["social media marketing","social media management","social media content strategy"] });

export default function Layout({ children }: { children: React.ReactNode }) {
  const schema = serviceJsonLd({ name: "Social Media Marketing", serviceType: "social media marketing", description: DESCRIPTION, path: PATH });
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(schema)} />
      {children}
    </>
  );
}
