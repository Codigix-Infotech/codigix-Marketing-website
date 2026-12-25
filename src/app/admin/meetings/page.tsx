'use client';

import { CalendarCheck, Mail, Phone, Reply } from 'lucide-react';
import ResourceManager from '@/components/admin/ResourceManager';
import { formatDateTime, StatusBadge, timeAgo } from '@/components/admin/ui';

const STATUSES = [
  { value: 'new', label: 'New' },
  { value: 'confirmed', label: 'Confirmed' },
  { value: 'completed', label: 'Completed' },
  { value: 'cancelled', label: 'Cancelled' },
];

export default function MeetingsPage() {
  return (
    <ResourceManager
      config={{
        endpoint: '/admin/meetings',
        title: 'Meeting Requests',
        singular: 'Meeting request',
        description: 'Business meetings booked from the website “Book a Business Meeting” form.',
        emptyIcon: <CalendarCheck size={20} />,
        canCreate: false,
        exportable: true,
        searchPlaceholder: 'Search name, email, company, service…',
        filters: [{ name: 'status', label: 'Status', options: STATUSES }],
        highlightRow: (r) => r.status === 'new',
        columns: [
          {
            key: 'name',
            label: 'Requested by',
            render: (r) => (
              <span>
                <span className={`block text-slate-800 ${r.status === 'new' ? 'font-bold' : 'font-medium'}`}>{r.name}</span>
                <span className="block text-xs text-slate-500">{[r.company, r.email].filter(Boolean).join(' · ')}</span>
              </span>
            ),
          },
          { key: 'meeting_date', label: 'Meeting', render: (r) => <span className="whitespace-nowrap text-slate-700">{String(r.meeting_date).slice(0, 10)} · {r.meeting_time}</span> },
          { key: 'services', label: 'Services', render: (r) => <span className="line-clamp-2 max-w-xs text-slate-500">{r.services}</span> },
          { key: 'status', label: 'Status', render: (r) => <StatusBadge status={r.status} /> },
          { key: 'created_at', label: 'Received', render: (r) => <span className="text-xs text-slate-500 whitespace-nowrap">{timeAgo(r.created_at)}</span> },
        ],
        renderDetail: (r) => (
          <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-5 space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-lg font-semibold text-slate-900">{r.name}</p>
                <p className="text-sm text-slate-500">{[r.designation, r.company].filter(Boolean).join(' · ') || 'Website visitor'}</p>
                <p className="text-xs text-slate-400 mt-1">{formatDateTime(r.created_at)}{r.source_page ? ` · from ${r.source_page}` : ''}</p>
              </div>
              <StatusBadge status={r.status} />
            </div>
            <dl className="grid gap-3 sm:grid-cols-2 text-sm">
              <div className="rounded-lg border border-slate-200 bg-white p-3"><dt className="text-xs text-slate-400">Preferred slot</dt><dd className="font-medium text-slate-800">{String(r.meeting_date).slice(0, 10)} · {r.meeting_time}</dd></div>
              <div className="rounded-lg border border-slate-200 bg-white p-3"><dt className="text-xs text-slate-400">Meeting type</dt><dd className="font-medium text-slate-800">{r.meeting_mode}</dd></div>
              <div className="rounded-lg border border-slate-200 bg-white p-3 sm:col-span-2"><dt className="text-xs text-slate-400">Services to discuss</dt><dd className="font-medium text-slate-800">{r.services}</dd></div>
            </dl>
            {r.message && <p className="text-sm text-slate-700 whitespace-pre-line bg-white rounded-lg border border-slate-200 p-4 leading-relaxed">{r.message}</p>}
            <div className="flex flex-wrap gap-2">
              <a href={`mailto:${r.email}?subject=${encodeURIComponent('Your meeting with Codigix Infotech')}`} className="inline-flex items-center gap-2 h-9 px-3.5 rounded-lg bg-[#1a1053] text-white text-sm font-semibold hover:bg-[#2b1f7a]"><Reply size={15} /> Reply by email</a>
              <a href={`mailto:${r.email}`} className="inline-flex items-center gap-2 h-9 px-3 rounded-lg border border-slate-200 bg-white text-sm text-slate-700"><Mail size={14} />{r.email}</a>
              {r.phone && <a href={`tel:${r.phone}`} className="inline-flex items-center gap-2 h-9 px-3 rounded-lg border border-slate-200 bg-white text-sm text-slate-700"><Phone size={14} />{r.phone}</a>}
            </div>
          </div>
        ),
        fields: [
          { name: 'status', label: 'Status', type: 'select', options: STATUSES },
          { name: 'notes', label: 'Internal notes', type: 'textarea', hint: 'Confirmed time, meeting link, follow-up notes.' },
        ],
      }}
    />
  );
}
