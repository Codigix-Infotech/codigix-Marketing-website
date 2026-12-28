"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Stethoscope, Building2, Smile, Heart, Ear, Sparkles, Brain, HeartPulse, Activity, Eye, Pill, Leaf, Baby, Syringe, ChevronRight, ArrowRight,
} from "lucide-react";

const SPECIALITIES = [
  { name: "Hospitals", Icon: Building2 },
  { name: "Clinics", Icon: Stethoscope },
  { name: "Dentists", Icon: Smile },
  { name: "Gynaecologists", Icon: Heart },
  { name: "IVF & Fertility", Icon: Baby },
  { name: "ENT Specialists", Icon: Ear },
  { name: "Dermatologists", Icon: Sparkles },
  { name: "Neurologists", Icon: Brain },
  { name: "Cardiologists", Icon: HeartPulse },
  { name: "Oncologists", Icon: Activity },
  { name: "Ophthalmologists", Icon: Eye },
  { name: "Gastroenterologists", Icon: Pill },
  { name: "Ayurveda", Icon: Leaf },
  { name: "Surgeons", Icon: Syringe },
];

/** Dedicated healthcare specialities strip, shown just above the Services section. */
export default function HealthcareServices() {
  return (
    <div id="healthcare" className="mb-12">
      <div>
        <motion.div
          initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.45 }}
          className="mb-5 flex flex-wrap items-center justify-between gap-3"
        >
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#1a1053] to-[#382f7c] px-3.5 py-1 text-[11px] font-medium uppercase tracking-wider text-white shadow-sm">
              <Stethoscope size={11} /> Healthcare
            </div>
            <h3 className="text-xl font-semibold text-[#1a1053]">Healthcare Specialities We Serve in Pimpri-Chinchwad</h3>
          </div>
          <Link href="/contact-us" className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#1a1053] transition hover:text-[#e20b27]">
            Compliance-reviewed healthcare work <ArrowRight size={14} />
          </Link>
        </motion.div>

        <div
          className="group/marquee relative w-full overflow-hidden"
          style={{ maskImage: "linear-gradient(to right, transparent, black 2%, black 98%, transparent)", WebkitMaskImage: "linear-gradient(to right, transparent, black 2%, black 98%, transparent)" }}
        >
          <div className="flex w-max animate-marquee gap-4 py-2 group-hover/marquee:[animation-play-state:paused]">
            {[...SPECIALITIES, ...SPECIALITIES].map(({ name, Icon }, i) => (
              <div key={i} className="group/card w-[180px] shrink-0 rounded-2xl border border-slate-100 bg-white p-5 shadow-[0_4px_20px_rgba(0,0,0,0.02)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_8px_30px_rgba(0,0,0,0.08)] lg:w-[200px]">
                <div className="mb-4 flex items-start justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-indigo-50 text-indigo-700 transition-transform duration-300 group-hover/card:scale-110">
                    <Icon size={24} strokeWidth={1.25} />
                  </div>
                  <div className="flex h-6 w-6 items-center justify-center rounded-full bg-slate-50 text-slate-400 transition-colors duration-300 group-hover/card:bg-[#1a1053] group-hover/card:text-white"><ChevronRight size={14} /></div>
                </div>
                <h4 className="pr-2 text-[13px] font-medium leading-tight text-[#1a1053]">{name}</h4>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
