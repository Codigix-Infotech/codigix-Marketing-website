import { jsonLd } from '@/lib/seo';
import { pageMetadata } from '@/lib/page-seo';
import { SITE_URL } from '@/lib/config';

export const generateMetadata = () =>
  pageMetadata({
    title: 'Which Digital Marketing Services Fit Your Business?',
    description:
      'Find digital marketing services near you in Pimpri-Chinchwad, covering SEO, paid ads, social media and websites. Book a discovery call to plan your goals.',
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
