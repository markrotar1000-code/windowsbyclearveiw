import { normalizeIntent, ensureLeadIntentColumn } from '../_lib/intent.mjs';
import { sendLeadAlert } from '../_lib/lead-alert.mjs';
import { takeRateLimit, verifyTurnstile } from '../_lib/abuse-guard.mjs';
import { ensureLeadServiceColumn, leadServiceFromForm } from '../_lib/lead-service.mjs';

const MAX = {
  name: 120,
  phone: 40,
  email: 160,
  city: 80,
  role: 40,
  notes: 2000,
};
const MAX_BODY_BYTES = 64 * 1024;
// Per visitor: generous for a household (a retry, a second window list) and tight for a script.
export const ESTIMATE_RATE_LIMIT = { bucket: 'estimate', limit: 6, windowSeconds: 3600 };
const RECEIPT_COOLDOWN_MS = 24 * 60 * 60 * 1000;
// The lead is saved before the email goes out, so a delivery failure tells the visitor to try again
// although Mark already has the lead. An identical resend inside this window is that retry.
const DUPLICATE_WINDOW_MS = 30 * 60 * 1000;
const FROM = 'ClearView Windows & Trim <estimates@windowsbyclearveiw.com>';
const TO = 'owner@windowsbyclearveiw.com';

const TEMPLATES = {
  lead: { id: 'estimate-request' },
  receipt: { id: 'estimate-received' },
};

function json(data, status = 200, headers = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'no-store',
      'x-content-type-options': 'nosniff',
      ...headers,
    },
  });
}

function redirect(request, path) {
  const target = new URL(path, request.url);
  return new Response(null, {
    status: 303,
    headers: { location: target.toString(), 'cache-control': 'no-store' },
  });
}

function wantsJson(request) {
  return (request.headers.get('accept') || '').includes('application/json');
}

function clean(value, max) {
  return String(value || '')
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, max);
}

// Notes keep their line breaks: the calculator and quiz pre-fill one detail
// per line, and Mark reads them in the lead email and the internal lead view.
function cleanMultiline(value, max) {
  return String(value || '')
    .replace(/\r\n?/g, '\n')
    .replace(/[\u0000-\u0009\u000B\u000C\u000E-\u001F\u007F]/g, ' ')
    .split('\n')
    .map((line) => line.replace(/\s+/g, ' ').trim())
    .join('\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim()
    .slice(0, max);
}

function telUri(phone) {
  const digits = String(phone || '').replace(/\D/g, '');
  if (digits.length === 10) return `+1${digits}`;
  if (digits.length === 11 && digits.startsWith('1')) return `+${digits}`;
  return digits;
}

function escapeHtmlAttr(value) {
  return String(value || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

// Hosted HTML uses explicit escaped variables with raw triple substitution.
// Keep original fields alongside them for subjects/plain text and legacy templates.
function withHtmlVariables(variables, names) {
  return { ...variables, ...Object.fromEntries(names.map((name) => [`${name}_HTML`, escapeHtmlAttr(variables[name])])) };
}

function mailtoAddress(email) {
  return encodeURIComponent(String(email || '')).replace(/%40/g, '@');
}

function emailButtonHtml(name, email) {
  if (!email) return '';
  const safeName = escapeHtmlAttr(name || 'them');
  // The local part may legally contain ? & = (see the email check below); percent-encode
  // them so they cannot become mailto header fields such as cc= or bcc=.
  const safeEmail = escapeHtmlAttr(mailtoAddress(email));
  return `<tr>
                    <td style="padding-bottom:12px;">
                      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                        <tr>
                          <td bgcolor="#192a2b" style="background-color:#192a2b;border-radius:8px;text-align:center;">
                            <a href="mailto:${safeEmail}" style="display:block;padding-top:16px;padding-bottom:16px;padding-left:20px;padding-right:20px;font-family:Arial,Helvetica,sans-serif;font-size:16px;font-weight:bold;line-height:20px;color:#ffffff;text-decoration:none;">&#9993; Email ${safeName}</a>
                          </td>
                        </tr>
                      </table>
                    </td>
                  </tr>`;
}

function vcardEscape(value) {
  return String(value || '')
    .replace(/\\/g, '\\\\')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,')
    .replace(/\r?\n/g, '\\n');
}

function buildVCard(lead) {
  const name = vcardEscape(lead.name || 'Unknown lead');
  const phone = telUri(lead.phone);
  const noteBits = [
    lead.role && `Role: ${lead.role}`,
    lead.service === 'siding' && 'Service: Siding',
    lead.city && `City: ${lead.city}`,
    lead.notes && `Notes: ${lead.notes}`,
  ].filter(Boolean);
  const lines = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    `N:${name};;;;`,
    `FN:${name}`,
    'ORG:Windows by Clearview lead',
    phone ? `TEL;TYPE=CELL,VOICE:+${phone.replace(/^\+/, '')}` : '',
    lead.email ? `EMAIL;TYPE=INTERNET:${vcardEscape(lead.email)}` : '',
    lead.city ? `ADR;TYPE=HOME:;;${vcardEscape(lead.city)};;;;` : '',
    noteBits.length ? `NOTE:${vcardEscape(noteBits.join(' | '))}` : '',
    'END:VCARD',
  ].filter(Boolean);
  return lines.join('\r\n');
}

function toBase64(str) {
  const bytes = new TextEncoder().encode(str);
  let binary = '';
  for (const b of bytes) binary += String.fromCharCode(b);
  return btoa(binary);
}

function parseJourney(raw) {
  const empty = { visits: [], firstTouch: null };
  if (!raw) return empty;
  try {
    const parsed = JSON.parse(raw);
    const visits = Array.isArray(parsed?.visits)
      ? parsed.visits.slice(-25).map((visit) => ({
          path: clean(visit?.path, 200),
          title: clean(visit?.title, 160),
          ts: Number.isFinite(Number(visit?.ts)) ? Number(visit.ts) : null,
        })).filter((visit) => visit.path || visit.title)
      : [];
    const first = parsed?.firstTouch;
    const firstTouch = first && typeof first === 'object'
      ? {
          path: clean(first.path, 200),
          referrer: clean(first.referrer, 500),
          utm_source: clean(first.utm_source, 80),
          utm_medium: clean(first.utm_medium, 80),
          utm_campaign: clean(first.utm_campaign, 120),
          ts: Number.isFinite(Number(first.ts)) ? Number(first.ts) : null,
        }
      : null;
    return { visits, firstTouch, intent: normalizeIntent(parsed?.intent) };
  } catch {
    return empty;
  }
}

function summarizeJourney(journey) {
  const visits = journey.visits;
  if (!visits.length) return '';

  const pageLines = visits
    .slice(-10)
    .map((v) => `  - ${clean(v?.title, 160) || clean(v?.path, 200) || 'Untitled page'}`)
    .join('\n');

  const first = journey.firstTouch || {};
  const arrival = first.utm_source
    ? `arrived via ${clean(first.utm_source, 80)}${first.utm_medium ? `/${clean(first.utm_medium, 80)}` : ''}`
    : first.referrer
      ? `arrived from ${clean(first.referrer, 200)}`
      : 'arrived directly (no referrer)';

  const shown = Math.min(visits.length, 10);
  const omitted = visits.length - shown;
  return [
    `Visitor journey (${visits.length} page${visits.length === 1 ? '' : 's'} viewed this visit, ${arrival}):`,
    pageLines,
    omitted > 0 ? `  …and ${omitted} more (full list in the internal leads view).` : '',
  ]
    .filter(Boolean)
    .join('\n');
}

async function logLead(env, lead, journey, visitorId) {
  if (!env?.QUOTES_DB) return;
  try {
    const first = journey.firstTouch || {};
    // The service tag is a convenience: if the column cannot be added, the lead is saved without it.
    const since = new Date(Date.now() - DUPLICATE_WINDOW_MS).toISOString();
    const repeat = await env.QUOTES_DB.prepare(
      `SELECT id FROM leads WHERE created_at >= ? AND name = ? AND phone = ? AND COALESCE(email, '') = ? AND COALESCE(notes, '') = ? LIMIT 1`,
    ).bind(since, lead.name, lead.phone, lead.email || '', lead.notes || '').first();
    if (repeat) return;
    const hasIntent = await ensureLeadIntentColumn(env.QUOTES_DB);
    const tagged = lead.service && (await ensureLeadServiceColumn(env.QUOTES_DB));
    await env.QUOTES_DB.prepare(
      `INSERT INTO leads (
        created_at, name, phone, email, city, role, notes, visitor_id,
        first_seen_at, first_referrer, first_utm_source, first_utm_medium, first_utm_campaign, landing_path,
        visit_count, page_views_json${tagged ? ', service' : ''}${hasIntent ? ', intent_json' : ''}
      ) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?${tagged ? ',?' : ''}${hasIntent ? ',?' : ''})`,
    )
      .bind(
        new Date().toISOString(),
        lead.name,
        lead.phone,
        lead.email || null,
        lead.city,
        lead.role || null,
        lead.notes || null,
        visitorId || null,
        first.ts ? new Date(first.ts).toISOString() : null,
        first.referrer || null,
        first.utm_source || null,
        first.utm_medium || null,
        first.utm_campaign || null,
        first.path || null,
        journey.visits.length,
        JSON.stringify(journey.visits),
        ...(tagged ? [lead.service] : []),
        ...(hasIntent ? [journey.intent ? JSON.stringify(journey.intent) : null] : []),
      )
      .run();
  } catch (error) {
    console.error('lead-log-failed', error);
  }
}

function receivedAt() {
  return new Date().toLocaleString('en-US', {
    timeZone: 'America/Los_Angeles',
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });
}

async function sendTemplate(key, payload, idempotencyKey) {
  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    signal: AbortSignal.timeout(15000),
    headers: {
      Authorization: `Bearer ${key}`,
      'content-type': 'application/json',
      ...(idempotencyKey ? { 'Idempotency-Key': idempotencyKey } : {}),
    },
    body: JSON.stringify(payload),
  });
  const body = await response.json().catch(() => ({}));
  if (!response.ok) {
    console.error('resend-failed', response.status, body?.name || body?.message || '');
    const error = new Error('Could not deliver the request.');
    error.providerStatus = response.status;
    throw error;
  }
  return body;
}

async function claimReceiptEmail(db, email, now = Date.now()) {
  if (!db || !email) return false;
  await db.prepare(`CREATE TABLE IF NOT EXISTS estimate_receipt_limits (
    email_hash TEXT PRIMARY KEY,
    last_sent_at INTEGER NOT NULL
  )`).run();
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(email.trim().toLowerCase()));
  const emailHash = Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, '0')).join('');
  const claimed = await db.prepare(`
    INSERT INTO estimate_receipt_limits (email_hash, last_sent_at) VALUES (?, ?)
    ON CONFLICT(email_hash) DO UPDATE SET last_sent_at = excluded.last_sent_at
    WHERE estimate_receipt_limits.last_sent_at <= excluded.last_sent_at - ?
    RETURNING email_hash
  `).bind(emailHash, now, RECEIPT_COOLDOWN_MS).first();
  return claimed ? { emailHash, claimedAt: now } : null;
}

// Persist receipt attempts separately from the abuse-prevention reservation. A
// failed send must not look like a successful confirmation for the next 24 hours.
// The original payload and key are reused after an ambiguous network failure.
async function deliverReceipt(db, key, payload, claim) {
  const { emailHash, claimedAt } = claim;
  let attempt;
  try {
    await db.prepare(`CREATE TABLE IF NOT EXISTS estimate_receipt_attempts (
      email_hash TEXT PRIMARY KEY, attempt_id TEXT NOT NULL, started_at INTEGER NOT NULL,
      updated_at INTEGER NOT NULL, status TEXT NOT NULL, payload_json TEXT NOT NULL,
      provider_id TEXT, provider_status INTEGER
    )`).run();
    const previous = await db.prepare('SELECT * FROM estimate_receipt_attempts WHERE email_hash = ?').bind(emailHash).first();
    const retry = previous && previous.status !== 'accepted';
    // Resend idempotency expires after 24h. Never replay an ambiguous attempt
    // outside that window: it could duplicate an already accepted receipt.
    if (retry && previous.status !== 'rejected' && claimedAt - previous.started_at >= 23 * 60 * 60 * 1000) {
      await db.prepare("UPDATE estimate_receipt_attempts SET status = 'needs_review', updated_at = ? WHERE email_hash = ?")
        .bind(claimedAt, emailHash).run();
      console.error('receipt-needs-review');
      return;
    }
    attempt = retry && claimedAt - previous.started_at < 23 * 60 * 60 * 1000
      ? previous
      : { attempt_id: crypto.randomUUID(), started_at: claimedAt, payload_json: JSON.stringify(payload) };
    await db.prepare(`INSERT INTO estimate_receipt_attempts
      (email_hash, attempt_id, started_at, updated_at, status, payload_json)
      VALUES (?, ?, ?, ?, 'sending', ?)
      ON CONFLICT(email_hash) DO UPDATE SET attempt_id = excluded.attempt_id,
      started_at = excluded.started_at, updated_at = excluded.updated_at,
      status = 'sending', payload_json = excluded.payload_json, provider_id = NULL, provider_status = NULL`)
      .bind(emailHash, attempt.attempt_id, attempt.started_at, claimedAt, attempt.payload_json).run();
    const result = await sendTemplate(key, JSON.parse(attempt.payload_json), `estimate-receipt-${attempt.attempt_id}`);
    await db.prepare("UPDATE estimate_receipt_attempts SET status = 'accepted', provider_id = ?, updated_at = ? WHERE email_hash = ? AND attempt_id = ?")
      .bind(result.id || null, Date.now(), emailHash, attempt.attempt_id).run();
  } catch (error) {
    // Retain ambiguous attempts and their exact payload for provider-safe retries.
    // Timeout/conflict responses remain ambiguous; other provider 4xx reject the send.
    const rejected = error?.providerStatus >= 400 && error.providerStatus < 500 && ![408, 409].includes(error.providerStatus);
    try {
      if (attempt) await db.prepare('UPDATE estimate_receipt_attempts SET status = ?, provider_status = ?, updated_at = ? WHERE email_hash = ? AND attempt_id = ?')
        .bind(rejected ? 'rejected' : 'uncertain', error?.providerStatus || null, Date.now(), emailHash, attempt.attempt_id).run();
      // Compare-and-delete cannot release a newer reservation.
      await db.prepare('DELETE FROM estimate_receipt_limits WHERE email_hash = ? AND last_sent_at = ?').bind(emailHash, claimedAt).run();
    } catch { console.error('receipt-status-save-failed'); }
    console.error('receipt-failed', error?.providerStatus || 'transport-or-storage');
  }
}

export async function onRequestPost(context) {
  const { request } = context;
  const asJson = wantsJson(request);

  const contentLength = Number(request.headers.get('content-length') || 0);
  if (contentLength > MAX_BODY_BYTES) {
    return asJson ? json({ error: 'Request is too large.' }, 413) : redirect(request, '/estimate/problem');
  }

  // The estimate form is intentionally same-origin. Reject cross-origin POSTs
  // when the browser supplies Origin; requests without Origin remain allowed
  // for normal no-JS form submissions and privacy-preserving clients.
  const origin = request.headers.get('origin');
  if (origin) {
    try {
      if (new URL(origin).origin !== new URL(request.url).origin) {
        return asJson ? json({ error: 'Invalid request origin.' }, 403) : redirect(request, '/estimate/problem');
      }
    } catch {
      return asJson ? json({ error: 'Invalid request origin.' }, 403) : redirect(request, '/estimate/problem');
    }
  }

  const contentType = request.headers.get('content-type') || '';
  if (!contentType.toLowerCase().startsWith('multipart/form-data')) {
    return asJson ? json({ error: 'Send the form as multipart data.' }, 415) : redirect(request, '/estimate/problem');
  }

  let form;
  try {
    form = await request.formData();
  } catch {
    return asJson
      ? json({ error: 'Send the form as multipart data.' }, 400)
      : redirect(request, '/estimate/problem');
  }

  if (clean(form.get('company'), 80)) {
    return asJson ? json({ ok: true }) : redirect(request, '/estimate/sent');
  }

  const limited = await takeRateLimit(context.env, request, ESTIMATE_RATE_LIMIT);
  if (limited.limited) {
    return asJson
      ? new Response(JSON.stringify({ error: 'Too many requests from this connection. Please call us instead.' }), {
          status: 429,
          headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', 'retry-after': String(limited.retryAfterSeconds) },
        })
      : redirect(request, '/estimate/problem');
  }

  const human = await verifyTurnstile(context.env, form.get('cf-turnstile-response'), request);
  if (!human.ok) {
    return asJson
      ? json({ error: 'Please complete the security check above the button, or call us instead.' }, 403)
      : redirect(request, '/estimate/problem');
  }

  const lead = {
    name: clean(form.get('name'), MAX.name),
    phone: clean(form.get('phone'), MAX.phone),
    email: clean(form.get('email'), MAX.email),
    city: clean(form.get('city'), MAX.city),
    role: clean(form.get('role'), MAX.role),
    notes: cleanMultiline(form.get('notes'), MAX.notes),
  };
  // 'siding' only when the siding page sent it (or the request carries that page's own prefill);
  // everything else stays untagged.
  lead.service = leadServiceFromForm(form.get('service'), lead.notes);

  const fieldErrors = {};
  if (!lead.name) fieldErrors.name = 'Enter your name.';
  if (!lead.phone) fieldErrors.phone = 'Enter a phone number.';
  if (!lead.city) fieldErrors.city = 'Enter your city.';

  const phoneDigits = lead.phone.replace(/\D/g, '');
  const phoneLooksReal = phoneDigits.length === 10 || (phoneDigits.length === 11 && phoneDigits.startsWith('1'));
  if (lead.phone && !phoneLooksReal) {
    fieldErrors.phone = 'Enter a 10-digit phone number so Mark can call you back.';
  }

  // Keep email deliberately conservative because the address is used in both
  // Resend reply_to and a generated mailto button. Reject quotes, controls,
  // angle brackets, and whitespace rather than trying to encode them later.
  const emailLooksReal = /^[A-Za-z0-9.!#$%&'*+\-/=?^_`{|}~]+@[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?(?:\.[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?)+$/.test(lead.email);
  if (lead.email && !emailLooksReal) {
    fieldErrors.email = 'That email address looks incomplete.';
  }

  if (Object.keys(fieldErrors).length > 0) {
    return asJson
      ? json({ error: 'Fix the highlighted fields.', fields: fieldErrors }, 400)
      : redirect(request, '/estimate/problem');
  }

  // Older pages may submit journey fields that were written without a choice.
  const analyticsAllowed = form.get('analytics_consent') === 'granted'
    && request.headers.get('sec-gpc') !== '1' && !['1', 'yes'].includes(request.headers.get('dnt'));
  const visitorId = analyticsAllowed ? clean(form.get('visitor_id'), 100) : '';
  const journey = parseJourney(analyticsAllowed ? clean(form.get('visit_journey'), 8000) : '');
  const journeySummary = summarizeJourney(journey);

  context.waitUntil(logLead(context.env, lead, journey, visitorId));
  // Phone push fires for every valid lead, independent of mail delivery, so
  // a Resend outage never delays the callback. It carries no customer data.
  context.waitUntil(sendLeadAlert(context.env));

  const key = context.env?.RESEND_API_KEY;
  if (!key) {
    console.error('estimate-request missing RESEND_API_KEY');
    return asJson ? json({ error: 'Mail is not configured yet.' }, 503) : redirect(request, '/estimate/problem');
  }

  const from = context.env?.RESEND_FROM || FROM;
  const to = context.env?.NOTIFY_EMAIL || TO;
  const vcardFilename = `${(lead.name || 'lead').replace(/[^a-z0-9]+/gi, '-').replace(/^-+|-+$/g, '') || 'lead'}.vcf`;

  try {
    await sendTemplate(key, {
      from,
      to: [to],
      ...(lead.email ? { reply_to: lead.email } : {}),
      attachments: [
        {
          filename: vcardFilename,
          content: toBase64(buildVCard(lead)),
          contentType: 'text/vcard',
        },
      ],
      template: {
        id: TEMPLATES.lead.id,
        variables: withHtmlVariables({
          CUSTOMER_NAME: lead.name,
          CUSTOMER_PHONE: lead.phone,
          CUSTOMER_PHONE_HREF: telUri(lead.phone),
          CUSTOMER_EMAIL: lead.email || 'Not given',
          EMAIL_BUTTON_HTML: emailButtonHtml(lead.name, lead.email),
          CITY: lead.city,
          NOTES: [[lead.role && `[${lead.role}]`, lead.service === 'siding' && '[Siding]'].filter(Boolean).join(' '), lead.notes || 'No notes.', journeySummary]
            .filter(Boolean)
            .join('\n\n'),
          RECEIVED_AT: receivedAt(),
        }, ['CUSTOMER_NAME', 'CITY', 'CUSTOMER_PHONE', 'CUSTOMER_EMAIL', 'NOTES', 'RECEIVED_AT']),
      },
    });
  } catch {
    return asJson
      ? json({ error: 'Could not deliver the request.' }, 502)
      : redirect(request, '/estimate/problem');
  }

  if (lead.email && emailLooksReal) {
    let shouldSendReceipt = false;
    try {
      shouldSendReceipt = await claimReceiptEmail(context.env?.QUOTES_DB, lead.email);
    } catch (error) {
      // Fail closed for customer mail if the limiter is unavailable. The
      // inquiry and Mark's notification have already been processed above.
      console.error('receipt-limit-failed', error);
    }
    if (shouldSendReceipt) {
      context.waitUntil(
        deliverReceipt(context.env.QUOTES_DB, key, {
          from,
          to: [lead.email],
          reply_to: to,
          template: {
            id: TEMPLATES.receipt.id,
            variables: withHtmlVariables({
              CUSTOMER_NAME: lead.name,
              CITY: lead.city,
            }, ['CUSTOMER_NAME', 'CITY']),
          },
        }, shouldSendReceipt),
      );
    }
  }

  // The honeypot intentionally returns the same public success body, but is
  // never a conversion. This non-personal marker exists only after delivery.
  return asJson ? json({ ok: true }, 200, { 'x-clearview-lead-accepted': '1' }) : redirect(request, '/estimate/sent');
}

export async function onRequestGet() {
  return json({ error: 'POST a request from the estimate form.' }, 405);
}
