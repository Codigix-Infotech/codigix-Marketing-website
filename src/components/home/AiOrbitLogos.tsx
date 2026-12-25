"use client";

import React from "react";

const RX = 74, RY = 34, STEPS = 24;
const frames = Array.from({ length: STEPS + 1 }, (_, i) => {
  const a = (i / STEPS) * Math.PI * 2;
  return `${Math.round((i / STEPS) * 100)}% { transform: translate(${(RX * Math.cos(a)).toFixed(1)}px, ${(RY * Math.sin(a)).toFixed(1)}px) scale(${(1 + 0.12 * Math.sin(a)).toFixed(3)}); }`;
}).join("\n");

const LOGOS = [
  {
    name: "ChatGPT",
    svg: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="#1a1053" strokeWidth="1.7" strokeLinejoin="round">
        {[0, 60, 120].map((r) => <rect key={r} x="6.2" y="3" width="11.6" height="18" rx="5.8" transform={`rotate(${r} 12 12)`} />)}
      </svg>
    ),
  },
  {
    name: "Gemini",
    svg: (
      <svg viewBox="0 0 24 24" className="h-5 w-5"><defs><linearGradient id="gmn" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#2563eb" /><stop offset="1" stopColor="#7c3aed" /></linearGradient></defs>
        <path d="M12 1.5C12.6 7.6 16.4 11.4 22.5 12 16.4 12.6 12.6 16.4 12 22.5 11.4 16.4 7.6 12.6 1.5 12 7.6 11.4 11.4 7.6 12 1.5Z" fill="url(#gmn)" />
      </svg>
    ),
  },
  {
    name: "Google AI Overviews",
    svg: (
      <svg viewBox="0 0 24 24" className="h-5 w-5"><text x="12" y="17.5" textAnchor="middle" fontSize="19" fontWeight="700" fontFamily="Arial, sans-serif" fill="#e20b27">G</text></svg>
    ),
  },
];

/** AI Search card visual: the icon with ChatGPT, Gemini and Google AI Overviews marks orbiting it. */
export default function AiOrbitLogos({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative z-10 mb-5 mt-3 flex h-16 w-16 items-center justify-center">
      <style>{`@keyframes aiOrbit {\n${frames}\n}
@media (prefers-reduced-motion: reduce) { .ai-orbit-logo { animation: none !important; } }`}</style>
      <span className="pointer-events-none absolute left-1/2 top-1/2 -z-0 h-[68px] w-[148px] -translate-x-1/2 -translate-y-1/2 rounded-[50%] border border-dashed border-indigo-200" aria-hidden />
      {LOGOS.map((l, i) => (
        <span
          key={l.name}
          title={l.name}
          className="ai-orbit-logo pointer-events-none absolute left-1/2 top-1/2 -ml-[18px] -mt-[18px] grid h-9 w-9 place-items-center rounded-full border border-slate-200 bg-white shadow-md"
          style={{ animation: "aiOrbit 9s linear infinite", animationDelay: `${-(i * 3)}s`, zIndex: 20 }}
        >
          {l.svg}
        </span>
      ))}
      <div className="relative z-10">{children}</div>
    </div>
  );
}
