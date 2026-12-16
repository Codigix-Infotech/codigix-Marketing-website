import React from 'react';
import FaqAccordion from '@/components/ui/FaqAccordion';

const faqs = [
  {
    q: 'How do I apply?',
    a: 'Use the application form on this page, or write to the careers email shown above with your resume and examples of your work. We only list roles that are actively open; if none matches, you can still send your profile.',
  },
  {
    q: 'Are all roles listed here currently open?',
    a: 'Only verified, currently open vacancies are published in the Current Openings section. If none is shown, there is no published vacancy at the moment.',
  },
  {
    q: 'What happens after I apply?',
    a: 'Our team reviews applications against the role requirements and contacts shortlisted candidates. Role-specific details such as location, work mode and selection steps are shared on the vacancy or during the conversation.',
  },
  {
    q: 'How is my personal data handled?',
    a: 'We use the details you submit only to consider your application, in accordance with our Privacy Policy. Please do not include unnecessary sensitive personal information in your application.',
  },
];

export default function CareersFaq() {
  return (
    <FaqAccordion
      faqs={faqs}
      badge="Candidate Questions"
      subtitle="Answers about applying to Codigix Infotech."
      ctaTitle="Didn't find your answer?"
      ctaText="Write to us and the team will get back to you about your application."
      ctaLabel="Contact Us"
    />
  );
}
