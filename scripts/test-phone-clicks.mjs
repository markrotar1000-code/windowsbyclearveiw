// Phone-tap lead log: same-origin only, path cleaned, rate limited, and shown in the back-office leads API.
// Real handlers over in-memory SQLite; no network.
import assert from 'node:assert/strict';
import { createD1 } from './_lib/d1-sqlite.mjs';
import * as phoneClick from '../functions/api/phone-click.js';
import * as leads from '../functions/internal/api/leads.js';
import { cleanPagePath } from '../functions/_lib/phone-clicks.mjs';

process.removeAllListeners('warning');
const pass = (m) => console.log(`PASS: ${m}`);
const env = { QUOTES_DB: createD1({ schemaFiles: ['functions/api/_data/schema.sql', 'internal/db/schema.sql'] }) };
const post = (body, headers = { Origin: 'https://x.test' }, ip = '203.0.113.5') => phoneClick.onRequest({
  env,
  request: new Request('https://x.test/api/phone-click', { method: 'POST', headers: { 'content-type': 'application/json', 'cf-connecting-ip': ip, ...headers }, body: JSON.stringify(body) }),
});

assert.equal(cleanPagePath('/replacement?x=1#y'), '/replacement');
assert.equal(cleanPagePath('https://evil.test/'), '/');
assert.equal(cleanPagePath('/<script>'), '/');
pass('page path is reduced to a same-site path');

assert.equal((await post({ path: '/x' }, { Origin: 'https://evil.test' })).status, 403);
assert.equal((await post({ path: '/x' }, {})).status, 403);
pass('cross-site and origin-less requests are refused');

assert.equal((await phoneClick.onRequest({ env, request: new Request('https://x.test/api/phone-click') })).status, 405);
pass('GET is refused');

assert.equal((await post({ path: '/replacement' })).status, 204);
assert.equal((await post({ path: 'javascript:alert(1)' })).status, 204);
const res = await leads.onRequestGet({ env, request: new Request('https://x.test/internal/api/leads') });
const data = await res.json();
assert.equal(data.phoneClicks.last7, 2);
assert.deepEqual(data.phoneClicks.recent.map((r) => r.page_path).sort(), ['/', '/replacement']);
assert.ok(Array.isArray(data.leads));
pass('taps are logged and shown in the leads API with counts');

for (let i = 0; i < 12; i++) await post({ path: '/spam' }, undefined, '198.51.100.9');
const after = await (await leads.onRequestGet({ env, request: new Request('https://x.test/internal/api/leads') })).json();
assert.equal(after.phoneClicks.recent.filter((r) => r.page_path === '/spam').length, 10);
pass('one visitor is capped at 10 logged taps an hour');

const row = await env.QUOTES_DB.prepare("SELECT sql FROM sqlite_master WHERE name = 'phone_clicks'").first();
assert.ok(!/ip|visitor/i.test(row.sql));
pass('table stores no visitor id or IP');
