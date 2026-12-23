import { json, clean } from '../_lib/quotes.mjs';
import { listQuoteTrash, restoreQuote, TRASH_DAYS } from '../_lib/quote-trash.mjs';
import { guardWrite, methodNotAllowed } from '../_lib/request-guard.mjs';

export async function onRequestGet({ env }) {
  return json({ days: TRASH_DAYS, quotes: await listQuoteTrash(env.QUOTES_DB) });
}

export async function onRequestPost(context) {
  const guard = await guardWrite(context);
  if (!guard.ok) return guard.response;
  const id = clean(guard.body?.quoteId, 80);
  if (!(await restoreQuote(context.env.QUOTES_DB, id))) return json({ error: 'That quote is no longer in the Trash.' }, 404);
  return json({ ok: true, id });
}

export async function onRequest(context) {
  const handler = new Map([['GET', onRequestGet], ['POST', onRequestPost]]).get(context.request.method);
  return handler ? handler(context) : methodNotAllowed(['GET', 'POST']);
}
