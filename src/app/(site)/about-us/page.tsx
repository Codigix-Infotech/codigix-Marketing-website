import PageAnswers from "@/components/growzen/PageAnswers";
import React from 'react';
import AboutHero from '@/components/about/AboutHero';
import WhoWeAre from '@/components/about/WhoWeAre';
import OurJourney from '@/components/about/OurJourney';
import WhyChooseUs from '@/components/about/WhyChooseUs';
import { pageMetadata } from '@/lib/page-seo';

export const generateMetadata = () =>
  pageMetadata({
    title: 'SEO Company in Pimpri-Chinchwad | Codigix Infotech',
    description:
      'Discover the team behind Codigix Infotech Pvt. Ltd. and our approach to SEO, Google Business Profile management and digital marketing for businesses in Pimpri-Chinchwad and Pune. Reach out today to discuss your goals.',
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

