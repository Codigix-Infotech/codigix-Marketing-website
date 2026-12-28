import LegalPage from '@/components/legal/LegalPage';
import { getSettings } from '@/lib/api';
import { pageMetadata } from '@/lib/page-seo';

// Template disclaimer — have it reviewed by qualified counsel before relying on it.
export const generateMetadata = () =>
  pageMetadata({
    title: 'Disclaimer | Codigix Infotech Digital Marketing Pune',
    description: 'Important information about the scope of Codigix Infotech digital marketing services in Pimpri-Chinchwad, including SEO, Google Business Profile management and social media marketing, plus informational content and results.',
    path: '/disclaimer',
  });

export default async function DisclaimerPage() {
  const { contact, site } = await getSettings();
  const name = site.name || 'Codigix Infotech';

  return (
    <LegalPage
      title="Disclaimer"
      intro={`This disclaimer explains the scope of the information on this website and of the services ${name} provides.`}
      path="/disclaimer"
      updated="5 December 2026"
      contact={contact}
      siteName={name}
      sections={[
        {
          heading: 'General information only',
          body: (
            <p>
              Articles and resources on this website are provided for general informational purposes. They do not constitute legal, medical,
              financial or other professional advice. Readers should assess information in the context of their own circumstances and
              consult an appropriately qualified professional where necessary. Platform features, laws and technical practices may
              change; publication dates and sources should be checked.
            </p>
          ),
        },
        {
          heading: 'Services and results',
          body: (
            <p>
              {name} provides marketing and technology services. We do not guarantee search rankings, traffic, leads, sales, return on ad
              spend, platform approval or any other business outcome. Results depend on many factors outside any agency&apos;s complete
              control, including budget, competition, offer, audience, creative, website experience, seasonality and platform delivery.
            </p>
          ),
        },
        {
          heading: 'No regulatory or certification services',
          body: (
            <p>
              We do not provide legal, medical, financial or regulatory certification services. Clients remain responsible for verifying
              regulated claims and approving content relating to their professional services. For healthcare assignments we use a separate
              review process, but healthcare clients should obtain their own professional and regulatory review before publication.
            </p>
          ),
        },
        {
          heading: 'Client work and permissions',
          body: (
            <p>
              Client names, logos, case studies and results are shown only with permission and, where figures are used, with supporting
              evidence. Descriptions of past work are not a guarantee of future results.
            </p>
          ),
        },
      ]}
    />
  );
}
