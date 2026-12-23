// Phone-number taps on the public site, kept so the back office can show them
// next to estimate requests. Anonymous by design: a timestamp and the page path
// only. No visitor id, no IP, no phone number of the visitor (a tel: tap never
// reveals one), so this is a count of call attempts and never a profile.

const SCHEMA = `CREATE TABLE IF NOT EXISTS phone_clicks (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  created_at TEXT NOT NULL,
  page_path TEXT NOT NULL
)`;
const INDEX = 'CREATE INDEX IF NOT EXISTS phone_clicks_created_at ON phone_clicks (created_at DESC)';

const ready = new WeakMap();

export function ensurePhoneClickSchema(db) {
  let pending = ready.get(db);
  if (!pending) {
    pending = db.batch([db.prepare(SCHEMA), db.prepare(INDEX)]).catch((error) => {
      ready.delete(db);
      throw error;
    });
    ready.set(db, pending);
  }
  return pending;
}

/** Accepts only a same-site path such as "/replacement"; anything else becomes "/". */
export function cleanPagePath(value) {
  if (typeof value !== 'string') return '/';
  const path = value.split(/[?#]/)[0].slice(0, 200);
  return /^\/[A-Za-z0-9\-._~/]*$/.test(path) ? path : '/';
}

export async function recordPhoneClick(db, pagePath, now = new Date()) {
  await ensurePhoneClickSchema(db);
  await db
    .prepare('INSERT INTO phone_clicks (created_at, page_path) VALUES (?, ?)')
    .bind(now.toISOString(), cleanPagePath(pagePath))
    .run();
}

/** Recent taps plus 7- and 30-day counts for the back office. Never throws. */
export async function phoneClickSummary(db, now = Date.now()) {
  try {
    await ensurePhoneClickSchema(db);
    const since7 = new Date(now - 7 * 86_400_000).toISOString();
    const since30 = new Date(now - 30 * 86_400_000).toISOString();
    const counts = await db
      .prepare(`SELECT
        SUM(CASE WHEN created_at >= ? THEN 1 ELSE 0 END) AS last7,
        SUM(CASE WHEN created_at >= ? THEN 1 ELSE 0 END) AS last30
        FROM phone_clicks`)
      .bind(since7, since30)
      .first();
    const { results } = await db
      .prepare('SELECT id, created_at, page_path FROM phone_clicks ORDER BY created_at DESC, id DESC LIMIT 50')
      .all();
    return { last7: Number(counts?.last7) || 0, last30: Number(counts?.last30) || 0, recent: results || [] };
  } catch (error) {
    console.error('phone-click-summary-failed', error?.message || error);
    return { last7: 0, last30: 0, recent: [] };
  }
}
