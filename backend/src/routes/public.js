import path from 'node:path';
import fs from 'node:fs/promises';
import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import env from '../config/env.js';
import { one, query } from '../config/db.js';
import { resumeUpload } from '../middleware/upload.js';
import { normalizeRow } from '../services/crud.js';
import { getSettings, PUBLIC_KEYS } from '../services/settings.js';
import { buildRecord } from '../utils/fields.js';
import { badRequest, notFound } from '../utils/httpError.js';
import { publicBlogsRouter } from './blogs.js';
import { mailConfigured } from '../services/mailer.js';
import { newToken, sendWelcome } from '../services/newsletter.js';
import { notifyMeeting } from '../services/meetings.js';

const router = Router();

// Form endpoints are the only public writes: keep them throttled.
const formLimiter = rateLimit({
  windowMs: 10 * 60 * 1000,
  limit: 8,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: { error: 'Too many submissions. Please try again in a few minutes.' },
});

/** Hidden "website" field: humans leave it empty, naive bots fill it. */
function isBot(body) {
  return Boolean(body?.website_url || body?.company_website);
}

router.get('/settings', async (_req, res) => {
  res.json({ data: await getSettings(PUBLIC_KEYS) });
});

router.get('/dashboard', async (_req, res) => {
  const { hero_dashboard: data } = await getSettings(['hero_dashboard']);
  res.json({ data: data || {} });
});

router.get('/clients', async (req, res) => {
  const rows = await query(
    `SELECT id, name, location, logo, website, map_url, industry, is_healthcare, show_on_map, map_x, map_y
     FROM clients WHERE is_active = 1 ${req.query.map === '1' ? 'AND show_on_map = 1' : ''}
     ORDER BY sort_order ASC, id ASC`
  );
  res.json({
    data: rows.map((r) => ({
      ...normalizeRow(r, { boolColumns: ['is_healthcare', 'show_on_map'] }),
      map_x: r.map_x == null ? null : Number(r.map_x),
      map_y: r.map_y == null ? null : Number(r.map_y),
    })),
  });
});

router.get('/videos', async (_req, res) => {
  const rows = await query(
    'SELECT id, youtube_id, instagram_id, category, title, subtitle, description, duration, thumbnail FROM videos WHERE is_active = 1 ORDER BY sort_order ASC, id ASC'
  );
  res.json({ data: rows });
});

router.get('/testimonials', async (_req, res) => {
  const rows = await query(
    'SELECT id, name, role, company, content, avatar, rating FROM testimonials WHERE is_active = 1 ORDER BY sort_order ASC, id DESC'
  );
  res.json({ data: rows });
});

router.get('/faqs', async (req, res) => {
  const page = String(req.query.page || 'home');
  const rows = await query(
    'SELECT id, question, answer FROM faqs WHERE is_active = 1 AND page = ? ORDER BY sort_order ASC, id ASC',
    [page]
  );
  res.json({ data: rows });
});

/* ---------------- Careers ---------------- */
const JOB_JSON = ['responsibilities', 'requirements', 'benefits'];

router.get('/jobs', async (_req, res) => {
  const rows = await query(
    `SELECT id, title, slug, department, location, employment_type, work_mode, experience, salary_range,
       openings, summary, deadline, created_at, updated_at
     FROM jobs WHERE status = 'open' AND (deadline IS NULL OR deadline >= UTC_DATE())
     ORDER BY sort_order ASC, created_at DESC`
  );
  res.json({ data: rows });
});

router.get('/jobs/:slug', async (req, res) => {
  const row = await one("SELECT * FROM jobs WHERE slug = ? AND status <> 'draft'", [req.params.slug]);
  if (!row) throw notFound('Job not found');
  res.json({ data: normalizeRow(row, { jsonColumns: JOB_JSON }) });
});

router.post('/jobs/apply', formLimiter, resumeUpload.single('resume'), async (req, res) => {
  const cleanup = () => (req.file ? fs.rm(req.file.path, { force: true }) : Promise.resolve());
  try {
    if (isBot(req.body)) {
      await cleanup();
      return res.status(201).json({ ok: true });
    }
    const record = buildRecord(
      {
        job_id: { type: 'int' },
        name: { type: 'string', required: true, max: 160, label: 'Full name' },
        email: { type: 'email', required: true, label: 'Email' },
        phone: { type: 'string', max: 40 },
        experience: { type: 'string', max: 80 },
        current_company: { type: 'string', max: 160 },
        portfolio_url: { type: 'url', label: 'Portfolio URL' },
        linkedin_url: { type: 'url', label: 'LinkedIn URL' },
        cover_letter: { type: 'text', max: 5000 },
      },
      req.body
    );
    if (record.job_id) {
      const job = await one("SELECT id, title FROM jobs WHERE id = ? AND status = 'open'", [record.job_id]);
      if (!job) throw badRequest('This position is no longer accepting applications');
      record.job_title = job.title;
    } else {
      record.job_title = 'General application';
    }
    if (!req.file) throw badRequest('Please attach your resume (PDF, DOC or DOCX)');
    record.resume_path = path.relative(env.privateUploadDir, req.file.path).split(path.sep).join('/');
    record.resume_original_name = req.file.originalname.slice(0, 255);
    await query('INSERT INTO job_applications SET ?', [record]);
    res.status(201).json({ ok: true, message: 'Thank you! Your application has been received.' });
  } catch (err) {
    await cleanup();
    throw err;
  }
});

/* ---------------- Contact & newsletter ---------------- */
router.post('/contact', formLimiter, async (req, res) => {
  if (isBot(req.body)) return res.status(201).json({ ok: true });
  const record = buildRecord(
    {
      first_name: { type: 'string', required: true, max: 120, label: 'First name' },
      last_name: { type: 'string', max: 120 },
      email: { type: 'email', required: true, label: 'Email' },
      phone: { type: 'string', max: 40 },
      company: { type: 'string', max: 160 },
      service: { type: 'string', max: 160 },
      message: { type: 'text', required: true, max: 5000, label: 'Message' },
      source_page: { type: 'string', max: 255 },
    },
    req.body
  );
  if (record.message.trim().length < 5) throw badRequest('Please write a slightly longer message');
  record.ip = req.ip?.slice(0, 64) || null;
  record.user_agent = String(req.headers['user-agent'] || '').slice(0, 500);
  await query('INSERT INTO contact_messages SET ?', [record]);
  res.status(201).json({ ok: true, message: "Thanks! We've received your message and will get back to you within one business day." });
});

router.post('/meetings', formLimiter, async (req, res) => {
  if (isBot(req.body)) return res.status(201).json({ ok: true });
  const record = buildRecord(
    {
      name: { type: 'string', required: true, max: 160, label: 'Name' },
      email: { type: 'email', required: true, label: 'Email' },
      phone: { type: 'string', required: true, max: 40, label: 'Phone' },
      company: { type: 'string', max: 160 },
      designation: { type: 'string', max: 120 },
      meeting_date: { type: 'string', required: true, max: 10, label: 'Preferred date' },
      meeting_time: { type: 'string', required: true, max: 40, label: 'Preferred time' },
      meeting_mode: { type: 'string', max: 40 },
      message: { type: 'text', max: 3000 },
      source_page: { type: 'string', max: 255 },
    },
    req.body
  );
  const services = (Array.isArray(req.body?.services) ? req.body.services : [])
    .map((x) => String(x).trim().slice(0, 120))
    .filter(Boolean)
    .slice(0, 12);
  if (!services.length) throw badRequest('Please select at least one service');
  if (!/^\d{4}-\d{2}-\d{2}$/.test(record.meeting_date)) throw badRequest('Please choose a valid date');
  const today = new Date().toISOString().slice(0, 10);
  if (record.meeting_date < today) throw badRequest('Please choose a date that is today or later');
  record.services = services.join(', ');
  record.meeting_mode = record.meeting_mode || 'Online (Google Meet)';
  record.ip = req.ip?.slice(0, 64) || null;
  await query('INSERT INTO meeting_requests SET ?', [record]);
  notifyMeeting(record).catch((err) => console.error('[meetings] notify failed:', err.message));
  res.status(201).json({ ok: true, message: "Thank you! Your meeting request has been received. We'll confirm the schedule by email shortly." });
});

router.post('/newsletter', formLimiter, async (req, res) => {
  if (isBot(req.body)) return res.status(201).json({ ok: true });
  const { email, source, name } = buildRecord(
    { email: { type: 'email', required: true, label: 'Email' }, name: { type: 'string', max: 120 }, source: { type: 'string', max: 120 } },
    req.body
  );
  const existing = await one('SELECT id, status FROM subscribers WHERE email = ?', [email]);
  if (!existing) {
    await query('INSERT INTO subscribers (email, name, source, unsubscribe_token) VALUES (?, ?, ?, ?)', [email, name || null, source || 'footer', newToken()]);
  } else if (existing.status !== 'subscribed') {
    await query("UPDATE subscribers SET status = 'subscribed' WHERE id = ?", [existing.id]);
  }
  // Welcome email is best-effort: a mail problem must never break the sign-up itself.
  if (mailConfigured() && (!existing || existing.status !== 'subscribed')) {
    sendWelcome(email).catch((err) => console.error('[newsletter] welcome email failed:', err.message));
  }
  res.status(201).json({ ok: true, message: "You're subscribed! Watch your inbox for our next update." });
});

// RFC 8058 one-click unsubscribe, called directly by Gmail/Yahoo when someone clicks "Unsubscribe" in their inbox.
const oneClickLimiter = rateLimit({ windowMs: 10 * 60 * 1000, limit: 300, standardHeaders: 'draft-7', legacyHeaders: false });
router.post('/newsletter/unsubscribe/:token', oneClickLimiter, async (req, res) => {
  const token = String(req.params.token || '');
  if (/^[a-f0-9]{20,64}$/.test(token)) {
    await query("UPDATE subscribers SET status = 'unsubscribed' WHERE unsubscribe_token = ?", [token]);
  }
  res.status(200).json({ ok: true });
});

router.post('/newsletter/unsubscribe', formLimiter, async (req, res) => {
  const token = String(req.body?.token || '');
  if (!/^[a-f0-9]{20,64}$/.test(token)) throw badRequest('This unsubscribe link is not valid.');
  const sub = await one('SELECT id FROM subscribers WHERE unsubscribe_token = ?', [token]);
  if (!sub) throw badRequest('This unsubscribe link is not valid or has already been used.');
  await query("UPDATE subscribers SET status = 'unsubscribed' WHERE id = ?", [sub.id]);
  res.json({ ok: true, message: 'You have been unsubscribed and will no longer receive our newsletter.' });
});

router.use('/blogs', publicBlogsRouter);

export default router;
