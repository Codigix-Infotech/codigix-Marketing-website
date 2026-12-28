import { localBusinessJson } from "@/lib/local-business-ld";
import PageAnswers from "@/components/seo/PageAnswers";
import React from 'react';
import { getClients, getSettings } from '@/lib/api';
import ContactMapSplit from '@/components/contact/ContactMapSplit';
import ContactMapAccordion from '@/components/contact/ContactMapAccordion';
import { pageMetadata } from '@/lib/page-seo';
import { absoluteUrl, SITE_URL } from '@/lib/config';
import { jsonLd } from '@/lib/seo';

export const generateMetadata = () =>
  pageMetadata({
<<<<<<< Updated upstream
    title: 'Digital Marketing Company in Pune and Pimpri-Chinchwad',
=======
    title: 'Contact Codigix Infotech | Digital Marketing Agency',
>>>>>>> Stashed changes
    description:
      'Looking for a digital marketing agency near you in Pimpri-Chinchwad? Send a short enquiry, call us on +91 7066556768 or chat on WhatsApp to discuss your SEO and ad goals.',
    path: '/contact-us',
  });

export default async function ContactPage() {
  const [{ contact, site }, clients] = await Promise.all([getSettings(), getClients()]);

  // LocalBusiness data powers the Google Maps / "near me" knowledge panel.
  const business = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': `${SITE_URL}/contact#business`,
    name: site.name || 'Codigix Infotech',
    url: SITE_URL,
    image: absoluteUrl(site.logo || '/logo.png'),
    telephone: contact.phone || undefined,
    email: contact.email || undefined,
    address: {
      '@type': 'PostalAddress',
      streetAddress: [contact.address_line1, contact.address_line2].filter(Boolean).join(', ') || undefined,
      addressLocality: contact.city || 'Pune',
      addressRegion: contact.state || undefined,
      postalCode: contact.postal_code || undefined,
      addressCountry: 'IN',
    },
    areaServed: ['Pune', 'Pimpri-Chinchwad'],
    parentOrganization: { '@id': `${SITE_URL}/#organization` },
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#f8fafc]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: localBusinessJson }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(business)} />
      <ContactMapSplit contact={contact} clients={clients} />
      <ContactMapAccordion contact={contact} />
      <PageAnswers path="/contact-us" />
    </div>
  );
}
