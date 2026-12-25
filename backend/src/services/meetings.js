import { getSettings } from './settings.js';
import { mailConfigured, sendMail } from './mailer.js';

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const row = (k, v) => (v ? `<tr><td style="padding:4px 14px 4px 0;color:#64748b;vertical-align:top">${esc(k)}</td><td style="padding:4px 0;color:#0f172a">${esc(v)}</td></tr>` : '');

function details(m) {
  return `<table style="border-collapse:collapse;font-size:14px">${row('Name', m.name)}${row('Email', m.email)}${row('Phone', m.phone)}${row('Company', m.company)}${row('Designation', m.designation)}${row('Services', m.services)}${row('Preferred date', m.meeting_date)}${row('Preferred time', m.meeting_time)}${row('Meeting type', m.meeting_mode)}${row('Notes', m.message)}</table>`;
}

/**
 * Best-effort emails for a new meeting request: one to the company's registered address
 * (Settings → Contact email) and a confirmation to the person who booked. Never throws.
 */
export async function notifyMeeting(m) {
  if (!mailConfigured()) return;
  const s = await getSettings(['site', 'contact']).catch(() => ({}));
  const company = s.site?.name || 'Codigix Infotech';
  const registered = s.contact?.email;

  if (registered) {
    await sendMail({
      to: registered,
      replyTo: m.email,
      subject: `New business meeting request: ${m.name}${m.company ? ` (${m.company})` : ''}`,
      html: `<p style="font:15px/1.5 Arial,sans-serif">A new business meeting was requested on the website.</p><div style="font:14px/1.5 Arial,sans-serif">${details(m)}</div><p style="font:13px/1.5 Arial,sans-serif;color:#64748b">You can manage this request in the admin panel under Leads → Meeting Requests.</p>`,
      text: `New business meeting request\n\n${['name', 'email', 'phone', 'company', 'designation', 'services', 'meeting_date', 'meeting_time', 'meeting_mode', 'message'].map((k) => `${k}: ${m[k] || ''}`).join('\n')}`,
    }).catch((err) => console.error('[meetings] admin email failed:', err.message));
  }

  await sendMail({
    to: m.email,
    subject: `We received your meeting request – ${company}`,
    html: `<div style="font:15px/1.6 Arial,sans-serif;color:#0f172a"><p>Hi ${esc(m.name)},</p><p>Thank you for requesting a business meeting with ${esc(company)}. Our team will review your request and confirm the schedule with you shortly.</p><div style="font:14px/1.5 Arial,sans-serif">${details(m)}</div><p>If anything changes, simply reply to this email.</p><p>Regards,<br>${esc(company)}</p></div>`,
    text: `Hi ${m.name},\n\nThank you for requesting a business meeting with ${company}. Our team will confirm the schedule with you shortly.\n\nServices: ${m.services}\nPreferred: ${m.meeting_date} ${m.meeting_time} (${m.meeting_mode})\n\nRegards,\n${company}`,
  }).catch((err) => console.error('[meetings] confirmation email failed:', err.message));
}
