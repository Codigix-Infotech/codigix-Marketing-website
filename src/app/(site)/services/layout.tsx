import { jsonLd } from '@/lib/seo';
import { pageMetadata } from '@/lib/page-seo';
import { SITE_URL } from '@/lib/config';

export const generateMetadata = () =>
  pageMetadata({
    title: 'Which Digital Marketing Agency Pune Businesses Trust?',
    description:
      'Compare SEO, performance marketing, social media and web services from a Pune-based team. See how we plan each engagement, then get in touch to start.',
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
