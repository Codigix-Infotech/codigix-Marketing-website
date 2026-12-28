// LocalBusiness structured data (JSON-LD) shown on the home page and the contact page.
// Service catalogue (no prices: they are quoted per project).
const SERVICES: [string, string, string][] = [
  ["Search Engine Optimization and Local SEO", "/best-seo-services-in-pcmc", "SEO, local SEO and Google Business Profile management."],
  ["Paid Advertising (Google Ads and Meta Ads)", "/paid-advertisements-ppc", "Google Ads and Meta Ads campaign planning, management and reporting."],
  ["Social Media Marketing", "/social-media-marketing", "Social media planning, content and community management."],
  ["E-commerce Marketing", "/ecommerce-marketing", "Catalogue, marketplace and storefront marketing for online stores."],
  ["Healthcare Content Marketing", "/medical-content-marketing", "Compliance-reviewed content and communication for healthcare organisations."],
  ["Website Design and Development", "/web-design-development", "Website design, development, speed and privacy practices."],
  ["Branding and Creative Design", "/branding-creative-design", "Brand identity and creative design for businesses."],
  ["Video Production", "/video-production", "Planning and production of business video content."],
  ["Technology and Automation", "/technology-automation", "Business software, workflows and automation."],
  ["AI Search Optimization", "/ai-search-optimization", "Helping a business be described accurately in AI assistants and AI-powered search."],
];

export const LOCAL_BUSINESS_LD = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Codigix Infotech",
  description:
    "Codigix Infotech Pvt. Ltd. is a digital marketing agency in PCMC, providing digital marketing services in Pune and Pimpri-Chinchwad to businesses across industries. Our services include search engine optimization (SEO), local SEO, Google Business Profile management, performance marketing, Google Ads, Meta Ads, social media marketing, content marketing, website design and development, and online reputation management.",
  url: "https://codigix.co/",
  logo: "https://codigix.co/logo.webp",
  telephone: "+91 7066556768",
  email: "info@codigix.co",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Office No: 514, 5th Floor, JRG3+PQG Brahma Sky Uzuri, MIDC, Pimpri Colony,, Pimpri-Chinchwad, Pune,, Pimpri-Chinchwad, 411018",
    addressLocality: "Pimpri-Chinchwad",
    addressCountry: "IN",
  },
  geo: { "@type": "GeoCoordinates", latitude: 18.6268125, longitude: 73.80443749999999 },
  openingHoursSpecification: [
    ["Monday", "18:30"], ["Tuesday", "18:30"], ["Wednesday", "18:30"], ["Thursday", "18:30"], ["Friday", "18:30"], ["Saturday", "17:30"],
  ].map(([dayOfWeek, closes]) => ({ "@type": "OpeningHoursSpecification", dayOfWeek, opens: "09:30", closes })),
  sameAs: ["https://maps.google.com/maps?cid=8766916894449463465"],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Digital marketing and technology services",
    itemListElement: SERVICES.map(([name, path, description]) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name, description, url: "https://codigix.co" + path, provider: { "@type": "LocalBusiness", name: "Codigix Infotech" } },
    })),
  },
  aggregateRating: { "@type": "AggregateRating", ratingValue: 4.8, reviewCount: 33 },
};

export const localBusinessJson = JSON.stringify(LOCAL_BUSINESS_LD).replace(/</g, "\\u003c");
