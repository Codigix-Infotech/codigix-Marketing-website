import PageAnswers from "@/components/seo/PageAnswers";
import React from 'react';
import AboutHero from '@/components/about/AboutHero';
import WhoWeAre from '@/components/about/WhoWeAre';
import OurJourney from '@/components/about/OurJourney';
import WhyChooseUs from '@/components/about/WhyChooseUs';
import { pageMetadata } from '@/lib/page-seo';

export const generateMetadata = () =>
  pageMetadata({
    title: 'About Codigix Infotech: Digital Marketing Company in Pimpri-Chinchwad',
    description:
      'Meet the team behind our digital marketing work in Pune and Pimpri-Chinchwad, our values and how we pair digital marketing with website development and technology. Get in touch to discuss your next step.',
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

