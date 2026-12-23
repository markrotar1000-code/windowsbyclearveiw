// Logs a tap on one of the site's phone links so it shows as a lead in the back
// office (/internal/leads). Anonymous: page path and time only; see
// functions/_lib/phone-clicks.mjs. Same-origin POST with a tiny JSON body,
// rate limited per visitor, and always answers 204 so a measurement problem
// can never get in the way of the call itself.
import { takeRateLimit } from '../_lib/abuse-guard.mjs';
import { recordPhoneClick } from '../_lib/phone-clicks.mjs';

const MAX_BODY_CHARS = 512;
const LIMIT = { bucket: 'phone-click', limit: 10, windowSeconds: 3600 };

function reply(status, body) {
  return new Response(body ? JSON.stringify(body) : null, {
    status,
    headers: {
      'cache-control': 'no-store',
      'x-content-type-options': 'nosniff',
      ...(body ? { 'content-type': 'application/json; charset=utf-8' } : {}),
    },
  });
}

function sameOrigin(request) {
  const origin = request.headers.get('origin');
  if (!origin) return false;
  try {
    return new URL(origin).origin === new URL(request.url).origin;
  } catch {
    return false;
  }
}

export async function onRequestPost(context) {
  const { request, env } = context;
  if (!sameOrigin(request)) return reply(403, { error: 'Cross-site request refused.' });

  const text = await request.text().catch(() => '');
  if (text.length > MAX_BODY_CHARS) return reply(413, { error: 'Request is too large.' });
  let path;
  try {
    path = JSON.parse(text || '{}')?.path;
  } catch {
    return reply(400, { error: 'Send a JSON body.' });
  }

  const db = env?.QUOTES_DB;
  if (!db) return reply(204);
  const limit = await takeRateLimit(env, request, LIMIT);
  if (limit.limited) return reply(204);
  try {
    await recordPhoneClick(db, path);
  } catch (error) {
    console.error('phone-click-log-failed', error?.message || error);
  }
  return reply(204);
}

export async function onRequest(context) {
  if (context.request.method === 'POST') return onRequestPost(context);
  return new Response(JSON.stringify({ error: 'Method not allowed.' }), {
    status: 405,
    headers: { allow: 'POST', 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' },
  });
}
