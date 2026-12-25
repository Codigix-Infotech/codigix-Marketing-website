import PageAnswers from "@/components/growzen/PageAnswers";
import React from 'react';
import AboutHero from '@/components/about/AboutHero';
import WhoWeAre from '@/components/about/WhoWeAre';
import OurJourney from '@/components/about/OurJourney';
import WhyChooseUs from '@/components/about/WhyChooseUs';
import { pageMetadata } from '@/lib/page-seo';

export const generateMetadata = () =>
  pageMetadata({
    title: 'Digital Marketing Agency in Pimpri-Chinchwad: Who We Are at Codigix Infotech',
    description:
      'From SEO and Google Business Profile management to Google Ads and website development, Codigix Infotech Pvt. Ltd. brings marketing and technology together. Explore our story and reach out for a practical plan.',
    path: '/about-us',
  });

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      <AboutHero />
      <WhoWeAre />
      <OurJourney />
      <WhyChooseUs />
      <PageAnswers path="/about-us" />
    </div>
  );
}

