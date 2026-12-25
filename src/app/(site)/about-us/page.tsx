import React from 'react';
import AboutHero from '@/components/about/AboutHero';
import WhoWeAre from '@/components/about/WhoWeAre';
import OurJourney from '@/components/about/OurJourney';
import WhyChooseUs from '@/components/about/WhyChooseUs';
import { pageMetadata } from '@/lib/page-seo';

export const generateMetadata = () =>
  pageMetadata({
    title: 'About Codigix Infotech | Digital Marketing & Technology, Pune',
    description:
      'Codigix Infotech is a Pune-based digital marketing and technology company supporting businesses with online visibility, brand communication, websites, campaigns and digital solutions.',
    path: '/about-us',
  });

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      <AboutHero />
      <WhoWeAre />
      <OurJourney />
      <WhyChooseUs />
    </div>
  );
}

