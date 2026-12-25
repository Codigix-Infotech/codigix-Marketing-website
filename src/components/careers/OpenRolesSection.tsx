"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Clock,
  MapPin,
  Users,
  Search,
  Sparkles,
  Zap,
} from 'lucide-react';
import type { JobSummary } from '@/lib/types';

interface OpenRolesSectionProps {
  jobs: JobSummary[];
}

const defaultRoles: JobSummary[] = [];

const roleSkills: Record<string, string[]> = {};

export default function OpenRolesSection({ jobs }: OpenRolesSectionProps) {
  const rawJobs = jobs.length > 0 ? jobs : defaultRoles;
  // The same vacancy can be entered twice in the CMS; show each role once.
  const seen = new Set<string>();
  const mergedJobs = rawJobs.filter((j) => {
    const key = `${j.title}|${j.department}|${j.location}`.toLowerCase();
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });

  const [selectedDept, setSelectedDept] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const departments = ['all', ...Array.from(new Set(mergedJobs.map((j) => j.department).filter(Boolean)))];

  const filteredJobs = mergedJobs.filter((job) => {
    const matchesDept = selectedDept === 'all' || job.department === selectedDept;
    const matchesSearch =
      !searchQuery ||
      job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (job.summary && job.summary.toLowerCase().includes(searchQuery.toLowerCase())) ||
      (job.department && job.department.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesDept && matchesSearch;
  });

  return (
    <section id="open-roles" className="py-12 lg:py-16 bg-slate-50/80 border-b border-slate-200/70 relative">
      <div className="container mx-auto max-w-6xl px-4 sm:px-6">
        {/* Compact Header & Search Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="w-2 h-2 rounded-full bg-[#e20b27] animate-pulse" />
              <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-[#1a1053] tracking-tight">
                Current Openings ({filteredJobs.length})
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-slate-700">
              Verified, currently open positions
            </p>
          </div>

          {/* Quick Search */}
          <div className="relative w-full sm:w-64 shrink-0">
            <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
            <input aria-label="Search by role or skill…"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by role or skill…"
              className="w-full bg-white border border-slate-200 rounded-full pl-9 pr-3.5 py-2 text-xs sm:text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#1a1053]/15 focus:border-[#1a1053] shadow-sm transition-all"
            />
          </div>
        </div>

        {/* Compact Department Filter Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto hide-scrollbar pb-2 mb-6">
          {departments.map((dept) => {
            const isSelected = selectedDept === dept;
            const label = dept === 'all' ? 'All Roles' : dept;
            return (
              <button
                key={dept}
                onClick={() => setSelectedDept(dept as string)}
                className={`shrink-0 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all border ${isSelected
                  ? 'bg-[#1a1053] text-white border-[#1a1053] shadow-sm'
                  : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                  }`}
              >
                {label}
              </button>
            );
          })}
        </div>

        {/* Job listings: one scannable row per role */}
        {filteredJobs.length > 0 ? (
          <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-sm divide-y divide-slate-100">
            {filteredJobs.map((job) => (
              <Link
                key={job.id}
                href={`/careers/${job.slug}`}
                className="group relative flex flex-col gap-4 px-5 py-5 transition-colors hover:bg-indigo-50/40 sm:flex-row sm:items-center sm:gap-6 sm:px-7"
              >
                <span className="absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-blue-600 via-indigo-600 to-[#e20b27] opacity-0 transition-opacity group-hover:opacity-100" />

                <div className="min-w-0 flex-1">
                  <div className="mb-1.5 flex flex-wrap items-center gap-2">
                    {job.department && (
                      <span className="rounded-full border border-indigo-100 bg-indigo-50 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#1a1053]">
                        {job.department}
                      </span>
                    )}
                    {job.work_mode && (
                      <span className="rounded-full border border-emerald-200/70 bg-emerald-50 px-2.5 py-0.5 text-[10px] font-semibold text-emerald-700">
                        {job.work_mode}
                      </span>
                    )}
                  </div>
                  <h3 className="mb-1 text-lg font-bold leading-snug text-[#1a1053] transition-colors group-hover:text-[#e20b27]">
                    {job.title}
                  </h3>
                  {job.summary && <p className="mb-2.5 line-clamp-1 text-sm text-slate-700">{job.summary}</p>}
                  <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-xs font-medium text-slate-600">
                    {job.location && (
                      <span className="inline-flex items-center gap-1.5"><MapPin size={13} className="text-slate-400" />{job.location.split(',')[0]}</span>
                    )}
                    {job.experience && (
                      <span className="inline-flex items-center gap-1.5"><Briefcase size={13} className="text-slate-400" />{job.experience}</span>
                    )}
                    {job.openings > 1 && (
                      <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-700"><Users size={13} />{job.openings} openings</span>
                    )}
                  </div>
                </div>

                <div className="flex shrink-0 items-center justify-between gap-4 sm:flex-col sm:items-end sm:gap-2">
                  {job.salary_range && (
                    <span className="rounded-full border border-rose-100 bg-rose-50 px-3 py-1 text-[11px] font-semibold text-[#e20b27]">
                      {job.salary_range}
                    </span>
                  )}
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1a1053] px-5 py-2 text-sm font-bold text-white transition-all group-hover:bg-[#e20b27]">
                    Apply <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="text-center bg-white rounded-2xl p-8 border border-slate-200">
            <p className="text-slate-600 text-sm font-semibold mb-3">{mergedJobs.length === 0 ? 'No verified vacancies are listed right now. Send us your profile below.' : 'No positions match your filter criteria.'}</p>
            <button
              onClick={() => {
                setSelectedDept('all');
                setSearchQuery('');
              }}
              className="px-4 py-1.5 rounded-full bg-[#1a1053] text-white text-xs font-bold uppercase tracking-wider"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
