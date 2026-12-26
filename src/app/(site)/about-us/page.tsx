import PageAnswers from "@/components/growzen/PageAnswers";
import React from 'react';
import AboutHero from '@/components/about/AboutHero';
import WhoWeAre from '@/components/about/WhoWeAre';
import OurJourney from '@/components/about/OurJourney';
import WhyChooseUs from '@/components/about/WhyChooseUs';
import { pageMetadata } from '@/lib/page-seo';

export const generateMetadata = () =>
  pageMetadata({
    title: 'SEO Agency Built Around Local Business Growth in Pimpri-Chinchwad',
    description:
      'Meet the Pimpri-Chinchwad team behind Codigix Infotech, our values and how we combine digital marketing with technology. Get in touch to discuss your SEO needs today.',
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

