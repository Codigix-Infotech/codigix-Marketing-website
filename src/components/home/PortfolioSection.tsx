"use client";

import React, { useEffect, useRef, useState } from 'react';
import { motion, animate, useMotionValue, useMotionTemplate, useInView, type AnimationPlaybackControls } from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight, TrendingUp, MapPin, Link2, Instagram, Youtube, ShieldCheck, CheckCircle2, Sparkles, Check, X } from 'lucide-react';
import Link from 'next/link';

interface CaseStudy {
  id: number;
  title: string;
  clientLogo?: string;
  location: string;
  category: string;
  speciality: string;
  afterStats: {
    rank: string;
    traffic: string;
    inquiries: string;
  };
  highlightMetric: string;
  metricLabel: string;
  tags: { name: string; icon: React.ReactNode }[];
  imageAfter: string;
  desc: string;
  compare: { area: string; before: string; after: string }[];
}

const healthcareCaseStudies: CaseStudy[] = [
  {
    id: 1,
    compare: [
      { area: "Structure", before: "Unclear navigation", after: "Clear structure and navigation" },
      { area: "Content", before: "Thin, scattered pages", after: "Useful, organised content" },
      { area: "Enquiries", before: "No clear next step", after: "Clear next steps for visitors" }
    ],
    title: "Website Design & Development",
    location: "Maharashtra, India",
    category: "Website",
    speciality: "Website Design & Development",
    afterStats: {
      rank: "Illustrative scope",
      traffic: "Structure, navigation, responsive layouts and useful content",
      inquiries: "Clear next steps for visitors"
    },
    highlightMetric: "Website & Information Design",
    metricLabel: "Example website scope",
    tags: [
      { name: "Website Architecture", icon: <TrendingUp size={11} className="text-emerald-500" /> },
      { name: "Content Structure", icon: <MapPin size={11} className="text-blue-500" /> },
      { name: "Privacy Notices", icon: <ShieldCheck size={11} className="text-blue-500" /> }
    ],
    imageAfter: "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&q=80&w=800",
    desc: "Illustrative example of how we scope website design & development work. Selected projects are shown only with client permission."
  },
  {
    id: 2,
    compare: [
      { area: "Technical", before: "Unchecked technical issues", after: "Technical SEO fixes" },
      { area: "Local info", before: "Inconsistent business details", after: "Accurate, consistent information" },
      { area: "Reporting", before: "No defined priorities", after: "Defined priorities and reporting" }
    ],
    title: "SEO & Local Visibility",
    location: "Maharashtra, India",
    category: "Search",
    speciality: "SEO Services & Local SEO in Pimpri-Chinchwad",
    afterStats: {
      rank: "Illustrative scope",
      traffic: "Technical SEO, content planning and accurate business information",
      inquiries: "Defined priorities and reporting"
    },
    highlightMetric: "Search Foundations",
    metricLabel: "Example SEO scope",
    tags: [
      { name: "Technical SEO", icon: <TrendingUp size={11} className="text-emerald-500" /> },
      { name: "Content Planning", icon: <Link2 size={11} className="text-purple-500" /> },
      { name: "Local Information", icon: <MapPin size={11} className="text-blue-500" /> }
    ],
    imageAfter: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&q=80&w=800",
    desc: "Illustrative example of how we scope seo & local seo work. Selected projects are shown only with client permission."
  },
  {
    id: 3,
    compare: [
      { area: "Structure", before: "Unstructured campaigns", after: "Clear campaign structure" },
      { area: "Tracking", before: "Unclear tracking", after: "Conversion tracking set up" },
      { area: "Reporting", before: "Limited visibility", after: "Transparent reporting" }
    ],
    title: "Paid Campaigns",
    location: "Maharashtra, India",
    category: "Advertising",
    speciality: "Paid Advertising",
    afterStats: {
      rank: "Illustrative scope",
      traffic: "Campaign structure, audiences, tracking and landing pages",
      inquiries: "Transparent reporting"
    },
    highlightMetric: "Campaign Structure",
    metricLabel: "Example campaign scope",
    tags: [
      { name: "Campaign Setup", icon: <TrendingUp size={11} className="text-emerald-500" /> },
      { name: "Tracking", icon: <Link2 size={11} className="text-purple-500" /> },
      { name: "Reporting", icon: <ShieldCheck size={11} className="text-blue-500" /> }
    ],
    imageAfter: "https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&fit=crop&q=80&w=800",
    desc: "Illustrative example of how we scope paid advertising work. Selected projects are shown only with client permission."
  },
  {
    id: 4,
    compare: [
      { area: "Planning", before: "Irregular posting", after: "Content calendar and pillars" },
      { area: "Creative", before: "Inconsistent look", after: "Consistent creative" },
      { area: "Community", before: "No guidelines", after: "Community guidelines" }
    ],
    title: "Social Content",
    location: "Maharashtra, India",
    category: "Social",
    speciality: "Social Media Marketing",
    afterStats: {
      rank: "Illustrative scope",
      traffic: "Content pillars, calendars, creative and community guidelines",
      inquiries: "Consistent presence"
    },
    highlightMetric: "Content Planning",
    metricLabel: "Example social scope",
    tags: [
      { name: "Content Calendar", icon: <TrendingUp size={11} className="text-emerald-500" /> },
      { name: "Creative", icon: <Youtube size={11} className="text-rose-500" /> },
      { name: "Publishing", icon: <Link2 size={11} className="text-purple-500" /> }
    ],
    imageAfter: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=800",
    desc: "Illustrative example of how we scope social media marketing work. Selected projects are shown only with client permission."
  },
  {
    id: 5,
    compare: [
      { area: "Products", before: "Basic product pages", after: "Clear product presentation" },
      { area: "Search", before: "Weak category pages", after: "E-commerce SEO" },
      { area: "Analytics", before: "Little insight", after: "Analytics for decisions" }
    ],
    title: "E-commerce Store",
    location: "Maharashtra, India",
    category: "E-commerce",
    speciality: "E-commerce Solutions",
    afterStats: {
      rank: "Illustrative scope",
      traffic: "Store structure, product pages, SEO and analytics",
      inquiries: "Improved product presentation"
    },
    highlightMetric: "Storefront Experience",
    metricLabel: "Example store scope",
    tags: [
      { name: "Product Pages", icon: <TrendingUp size={11} className="text-emerald-500" /> },
      { name: "E-commerce SEO", icon: <MapPin size={11} className="text-blue-500" /> },
      { name: "Analytics", icon: <Link2 size={11} className="text-purple-500" /> }
    ],
    imageAfter: "https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&q=80&w=800",
    desc: "Illustrative example of how we scope e-commerce solutions work. Selected projects are shown only with client permission."
  },
  {
    id: 6,
    compare: [
      { area: "Concepts", before: "Ad hoc ideas", after: "Planned concepts and scripts" },
      { area: "Editing", before: "Mixed quality", after: "Consistent editing" },
      { area: "Formats", before: "One size for all", after: "Platform-ready formats" }
    ],
    title: "Video & Creative",
    location: "Maharashtra, India",
    category: "Video",
    speciality: "Video & Content Production",
    afterStats: {
      rank: "Illustrative scope",
      traffic: "Concepts, scripts, editing and platform formats",
      inquiries: "Platform-ready assets"
    },
    highlightMetric: "Video Planning",
    metricLabel: "Example video scope",
    tags: [
      { name: "Scripts", icon: <TrendingUp size={11} className="text-emerald-500" /> },
      { name: "Editing", icon: <Link2 size={11} className="text-purple-500" /> },
      { name: "Formats", icon: <ShieldCheck size={11} className="text-blue-500" /> }
    ],
    imageAfter: "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&q=80&w=800",
    desc: "Illustrative example of how we scope video & content production work. Selected projects are shown only with client permission."
  },
  {
    id: 7,
    compare: [
      { area: "Profile", before: "Incomplete business profile", after: "Complete, accurate profile" },
      { area: "Content", before: "No photos or updates", after: "Photos, services and posts" },
      { area: "Reviews", before: "Reviews left unanswered", after: "Review replies handled" }
    ],
    title: "Google Business Profile",
    location: "Maharashtra, India",
    category: "Local",
    speciality: "Google Business Profile (GMB)",
    afterStats: { rank: "Scope", traffic: "Profile set-up, photos, posts and review replies", inquiries: "" },
    highlightMetric: "Local Profile",
    metricLabel: "Local scope",
    tags: [
      { name: "Profile Optimisation", icon: <MapPin size={11} /> },
      { name: "Posts & Photos", icon: <Instagram size={11} /> },
      { name: "Review Management", icon: <ShieldCheck size={11} /> }
    ],
    imageAfter: "",
    desc: ""
  },
  {
    id: 8,
    compare: [
      { area: "Answers", before: "Brand missing from AI answers", after: "Clear, citable information" },
      { area: "Content", before: "Vague, unstructured pages", after: "Structured, answer-ready pages" },
      { area: "Entity", before: "Inconsistent brand details", after: "Consistent across the web" }
    ],
    title: "AI Search Optimization",
    location: "Maharashtra, India",
    category: "AI Search",
    speciality: "AEO · GEO · AIO · SXO",
    afterStats: { rank: "Scope", traffic: "Answer-ready content for ChatGPT, Gemini and Google AI", inquiries: "" },
    highlightMetric: "AI Visibility",
    metricLabel: "AI search scope",
    tags: [
      { name: "Answer-ready Content", icon: <Sparkles size={11} /> },
      { name: "Structured Data", icon: <Link2 size={11} /> },
      { name: "Brand Consistency", icon: <ShieldCheck size={11} /> }
    ],
    imageAfter: "",
    desc: ""
  }
];

healthcareCaseStudies.sort((x, y) => { const o = [1, 2, 7, 8, 3, 4, 5, 6]; return o.indexOf(x.id) - o.indexOf(y.id); });

const G = 'rounded bg-slate-300';
const P = 'rounded bg-indigo-200';

const WebsiteVisual = ({ a }: { a: boolean }) => a ? (
  <div className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
    <div className="flex items-center gap-2 border-b border-slate-100 px-2.5 py-1.5"><i className="grid h-4 w-4 place-items-center rounded bg-[#1a1053]"><i className="h-1.5 w-1.5 rounded-full bg-white" /></i><span className="text-[8px] font-bold text-[#1a1053]">Codigix Infotech</span>{['Services', 'Work', 'Careers'].map((t) => <span key={t} className="text-[8px] text-slate-500">{t}</span>)}<span className="ml-auto rounded-full bg-[#e20b27] px-2 py-0.5 text-[8px] font-bold text-white">Contact us</span></div>
    <div className="relative flex items-center gap-2 bg-gradient-to-br from-[#1a1053] via-indigo-600 to-[#e20b27] px-3 py-3">
      <div className="flex-1"><p className="text-[12px] font-bold leading-tight text-white">Digital Marketing<br />+ Technology</p><p className="mt-1 text-[8px] text-indigo-100">Websites, SEO, Ads, Social Media</p><span className="mt-1.5 inline-block rounded-full bg-white px-2.5 py-1 text-[8px] font-bold text-[#1a1053]">Discuss your goals →</span></div>
      <div className="relative h-[52px] w-[70px]"><div className="absolute inset-0 rounded-lg bg-white/15" /><div className="absolute bottom-0 right-0 h-[46px] w-[30px] rounded-md border-2 border-white/70 bg-white/20" /><div className="absolute left-1 top-1 h-[38px] w-[44px] rounded-md bg-white/80 p-1"><span className="block h-1 w-full rounded bg-indigo-300" /><span className="mt-1 block h-1 w-2/3 rounded bg-slate-300" /></div></div>
    </div>
    <div className="grid grid-cols-3 gap-1.5 p-2">{['SEO & Ads', 'Websites', 'Video'].map((t, i) => <div key={t} className="rounded-md border border-slate-200 p-1.5"><i className={`mb-1 block h-3.5 w-3.5 rounded-md ${['bg-blue-500', 'bg-[#e20b27]', 'bg-amber-400'][i]}`} /><p className="text-[8px] font-bold text-[#1a1053]">{t}</p><span className="mt-0.5 block h-1 w-full rounded bg-slate-200" /></div>)}</div>
  </div>
) : (
  <div className="overflow-hidden rounded-lg border border-slate-300 bg-slate-50">
    <div className="flex gap-1.5 border-b border-slate-300 bg-slate-200 px-2.5 py-1.5">{[28, 18, 34, 16, 26, 20, 30].map((w, i) => <span key={i} className="h-1.5 rounded bg-slate-400/70" style={{ width: w }} />)}</div>
    <div className="space-y-1 p-2.5"><p className="text-[7.5px] leading-snug text-slate-500">Welcome to Codigix Infotech, a digital marketing agency in Pimpri-Chinchwad offering SEO, local SEO, Google Business Profile management, Google Ads, social media marketing and website development. Contact us for more information.</p>{[100, 92, 100, 70, 96].map((w, i) => <span key={i} className="block h-1 rounded bg-slate-300" style={{ width: `${w}%` }} />)}</div>
    <div className="flex gap-1.5 px-2.5 pb-2.5"><div className="h-[38px] flex-1 rounded bg-slate-300" /><div className="h-[38px] flex-1 rounded bg-slate-300/70" /><div className="h-[38px] flex-1 rounded bg-slate-300/50" /></div>
  </div>
);

const SearchVisual = ({ a }: { a: boolean }) => {
  const Res = ({ me, t }: { me?: boolean; t: string }) => (
    <div className={`rounded-lg px-2 py-1.5 ${me ? 'bg-white shadow-sm ring-1 ring-indigo-200' : ''}`}>
      <p className="flex items-center gap-1 text-[8px] text-slate-400"><i className={`h-3 w-3 rounded-full ${me ? 'bg-[#1a1053]' : 'bg-slate-300'}`} />{me ? 'codigixinfotech.com' : 'example-listing.com'}</p>
      <p className={`text-[10.5px] font-semibold leading-tight ${me ? 'text-blue-700' : 'text-slate-400'}`}>{t}</p>
      <span className={`mt-0.5 block h-1 w-11/12 rounded ${me ? 'bg-slate-300' : 'bg-slate-200'}`} />
    </div>
  );
  return (
    <div className="space-y-1.5">
      <div className="flex items-center gap-2 rounded-full border border-slate-300 bg-white px-3 py-1.5 shadow-sm">
        <span className="text-[12px] font-bold tracking-tight"><span className="text-blue-600">G</span><span className="text-[#e20b27]">o</span><span className="text-amber-500">o</span><span className="text-blue-600">g</span><span className="text-emerald-600">l</span><span className="text-[#e20b27]">e</span></span>
        <span className="ba-type text-[10px] text-slate-700">digital marketing agency</span><span className="ba-caret h-3 w-px bg-slate-700" />
        <Sparkles size={11} className="ml-auto text-slate-400" />
      </div>
      {a ? (
        <>
          <div className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white p-1.5 shadow-sm"><div className="relative grid h-10 w-14 place-items-center overflow-hidden rounded bg-emerald-100"><span className="absolute inset-0 opacity-60" style={{ backgroundImage: 'linear-gradient(#bbf7d0 1px,transparent 1px),linear-gradient(90deg,#bbf7d0 1px,transparent 1px)', backgroundSize: '9px 9px' }} /><MapPin size={16} className="relative text-[#e20b27]" /></div><div className="min-w-0"><p className="text-[10px] font-bold text-[#1a1053]">Codigix Infotech Pvt Ltd</p><p className="text-[8.5px] text-slate-500">Digital marketing agency in Pimpri-Chinchwad</p><p className="text-[8.5px] font-semibold text-indigo-700"><span className="text-blue-600">Directions</span> · <span className="text-emerald-600">Call</span> · <span className="text-violet-600">Website</span></p></div></div>
          <Res me t="Codigix Infotech – Digital Marketing" /><Res t="Other listing – generic title" />
        </>
      ) : (
        <><Res t="Other listing – generic title" /><Res t="Another listing – generic title" /><p className="px-1 text-[9px] font-semibold text-slate-400">Codigix Infotech is not visible on page 1 of search results</p></>
      )}
    </div>
  );
};

const AdsVisual = ({ a }: { a: boolean }) => {
  const rows = a ? [['Brand search', 'Tracked', 'Reported'], ['Services', 'Tracked', 'Reported'], ['Retargeting', 'Tracked', 'Reported']] : [['Campaign 1', 'No tracking', 'Unclear'], ['Campaign 2', 'No tracking', 'Unclear'], ['Test ad (copy)', 'Paused', 'Unclear']];
  return (
    <div className="space-y-1.5">
      <div className="grid grid-cols-[1.4fr_1fr_.6fr] px-2 text-[8px] font-bold uppercase text-slate-400"><span>Campaign</span><span>Status</span><span className="text-right">Reporting</span></div>
      {rows.map((r) => (
        <div key={r[0]} className={`grid grid-cols-[1.4fr_1fr_.6fr] items-center rounded-lg border px-2 py-2 ${a ? 'border-emerald-200 bg-gradient-to-r from-emerald-50 to-white shadow-sm' : 'border-slate-300 bg-slate-200/60'}`}>
          <span className={`text-[10px] font-bold ${a ? 'text-[#1a1053]' : 'text-slate-500'}`}>{r[0]}</span>
          <span className={`w-fit rounded px-1.5 py-0.5 text-[8px] font-bold ${a ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-300 text-slate-500'}`}>{r[1]}</span>
          <span className={`text-right text-[9px] font-bold ${a ? 'text-[#1a1053]' : 'text-slate-400'}`}>{r[2]}</span>
        </div>
      ))}
      <p className="text-[9px] font-semibold text-slate-400">{a ? 'Conversion tracking set up · clear reporting' : 'Unclear tracking · limited visibility'}</p>
    </div>
  );
};

const SocialVisual = ({ a }: { a: boolean }) => {
  const tiles = a ? ['bg-gradient-to-br from-[#1a1053] to-indigo-500', 'bg-gradient-to-br from-pink-400 to-rose-500', 'bg-gradient-to-br from-[#e20b27] to-orange-400', 'bg-gradient-to-br from-sky-400 to-blue-600', 'bg-gradient-to-br from-violet-500 to-fuchsia-500', 'bg-gradient-to-br from-amber-300 to-orange-500'] : ['bg-amber-200', 'bg-slate-400', 'bg-emerald-200', 'bg-rose-200', 'bg-slate-300', 'bg-sky-200'];
  return (
    <div className="space-y-2">
      <div className="flex items-center gap-3"><div className={`grid h-9 w-9 place-items-center rounded-full ${a ? 'bg-gradient-to-br from-indigo-500 to-[#e20b27]' : 'bg-slate-400'}`}><i className="h-3 w-3 rounded-full bg-white/90" /></div>
        <div className="flex flex-1 justify-between text-center">{[['Posting', a ? 'Planned' : 'Irregular'], ['Look', a ? 'Consistent' : 'Mixed'], ['Community', a ? 'Guided' : 'Ad hoc']].map((x) => <div key={x[0]}><p className={`text-[10px] font-bold ${a ? 'text-[#1a1053]' : 'text-slate-500'}`}>{x[1]}</p><p className="text-[8px] text-slate-400">{x[0]}</p></div>)}</div></div>
      <div className="grid grid-cols-3 gap-1">{tiles.map((t, i) => <div key={i} className={`flex h-[44px] items-center justify-center rounded ${t}`}>{a && <span className="h-1 w-6 rounded bg-white/70" />}</div>)}</div>
      <p className="text-[9px] font-semibold text-slate-400">{a ? 'Content calendar · consistent creative' : 'Irregular posting · inconsistent look'}</p>
    </div>
  );
};

const StoreVisual = ({ a }: { a: boolean }) => a ? (
  <div className="space-y-1.5">
    <div className="flex gap-1">{['All', 'New', 'Popular'].map((c, i) => <span key={c} className={`rounded-full px-2 py-0.5 text-[8px] font-bold ${i ? 'border border-slate-200 text-slate-500' : 'bg-[#1a1053] text-white'}`}>{c}</span>)}</div>
    <div className="grid grid-cols-3 gap-1.5">{[0, 1, 2].map((i) => <div key={i} className="rounded-lg border border-slate-200 bg-white p-1 shadow-sm"><div className={`h-[46px] rounded bg-gradient-to-br ${['from-sky-300 to-blue-500', 'from-pink-300 to-[#e20b27]', 'from-amber-200 to-orange-400'][i]}`} /><span className="mt-1 block h-1 w-3/4 rounded bg-slate-300" /><p className="text-[8px] text-amber-500">★★★★★</p><span className="block rounded bg-gradient-to-r from-[#e20b27] to-orange-500 py-0.5 text-center text-[7px] font-bold text-white">Add to cart</span></div>)}</div>
    <p className="text-[9px] font-semibold text-slate-400">Clear product pages · easy checkout</p>
  </div>
) : (
  <div className="space-y-1.5">
    <span className="block h-1.5 w-20 rounded bg-slate-300" />
    <div className="grid grid-cols-2 gap-1.5">{[0, 1].map((i) => <div key={i} className="rounded border border-slate-300 bg-slate-200/60 p-1.5"><div className="h-[52px] rounded bg-slate-300" /><span className="mt-1 block h-1 w-3/4 rounded bg-slate-300" /><span className="mt-1 block h-1 w-1/3 rounded bg-slate-300" /></div>)}</div>
    <p className="text-[9px] font-semibold text-slate-400">Basic product pages · weak categories</p>
  </div>
);

const VideoVisual = ({ a }: { a: boolean }) => (
  <div className="space-y-1.5">
    <div className={`relative grid h-[78px] place-items-center rounded-lg ${a ? 'bg-gradient-to-br from-[#1a1053] via-violet-600 to-[#e20b27]' : 'bg-slate-400'}`}>
      <span className="grid h-8 w-8 place-items-center rounded-full bg-white/90"><i className="ml-0.5 border-y-[6px] border-l-[10px] border-y-transparent border-l-[#1a1053]" /></span>
      <span className="absolute bottom-1.5 left-2 right-2 h-1 rounded bg-white/30"><span className="block h-full rounded bg-[#e20b27]" style={{ width: a ? '70%' : '25%' }} /></span>
    </div>
    <p className="text-[8px] font-bold uppercase text-slate-400">Audience retention</p>
    <svg viewBox="0 0 220 40" className="h-[40px] w-full" preserveAspectRatio="none">
      <path d={a ? 'M0,6 C60,10 120,18 220,24' : 'M0,6 C20,20 50,34 220,38'} fill="none" stroke={a ? '#059669' : '#94a3b8'} strokeWidth="2.4" strokeLinecap="round" />
      <path d={a ? 'M0,6 C60,10 120,18 220,24 L220,40 L0,40Z' : 'M0,6 C20,20 50,34 220,38 L220,40 L0,40Z'} fill={a ? '#10b981' : '#94a3b8'} opacity="0.18" />
    </svg>
    <p className="text-[9px] font-semibold text-slate-400">{a ? 'Planned concepts · platform-ready formats' : 'Ad hoc ideas · viewers drop early'}</p>
  </div>
);

const GMB_TILES: { label: string; icon: React.ReactNode; bars: number[]; c: string; t: string; bg: string }[] = [
  { label: 'Google searches', icon: <Sparkles size={10} />, bars: [30, 45, 40, 62, 75, 88], c: 'from-blue-600 to-sky-300', t: 'text-blue-700', bg: 'bg-blue-50 border-blue-200' },
  { label: 'Calls', icon: <Link2 size={10} />, bars: [20, 35, 38, 52, 60, 78], c: 'from-emerald-600 to-emerald-300', t: 'text-emerald-700', bg: 'bg-emerald-50 border-emerald-200' },
  { label: 'Website clicks', icon: <ArrowRight size={10} />, bars: [25, 30, 48, 55, 70, 84], c: 'from-violet-600 to-fuchsia-300', t: 'text-violet-700', bg: 'bg-violet-50 border-violet-200' },
  { label: 'Direction requests', icon: <MapPin size={10} />, bars: [18, 32, 36, 50, 66, 80], c: 'from-[#e20b27] to-orange-300', t: 'text-[#e20b27]', bg: 'bg-rose-50 border-rose-200' },
];

const GmbVisual = ({ a }: { a: boolean }) => (
  <div className={`overflow-hidden rounded-lg border shadow-sm ${a ? 'border-slate-200 bg-white' : 'border-slate-300 bg-slate-50'}`}>
    <div className="flex items-center gap-2 border-b border-slate-100 px-2.5 py-1.5">
      <i className={`grid h-5 w-5 place-items-center rounded-full ${a ? 'bg-[#1a1053]' : 'bg-slate-300'}`}><i className="h-2 w-2 rounded-full bg-white/90" /></i>
      <div className="min-w-0"><p className={`truncate text-[9.5px] font-bold leading-tight ${a ? 'text-[#1a1053]' : 'text-slate-500'}`}>Codigix Infotech Pvt Ltd</p><p className="text-[8px] leading-tight text-slate-500">Business Profile performance</p></div>
      <span className={`ml-auto rounded-full px-2 py-0.5 text-[8px] font-bold ${a ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-200 text-slate-500'}`}>{a ? 'Insights on' : 'Not tracked'}</span>
    </div>
    <div className="grid grid-cols-2 gap-1.5 p-2">
      {GMB_TILES.map((t) => (
        <div key={t.label} className={`rounded-md border px-2 py-1.5 ${a ? t.bg : 'border-slate-300 bg-slate-100'}`}>
          <p className={`flex items-center gap-1 text-[8.5px] font-semibold ${a ? t.t : 'text-slate-400'}`}>{t.icon}{t.label}</p>
          <div className="mt-1.5 flex h-[26px] items-end gap-[3px]">
            {t.bars.map((h, i) => <i key={i} className={`flex-1 rounded-sm ${a ? `bg-gradient-to-t ${t.c}` : 'bg-slate-300'}`} style={{ height: a ? `${h}%` : '12%' }} />)}
          </div>
          <p className={`mt-1 text-[8px] font-semibold ${a ? 'text-slate-500' : 'text-slate-400'}`}>{a ? 'Tracked monthly' : 'No data'}</p>
        </div>
      ))}
    </div>
  </div>
);

const AiSearchVisual = ({ a }: { a: boolean }) => (
  <div className="space-y-1.5">
    <div className="flex items-center gap-2 rounded-full border border-slate-300 bg-white px-3 py-1.5 shadow-sm"><Sparkles size={11} className="text-indigo-600" /><span className="text-[10px] text-slate-700">Best digital marketing agency near me?</span></div>
    <div className={`rounded-lg border p-2.5 ${a ? 'border-violet-200 bg-gradient-to-br from-violet-50 via-white to-sky-50 shadow-sm' : 'border-slate-300 bg-slate-50'}`}>
      <div className="mb-1.5 flex items-center gap-1.5"><span className="grid h-4 w-4 place-items-center rounded-full bg-[#1a1053]"><Sparkles size={8} className="text-white" /></span><span className="text-[9px] font-bold text-[#1a1053]">AI answer</span><span className="ml-auto flex gap-1">{['ChatGPT', 'Gemini', 'Google AI'].map((n) => <span key={n} className="rounded bg-slate-100 px-1 text-[7.5px] font-semibold text-slate-500">{n}</span>)}</span></div>
      {a ? (
        <div className="space-y-1.5">
          <p className="text-[10px] leading-snug text-slate-700">Agencies near you include <b className="text-[#1a1053]">Codigix Infotech</b>, which offers digital marketing and technology services such as SEO, ads, websites and video.</p>
          <div className="flex gap-1"><span className="rounded-md border border-emerald-200 bg-emerald-50 px-1.5 py-0.5 text-[8px] font-bold text-emerald-700">1 codigixinfotech.com</span><span className="rounded-md border border-slate-200 px-1.5 py-0.5 text-[8px] font-semibold text-slate-500">2 Business profile</span></div>
        </div>
      ) : (
        <div className="space-y-1"><p className="text-[10px] leading-snug text-slate-500">There are many agencies. Compare services, reviews and pricing before choosing one…</p>{[100, 85].map((w) => <span key={w} className="block h-1 rounded bg-slate-300" style={{ width: `${w}%` }} />)}<p className="pt-1 text-[9px] font-semibold text-slate-400">Codigix Infotech is not mentioned in search answers</p></div>
      )}
    </div>
  </div>
);

const VISUALS = [WebsiteVisual, SearchVisual, AdsVisual, SocialVisual, StoreVisual, VideoVisual, GmbVisual, AiSearchVisual];

const DashView = ({ study, mode }: { study: CaseStudy; mode: 'before' | 'after' }) => {
  const after = mode === 'after';
  const Visual = VISUALS[study.id - 1];
  return (
    <div className={`absolute inset-0 flex flex-col ${after ? 'bg-gradient-to-b from-white via-white to-indigo-50' : 'bg-slate-100'}`}>
      <div className="flex items-center gap-1.5 border-b border-slate-200/70 px-3 py-1.5">
        <i className="h-2 w-2 rounded-full bg-slate-300" /><i className="h-2 w-2 rounded-full bg-slate-300" /><i className="h-2 w-2 rounded-full bg-slate-300" />
        <span className="ml-2 text-[10px] font-semibold text-slate-500">Before / After view</span>
        <span className={`ml-auto rounded-md px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white ${after ? 'bg-[#e20b27]' : 'bg-slate-600'}`}>{after ? 'With Codigix' : 'Before'}</span>
      </div>
      <div className="flex-1 overflow-hidden px-3 pt-2.5"><Visual a={after} /></div>
      <div className="grid grid-cols-3 gap-1.5 px-2.5 pb-2.5 pt-1">
        {study.compare.map((r) => (
          <div key={r.area} className={`rounded-lg border px-2 py-1 ${after ? 'border-indigo-200 bg-indigo-50' : 'border-slate-300 bg-slate-200/60'}`}>
            <p className="truncate text-[9px] font-semibold uppercase tracking-wide text-slate-400">{r.area}</p>
            <p className={`text-[10px] font-bold leading-tight ${after ? 'text-[#1a1053]' : 'text-slate-500'}`}>{after ? r.after : r.before}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

const BeforeAfter = ({ study }: { study: CaseStudy }) => {
  const x = useMotionValue(50); // % of width where the divider sits (0 = all After, 100 = all Before)
  const clip = useMotionTemplate`inset(0 0 0 ${x}%)`;
  const left = useMotionTemplate`${x}%`;
  const box = useRef<HTMLDivElement>(null);
  const ctl = useRef<AnimationPlaybackControls | null>(null);
  const idle = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [mode, setMode] = useState<'auto' | 'before' | 'after'>('auto');
  const reduced = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const stop = () => { ctl.current?.stop(); if (idle.current) clearTimeout(idle.current); };
  const auto = () => {
    stop();
    ctl.current = animate(x, [x.get(), 22, 78, 50], { duration: 10, ease: 'easeInOut', repeat: Infinity, repeatType: 'loop' });
  };
  const inView = useInView(box, { margin: '80px' });
  // Only animate while on screen: off-screen cards cost nothing, so page scrolling stays smooth.
  useEffect(() => { if (inView && !reduced) auto(); else stop(); return stop; }, [inView]); // eslint-disable-line react-hooks/exhaustive-deps

  const setFromEvent = (e: React.PointerEvent) => {
    const r = box.current!.getBoundingClientRect();
    x.set(Math.min(96, Math.max(4, ((e.clientX - r.left) / r.width) * 100)));
  };
  const resumeLater = () => { idle.current = setTimeout(() => { setMode('auto'); if (!reduced) auto(); }, 3500); };
  const go = (m: 'auto' | 'before' | 'after') => {
    stop(); setMode(m);
    if (m === 'auto') { if (!reduced) auto(); return; }
    animate(x, m === 'before' ? 96 : 4, { duration: 0.6, ease: [0.22, 1, 0.36, 1] });
  };

  return (
    <div className="bg-gradient-to-b from-slate-100 to-indigo-50 p-3">
      <style>{`
        @keyframes baType{0%{width:0}35%,85%{width:150px}100%{width:0}}
        @keyframes baCaret{50%{opacity:0}}
        .ba-type{display:inline-block;overflow:hidden;white-space:nowrap;width:150px;animation:baType 6s steps(28) infinite}.ba-caret{animation:baCaret 1s step-end infinite}
      `}</style>
      <div
        ref={box}
        role="slider" tabIndex={0} aria-label={`Before and after comparison for ${study.title}`} aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(x.get())}
        onKeyDown={(e) => { if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { stop(); setMode('before'); x.set(Math.min(96, Math.max(4, x.get() + (e.key === 'ArrowLeft' ? -6 : 6)))); resumeLater(); } }}
        onPointerDown={(e) => { stop(); setMode('before'); e.currentTarget.setPointerCapture(e.pointerId); setFromEvent(e); }}
        onPointerMove={(e) => { if (e.buttons) setFromEvent(e); }}
        onPointerUp={resumeLater}
        className="relative h-[300px] cursor-ew-resize touch-none select-none overflow-hidden [contain:layout_paint] rounded-xl border border-slate-200 bg-white shadow-md outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
      >
        <DashView study={study} mode="before" />
        <motion.div style={{ clipPath: clip }} className="absolute inset-0 bg-white"><DashView study={study} mode="after" /></motion.div>
        <motion.span style={{ left }} className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-white shadow-[0_0_0_1px_rgba(26,16,83,0.25)]">
          <span className="absolute left-1/2 top-[44%] flex h-8 w-8 -translate-x-1/2 items-center justify-center rounded-full bg-[#1a1053] text-white shadow-xl ring-4 ring-white"><ChevronLeft size={11} className="-mr-0.5" /><ChevronRight size={11} className="-ml-0.5" /></span>
        </motion.span>
      </div>
    </div>
  );
};

const InteractiveSplitCard = ({ study }: { study: CaseStudy }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="w-[360px] sm:w-[380px] shrink-0 bg-white rounded-[2rem] overflow-hidden border border-slate-200/90 shadow-[0_10px_35px_rgba(26,16,83,0.06)] hover:shadow-[0_25px_60px_-15px_rgba(26,16,83,0.12)] hover:border-slate-300 transition-shadow duration-500 flex flex-col group select-none relative h-full snap-start"
    >
      <BeforeAfter study={study} />

      <div className="flex flex-1 flex-col bg-white px-5 pb-4 pt-4">
        <div className="mb-2 flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-200 bg-indigo-50/60 px-2.5 py-0.5 text-[10.5px] font-semibold uppercase tracking-wider text-indigo-700">
            <i className="h-1.5 w-1.5 rounded-full bg-[#e20b27]" />{study.category}
          </span>
          <span className="flex items-center gap-1 text-[11px] text-slate-500"><MapPin size={11} className="text-indigo-500" />{study.location}</span>
        </div>

        <h3 className="mb-1 text-[18px] font-semibold leading-snug !text-[#1a1053]">{study.title}</h3>
        <p className="mb-3 line-clamp-2 text-[12.5px] font-normal leading-relaxed text-slate-500">{study.afterStats.traffic}</p>

        <div className="mt-auto flex items-end justify-between gap-3 border-t border-slate-100 pt-3">
          <div className="flex flex-wrap gap-1.5">
            {study.tags.map((tag, i) => (
              <span key={i} className="inline-flex items-center gap-1.5 rounded-full border border-indigo-100 bg-white px-2.5 py-1 text-[11px] font-medium text-slate-700 [&_svg]:!text-indigo-600">
                {tag.icon}{tag.name}
              </span>
            ))}
          </div>
          <span className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap pb-1 text-[12.5px] font-semibold text-[#1a1053] transition-colors group-hover:text-[#e20b27]">
            View <ArrowRight size={13} className="transition-transform group-hover:translate-x-0.5" />
          </span>
        </div>
      </div>
    </motion.div>
  );
};

export default function PortfolioSection() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);

  const scroll = (direction: 'left' | 'right') => {
    if (!scrollRef.current) return;
    const container = scrollRef.current;
    const scrollAmount = 400;
    const target = direction === 'left'
      ? Math.max(0, container.scrollLeft - scrollAmount)
      : Math.min(container.scrollWidth - container.clientWidth, container.scrollLeft + scrollAmount);

    animate(container.scrollLeft, target, {
      duration: 0.8,
      ease: [0.25, 1, 0.5, 1],
      onUpdate: (val) => {
        container.scrollLeft = val;
      }
    });
  };

  return (
    <section id="portfolio" className="py-20 lg:py-24 bg-[#fafbfe] overflow-hidden relative border-t border-slate-100 scroll-mt-24">

      {/* Animated Subtle Grid Pattern */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-[0.03]" style={{ backgroundImage: 'linear-gradient(#1a1053 1px, transparent 1px), linear-gradient(90deg, #1a1053 1px, transparent 1px)', backgroundSize: '40px 40px' }} />

      <div className="container mx-auto relative z-10">

        <div className="flex flex-col lg:flex-row gap-12 lg:gap-14 items-start">

          {/* Left Column: Strategic Positioning & Trust */}
          <div className="lg:w-[35%] shrink-0 flex flex-col relative z-20">

            {/* Top Eyebrow Tag */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-slate-200/90 shadow-2xs text-xs font-semibold text-[#1a1053] tracking-wide mb-3.5 w-fit">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-600"></span>
              </span>
              <span>Case Studies</span>
            </div>

            {/* Headline */}
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#1a1053] leading-[1.15] tracking-tight mb-3.5">
              Practical Digital Work. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-[#e20b27]">
                Clear Scope.
              </span>
            </h2>

            {/* Subtitle */}
            <p className="text-slate-600 font-light text-base sm:text-lg leading-relaxed mb-8 max-w-md">
              Explore selected projects that show how we approach websites, campaigns, content and digital experiences. Each project explains the business context, work delivered and measurement approach without overstating our contribution.
            </p>

            {/* Primary Action Button & Slider Controls */}
            <div className="flex items-center gap-4 mb-10">
              <Link
                href="/work"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-[#1a1053] hover:bg-[#25186f] text-white rounded-full font-medium text-sm transition-all shadow-[0_8px_20px_rgba(26,16,83,0.18)] hover:-translate-y-0.5"
              >
                <span>View All Case Studies</span>
                <ArrowRight size={15} />
              </Link>

              {/* Slider Navigation Buttons with Silky Animation */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() => scroll('left')}
                  aria-label="Previous case study"
                  className="w-11 h-11 rounded-full bg-white border border-slate-200 flex items-center justify-center text-[#1a1053] hover:bg-blue-50 hover:border-blue-300 transition-all shadow-xs active:scale-95"
                >
                  <ChevronLeft size={19} />
                </button>
                <button
                  onClick={() => scroll('right')}
                  aria-label="Next case study"
                  className="w-11 h-11 rounded-full bg-white border border-slate-200 flex items-center justify-center text-[#1a1053] hover:bg-blue-50 hover:border-blue-300 transition-all shadow-xs active:scale-95"
                >
                  <ChevronRight size={19} />
                </button>
              </div>
            </div>

            {/* Ethical communication note */}
            <div className="p-4 rounded-2xl bg-white/90 backdrop-blur-md border border-slate-200/80 shadow-sm max-w-sm">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 shrink-0">
                  <ShieldCheck size={16} />
                </div>
                <div className="flex flex-col">
                  <span className="text-xs font-semibold text-slate-800">Shown With Permission</span>
                  <span className="text-[11px] font-light text-slate-500 mt-0.5">Client names, logos and results are published only with written permission and supporting evidence.</span>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Interactive Drag-to-Compare Carousel */}
          <div className="lg:w-[65%] w-full relative z-10">

            {/* Interactive Notice Badge */}
            <div className="flex items-center justify-between mb-4 px-1">
              <span className="text-[11px] font-light text-slate-400 flex items-center gap-1.5">
                <Sparkles size={12} className="text-blue-500" /> Selected work, shown with client permission
              </span>
            </div>

            {/* Horizontal Scroll Carousel */}
            <div
              ref={scrollRef}
              className="flex items-stretch gap-6 overflow-x-auto pb-6 pt-2 hide-scrollbar snap-x snap-proximity"
              onScroll={(e) => { const el = e.currentTarget; const step = (el.scrollWidth - el.clientWidth) / Math.max(1, healthcareCaseStudies.length - 1); setCurrent(Math.min(healthcareCaseStudies.length - 1, Math.round(el.scrollLeft / Math.max(step, 1)))); }}
            >
              {healthcareCaseStudies.map((study) => (
                <div key={study.id} className="h-full">
                  <InteractiveSplitCard study={study} />
                </div>
              ))}
            </div>

            {/* Bottom Carousel Footer */}
            <div className="flex justify-between items-center mt-4 px-1">
              <div className="flex items-center gap-1.5">
                {healthcareCaseStudies.map((_, i) => (
                  <button
                    key={i}
                    aria-label={`Go to case study ${i + 1}`}
                    onClick={() => { const el = scrollRef.current; if (!el) return; el.scrollTo({ left: ((el.scrollWidth - el.clientWidth) / Math.max(1, healthcareCaseStudies.length - 1)) * i, behavior: 'smooth' }); }}
                    className={`h-1.5 rounded-full transition-all duration-300 ${i === current ? 'w-8 bg-[#1a1053]' : 'w-2 bg-slate-300 hover:bg-slate-400'}`}
                  />
                ))}
              </div>

              <Link
                href="/work"
                className="text-xs sm:text-sm font-medium text-[#1a1053] hover:text-[#e20b27] flex items-center gap-1.5 transition-colors group"
              >
                <span>Explore More Case Studies</span>
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

          </div>

        </div>

      </div>

      <style dangerouslySetInnerHTML={{
        __html: `
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
      `}} />
    </section>
  );
}
