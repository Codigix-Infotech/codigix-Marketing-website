"use client";

import React, { useEffect, useRef } from 'react';
import { motion, useInView, animate } from 'framer-motion';
import {
  Building2, Stethoscope, Ear, Smile, Sparkles, Brain,
  Activity, Eye, Pill, HeartPulse, Leaf, Syringe,
  ChevronRight, Users, Shield, Link2, Heart, Baby, Microscope,
  Scale, Tractor, Utensils, Star, PhoneCall, Plus
} from 'lucide-react';
import HealthcareServices from "@/components/home/HealthcareServices";
import Link from 'next/link';

function AnimatedCounter({ to }: { to: number }) {
  const nodeRef = useRef<HTMLSpanElement>(null);
  const isInView = useInView(nodeRef, { once: true, margin: "-50px" });

  useEffect(() => {
    if (!isInView || !nodeRef.current) return;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      nodeRef.current.textContent = `${to}+`;
      return;
    }

    const controls = animate(0, to, {
      duration: 2,
      ease: "easeOut",
      onUpdate(value) {
        if (nodeRef.current) {
          nodeRef.current.textContent = Math.round(value).toString() + "+";
        }
      }
    });
    return () => controls.stop();
  }, [isInView, to]);

  return <span ref={nodeRef}>0+</span>;
}

export default function IndustriesSection() {
  const specialities = [
    { name: "Retail & E-commerce", Icon: Sparkles, color: "text-orange-500", bg: "bg-orange-50" },
    { name: "Education & Training", Icon: Brain, color: "text-blue-500", bg: "bg-blue-50" },
    { name: "Real Estate & Infrastructure", Icon: Building2, color: "text-emerald-500", bg: "bg-emerald-50" },
    { name: "Hospitality, Catering & Events", Icon: Utensils, color: "text-orange-500", bg: "bg-orange-50" },
    { name: "Professional Services", Icon: Scale, color: "text-purple-500", bg: "bg-purple-50" },
    { name: "Manufacturing, B2B & Technology", Icon: Activity, color: "text-blue-500", bg: "bg-blue-50" },
    { name: "Agro, Tourism & Lifestyle", Icon: Leaf, color: "text-emerald-500", bg: "bg-emerald-50" },
  ];

  const otherIndustries = [
    { name: "More Industries", Icon: Plus, color: "text-primary-accent", bg: "bg-slate-50", border: "border-slate-200" },
  ];

  const cssStyles = `
    .stroke-draw path, .stroke-draw circle, .stroke-draw rect, .stroke-draw polyline, .stroke-draw line {
      stroke-dasharray: 1000;
      stroke-dashoffset: 1000;
      animation: draw 2s cubic-bezier(0.4, 0, 0.2, 1) forwards;
    }
    @media (prefers-reduced-motion) {
      .stroke-draw path, .stroke-draw circle, .stroke-draw rect, .stroke-draw polyline, .stroke-draw line {
        animation: none;
        stroke-dashoffset: 0;
      }
    }
    @keyframes draw {
      100% { stroke-dashoffset: 0; }
    }
    @keyframes spin-slow {
      from { transform: rotate(0deg); }
      to { transform: rotate(360deg); }
    }
    @keyframes marquee {
      0% { transform: translateX(0%); }
      100% { transform: translateX(-50%); }
    }
    .animate-marquee {
      animation: marquee 35s linear infinite;
    }
    .animate-marquee:hover {
      animation-play-state: paused;
    }
  `;

  return (
    <div className="py-24 relative z-10">
      <style dangerouslySetInnerHTML={{ __html: cssStyles }} />

      <div className="container mx-auto px-4 lg:px-8 ">

        {/* Unified Header Section focusing on Healthcare Specialities */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-16 gap-10">

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={{
              hidden: { opacity: 0 },
              visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
            }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-slate-200/90 shadow-2xs mb-3.5">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-600"></span>
              </span>
              <span className="text-xs font-semibold text-[#1a1053] tracking-wide">
                Industries · Digital Solutions
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#1a1053] tracking-tight leading-[1.15] mb-4">
              Digital Solutions for <br className="hidden md:block" />
              Different <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-[#e20b27]">Business Needs.</span>
            </h2>

            <p className="text-slate-600 font-light text-base sm:text-lg leading-relaxed max-w-lg">
              We work with businesses across sectors. The strategy, content and technology mix is adapted to each organisation's audience, operating model and regulatory environment.
            </p>
          </motion.div>

          {/* Digital Growth Hub Showcase */}
          <motion.div
            initial={{ opacity: 0, transform: "translate(20px, 0px)" }}
            whileInView={{ opacity: 1, transform: "translate(0px, 0px)" }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="w-full lg:w-[480px] shrink-0"
          >
            <div className="relative rounded-3xl bg-white/95 backdrop-blur-xl p-6 border border-slate-200/80 shadow-[0_20px_45px_rgba(26,16,83,0.05)] overflow-hidden">
              {/* Radiant Ambient Glow */}
              <div className="absolute -top-16 -right-16 w-44 h-44 bg-[#e20b27]/10 rounded-full blur-3xl pointer-events-none" />
              <div className="absolute -bottom-16 -left-16 w-44 h-44 bg-[#1a1053]/10 rounded-full blur-3xl pointer-events-none" />

              {/* Top Row: Building Icon + Status Tag */}
              <div className="flex items-center justify-between mb-5 relative z-10">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-[#1a1053] to-[#382f7c] flex items-center justify-center text-white shadow-sm">
                    <Building2 size={22} className="text-white" />
                  </div>
                  <div>
                    <h3 className="text-[15px] font-semibold text-[#1a1053] leading-tight">Digital Growth Hub</h3>
                    <p className="text-xs text-slate-400 font-light">Marketing + Technology</p>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50/80 border border-emerald-200/60 text-emerald-700 text-[11px] font-medium">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
                  <span>Business-first</span>
                </div>
              </div>

              {/* Central Key Highlight / Impact Bar */}
              <div className="p-4 rounded-2xl bg-gradient-to-br from-[#f8fafe] to-[#eef2f9] border border-slate-200/50 mb-5 relative z-10">
                <div className="flex items-center justify-between">
                  <div className="flex flex-col">
                    <span className="text-2xl font-semibold text-[#1a1053] tracking-tight">Strategy</span>
                    <span className="text-[10px] font-light text-slate-500 uppercase tracking-wider">Business-first</span>
                  </div>
                  <div className="h-7 w-[1px] bg-slate-200" />
                  <div className="flex flex-col">
                    <span className="text-2xl font-semibold text-[#e20b27] tracking-tight">Creative</span>
                    <span className="text-[10px] font-light text-slate-500 uppercase tracking-wider">Clear communication</span>
                  </div>
                  <div className="h-7 w-[1px] bg-slate-200" />
                  <div className="flex flex-col">
                    <span className="text-2xl font-semibold text-emerald-600 tracking-tight">Technology</span>
                    <span className="text-[10px] font-light text-slate-500 uppercase tracking-wider">Built for you</span>
                  </div>
                </div>
              </div>

              {/* Managed Specialties Floating Tag Cloud */}
              <div className="flex flex-wrap items-center gap-2 relative z-10">
                <span className="px-3 py-1 rounded-xl bg-blue-50/80 text-blue-700 border border-blue-100/80 text-xs font-light flex items-center gap-1.5">
                  <Building2 size={13} className="text-blue-500" /> Retail & E-commerce
                </span>
                <span className="px-3 py-1 rounded-xl bg-purple-50/80 text-purple-700 border border-purple-100/80 text-xs font-light flex items-center gap-1.5">
                  <Smile size={13} className="text-purple-500" /> Education & Training
                </span>
                <span className="px-3 py-1 rounded-xl bg-rose-50/80 text-[#e20b27] border border-rose-100/80 text-xs font-light flex items-center gap-1.5">
                  <Baby size={13} className="text-[#e20b27]" /> Real Estate
                </span>
                <span className="px-3 py-1 rounded-xl bg-emerald-50/80 text-emerald-700 border border-emerald-100/80 text-xs font-light flex items-center gap-1.5">
                  <HeartPulse size={13} className="text-emerald-500" /> Professional Services
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        <HealthcareServices />

        {/* Primary Healthcare Specialities Strip */}
        <div className="mb-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-r from-[#1a1053] to-[#382f7c] text-white text-[11px] font-medium uppercase tracking-wider py-1 px-3.5 rounded-full flex items-center gap-1.5 shadow-sm">
              <Star size={11} className="text-amber-400 fill-amber-400" /> Industries
            </div>
            <h3 className="text-xl font-semibold text-[#1a1053]">Industries We Serve in Pune and Pimpri-Chinchwad</h3>
          </div>
          <span className="text-xs font-light text-slate-400 hidden sm:inline-block">
            Strategy adapted to each sector
          </span>
        </div>

        {/* Continuous Marquee for Healthcare Specialities */}
        <div className="relative w-full overflow-hidden mb-16 group/marquee" style={{ maskImage: 'linear-gradient(to right, transparent, black 2%, black 98%, transparent)', WebkitMaskImage: 'linear-gradient(to right, transparent, black 2%, black 98%, transparent)' }}>
          <div className="flex w-max animate-marquee gap-4 py-2">
            {[...specialities, ...specialities].map((spec, idx) => (
              <div
                key={idx}
                className={`w-[180px] lg:w-[200px] shrink-0 bg-white rounded-2xl p-5 border border-slate-100 shadow-[0_4px_20px_rgba(0,0,0,0.02)] hover:shadow-[0_8px_30px_rgba(0,0,0,0.08)] hover:-translate-y-1 hover:border-blue-300 transition-all duration-300 group/card cursor-pointer flex flex-col justify-between min-h-[140px]`}
              >
                <div className="flex justify-between items-start mb-4">
                  <div className={`w-14 h-14 rounded-full ${spec.bg} ${spec.color} flex items-center justify-center transition-transform duration-300 group-hover/card:scale-110`}>
                    <spec.Icon size={24} strokeWidth={1.25} className="transition-all duration-300 group-hover/card:fill-current" />
                  </div>
                  <div className="w-6 h-6 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 group-hover/card:bg-[#1a1053] group-hover/card:text-white transition-colors duration-300">
                    <ChevronRight size={14} className="transition-transform duration-300 group-hover/card:translate-x-0.5" />
                  </div>
                </div>
                <h3 className="font-medium text-[13px] text-[#1a1053] leading-tight pr-2 group-hover/card:text-blue-600 transition-colors duration-300">
                  {spec.name}
                </h3>
              </div>
            ))}
          </div>
        </div>

        {/* Cross-industry CTA band */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5 }}
          className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#1a1053] via-[#26186b] to-[#382f7c] px-6 py-9 sm:px-10 sm:py-10 shadow-[0_8px_30px_rgba(26,16,83,0.25)]"
        >
          <div className="absolute -top-16 -right-10 w-64 h-64 rounded-full bg-[#e20b27]/15 blur-3xl pointer-events-none" />
          <div className="absolute -bottom-20 -left-10 w-64 h-64 rounded-full bg-blue-500/20 blur-3xl pointer-events-none" />
          <div className="relative flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
            <div className="flex items-start gap-5 max-w-2xl">
              <div className="w-12 h-12 rounded-full bg-white/15 backdrop-blur-sm flex items-center justify-center shrink-0">
                <Users size={20} className="text-white" />
              </div>
              <div>
                <div className="inline-block bg-white/10 text-white/80 text-[11px] font-medium uppercase tracking-wider py-1 px-3 rounded-full border border-white/15 mb-3">
                  Cross-Industry Work
                </div>
                <h3 className="text-2xl font-semibold text-white leading-tight">Digital Marketing and Technology for Businesses in Pimpri-Chinchwad</h3>
                <p className="mt-2 text-sm font-light text-slate-300 leading-relaxed">
                  Have a specialised business? Tell us about your audience and objectives and we will suggest a suitable mix of services.
                </p>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 shrink-0">
              <Link href="/contact-us" className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-bold text-[#1a1053] hover:bg-indigo-50 transition-colors">
                <PhoneCall size={16} className="text-[#e20b27]" /> Let&apos;s Talk
              </Link>
              <Link href="/industries" className="group inline-flex items-center justify-center gap-2 rounded-full border border-white/30 px-7 py-3.5 text-sm font-semibold text-white hover:bg-white/10 transition-colors">
                Explore All Industries
                <ChevronRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </motion.div>
      </div >
    </div >
  );
}
