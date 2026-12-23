import { ensureQuoteRevisionSchema, guardedQuoteBatch, revisionConflict } from '../../_lib/quote-concurrency.mjs';
import { freezeSignedQuote } from '../../_lib/quote-documents.mjs';
import { ensureMeasurementsSchema } from '../../_lib/quote-measurements.mjs';
import { json, clean, parseQuoteBody, TERMS_VERSION } from '../../_lib/quotes.mjs';
import { ensureInvoiceForQuote, ensureInvoiceSchema } from '../../_lib/invoices.mjs';
import { ensureSigningSchema, renderSignatureSvg } from '../../_lib/quote-signing.mjs';
import { ensureFollowUpSchema } from '../../_lib/quote-follow-ups.mjs';
import { ensureQuoteTrash, trashStatement } from '../../_lib/quote-trash.mjs';
import { ensureQuoteWorkTypeColumn, workTypeOf } from '../../_lib/work-types.mjs';
import { guardWrite, methodNotAllowed } from '../../_lib/request-guard.mjs';

export async function onRequestGet(context) {
  const { env, params } = context;
  const id = String(params.id || '');
  await ensureInvoiceSchema(env.QUOTES_DB);
  await ensureQuoteRevisionSchema(env.QUOTES_DB);
  await ensureQuoteWorkTypeColumn(env.QUOTES_DB);
  await ensureMeasurementsSchema(env.QUOTES_DB);

  const quote = await env.QUOTES_DB.prepare('SELECT * FROM quotes WHERE id = ?').bind(id).first();
  if (!quote) return json({ error: 'Not found.' }, 404);
  quote.work_type = workTypeOf(quote);

  const { results: items } = await env.QUOTES_DB.prepare(
    'SELECT * FROM quote_items WHERE quote_id = ? ORDER BY sort_order ASC',
  ).bind(id).all();

  const invoice = quote.status === 'finalized'
    ? await ensureInvoiceForQuote(env.QUOTES_DB, id, { finalize: true })
    : await env.QUOTES_DB.prepare('SELECT * FROM invoices WHERE quote_id = ?').bind(id).first();

  return json({ quote, items, invoice: invoice?.invoice || invoice || null });
}

export async function onRequestPut(context) {
  const { env, params } = context;
  const guard = await guardWrite(context);
  if (!guard.ok) return guard.response;
  const body = guard.body;
  const id = String(params.id || '');
  await ensureQuoteRevisionSchema(env.QUOTES_DB);
  await ensureQuoteWorkTypeColumn(env.QUOTES_DB);
  await ensureMeasurementsSchema(env.QUOTES_DB);
  const quote = await env.QUOTES_DB.prepare('SELECT * FROM quotes WHERE id = ?').bind(id).first();
  if (!quote) return json({ error: 'Not found.' }, 404);
  if (quote.status !== 'draft') return json({ error: 'This quote is already finalized and can no longer be edited.' }, 409);

  const parsed = parseQuoteBody(body);
  if (parsed.error) return json({ error: parsed.error }, 400);
  // The type is fixed when the quote is created. A window quote must not lose its Build Plan gate
  // (and a siding quote must not pick one up) by being relabelled; delete the draft and start again.
  if (body.workType !== undefined && parsed.workType !== workTypeOf(quote)) {
    return json({ error: 'The type of work cannot be changed once a quote is created. Start a new quote instead.', code: 'WORK_TYPE_FIXED' }, 409);
  }
  const { name, phone, email, address, city, role, notes, customPaymentTerms, discountReason, cleanItems, subtotalCents, discountCents, totalCents } = parsed;
  const signatureMethod = body.signatureMethod === 'digital' ? 'digital' : 'pen';
  const now = new Date().toISOString();

  // A customer link is only valid for the numbers it was sent with: any edit to the draft
  // revokes unsigned links in the same batch, so nobody can sign totals they never saw.
  await ensureSigningSchema(env.QUOTES_DB);
  const activeLinks = await env.QUOTES_DB.prepare(
    'SELECT COUNT(*) AS n FROM quote_sign_links WHERE quote_id = ? AND revoked_at IS NULL AND signed_at IS NULL',
  ).bind(id).first();

  try { await guardedQuoteBatch(env.QUOTES_DB, quote, [
    env.QUOTES_DB.prepare(
      `UPDATE quote_sign_links SET revoked_at = ? WHERE quote_id = ? AND revoked_at IS NULL AND signed_at IS NULL`,
    ).bind(now, id),
    env.QUOTES_DB.prepare(
      `UPDATE quotes SET updated_at = ?, customer_name = ?, customer_phone = ?, customer_email = ?, customer_address = ?,
        customer_city = ?, customer_role = ?, notes = ?, subtotal_cents = ?, discount_cents = ?,
        discount_reason = ?, total_cents = ?, signature_method = ?, terms_version = ?, custom_payment_terms = ?, revision = revision + 1 WHERE id = ?`,
    ).bind(now, name, phone, email, address, city, role, notes, subtotalCents, discountCents, discountReason, totalCents, signatureMethod, TERMS_VERSION, body.customPaymentTerms === undefined ? (quote.custom_payment_terms || '') : customPaymentTerms, id),
    env.QUOTES_DB.prepare('DELETE FROM quote_items WHERE quote_id = ?').bind(id),
    ...cleanItems.map((item, index) => env.QUOTES_DB.prepare(
      `INSERT INTO quote_items (quote_id, sort_order, label, description, quantity, unit_price_cents, line_total_cents, measurements_json, product_specs_json)
       VALUES (?,?,?,?,?,?,?,?,?)`,
    ).bind(id, index, item.label, item.description, item.quantity, item.unitPriceCents, item.lineTotalCents, JSON.stringify(item.measurements), JSON.stringify(item.productSpecs || {}))),
  ], body.expectedRevision ?? quote.revision); } catch (error) { if (/QUOTE_REVISION_CONFLICT/.test(String(error?.message || error))) return revisionConflict(); throw error; }

  await ensureInvoiceForQuote(env.QUOTES_DB, id);
  return json({ id, totalCents, signLinkRevoked: Number(activeLinks?.n || 0) > 0 });
}

export async function onRequestDelete(context) {
  const { env, params } = context;
  const guard = await guardWrite(context, { json: false });
  if (!guard.ok) return guard.response;
  const id = String(params.id || '');
  await ensureQuoteRevisionSchema(env.QUOTES_DB);
  const quote = await env.QUOTES_DB.prepare('SELECT * FROM quotes WHERE id = ?').bind(id).first();
  if (!quote) return json({ error: 'Not found.' }, 404);
  if (quote.status !== 'draft') return json({ error: 'Only a draft can be deleted — a finalized quote is a record, not a scratch file.' }, 409);
  // A deleted draft is copied to the Trash, then leaves nothing live behind: its customer signing links (which would otherwise stay
  // live for 30 days pointing at nothing) and its automatic follow-up reminders go with it.
  await ensureSigningSchema(env.QUOTES_DB);
  await ensureFollowUpSchema(env.QUOTES_DB);
  await ensureQuoteTrash(env.QUOTES_DB);
  const keepForRestore = await trashStatement(env.QUOTES_DB, quote);
  try { await guardedQuoteBatch(env.QUOTES_DB, quote, [
    keepForRestore,
    env.QUOTES_DB.prepare('DELETE FROM quote_sign_links WHERE quote_id = ?').bind(id),
    env.QUOTES_DB.prepare('DELETE FROM follow_up_tasks WHERE quote_id = ?').bind(id),
    env.QUOTES_DB.prepare('DELETE FROM quote_items WHERE quote_id = ?').bind(id),
    env.QUOTES_DB.prepare('DELETE FROM invoices WHERE quote_id = ?').bind(id),
    env.QUOTES_DB.prepare('DELETE FROM quotes WHERE id = ?').bind(id),
  ]); } catch (error) { if (/QUOTE_REVISION_CONFLICT/.test(String(error?.message || error))) return revisionConflict(); throw error; }
  return json({ ok: true });
}

export async function onRequestPatch(context) {
  const { env, params } = context;
  // A drawn signature is JSON pen strokes (up to MAX_POINTS points), which can pass the 64 KB default.
  const guard = await guardWrite(context, { maxBytes: 512 * 1024 });
  if (!guard.ok) return guard.response;
  const body = guard.body;
  const id = String(params.id || '');
  await ensureQuoteRevisionSchema(env.QUOTES_DB);
  const quote = await env.QUOTES_DB.prepare('SELECT * FROM quotes WHERE id = ?').bind(id).first();
  if (!quote) return json({ error: 'Not found.' }, 404);
  if (quote.status !== 'draft') return json({ error: 'This quote is not awaiting a signature.' }, 409);
  if (quote.terms_version !== TERMS_VERSION) return json({ error: 'Contract terms have changed. Edit and save this draft, then review the updated terms before signing.', code: 'TERMS_CHANGED' }, 409);
  if (body.expectedRevision !== undefined && Number(body.expectedRevision) !== Number(quote.revision)) return revisionConflict();

  const now = new Date().toISOString();

  if (body.confirmPen) {
    if (quote.signature_method !== 'pen') return json({ error: 'This quote is not on the print-and-sign path.' }, 409);
    const signatureName = clean(body.signatureName, 200);
    if (!signatureName) return json({ error: 'Enter the name of the person who signed.' }, 400);
    // Conditional on still being a draft so two taps/devices can never both "win" the signature.
    const signed = await env.QUOTES_DB.prepare(
      `UPDATE quotes SET signature_name = ?, signed_at = ?, status = 'finalized', updated_at = ?, revision = revision + 1 WHERE id = ? AND status = 'draft' AND revision = ?`,
    ).bind(signatureName, now, now, id, quote.revision).run();
    if (signed?.meta?.changes === 0) return json({ error: 'This quote is not awaiting a signature.' }, 409);
    const frozen = freezeSignedQuote(env, id).catch(error => console.error('signed-quote-snapshot-deferred', error?.message || 'PDF unavailable'));
    if (context.waitUntil) context.waitUntil(frozen); else await frozen;
    await ensureInvoiceForQuote(env.QUOTES_DB, id, { finalize: true });
    return json({ ok: true, signedAt: now });
  }

  if (quote.signature_method !== 'digital') return json({ error: 'This quote is not awaiting a digital signature.' }, 409);
  const signatureName = clean(body.signatureName, 200);
  if (!Array.isArray(body.signatureStrokes) || !signatureName) return json({ error: 'A drawn signature and a printed name are both required.' }, 400);
  // The device sends pen strokes and the server builds the SVG, exactly as for the customer's own link.
  // Storing client-built markup let a long signature be cut mid-tag at a character limit and left raw
  // markup to be rendered in this admin.
  const rendered = renderSignatureSvg(body.signatureStrokes);
  if (rendered.error) return json({ error: rendered.error }, 400);
  const signatureSvg = rendered.svg;

  const signed = await env.QUOTES_DB.prepare(
    `UPDATE quotes SET signature_svg = ?, signature_name = ?, signed_at = ?, status = 'finalized', updated_at = ?, revision = revision + 1 WHERE id = ? AND status = 'draft' AND revision = ?`,
  ).bind(signatureSvg, signatureName, now, now, id, quote.revision).run();
  if (signed?.meta?.changes === 0) return json({ error: 'This quote is not awaiting a signature.' }, 409);
  const frozen = freezeSignedQuote(env, id).catch(error => console.error('signed-quote-snapshot-deferred', error?.message || 'PDF unavailable'));
  if (context.waitUntil) context.waitUntil(frozen); else await frozen;
  await ensureInvoiceForQuote(env.QUOTES_DB, id, { finalize: true });
  return json({ ok: true, signedAt: now });
}

export async function onRequest(context) {
  const handler = new Map([['GET', onRequestGet], ['PUT', onRequestPut], ['DELETE', onRequestDelete], ['PATCH', onRequestPatch]]).get(context.request.method);
  return handler ? handler(context) : methodNotAllowed(['GET', 'PUT', 'DELETE', 'PATCH']);
}
