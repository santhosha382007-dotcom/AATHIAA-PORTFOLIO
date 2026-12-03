import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import nodemailer from 'nodemailer';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load .env locally if present (Node 20.12+)
const ENV_FILE = path.join(__dirname, '.env');
if (fs.existsSync(ENV_FILE) && typeof process.loadEnvFile === 'function') {
  try {
    process.loadEnvFile(ENV_FILE);
  } catch (err) {
    console.warn('[AATHIAA] Could not parse .env:', err.message);
  }
}

const isDev = process.argv.includes('--dev') || process.env.NODE_ENV === 'development';
const PORT = Number(process.env.PORT || 3000);
const DATA_DIR = path.join(__dirname, 'data');
const INQUIRIES_FILE = path.join(DATA_DIR, 'inquiries.jsonl');
const CONFIG_FILE = path.join(__dirname, 'company.config.json');

const ALLOWED_SERVICES = new Set([
  'Website Development',
  'Web Applications',
  'AI Integration',
  'Business Automation',
  'E-commerce',
  'Software / Prototype Development',
  'Launch Package (₹4,999)',
  'Elevate Package (₹12,999)',
  'Enterprise Custom',
  'General Consultation'
]);

const ALLOWED_BUDGETS = new Set([
  '',
  'Under ₹10,000',
  '₹10,000 – ₹25,000',
  '₹25,000 – ₹50,000',
  '₹50,000+',
  'Custom / To Be Discussed'
]);

// Lightweight in-memory sliding-window rate limiter (5 requests per 15 min per IP)
const rateBuckets = new Map();
const RATE_WINDOW_MS = 15 * 60 * 1000;
const RATE_MAX = 5;

function isRateLimited(ip) {
  const now = Date.now();
  const bucket = (rateBuckets.get(ip) || []).filter((ts) => now - ts < RATE_WINDOW_MS);
  if (bucket.length >= RATE_MAX) {
    rateBuckets.set(ip, bucket);
    return true;
  }
  bucket.push(now);
  rateBuckets.set(ip, bucket);
  return false;
}

function loadCompanyConfig() {
  try {
    const raw = fs.readFileSync(CONFIG_FILE, 'utf8');
    return JSON.parse(raw);
  } catch {
    return { verifiedContact: {} };
  }
}

function sanitizeText(val, maxLen = 500) {
  if (typeof val !== 'string') return '';
  return val.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim().slice(0, maxLen);
}

function escapeHtml(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function validateQuotePayload(body) {
  const errors = {};

  const honeypot = sanitizeText(body.company_fax || body.website_url || '', 100);
  if (honeypot.length > 0) {
    return { isSpam: true, errors: { _form: 'Submission blocked by spam protection.' } };
  }

  if (body._formRenderedAt) {
    const renderedAt = Number(body._formRenderedAt);
    if (Number.isFinite(renderedAt) && Date.now() - renderedAt < 1200) {
      return { isSpam: true, errors: { _form: 'Please take a moment to review your inquiry before submitting.' } };
    }
  }

  const name = sanitizeText(body.name, 120);
  const email = sanitizeText(body.email, 160).toLowerCase();
  const phone = sanitizeText(body.phone, 24);
  const service = sanitizeText(body.service, 80);
  const budget = sanitizeText(body.budget, 80);
  const message = sanitizeText(body.message, 3000);
  const consent = body.consent === true || body.consent === 'true' || body.consent === 'on' || body.consent === '1';

  if (name.length < 2) {
    errors.name = 'Enter your full name (at least 2 characters).';
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!emailPattern.test(email)) {
    errors.email = 'Enter a valid email address in the format you@example.com.';
  }

  if (phone.length > 0 && !/^[+\d\s().-]{7,24}$/.test(phone)) {
    errors.phone = 'Enter a valid phone number (7–20 digits/symbols) or leave it blank.';
  }

  if (!ALLOWED_SERVICES.has(service)) {
    errors.service = 'Select a service or project type from the list.';
  }

  if (budget && !ALLOWED_BUDGETS.has(budget)) {
    errors.budget = 'Select a valid budget range option.';
  }

  if (message.length < 15) {
    errors.message = 'Describe your project goals in at least 15 characters.';
  }

  if (!consent) {
    errors.consent = 'Confirm consent so our team may respond to your project inquiry.';
  }

  return {
    isSpam: false,
    errors,
    data: { name, email, phone, service, budget, message, consent }
  };
}

function buildQuoteEmailText(record) {
  return [
    `New Quote Request (${record.referenceId})`,
    `Submitted: ${record.submittedAt}`,
    `Name: ${record.name}`,
    `Email: ${record.email}`,
    `Phone: ${record.phone || 'Not provided'}`,
    `Service / Project Type: ${record.service}`,
    `Budget Range: ${record.budget || 'Prefer to discuss'}`,
    '',
    'Project Details:',
    record.message
  ].join('\n');
}

function buildQuoteEmailHtml(record) {
  return `
    <div style="font-family:system-ui,sans-serif;max-width:600px;padding:20px;background:#0d1019;color:#f5f2eb;border:1px solid #d4af37;border-radius:10px;">
      <h2 style="color:#f3c653;margin-top:0;">New Quote Request — ${escapeHtml(record.referenceId)}</h2>
      <p><strong>Name:</strong> ${escapeHtml(record.name)}</p>
      <p><strong>Email:</strong> ${escapeHtml(record.email)}</p>
      <p><strong>Phone:</strong> ${escapeHtml(record.phone || 'Not provided')}</p>
      <p><strong>Service / Project Type:</strong> ${escapeHtml(record.service)}</p>
      <p><strong>Budget Range:</strong> ${escapeHtml(record.budget || 'Prefer to discuss')}</p>
      <hr style="border-color:rgba(243,198,83,0.25);">
      <p><strong>Project Details:</strong></p>
      <p style="white-space:pre-wrap;">${escapeHtml(record.message)}</p>
    </div>
  `;
}

// HTTPS Port 443 email relays (work seamlessly on Render Free Tier where SMTP ports are blocked)
async function sendViaWeb3Forms(record) {
  const accessKey = sanitizeText(process.env.WEB3FORMS_ACCESS_KEY || '', 120);
  if (!accessKey) return { sent: false, reason: 'web3forms-unconfigured' };

  try {
    const resp = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        access_key: accessKey,
        subject: `[AATHIAA Quote ${record.referenceId}] ${record.service} — ${record.name}`,
        from_name: record.name,
        email: record.email,
        replyto: record.email,
        phone: record.phone || 'Not provided',
        service: record.service,
        budget: record.budget || 'Prefer to discuss',
        reference_id: record.referenceId,
        message: record.message
      }),
      signal: AbortSignal.timeout(7000)
    });
    const out = await resp.json();
    if (resp.ok && out.success) return { sent: true, channel: 'web3forms' };
    console.error('[quote] Web3Forms rejected:', out);
    return { sent: false, reason: 'web3forms-failed' };
  } catch (err) {
    console.error('[quote] Web3Forms error:', err.message);
    return { sent: false, reason: 'web3forms-failed' };
  }
}

async function sendViaBrevo(inboxEmail, record) {
  const apiKey = sanitizeText(process.env.BREVO_API_KEY || '', 200);
  if (!apiKey) return { sent: false, reason: 'brevo-unconfigured' };
  const senderEmail = sanitizeText(process.env.BREVO_SENDER_EMAIL || inboxEmail, 160);

  try {
    const resp = await fetch('https://api.brevo.com/v3/smtp/email', {
      method: 'POST',
      headers: {
        'api-key': apiKey,
        'Content-Type': 'application/json',
        Accept: 'application/json'
      },
      body: JSON.stringify({
        sender: { name: 'AATHIAA Quote System', email: senderEmail },
        to: [{ email: inboxEmail, name: 'AATHIAA VENTURE SOLUTIONS' }],
        replyTo: { email: record.email, name: record.name },
        subject: `[AATHIAA Quote ${record.referenceId}] ${record.service} — ${record.name}`,
        htmlContent: buildQuoteEmailHtml(record)
      }),
      signal: AbortSignal.timeout(7000)
    });
    if (resp.ok) return { sent: true, channel: 'brevo' };
    const errText = await resp.text();
    console.error('[quote] Brevo rejected:', resp.status, errText);
    return { sent: false, reason: 'brevo-failed' };
  } catch (err) {
    console.error('[quote] Brevo error:', err.message);
    return { sent: false, reason: 'brevo-failed' };
  }
}

async function sendViaResend(inboxEmail, record) {
  const apiKey = sanitizeText(process.env.RESEND_API_KEY || '', 160);
  if (!apiKey) return { sent: false, reason: 'resend-unconfigured' };
  const fromEmail = sanitizeText(process.env.RESEND_FROM_EMAIL || '', 160) || 'AATHIAA Quote <onboarding@resend.dev>';

  try {
    const resp = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [inboxEmail],
        reply_to: record.email,
        subject: `[AATHIAA Quote ${record.referenceId}] ${record.service} — ${record.name}`,
        text: buildQuoteEmailText(record),
        html: buildQuoteEmailHtml(record)
      }),
      signal: AbortSignal.timeout(8000)
    });
    const bodyText = await resp.text();
    if (resp.ok) {
      let emailId = null;
      try {
        emailId = JSON.parse(bodyText)?.id || null;
      } catch {
        // Ignore parse error if body isn't JSON
      }
      return { sent: true, channel: 'resend', emailId };
    }
    console.error('[quote] Resend rejected:', resp.status, bodyText);
    return { sent: false, reason: 'resend-failed' };
  } catch (err) {
    console.error('[quote] Resend error:', err.message);
    return { sent: false, reason: 'resend-failed' };
  }
}

async function forwardToWebhook(webhookUrl, record) {
  if (!webhookUrl || !webhookUrl.startsWith('https://')) return { sent: false };
  try {
    const resp = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(record),
      signal: AbortSignal.timeout(7000)
    });
    return { sent: resp.ok, channel: 'webhook' };
  } catch (err) {
    console.error('[quote] Webhook forwarding error:', err.message);
    return { sent: false };
  }
}

async function sendViaSmtp(inboxEmail, record) {
  const user = sanitizeText(process.env.SMTP_USER || '', 160);
  const pass = sanitizeText(process.env.SMTP_PASS || '', 200);
  if (!user || !pass) return { sent: false, reason: 'smtp-unconfigured' };

  const host = sanitizeText(process.env.SMTP_HOST || 'smtp.gmail.com', 160);
  const port = Number(process.env.SMTP_PORT || 465);
  const transporter = nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    connectionTimeout: 4500,
    greetingTimeout: 4500,
    socketTimeout: 8000,
    auth: { user, pass }
  });

  const textBody = [
    `New Quote Request (${record.referenceId})`,
    `Submitted: ${record.submittedAt}`,
    `Name: ${record.name}`,
    `Email: ${record.email}`,
    `Phone: ${record.phone || 'Not provided'}`,
    `Service: ${record.service}`,
    `Budget: ${record.budget || 'Prefer to discuss'}`,
    '',
    'Message:',
    record.message
  ].join('\n');

  try {
    await transporter.sendMail({
      from: `"AATHIAA Quote System" <${user}>`,
      to: inboxEmail,
      replyTo: record.email,
      subject: `[AATHIAA Quote ${record.referenceId}] ${record.service} — ${record.name}`,
      text: textBody,
      html: buildQuoteEmailHtml(record)
    });
    return { sent: true, channel: 'smtp' };
  } catch (err) {
    console.error('[quote] SMTP send error:', err.message);
    return { sent: false, reason: 'smtp-failed', error: err.message };
  }
}

async function dispatchQuoteEmail(inboxEmail, webhookUrl, record) {
  // Primary: Resend HTTPS API (Port 443 — works on Render Free Tier)
  const resend = await sendViaResend(inboxEmail, record);
  if (resend.sent) return resend;

  const w3f = await sendViaWeb3Forms(record);
  if (w3f.sent) return w3f;

  const brevo = await sendViaBrevo(inboxEmail, record);
  if (brevo.sent) return brevo;

  const hook = await forwardToWebhook(webhookUrl, record);
  if (hook.sent) return hook;

  const smtp = await sendViaSmtp(inboxEmail, record);
  if (smtp.sent) return smtp;

  return { sent: false };
}

function getActiveMailProvider() {
  if (process.env.RESEND_API_KEY) return 'resend';
  if (process.env.WEB3FORMS_ACCESS_KEY) return 'web3forms';
  if (process.env.BREVO_API_KEY) return 'brevo';
  if ((process.env.CRM_WEBHOOK_URL || '').startsWith('https://')) return 'webhook';
  if (process.env.SMTP_USER && process.env.SMTP_PASS) return 'smtp';
  return null;
}

function getMailConfigurationStatus() {
  return Boolean(getActiveMailProvider());
}

async function createApp() {
  const app = express();
  app.disable('x-powered-by');
  app.set('trust proxy', 1);

  app.use((req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('X-Frame-Options', 'DENY');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
    if (!isDev) {
      res.setHeader(
        'Content-Security-Policy',
        "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data:; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'"
      );
    }
    next();
  });

  app.use(express.json({ limit: '16kb' }));
  app.use(express.urlencoded({ extended: false, limit: '16kb' }));

  app.get('/api/health', (_req, res) => {
    const provider = getActiveMailProvider();
    res.json({
      status: 'ok',
      service: 'aathiaa-venture-solutions',
      mailConfigured: Boolean(provider),
      mailProvider: provider,
      timestamp: new Date().toISOString()
    });
  });

  app.post('/api/quote', async (req, res) => {
    const wantsJson = (req.headers.accept || '').includes('application/json') || req.is('application/json');
    const clientIp = req.ip || req.socket?.remoteAddress || 'unknown';

    if (isRateLimited(clientIp)) {
      const msg = 'Too many quote requests from this connection. Please wait 15 minutes and try again.';
      return wantsJson
        ? res.status(429).json({ ok: false, message: msg })
        : res.status(429).send(`<p>${escapeHtml(msg)}</p>`);
    }

    const { isSpam, errors, data } = validateQuotePayload(req.body || {});
    if (isSpam || Object.keys(errors).length > 0) {
      const status = isSpam ? 400 : 422;
      const msg = errors._form || 'Please review the highlighted fields and correct any errors.';
      return wantsJson
        ? res.status(status).json({ ok: false, message: msg, errors })
        : res.status(status).send(
            `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Validation Error | AATHIAA VENTURE SOLUTIONS</title></head><body><h1>Please check your quote submission</h1><p>${escapeHtml(msg)}</p><p><a href="/#contact">Return to form</a></p></body></html>`
          );
    }

    const now = new Date();
    const dateStamp = now.toISOString().slice(0, 10).replaceAll('-', '');
    const token = crypto.randomBytes(3).toString('hex').toUpperCase();
    const referenceId = `AVS-${dateStamp}-${token}`;

    const record = {
      referenceId,
      submittedAt: now.toISOString(),
      ...data
    };

    try {
      fs.mkdirSync(DATA_DIR, { recursive: true });
      fs.appendFileSync(INQUIRIES_FILE, `${JSON.stringify(record)}\n`, { encoding: 'utf8', mode: 0o600 });
    } catch (err) {
      console.warn('[quote] Ephemeral/disk archive skipped:', err.message);
    }

    const cfg = loadCompanyConfig();
    const inboxEmail = sanitizeText(
      process.env.COMPANY_INBOX_EMAIL || cfg?.verifiedContact?.email || 'aathiaaventuresolutions@gmail.com',
      160
    );
    const webhookUrl = process.env.CRM_WEBHOOK_URL || cfg?.verifiedContact?.crmWebhookUrl || '';

    const dispatch = await dispatchQuoteEmail(inboxEmail, webhookUrl, record);

    if (!dispatch.sent) {
      console.error('[quote] Mail delivery failed or no mail provider configured. Set WEB3FORMS_ACCESS_KEY, BREVO_API_KEY, RESEND_API_KEY, CRM_WEBHOOK_URL, or SMTP_PASS.');
      const safeErrorMsg = 'Unable to send your quote request right now. Please try again in a moment or reach us directly using the Mail, Contact, or WhatsApp Chat buttons.';

      return wantsJson
        ? res.status(503).json({
            ok: false,
            emailSent: false,
            message: safeErrorMsg
          })
        : res.status(503).send(
            `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Request Notice | AATHIAA VENTURE SOLUTIONS</title></head><body style="font-family:system-ui,sans-serif;background:#090a0f;color:#f5f2eb;padding:3rem;line-height:1.6;"><h1>Unable to Send Request</h1><p>${escapeHtml(safeErrorMsg)}</p><p><a href="/#contact" style="color:#f5c451;">Return to Contact section</a></p></body></html>`
          );
    }

    const successMessage = `Thank you, ${data.name}. Your project inquiry (${referenceId}) has been sent to our team.`;

    if (wantsJson) {
      return res.status(201).json({
        ok: true,
        emailSent: true,
        channel: dispatch.channel,
        referenceId,
        submittedAt: record.submittedAt,
        message: successMessage
      });
    }

    return res.status(201).send(
      `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Quote Request Sent | AATHIAA VENTURE SOLUTIONS</title></head><body style="font-family:system-ui,sans-serif;background:#090a0f;color:#f5f2eb;padding:3rem;line-height:1.6;"><h1>Quote Request Sent</h1><p>${escapeHtml(successMessage)}</p><p><a href="/" style="color:#f5c451;">Return to AATHIAA VENTURE SOLUTIONS</a></p></body></html>`
    );
  });

  if (isDev) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.join(__dirname, 'dist');
    app.use('/assets', express.static(path.join(distDir, 'assets'), { maxAge: '7d' }));
    app.use(
      express.static(distDir, {
        index: false,
        setHeaders: (res, filePath) => {
          if (filePath.endsWith('.html')) {
            res.setHeader('Cache-Control', 'no-cache');
          }
        }
      })
    );
    app.get('*', (_req, res) => {
      res.setHeader('Cache-Control', 'no-cache');
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, () => {
    console.log(
      `[AATHIAA] Server running at http://localhost:${PORT} (${isDev ? 'dev' : 'production'}) | Email delivery: ${getMailConfigurationStatus() ? 'CONFIGURED' : 'NOT CONFIGURED'}`
    );
  });
}

createApp();
