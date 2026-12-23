// Deleted quotes go to a Trash for 30 days. The quote's rows are copied into quote_trash in the same
// batch that removes them, so no other screen or report has to know about deleted quotes.
export const TRASH_DAYS = 30;

// Insert order for a restore (parents before children). key is how rows are found for one quote.
const TABLES = [
  { name: 'quotes', where: 'id = ?' },
  { name: 'quote_items', where: 'quote_id = ?', newId: true },
  { name: 'invoices', where: 'quote_id = ?' },
  { name: 'invoice_items', where: 'invoice_id IN (SELECT id FROM invoices WHERE quote_id = ?)', newId: true },
  { name: 'quote_build_plans', where: 'quote_id = ?' },
  { name: 'follow_up_tasks', where: 'quote_id = ?', newId: true },
  { name: 'quote_sign_links', where: 'quote_id = ?' },
];

const cutoff = (now) => new Date(now.getTime() - TRASH_DAYS * 86400000).toISOString();

export async function ensureQuoteTrash(db) {
  await db.prepare('CREATE TABLE IF NOT EXISTS quote_trash (quote_id TEXT PRIMARY KEY, deleted_at TEXT NOT NULL, customer_name TEXT, total_cents INTEGER NOT NULL DEFAULT 0, snapshot_json TEXT NOT NULL)').run();
}

/** The statement that copies a quote into the Trash. Put it in the same batch as the deletes. */
export async function trashStatement(db, quote, now = new Date()) {
  const snapshot = {};
  for (const table of TABLES) {
    try {
      snapshot[table.name] = (await db.prepare(`SELECT * FROM ${table.name} WHERE ${table.where}`).bind(quote.id).all()).results;
    } catch (error) {
      // A table this database has not created yet holds nothing to keep.
      if (!/no such table/i.test(String(error?.message || error))) throw error;
    }
  }
  return db.prepare('INSERT OR REPLACE INTO quote_trash (quote_id, deleted_at, customer_name, total_cents, snapshot_json) VALUES (?,?,?,?,?)')
    .bind(quote.id, now.toISOString(), quote.customer_name, quote.total_cents || 0, JSON.stringify(snapshot));
}

/** Permanently removes anything that has been in the Trash for 30 days. */
export async function purgeQuoteTrash(db, now = new Date()) {
  await ensureQuoteTrash(db);
  const result = await db.prepare('DELETE FROM quote_trash WHERE deleted_at <= ?').bind(cutoff(now)).run();
  return Number(result?.meta?.changes) || 0;
}

export async function listQuoteTrash(db, now = new Date()) {
  await purgeQuoteTrash(db, now);
  return (await db.prepare('SELECT quote_id, deleted_at, customer_name, total_cents FROM quote_trash ORDER BY deleted_at DESC').all()).results;
}

/** Puts a quote back. Returns false when it is not in the Trash (never there, restored, or expired). */
export async function restoreQuote(db, quoteId, now = new Date()) {
  await purgeQuoteTrash(db, now);
  const row = await db.prepare('SELECT snapshot_json FROM quote_trash WHERE quote_id = ?').bind(quoteId).first();
  if (!row) return false;
  const snapshot = JSON.parse(row.snapshot_json);
  const statements = [];
  for (const table of TABLES) {
    for (const saved of snapshot[table.name] || []) {
      const record = { ...saved };
      if (table.newId) delete record.id;
      // A signing link sent before the delete stays dead: send a new one if the customer needs it.
      if (table.name === 'quote_sign_links' && !record.signed_at) record.revoked_at = record.revoked_at || now.toISOString();
      const columns = Object.keys(record);
      statements.push(db.prepare(`INSERT INTO ${table.name} (${columns.join(', ')}) VALUES (${columns.map(() => '?').join(',')})`).bind(...columns.map((c) => record[c])));
    }
  }
  statements.push(db.prepare('DELETE FROM quote_trash WHERE quote_id = ?').bind(quoteId));
  await db.batch(statements);
  return true;
}
