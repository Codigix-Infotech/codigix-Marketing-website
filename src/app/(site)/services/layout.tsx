import { jsonLd } from '@/lib/seo';
import { pageMetadata } from '@/lib/page-seo';
import { SITE_URL } from '@/lib/config';

export const generateMetadata = () =>
  pageMetadata({
    title: 'Local Digital Marketing Services Built Around Your Goals',
    description:
      'Looking for digital marketing services near you in Pimpri-Chinchwad? Explore SEO, Google Ads, social media and websites planned around your goals. Get in touch today.',
    path: '/services',
  });

const breadcrumb = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
    { '@type': 'ListItem', position: 2, name: 'Services', item: `${SITE_URL}/services` },
  ],
};

export default function ServicesLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(breadcrumb)} />
      {children}
    </>
  );
}
