"use client";

import React from 'react';
import FaqAccordion from '@/components/ui/FaqAccordion';

export default function FaqSection() {
  const faqs = [
    {
      question: "Do you work only with healthcare organizations?",
      answer: "No. Codigix Infotech works across healthcare institutions, enterprises, and commercial businesses. For healthcare engagements we follow NMC ethical communication principles (and NDC or AYUSH guidelines where relevant), prioritize accurate institutional information, and align data handling with the Information Technology Act, 2000 and the Digital Personal Data Protection Act, 2023 (and 2025 Rules)."
    },
    {
      question: "How long does technical SEO and local profile work take?",
      answer: "Search visibility is influenced by many factors outside our control, so we do not guarantee rankings, positions, or timelines. We focus on technical site health, structured metadata, and accurate listing details (location, hours, departments, services), which support clear discoverability over time."
    },
    {
      question: "What does educational video and social content involve?",
      answer: "We produce public-health awareness videos, factual department and facility introductions, and educational Q&A content. Practitioner credential and registration details are disclosed, AI-assisted media is labelled, and we do not produce promotional patient testimonials."
    },
    {
      question: "Can you redesign our clinic or hospital website?",
      answer: "Yes. We build fast, mobile-responsive, accessible, and security-conscious websites using Next.js and React, with transparent privacy notices, minimal data collection on forms, and clear information hierarchy, aligned with Indian data-protection laws."
    }
  ];

  return (
    <FaqAccordion
      faqs={faqs.map((f) => ({ q: f.question, a: f.answer }))}
      subtitle="Everything you need to know about partnering with Codigix Infotech Pvt. Ltd., a digital marketing agency in Pimpri-Chinchwad offering SEO and Google Business Profile services."
    />
  );
}
