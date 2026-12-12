## 2026-12-12 — Traffic and analytics consent

Command Center Analytics links to Cloudflare for public browser page loads and labels GA4 as optional analytics. Estimate and callback submissions still count in D1 with analytics off. GA4 events and Clearview's browser ID, activity and lead journey require the analytics choice. Legacy pre-consent browser history is discarded, and withdrawing consent clears the optional browser history. Meta requires the advertising choice. Preference clicks stop before reaching automatic click listeners.

## 2026-12-04 — Separate Meta ad-measurement opt-in

Since PR #354 (2026-11-29) nothing on the site granted `ad_storage`, and the Meta Pixel tag in GTM-WGCFVHQM requires it, so the Meta pixel could not fire for anyone (the published privacy text already said ad measurement was opt-in). The preference panel now offers three choices: Keep off, Allow analytics, and Allow analytics and ad measurement. "Allow analytics" never grants ads. Only the ad button stores `clearview:ads-consent:v1`, which is honored only together with an analytics grant and unlocks only `ad_storage` (`ad_user_data` and `ad_personalization` stay denied). Withdrawing it denies `ad_storage` in the open page, clears `_fbp` and `_fbc`, and reloads unless a form is half-filled. The ad button is hidden under Global Privacy Control or Do Not Track. The privacy policy (summary, measurement tools, cookies, recipients, "What we do with it", opt-out) now says the Meta pixel runs only if you choose that button and describes what it sends, including automatic advanced matching. `test:analytics-collection` covers the consent matrix (mutation-checked) and the panel contract; it passes locally. `dist/`-based tests (text-gaps, a11y-names, no-public-pricing) and `npm run build` were not run locally and are left to CI.

VERIFY (owner, before relying on it): (1) on production after deploy, choose "Allow analytics and ad measurement" and confirm one Meta PageView arrives in Events Manager Test Events, and none after "Keep off"; (2) the GTM Meta Pixel tag (unpaused in GTM v19) fires on the first page after consent; (3) Meta automatic advanced matching stays enabled on dataset 1070564155752280 (hashed email, phone, name, city and more) by the owner's decision, so the privacy policy now says the pixel can read and hash contact details typed into forms, and its "we do not sell/share" claims were rewritten to match; have that wording reviewed by a lawyer if the business relies on it; (4) Meta requests have carried the full page URL including query string and fragment; confirm what leaves the browser.

## 2026-11-18 — Command Center totals and Analytics date windows

Reconciled the live dashboard, Today, invoices, payments and business-pipeline displays with production D1 after synthetic workflow cleanup. Operational aggregates matched their source records. Dashboard refresh can generate a genuine cadence reminder; preserve it rather than treating every new reminder as leftover QA.

GA4 includes both date-range endpoints. Reporting windows now start 6/27 days ago and end today, matching the displayed 7/28 calendar days. The traffic counter is labelled “Estimate form events,” with a note distinguishing historical analytics events from saved customer requests. No historical GA4 events are changed. The regression asserts the inclusive range length across all reports. Validation and hosted release status are recorded in the task report.

## 2026-11-13 — Window construction illustrations on window-features

Added an "Inside the frame" section to `/window-features` with three generated cut-through illustrations (frame corner, bottom of the window, where the two halves meet) stored under `src/assets/sections/`. They were modelled in Blender to follow the construction visible in Columbia's published section photos; dimensions are assumed standard sizes, not a manufacturer profile, and the page says the views are typical construction and not any one manufacturer's frame. Captions avoid install-method terms. Keith reviewed the renders in chat and asked for them to be added (2026-11-13). VERIFY: installer review of the illustrations' accuracy has not happened. Body copy only; title, meta and FAQs unchanged. Other pages not reviewed in this pass.

## 2026-11-13 — Public visual pass: desktop nav, homepage hero, estimate page

Header: the full link row (seven items, two dropdowns) now shows from 1101px instead of 1401px, so common laptop widths no longer get the Menu button; measured in the browser at 1101px (one row, 44px clear of the actions) and 1366px. The no-JavaScript fallback in `BaseLayout.astro` and the patterns in `scripts/test-layout-guards.mjs` moved with it. Homepage hero: on screens wider than 900px the wash shades the copy side and the stats strip instead of the whole photo. Estimate page: the phone quick-contact bar shows only Call there, and the Turnstile widget is forced to the light theme to match the form card. `/replacement` headline casing: Clark County. Not changed: inner-page heroes (HeroAurora), phone hero wash. Turnstile theme not verified locally (the widget does not run on localhost).

## 2026-11-13 — Astro security update and orphaned video cleanup

Updated Astro to 7.4.12 via `npm audit fix` (GHSA-mh32-jxcr-mh9f; audit reports 0 vulnerabilities; 37 transitive lockfile updates). Removed the public video folder (17 MB of reveal clips unreferenced since the static hero) with its `_headers` rule and README row. Set the `/replacement` title to title case. Validation: `npm run test:all` passed all 89 steps including the production build. Not changed: `public/brand-downloads/` (has its own index page; owner decision), the stale `pages.dev` mirror, and a Content-Security-Policy (both still open).

## 2026-11-12 — Remove guide stock photo and homepage animation

Removed the weathered-window stock photo and caption from `/guides/signs-you-need-new-windows`. Removed the homepage reveal video and playback script; retained the responsive static background and existing hero content. Updated the loading regression for a static hero. Build, SEO, terminology, loading, layout guards, rendered HTML assertions, and diff checks passed. Guide text and retrieval inputs are unchanged, so no embedding rebuild is needed. Publication remains blocked by repository write access.

## 2026-11-12 — ClearView-first window copy

Updated `/columbia-windows` with the owner-approved ClearView lead and “Get an estimate” hero button, plus ClearView-focused introductory and closing copy. Removed “main supplier” positioning from `/window-features`; retained manufacturer-specific product details and media credits. Validation: production build (71 pages), public terminology, SEO checks, and `git diff --check` passed. Publication pending. Scope reviewed: these two pages; other public pages not reviewed in this copy pass.

## 2026-11-03 - Window features and style explorer overhaul

Rebuilt the window studio around original Columbia illustrations and a four-style thumbnail selector. The optional 3D viewport has a bounded height independent of its controls; visitors can return to supplier illustrations, and failed loads preserve the selection. Product links and estimate context follow the selection. Moved styles directly below the hero, added section navigation, replaced unreliable style-labeled job photos with six supplier illustrations, and connected finish/hardware content to Columbia. No new generated diagrams or product claims. All 89 checks and a separate build passed; browser validation covers mobile, enlarged text, 3D controls and fallback behavior. Physical devices not tested.

## 2026-11-03 - Expanded Columbia supplier media

Owner requested substantially more supplier media. Added 24 original assets: Columbia/SuperCapSR/NFRC graphics, seasonal glass illustration, six frame/hardware details, six opening styles, six grille graphics, and two factory photographs. `/columbia-windows` now has technology cards and native expandable image galleries with larger self-hosted image links. Homepage and product hero link to the section. NFRC is explicitly educational product-rating context, not a ClearView certification. No new warranty, safety, promotional-price, or installer-credential claims. Source provenance: docs/COLUMBIA-WINDOWS.md. All 89 local checks passed. Browser gallery checks passed at 320/390/768/1440px, 200% text, all 20 larger image links, and no-JavaScript disclosures. Physical-device testing not performed.

## 2026-11-03 - Payment due upon completion and contract review

Owner-directed payment timing now says payment is due in full upon completion of the agreed work and approved written change orders, with credit for payments received. Terms version2026-11-03.2 archives both previously published versions verbatim; signed documents remain immutable. Invoices keep their signed agreement's terms and are not made due merely by signing. Cancellation instructions now include the owner-authorized business address verified in L&I and the owner email. Current registration text corrects zero to the letter O in CLEARVW746O1.

The legal issue review is in .ai/references/contract-legal-review-2026-11-03.md. It identifies missing contractor disclosure receipts, full cancellation forms for covered sales, durable signed-copy delivery and applicable construction-defect notices. Proposed clause improvements are explicitly drafts for counsel review. This release is not a representation of legal approval.
## 2026-11-03 - Manufacturer warranty responsibility and historical contract terms

Owner-directed policy: customers contact the manufacturer and handle manufacturer warranty claims directly. Clearview does not handle or assist with those claims. The owner also explicitly removed the one-year workmanship warranty from new contracts. No other contract terms changed; this is not a waiver of statutory rights. Current terms version is 2026-11-03; complete 2026-08-28 wording is archived independently.

Quote screen, public review/signing and PDF generation resolve the recorded terms version, including signed records without a previously frozen PDF. Existing frozen PDFs remain immutable. Unknown versions fail closed. Older unsigned drafts require Edit and Save to adopt current terms and revoke old signing links before sending/signing again. New quotes use current terms. Invoice print spacing also addresses a live QA case where the contact footer alone spilled onto a second page. Follow-up profiling found repeated whole-line font shaping dominated PDF CPU; quote and invoice wrapping now cache word widths and accumulate line widths while preserving Unicode fonts and pagination.

## 2026-11-03 - End-to-end quote browser QA fixes

Live synthetic quote QA reproduced a customer email failure with Cloudflare outcome exceededCpu. The PDF embedded the 1.1MB web lockup and attachment encoding built per-byte strings/arrays. PDF generation now uses the existing current-brand 256px PNG emblem with the printed company name; representative real-font customer/supplier PDFs are about115KB/112KB (roughly90% smaller). Chunked base64 and typed-array encryption preserve the old ciphertext format, retries reuse saved ciphertext, and delivery history does not fetch attachment payloads. Pre-provider preparation/storage failures are actionable; payloads beyond the safe D1 row budget are refused without sending. Existing signed snapshots stay immutable; new PDF snapshots use template2026-11-03.3.

QA also exposed a revoked signing link inside a retried email after a manual link replacement. Retries now validate their original link and return an explicit conflict for replaced/revoked/expired/missing links, without reactivating it or revoking the newer link. The UI clears conflicted request IDs and requires another deliberate send. Once-shown manual URLs are hidden before replacement/revocation and on uncertain responses, so a stale URL cannot remain available to copy. Quote-list copy now reflects direct customer signature and Start production, without obsolete mandatory Build Plan wording.

Validation: all89 canonical local steps passed before final quote-view hardening; focused delivery and signing-link regressions, legacy ciphertext compatibility and actual-asset byte budgets pass. Browser QA uses clearly labeled synthetic records and Resend test recipients only. Final build, hosted release and post-fix live checks are recorded in the task report; do not infer actual customer-inbox or physical-phone verification from provider test delivery.
## 2026-11-03 - Branded estimate notifications and receipt recovery

Resend estimate-request and estimate-received templates now have versioned HTML/plain-text source in emails/, the current PNG logo, phone-friendly contact actions and clear next steps. Raw variables are retained for subject/text; separate escaped HTML variables prevent form content from becoming markup. Email remains optional, and the form explicitly explains that it enables confirmation. Requests without an email address notify Mark only.

A rare quote-number collision found during the release suite is handled with up to five transactional insertion attempts, preserving the existing short ID format. Only quotes.id uniqueness errors retry; deterministic tests cover rollback, foreign keys and unrelated errors.

Receipt attempts persist status, provider ID and exact retry payload. Failed sends release only their own cooldown reservation; a later form retry reuses the provider idempotency key/payload. Ambiguous attempts older than23h require review instead of unsafe replay after provider expiry. There is no automatic historical resend. Customer replies go to the configured notification inbox. Template variables are registered before API deployment; new HTML is published after the API supplies them. Legacy mail domain stays unchanged.

Verification: estimate endpoint and recent-fixes regressions pass, including rejected/ambiguous sends, concurrency, payload stability, absent email and hostile HTML. Synthetic previews cover320/390/800px and long values; native mail-client rendering and a real customer email are not tested. Full release checks and hosted publication are recorded in the task release report.
## 2026-11-03 - Review badge enlarged-text overflow

Live Columbia validation at 320px and 200% text found a 12px overflow after Google review stars loaded. The badge text column now shrinks and wraps within its flex row, keeping the arrow inside the page. This fixes both footer and CTA badges. Use a loaded review feed when checking narrow/enlarged-text layouts; the empty fallback did not reproduce the issue.

## 2026-11-03 - Columbia mobile refinements

Compact product headers pair each rendering with its series name on phones. Series shortcuts now explain the choice, and spec disclosures have unique accessible names. Responsive image sizes match the narrower phone renderings. All shared estimate links on `/columbia-windows` now carry Columbia scope (header, footer, and sticky mobile bar), including client-side navigation; individual series links retain their more specific scope. At 390px, closed-card stack measured 2816px versus 3092px before (about 9% shorter). Product facts and imagery unchanged. Validation and deployment recorded in the task report; physical-device testing not performed.

## 2026-11-03 - Full quote/invoice audit remediation (batch agents)

Quote/invoice audit items are implemented across accounting, production, document delivery and recovery. Invoice balances/receipts derive payments and credits; original totals remain immutable. Optional due date/instructions, internal overdue reminders, audited credit/void, replacement invoice reconciliation hold, server invoice/payment search/paging are available. A replacement is never a second automatic receivable. No deposit, tax, due-date or payment-instruction defaults were invented.

Production generation preserves actual quantity through an explicit100-opening limit; mismatches block rather than truncate. Concurrent starts return the same job. Revision-guarded quote writes/signatures and audited post-sign private measurement/spec corrections preserve signed commercial records and version active-job snapshots. Separate unsigned revisions and explicit delta change orders reference their original.

Customer sending combines PDF/signing link; signed documents freeze PDF, exact terms/template, signature evidence and SHA256. Delivery histories encrypt token-bearing payloads, support provider-idempotent retries and distinguish accepted from delivered. Invoice PDF/email/share uses branded Unicode fonts. Supplier structured options/per-opening overrides, saved contacts, source-hashed response histories and completeness callouts are internal. Full device drafts recover customer fields, prices, measurements and specs, and reject stale revision restore.

Validation: canonical89 steps passed; real SQLite audit regressions,390/1440 quote/recovery/correction/invoice browser flows passed; Wrangler Pages Functions bundle compiled with pdf-lib/fontkit. Final release checks recorded in HANDOFF. No real recipients contacted or customer data changed during tests. Live verified delivery/bounce tracking needs RESEND_WEBHOOK_SECRET in the actual ClearView Resend account; the connected Resend plugin currently exposes other domains, so no wrong-account webhook was created.
## 2026-11-03 - Columbia Windows product section

Owner-authorized Columbia supplier section: `/columbia-windows`, homepage feature, Services/footer links, and window-features cross-link. Uses attributed, self-hosted supplier product renderings, gallery photos, and glass/frame cutaways, with series-specific specs and estimate scope handoff. Permission and asset/source provenance: `docs/COLUMBIA-WINDOWS.md`. No pricing/warranty or rating claims beyond verified options. Browser coverage: 320/390/768/1440, disclosures, image loading, estimate handoff, navigation, and 200% text. Physical-device testing not performed. All 89 canonical checks accounted for across the full run and focused fixes/rechecks; final 71-page build passed. Production verification pending merge.

## 2026-11-03 - Quote and supplier PDF delivery

Saved quote screen provides customer email through Resend with a PDF attachment, PDF download, native file sharing for text, and explicit supplier recipient plus PDF preview/send. Native sharing cannot preselect a recipient; separate sms: opens the supplied number without an attachment. UI says when a browser requires manual attachment. Server-generated PDF customer copy excludes exact measurements; supplier RFQ includes measured sizes/type and flags missing specifications, excluding customer contact/prices/internal notes. No real messages sent during automated checks. Resend acceptance is distinguished from delivery confirmation. Missing RESEND_API_KEY returns an actionable error.

## 2026-11-03 - Direct quote-to-production handoff

Owner-directed flow: quote → customer signature → Start production. Separate Build Plan approval is no longer required for sharing, signing, or job creation. Starting production snapshots the signed quote and private opening measurements; optional current custom plan instructions are retained. Existing historical approvals remain historical records. Missing measurements remain explicit VERIFY items, never fabricated.

Quote builder has per-opening width/height, room, and measurement type. Values use exact sixteenths and persist in quote_items.measurements_json; public signing uses a whitelist, printable quote uses customer line text, invoices omit the private column. Legacy size pairs in line copy are extracted into private records on save and removed from customer-facing text. New handler and browser regressions cover privacy and handoff.

## 2026-10-31 - Node pin is 22.23.4

Astro 7.4.2 needs Node >=22.23.4. `.node-version`, package `engines`, `build.yml`, `deploy-ops-cron.yml` and the README all say 22.23.4; change them together when Astro raises the minimum again. Detail: .ai/CHANGELOG.md 2026-10-31.

## 2026-10-31 - Desktop header: seven items, two dropdowns

Desktop (1101px and up) primary nav is Services v, Process, Gallery, Reviews, Areas, Resources v, About, then Facebook, phone and "Get an estimate". Services = Replacement, New construction, Sliding glass doors, Siding, Features. Resources = Guides, Tools. A new page goes into a group, not the top level (layout guard 16 caps top-level items at seven). 1400px and below is unchanged: one flat Menu list. Source: `src/components/Header.astro`. Detail: .ai/CHANGELOG.md 2026-10-31.

## 2026-10-28 - Satin brand refresh

Owner-directed ClearView Windows and Trim logo refresh: softer satin artwork, light wordmark, full service name, header/footer, decorative marks, favicon/install icons, schema logo and homepage reveal updated. Asset URLs versioned to refresh caches. 88 of 89 canonical checks passed initially; the PWA icon-file guard was corrected to resolve URL pathnames, then all PWA checks passed. Separate 70-page build passed. Headless Edge checks at 320/390/768/1440 passed without overflow. Production verification pending deployment. Facebook assets are prepared separately; no Facebook account images changed.

## 2026-10-27 - Calling sheet sync activated and verified

The private calling-sync Worker is enabled every five minutes with a dedicated Google identity shared only onto the workbook and no project IAM roles. The key is a Worker secret; its local downloaded copy was removed. Prospects and Phone review remain protected source mirrors; details belong in Call log. See references/calling-sheet-sync.md.

89 canonical checks, focused adapter tests, GitHub build and Pages checks passed. At 22:40 UTC the live scheduled run saved a synthetic call and refreshed the source mirrors. At 22:45 UTC an identical retry saved zero new calls, preserved version 1 and exactly one history entry, and acknowledged Synced again. The test fixture was removed from D1 and Sheets, returning to 94 real prospects unchanged. Authenticated Command Center UI was not verified because Cloudflare Access denied the browser account; the production D1 and Sheets round-trip were verified directly.

## 2026-10-25 - Vancouver 98662 prospect batch

Validation: all 88 canonical local checks and a separate 70-page production build passed after the location-label change.

Loaded 47 new private prospects and 47 sourced enrichment records from the user-supplied CSV into the confirmed production QUOTES_DB (Mark's account); no ID duplicates with the existing batch. Clark County assessor GIS returned 44 unique exact parcel matches: 29 meet the residential/build-year checks, 12 built at/before 1978 are omitted by the deployed cutoff, and 6 records remain on property verification holds (3 unresolved parcels, 3 nonresidential classes). Source-only grouping yields 25 numbers-to-verify records and 10 contact/property holds among 35 visible new records; existing company suppression also applies. Supplied file has 192 phone entries, 96 DNC flags and 43 records with email. No fresh registry screen or phone-owner verification was performed; property age does not establish window condition or intent.

Private artifacts are ignored under data/skip-trace/import-98662; contact data and research rows are not committed. Production post-load aggregate counts confirmed all 47 prospects and 47 enrichments. Header is generalized from Battle Ground/98604 to Clark County and the existing search placeholder mentions ZIP so both batches are represented accurately. No inbound inquiry, quote, job, outreach or suppression record was created or changed. Local checks and release evidence are in the task's Vancouver batch logs.

## 2026-10-25 - PR 307 conflict resolution

Validation after conflict resolution: all 88 canonical steps and the separate 70-page build passed. Synthetic Chromium checks passed at 320/390/768/1280 pixels and 390 pixels with 200% text. Live authenticated UI is unverified behind Cloudflare Access; preview/production deployment verification follows in PR 307.

Merged current main c3ad48e into the construction-year cutoff branch, preserving both sets of entries in STATE, CHANGELOG and HANDOFF. No prospect-code conflicts. Also corrected the new quotes-page test's Windows drive-path handling with fileURLToPath; the prior URL.pathname conversion produced C:\C:\... on Windows. Registry screening remains incomplete: 1Commerce's profile is activated, but ClearView's client/seller profile still needs its own required details and subscription. Authenticated production UI currently reaches Cloudflare Access sign-in. Release validation and merge result are recorded in the task's merge307 logs and PR 307.

## 2026-10-25 - Command Center hardening batch landed

All state-changing internal handlers go through `functions/internal/_lib/request-guard.mjs` (origin, size cap, JSON 405); internal pages load through `src/lib/internal-fetch.ts` (`fetchJson`, `esc`) and `src/lib/load-failed.ts` (`loadFailedNode`) and money through `src/lib/money.ts`. New code should use these, not a local copy. Canonical suite is 88 steps; the Command Center audit is clean (0 problems).

Known gaps, in order of how much they matter:
- Mail-sending endpoints (`mail-test`, `review-request`) and the others rely on browsers sending `Origin` or `Sec-Fetch-Site`; a request carrying neither is allowed by design (`sameOrigin`).
- Login `next` check uses `startsWith('/internal')`, so `/internalfoo` passes (same site only; tighten to `/internal` or `/internal/`).
- Logout is origin-only. A browser that sends `Origin: null` would get a JSON 403 and stay signed in; check on a real phone.
- None of the AI handlers (copilot, copilot-summary, lead-analyzer) has its own rate limit; `copilot-summary` throws (not a clean 503) on a brand-new database without `follow_up_tasks`.
- `jobs/new.astro` and the field/closeout save paths keep a raw `fetch` (multi-error validation lists, offline semantics).
- A PATCH on a quote with a JSON `null` body still returns 500.
- Not checked in a browser: 390/1440 px screenshots and forced 401/500 on Build Plan, Invoices and a few pages (units 5, 6, 8 viewed only some); the audit and `test:all` cover them.

## 2026-10-25 - Prospect construction-year cutoff

ClearView's inclusive 1978 cutoff is enforced by the private prospect API: known homes built in 1978 or earlier are omitted, and unknown/uncertain build years or unresolved parcel exclusions stay on hold. Stale-tab writes cannot advance excluded homes; do-not-contact remains available and still suppresses numbers company-wide. Original source records and history are retained. The card explains property eligibility independently of DNC warnings. Live read-only D1 audit confirmed 47 records: 6 at/before 1978, 24 later years, 17 without a year; later years still require confidence/parcel checks. No source contact rows were committed or deleted.

Validation: all 77 canonical local steps and a separate 70-page build passed; SQLite tests cover inclusive cutoff, unknown/low-confidence years, stale writes and retained do-not-contact suppression. Registry screening has not occurred: business access is not yet set up, and the login route returned technical difficulties. Registration is reachable; authorized representative identity, business address/contact details, certification and account credentials must be completed with the user. GitHub publication and authenticated hosted UI remain pending.

## 2026-10-25 - Prospect phone numbers visible on cards

Phone numbers now appear directly below each prospect address with readable formatting and the existing DNC, company-block and unverified warnings beside each number. Replaced the ambiguous Phone review needed label with Numbers to verify and Contact hold; a missing number explicitly says No phone numbers supplied. Mailing details and emails stay expandable. No contact data, API, suppression or outreach behavior changed. All 77 canonical steps passed, including build; synthetic Chromium checks passed at 320/390/768/1280 pixels and 390 pixels with 200% text, covering visible numbers without expanding details, warnings, no-number state, phone search, group filters, escaping and section overflow. Evidence is in the task workspace: prospect-phone-browser-results.json and prospect-phones-phone.png. Independent hosted build and authenticated live UI remain to verify after GitHub publication.

## 2026-10-25 - Supplied Command Center patch verification

Applied the supplied ClearView_Command_Center_Changes.patch against current main 0941fa6 for GitHub publication. It contains the private skip-trace prospect queue and sourced window-priority research. All 77 canonical local steps passed, including the Astro build and new skip-trace handler/SQLite tests, using Node 26.7.0. No private contact rows or enrichment files are included. Production data-load counts and binding claims below are from the supplied implementation handoff; they were not revalidated in this publication session. Authenticated live UI and physical-phone behavior remain unverified. The historical GitHub access failure below describes the original implementation session.

## 2026-10-25 — Private skip-trace prospect queue

Leads now includes a separate Skip-trace prospects section. DataSkip contact research stays in D1, outside inbound inquiries and conversion totals. Private loader: `node scripts/build-skip-trace.mjs input.csv batch-name` writes git-ignored parameterized load JSON under `data/skip-trace/`; load only into the database bound to the production Pages project (confirmed QUOTES_DB 5bd299fc-0ca2-4d75-94f5-95c3943e9d79 in Mark’s account). No contact rows or enrichment should be committed. Reimports preserve workflow fields. API is authenticated, private/no-store, explicit-load only, excluded from service-worker API caching. Source DNC/record flags, company suppression, status, notes and follow-up dates are visible; date/status validation and optimistic concurrency protect saves; append-only history records changes. Do-not-contact is not reversible here and suppresses supplied valid numbers company-wide. Blank DNC fields are unverified; there are no direct call/text actions or automatic outreach. Current source has 47 distinct Battle Ground properties, 195 phone entries (123 DNC, 72 blank), 40 records with email, 14 hold and 33 needing phone review. No property condition/buying-intent claims. New test: `npm run test:skip-trace`.

All 47 private records and 33 sourced address-enrichment records are loaded into the confirmed production D1 binding. Research yields 30 build years; ranking: 6 higher, 14 medium, 9 lower, 3 excluded pending dwelling/parcel verification, 1 unranked due to conflicting construction years. Priority is an explicit age-based heuristic, not need/probability: 40+ years 60, 25–39 45, 15–24 30, under 15 10; documented original/single-pane +30 (cap 90), replacement/new windows -35 (floor 0). Sources/confidence/limitations are attached; no current defects were verified. Script `build-skip-trace-enrichment.mjs` validates private research-address matches and creates ignored load JSON. Final rebased source passed all 77 canonical local steps (including build) and the new handler/SQLite tests. GitHub publication is blocked: CLI push has no credentials and the connected integration rejects create-tree with HTTP 403 Resource not accessible by integration. No remote branch, PR or deploy was created. Local branch codex/skip-trace-prospects contains the complete implementation; rebase/verify against current main, then push and deploy after repository write access is repaired. Cloud browser reaches production Access sign-in wall; authenticated live UI cannot be inspected in this session. Local synthetic browser navigation was connection-refused; no UI pass claimed. No authentication settings changed.

## 2026-10-25 - Setup check on Tools

A missing key or binding used to show up only when a feature quietly stopped working (Record saying "Voice is not connected yet", drafting failing). Tools now has a **Setup check**: plain yes/no for the database, sign-in, voice (the `AI` binding), AI drafting (Groq/Gemini keys), email (Resend), the new-lead phone alert, job photo backup (R2) and spam protection, each saying what it unlocks and where to fix it, anything needing attention listed first. It also checks what only the phone can know: whether the site's own Permissions-Policy blocks the microphone on these pages (read from a HEAD request to the page itself), whether the browser can record, and whether the phone has blocked the microphone. It never returns or shows a value (`test:setup-check` checks that no secret appears in the response). Sign-in notes when the session secret still uses the legacy misspelled name (works, rename when convenient). This replaces the by-hand "pre-flight" checks I listed for Mark's phone.

## 2026-10-25 - Payments keep a history; customer search fits a phone

**Payment history.** Each job stores one "paid to date" number that used to be overwritten, so a mistyped payment and its correction left no trace. New append-only `job_payment_log` (created on first use): a row is written, in the same batch as the update, whenever the paid amount or the method changes (not for a note alone, and never for a refused change). The Payments page shows "History (n)" under each job: "+$3,000 received", "$500 taken off (correction)", "Method changed", with the paid-to-date and method; the newest eight are listed, the full record is kept. Nothing updates or deletes it. The invoice still follows the payment as before. `test:payment-history` (CI).

**Search placeholder.** "Find a customer" said "Name, phone, address or quote number" and was cut off on a phone ("quote numbe"); now "Name, phone, address, quote #", guarded in `test:internal-mobile`.

Reviewed and left alone: the Today, Leads, Jobs, Payments and Dashboard phone screens (seeded, 390 px) look right; the long comb of letters on Today is the audit's deliberate long-word stress data wrapping correctly.

## 2026-10-25 - Command Center: is voice quoting being used, and laptop page titles

**Usage counts.** New `feature_usage` table (created on first use; a day, a feature and two counts, nothing else) written best-effort by the dictation and draft endpoints, plus two events the quote page reports after a save when drafted or Measurements lines were actually kept. Shown on Tools ("Voice quoting and Measurements, last 30 days", with a retry). This is the evidence the 90-day audit needs, and it makes a feature that quietly fails visible. `test:feature-usage` (CI). The table helper remembers its table per database object, not globally (a second or restored database would otherwise never get one).

**Laptop titles.** Every Command Center page title was the marketing site's 74 px display size on a laptop (a long-listed open item); now about 41 px at 1440 wide, phone unchanged. Guarded in `test:internal-mobile`.

**Production reality check (read-only, counts only).** In the Cloudflare account that owns the Pages project (Mark's), database `clearveiw-quotes` (5bd299fc...) held 2 leads (latest 2026-10-22), 0 quotes, 1 job, 0 invoices. A second database with the same name (4700b6f7..., the id in `wrangler.toml` and older notes) exists in Keith's account; a read of it was blocked by the permission system and not retried. **VERIFY (Keith):** which database the live Pages binding uses, and whether Mark has quoted anything through the Command Center yet. Until quotes are being saved, more quote tooling is ahead of revenue (Cathedral order).

## 2026-10-25 - Measurements to quote handoff, and sturdier audio capture

**Correction:** I told Keith nothing connected the Measurements worksheet to the quote builder. That was wrong. An import already existed, hidden in `InternalLayout.astro` (from the Google operations commit): it clicked the Add line button for each opening and wrote labels like `Kitchen — Double-hung — 35.5" W × 47.75" H` (decimals, which the Build Plan cannot read), silently skipped types not in the price book (bay/bow, entry doors), used a pop-up, and could not be undone. Replaced by a proper panel on the quote page (see `.ai/workflows/quote-dictation/CONTEXT.md`): previewed, standard `35 1/2 x 47 3/4` sizes, every type defined (price-book window line or unpriced $0 custom line), exact Undo, no duplicates, notes written once; the Build Plan reads its sizes. The old code and its CSS are removed.

Audio: recordings are saved on the phone before sending and sent on their own when the signal returns (a reload offers them with Retry / Delete, never sends them unasked); a live level meter and a "not hearing anything" warning after six seconds of silence; optional spoken read-back of sizes after the microphone is off. Tests: `test:measurement-handoff`, `test:audio-capture` (CI) and browser flows 14 to 18 in `scripts/audit-quote-dictation.mjs` (18 flows, including the meter against Chromium's real fake microphone). Caught and fixed on the way: the shared `.choice` label rule never wraps, which pushed the page 24 px sideways at 390 px. **VERIFY on a phone:** the meter on iOS Safari (AudioContext needs the tap that starts recording), recordings sent after a real dead zone, the spoken read-back voice.

## 2026-10-24 — Supplier-ready quote list

The quote builder now has a Format for supplier button. It previews selected current/unsaved line labels and quantities; sizes already in labels carry through. Mark can exclude labor/repairs and add explicit units/specifications/reference/message, then copy, download text/CSV, open an email draft, or use native Share where available. Structured prices/totals/discounts, customer fields, line descriptions and internal/rough notes are excluded; no AI, new API, auto-send, purchase order or quote mutation. Missing product facts remain to confirm. Changed source lines/type or invalid typed quantities disable sharing until regeneration, which retains supplier edits for surviving lines. Preview-only details are not persisted. CSV formula protection and bounded email fallback are tested. Contract: .ai/workflows/quote-supplier-list/CONTEXT.md. Released in PR #301 (merge 9f32ba3). All 70 canonical checks and the separate 70-page build passed; GitHub Build and Cloudflare preview e0b65e61 passed before merge. Live authenticated New Quote verified with an unsaved synthetic line: dimensions/quantity output, copy success and 390px layout without overflow; no quote saved and no message/order sent. Seeded local edit-draft entry and add/remove/quantity freshness, privacy exclusions, invalid/empty selections, retained details, long-email fallback, clipboard-denied fallback and CSV initiation checked. Local widths 320/390/768/1280 passed. At 390px with 200% root text, existing Rough notes children overflow (547px); the supplier section fits. Physical phone/native recipient sharing/email client were not exercised; downloaded CSV bytes are covered by helper tests, browser initiation only. Live PWA health passed on build 1792885519000-9f32ba3; internal routes remain gated. Evidence: task outputs/supplier-list-qa-2026-10-24.md, supplier-list-live-phone.png and test/build/PWA logs.

## 2026-10-24 — Owner-requested sheathing wording

Changed the first site-preparation checklist line on /new-construction to exactly: Have the sheathing and house wrap installed. The second line and other sections remain unchanged. No metadata, FAQ, guide index or business-fact changes.

Validation: all 68 local test steps and separate 70-page build passed. Production deployment 61d84e83 (1ea864d) verified in Chrome with the exact line. Screenshot: task outputs/sheathing-wording-live-2026-10-24.png.

## 2026-10-24 - Sizes the way the trade writes them: 35 1/2 x 47 3/4

Mark asked for exact dimensions from the audio, shown and taken in industry format (slash fractions, not dashes). New `functions/_lib/dimensions.mjs`: exact sixteenths of an inch, no floating point; reads "35 1/2", "35-1/2", "35.5", "35½", "thirty five and a half", "3 foot 6" joined by x / by / times; writes `35 1/2 x 47 3/4` (width x height). Used by: the transcription endpoint (rewrites sizes in the transcript and reads them back), the draft validator (a size must match one in the notes exactly; the model can no longer introduce, swap or combine numbers; a forgotten size is taken from its own evidence phrase), the quote line label (size last), the Build Plan (prefills the opening's dimensions, still "VERIFY at site"), the Rough notes box (`Sizes heard` list), the **Measurements** tool and **Field mode** width/height/depth/sill inputs (text fields that take "35 1/2" or "35-1/2", rewrite to the standard form, mark and refuse a size they cannot read, and have 1/8..7/8 buttons because a phone keyboard has no easy "/"). Storage is unchanged (plain inches, exact to 1/16), so saved worksheets and evidence keep working; an older decimal that is not a multiple of 1/16 (35.38) is shown as saved, not changed. Honest limit: speech recognition will still mishear sometimes; the design makes that visible (the size is shown three times in the standard form) rather than claiming it never happens. `test:dimensions` (CI). **VERIFY with Mark on a phone:** a spoken size of each kind, and that "x 4 1/2" depth/sill fields feel right.


## 2026-10-24 - Build Plan: extras are not windows

Found while tracing voice-drafted lines downstream: every quote line became one Build Plan opening per unit, so a "Rot repair at sill" or "Trim" line became a phantom window in Field mode and closeout (which cannot finalize until every opening is complete). Now a line is left out of the openings only when it clearly names an extra (trim, rot, repair, haul-away, permit, paint, siding, labor...) and no window or door word; anything doubtful stays an opening. Excluded lines are listed in the plan's VERIFY section with their quantity, the source snapshot still covers every line (stale detection unchanged), and the quote-quantity warning counts openings only. Knowledge version not bumped; existing saved plans are untouched until regenerated. `test:plan-extras` (CI). **VERIFY with Mark:** the word list (`EXTRA_WORDS`) matches how he words extras; a line he writes as only "Bathroom 24x36" stays an opening by design.

## 2026-10-24 - Rough notes: bug-hunt fixes

Reviewed the dictation code adversarially. Fixed: (1) stopping a recording at once (or a clip with almost no audio) left "Writing out what you said..." on screen forever and kept the draft-on-stop flag armed; it now says "I did not hear any words" and sends nothing; (2) notes typed while editing a saved quote were stored and offered on the next new quote. Header rule re-verified with Cloudflare's own parser (`wrangler pages dev` on a copy of `dist/`): `/` serves `microphone=()`, `/internal`, `/internal/login` and `/internal/quotes/new` serve one `microphone=(self)`. The `windowsbyclearveiw.pages.dev` host still showed the old policy; it is a different, older deployment (it has no `/ops-sw.js`), so it says nothing about this site. The real site sits behind Cloudflare Access, so the live header needs Mark's signed-in browser (devtools, Network, response headers).

## 2026-10-24 - Rough notes: microphone control, and the policy that was blocking it

Mark's phone kept saying to change the microphone in browser settings. Root cause: `public/_headers` sent `Permissions-Policy: microphone=()` on every page, which blocks the microphone for every browser no matter what the user allows. `/internal` and `/internal/*` now replace it with `microphone=(self)` (camera and location stay off; public pages unchanged; `!` removes the inherited header so no duplicate policy is sent). The page also gets an **Allow microphone** button, a microphone picker (remembered, locked while recording, falls back if unplugged, refreshes when a headset connects), specific errors (blocked, no microphone, another app using it) and, when the browser really has blocked it, iPhone/Android/desktop steps with **Check again**. **VERIFY after deploy:** the live `/internal/login` response carries `microphone=(self)` and a real phone shows the permission prompt; a page can never override a block the user already set.

## 2026-10-24 - Quote builder: $0 lines cannot slip through

Follow-up to Rough notes (drafted extras start at $0 for Mark to price). The quote builder now says live how many lines are still at $0 and highlights their price fields; saving with any $0 line asks first, listing them (a deliberate no-charge line is still allowed). The quote page's Prices panel shows the same count and highlight for a draft. No server or schema change; the server still accepts $0. Browser-checked in `scripts/audit-quote-dictation.mjs` (flow 8).

## 2026-10-24 — Marketing visual refresh

Public-only marketing stylesheet tightens section/CTA spacing, scales headings for phones, gives four service heroes a shared directional photo overlay and consistent estimate/call actions with original project-specific links retained. Header social SVG sizing is corrected across Astro component boundaries, social links are quieter and hidden on phones, and an estimate button is visible on menu-based desktop layouts with a large-text container fallback. Existing bottom phone actions remain. Home service cards and guide cards have consistent spacing; review/credential treatments are quieter. Existing replacement/siding/new-construction project sections move earlier; new construction shows its photos in a full-width row instead of a tall column beside short text. Public typography/header/grid changes do not apply to the internal layout. No new photos, facts, tracking or external dependencies; all service attribution parameters and builder handoff links remain. Validation: all 67 local test steps passed against current main; separate 70-page build and final layout guards passed. Chrome checks passed 32 responsive page scenarios, eight at 200% text, and three wide-desktop header sizes. Builder estimate handoff and menu/Escape behavior were verified without submitting a lead. PR296 and PR297 merged; production b6a598eb/dc6f5c6 verified the full-width photo row and guide cards. Final credential selector adjustment 97b5d8f passed layout/build checks and production de28b583 now shows consistent credential colors. Live phone checks at 390px show no overflow; all temporary emulation/text overrides were cleared. PWA health passed. No physical-device, full manual accessibility or new field-CWV measurement was performed. Evidence: task outputs/marketing-visual-refresh-2026-10-24.md and live screenshots.

## 2026-10-24 — Simplify new-construction preparation copy

Reworded the screenshot-highlighted preparation section: Before we install the windows; direct instructions to have wall panels/house wrap in place and keep openings clear; plan siding/stucco after installing and checking the windows. Replaces protective-wrap/exterior-finishes/scheduled/walkthrough phrasing without changing the existing work sequence. Only this section was reviewed; no other copy, metadata, FAQs or guide index changed.

Validation: all 66 local test steps and separate 70-page build passed. PR294 merged as 295f02c after GitHub Build run 972 and Cloudflare Pages passed. Hosted preview 400d8193 and production fd819bcf were inspected in Chrome; the revised heading and both lines are live. Evidence: task outputs/new-con-preparation-live-2026-10-24.png.

## 2026-10-24 — Plain installation wording across the site

Replaced installation-related set/sets/setting wording in seven city pages, shared photo captions and alt text, homepage and About/Process copy, the estimate form, two guide frontmatter fields (one FAQ answer and one image description), and the internal field installation instruction. Uses install/installation to match Keith’s direction; no new business facts. Kept unrelated uses such as thermostat settings, plan sets, cookies and code identifiers. The guide body/title/description chunks consumed by build-guides-index are unchanged, so no embedding rebuild is needed. Reviewed the public source inventory for this wording only; this is not a full copy review of every page.

Validation: all 66 local test steps passed; final terminology/SEO checks and separate 70-page build passed. PR293 merged as 2ec2978 after GitHub Build run 969 and Cloudflare Pages both succeeded. Independent preview 844187c1 and production deployment baef5206 were inspected in Chrome. Production Vancouver body/FAQ, estimate form choice and new-construction image descriptions use the revised wording; the new-construction siding link and requested removals remain live. Production PWA health passed. No physical-device testing was performed.

## 2026-10-24 - Rough notes: native-feel pass

Second pass on the same feature after a self-review for phone use: drafting is incremental (only new words, so recording room by room never duplicates lines, and editing drafted words asks before replacing); lines draft by themselves when recording stops (checkbox, on by default); the Record button shows a live timer and state; clips are added in the order spoken; a failed clip is kept for Retry; a locked screen ends the recording and still sends what was captured; unsent notes survive a reload for 12 hours; spoken sizes ("thirty six by forty eight") and punctuation no longer fail the validator, while invented sizes still do. Drafts per 15 minutes raised 30 to 60. Real-browser check: `scripts/audit-quote-dictation.mjs` (7 flows, fake microphone). Still unverified on a physical phone.

## 2026-10-24 - Rough notes to draft quote lines (voice or typed)

Mark asked to quote by voice while walking a house with the customer. New **Rough notes** block on `/internal/quotes/new`: he records short clips (or types, or uses the phone keyboard microphone), the words land in a box he can correct, and **Draft lines from notes** adds editable lines to the quote table. Per Mark: the AI does not price. Window lines start at the same price-book suggestion as *Add line* (his $850 slider, range midpoints otherwise); trim, rot, extras and every line on a siding quote start at $0 and are highlighted until he types a number. Room goes in the printed label; sizes and remarks go to the internal notes only. Empty customer fields are filled from the notes; filled ones are untouched. *Undo draft* removes the lines. Nothing is saved until Mark saves.

Pieces: `functions/internal/api/quote-dictation.js` (Workers AI Whisper via the existing `AI` binding; audio never stored or logged), `functions/internal/api/quote-notes.js` (Groq, Gemini fallback), `functions/internal/_lib/quote-notes.mjs` (deterministic validator: price-book ids only, whole quantities, no size unless its numbers are in the notes, no price field), `src/lib/quote-notes-lines.ts`, workflow `.ai/workflows/quote-dictation/`. Pressure test: revenue-path feature on existing infrastructure (no new provider, binding or table); cost about 47 Neurons per audio minute, inside the free 10,000 a day. `test:quote-dictation` (CI step; mutation-checked for the size and id gates). Needs no new binding in production (the `AI` binding already exists for Ask photos). **VERIFY with Mark on a real phone:** recording format on iOS Safari with Whisper, accuracy in a noisy house. **Recording rule:** Washington needs every party's consent to record a conversation; the page says so and recommends dictating his own notes. Not legal advice; Keith may want counsel to confirm. Phase 2, only after Mark uses it on about five real quotes: room-by-room Measurements and photo tagging.


## 2026-10-24 — Separate permit research from Analytics

Supplier permit list and public Permit leads now live together at /internal/permits with a Permits navigation entry on desktop and in the phone More menu. Analytics no longer renders either list, includes the contact dialog, or requests either permit endpoint; requests-to-revenue, lead-source reporting and GA4 remain. The new page retains summary charts, explicit list loading, group filtering, spreadsheet download, builder connections and do-not-contact/call-log controls. Existing authenticated endpoints, D1 data and no-store boundaries are unchanged; no supplier data was loaded or copied into git. Expired permit fetches return to login with the Permits return path. Navigation and separation guards plus the relocated browser contact flow cover the move.

Rewrote the full new-construction page in plain language under the owner’s expanded request: hero explicitly includes siding with a /siding link, From plans to install retained, estimate instructions, preparation notes, job steps, site checklist, photo headings/captions and contact prompts simplified. Removed the three highlighted checklist lines and the full Clearview / Builder scope block, its data and unused styles. HowTo steps mirror the visible list; schema/meta descriptions use the revised language. Business details, photos, shared gallery captions, link destinations and builder form prefill remain. No new figures or timing promises.

Validation: all 66 test:all steps and separate 70-page build passed. Targeted reports browser audit passed 40 scenarios with zero problems (not the full Command Center audit). PR291 and PR292 merged; PR292 production deployment 520a6b53 serves the full rewrite, siding link and requested removals. Signed-in production Analytics made no permit requests; Permits navigation and sections were verified. Desktop and emulated phone checks passed; physical-device testing was not performed.

## 2026-10-23 - Live GA4 automatic scroll context repair

GTM-WGCFVHQM version 17 is Live (3:56:41 PM PDT). New setup-only Google Tag - SPA context update (55) sets update=true, send_page_view=false, and captured page_location/page_title/page_referrer DLVs before existing Google Analytics GA4 Event (4). Exactly two tags changed. Initial privacy/campaign flags, conversion gates and non-production blocking remain. No runtime source or Pages deployment change.

Live baseline reproduced stale homepage location on replacement scroll. Preview verified three setup/page-view executions across home -> replacement -> siding with no extra page views. Fresh non-debug production verified correct replacement and independently siding 90% scroll locations, titles and homepage referrers, HTTP 204; one page view per visited route. Initial production checks retained older behavior before a fresh uncached container load; temporary cache bypass was restored. GA4 property 552113896 Realtime scroll/page_location showed replacement (2); this QA window includes prior failing tests and is not a customer baseline. Historical attribution is not rewritten. test:analytics and test:ask-handoff (23 groups) passed.

Scope limit: enhanced scroll did not repeat on the next virtual route after already firing in the same document; this change repairs context and does not implement a custom per-route depth counter. Ahrefs tag 18 is Once per page; extra Meta-generated GA4 tags 32/33 stay paused. Google/Meta/Ahrefs cache estimates are vendor-controlled; first-party hashed assets already have one-year immutable caching. Gallery first six items use responsive WebP thumbnails with separate full-photo links, so original detail was retained. Remaining physical-device, field-CWV and full manual accessibility checks are unverified. Evidence/report: task outputs/clearview-scroll-context-repair-report-2026-10-23.md.

# ICM State â€” 2026-10-01

## 2026-10-23 - Verified mobile LCP and captured GTM page context

#289 and #290 are live (runtime code through 84f363f). Production mobile LCP fell from 8.0s to 2.3s in two post-fix PSI runs; performance 91 then 90, accessibility/best-practices/SEO 100. Final responsive image opportunity is 4KiB versus 156KiB. Both code batches passed all 66 local checks, separate builds, GitHub CI and hosted/production checks. #290 production deployment: 336f3560-8c52-4725-bdfb-bd2a34a84241.

GTM-WGCFVHQM version 16 is Live: Preserve captured page context for queued SPA views (3:30 PM PDT). Four new Version 2 DLVs map page_title/page_location/page_path/page_referrer; Google Analytics GA4 Event now uses these captured payload values instead of live browser variables. Exactly four variables and one tag changed from a clean workspace. Same events/triggers, consent and lead acceptance. Home -> replacement -> estimate emitted three correct page_view locations/titles/referrers, each HTTP 204; this is transport evidence, not GA4 processed attribution or a new conversion. JS - Safe Referrer remains for other tags; do not restore it as the page_view mapping.

Remaining: vendor JS/cache opportunities; enhanced-measurement scroll showed original entry URL with a later title during SPA navigation and needs separate context repair; earlier full-gallery warnings retain original detail. No physical phone, full manual accessibility certification, field-CWV or new accepted lead checked. Evidence report and sanitized request artifact are in the task outputs.

## 2026-10-23 - Responsive service tiles and logo sizes

#289 is live as a1782f9 (Cloudflare 1c298b44-63f5-423f-a8da-be23b95cdf96). Production mobile PSI at 3:17 PM measured 91 performance / LCP 2.3s / accessibility 100, versus 66 / 8.0s immediately before; GA4 page_view dispatch received HTTP 204. This is lab/transport evidence, not field-CWV or a verified lead receipt.

Home service image sizes now follow the actual 900px one-column breakpoint and max(frame width, frame height * source aspect ratio), with the 320-460px height clamp retained. This avoids the desktop crop multiplier on phones and fixes undersized images at 801-900px. Header/footer/kicker marks select 64/128/256px WebPs for their rendered sizes; new files are 2,582 / 6,786 bytes, originals retained. Browser checks at 390/850/1440px verify expected file selection and no overflow. Photo quality, framing and full-gallery downloads remain unchanged. Full suite and hosted/production checks accompany release.

## 2026-10-23 - Let the hero paint before marketing evaluation

Hosted builds exposed the concurrent Astro 7.4.0 update requiring Node >=22.22.0 while repo/CI still pinned 22.19.0. Raised .node-version, package engines and CI pins to 22.22.0 so the already-merged dependency can deploy; no runtime binding/security changes.

The unchanged #288 preview without the production GTM container measured mobile 98 / LCP 1.9s versus production 70 / 8.0s. Browser traces also show Google/Meta work competing during loading. The GTM bootstrap still initializes the same ordered dataLayer immediately, but waits for the hero load/error and two animation frames before inserting the asynchronous container. Pointer/keyboard interaction, pagehide and a 2s bound can start it earlier; all paths deduplicate and remove listeners. Other routes wait only for the initial frame boundaries. No tag, event, consent setting, conversion gate or hostname guard changes. Tests execute paint ordering, queued page/lead events, pending/failed image, fallback and interaction races. Actual production performance and GA dispatch require release verification; do not infer them from local tests.

## 2026-10-23 - Public loading repair

Follow-up: #287 is live as 55b873b; accessibility reached 100, but the first post-release mobile run still reported 8.0s LCP and 71 performance. A follow-up preloads the same responsive hero candidates in the head, uses synchronous decoding, removes phone photo transitions and delivers the shared logo mark as a 20,866-byte WebP. Do not claim an improved performance score before measuring this follow-up.

Dependency follow-up: lockfile resolves Zod 4.6.7, patching GHSA-mrhx-c7xc-m3w5 (affected below 4.6.6). npm audit reports zero vulnerabilities; no claim of a demonstrated public-site exploit.

Homepage text/actions/credentials render immediately. The responsive photo is high-priority and visible by default, including without JS. Phones <=640px, reduced motion, Save-Data and 2G/3G skip decorative video; desktop requests one optimized 643,683-byte MP4. The reveal is the same five-second take at 1280x720, original sources retained. Binding is idempotent and pauses on page swap. Estimate security-check errors now offer retry and clear on recovery without clearing inputs or unrelated errors; token verification and lead tracking remain unchanged. Executable tests and release evidence accompany the branch. Gallery full-photo compression and real-user Web Vitals remain follow-ups.

## 2026-10-23 - Quote to paid: one path, one Next button, folding Build Plan

Keith: the quote and job flow still feels rough. Walked it on a phone (lead, quote builder, saved quote, Build Plan): the real problem was that nothing said where a customer was or what to do next, each page knew only itself, and the Build Plan was 13,000 px long. Added a shared path card (steps from quote to paid, the current one marked, one Next button, including Create the job in place) to every quote and job page, driven by `/internal/api/flow`; the quote page's old page-local "next step" panel is gone. The Build Plan's six sections fold (item counts in the heads; on a phone only Openings and Do-not-guess start open): 13,000 px down to about 6,700. No production step.

## 2026-10-22 - No siding dollar figures anywhere

Keith (from Mark): remove any dollar pricing from the siding; it should just say priced by the square foot and what that includes. The public page already printed no figure; the remaining figures were the earlier labor-only rates (src/data/siding.ts (deleted 2026-10-22), now deleted) that preset the internal siding quote builder and its hint ("labor starting rates", a dry-rot dollar range, "siding material is a separate line"). The builder now asks for the kind of work, **Price per sq ft ($)** (typed by Mark each time) and the wall area; nothing is preset, and the hint says materials and labor are included. Figures were also removed from `.ai/WORKING.md`, `HANDOFF.md` and the copy reference. VERIFY for Mark: on a siding quote he must now type the per-square-foot price himself (it is not remembered between quotes). No production step.

## 2026-10-22 - Text and Directions links

Keith asked to keep improving Command Center UX. Pressure test: two small, daily-path links, no new data, no schema. New `src/lib/contact-links.ts`: a **Text** button (`sms:+1...`) next to Call on Leads, Today and Follow-up and beside the phone on the job page; a **Directions** button (Google Maps) beside the address on the job page and in Field mode's header. A number that is not a 10-digit US number, or a job with no street address (a city alone), gets no button. Customer numbers only: the licensed supplier permit list still never links a homeowner's number. No production step.

## 2026-10-22 - SPA page-view and referrer repair

Live GTM's JS - Safe Referrer read document.referrer for every event, so client-side navigation reused the original entry referrer. BaseLayout now sets clearviewPageReferrer to the previous public route before emitting spa_page_view. The matching GTM variable source is documented in docs/GTM-SPA-REFERRER.js; it falls back to document.referrer before initialization and strips queries/fragments in both cases. No event names, campaign variables, conversions or production-host guards change.

Page views now capture title, location and referrer synchronously on astro:page-load rather than in an idle callback that could observe a later route. A repeated event for the same main element is ignored, while a newly rendered back/forward visit counts. Regression tests execute the actual tracker for initial/direct/invalid referrers, duplicate events, consecutive navigation and back visits, and execute the GTM variable's fallback/privacy behavior. This fixes future navigation pathing; it does not reconcile the historical GA4/GSC discrepancy or rewrite earlier data. Deployment and actual GA4 receipt are recorded with the release.


## 2026-10-22 - Audit link recheck and gallery full-photo delivery

Rechecked the audit's municipal 404s live. Ridgefield Home Improvement currently returns 200 and works in Chrome, so retained its correct URL. Battle Ground's legacy FAQ.aspx?QID=275 now redirects; the permit guide links directly to the verified current /m/faq?cat=56#question-275 answer. Confirmed the same-size exemption in the official answer. No permit claims, FAQs, titles or descriptions changed. A scan of 34 public pages found 13 unique external anchor destinations and no repeatable 404. Camas and La Center rejected the automated client but both worked in Chrome; retained their official sources.

GalleryAddition now opens a generated quality-85 WebP at the full native resolution instead of the source JPEG. The 22 full photos total 16,801,528 bytes versus 25,873,822 source bytes (35.1% less). Thumbnails, source photos, captions and alt text are unchanged. Six full photos still exceed 1 MB; preserved native resolution and quality rather than claiming the warning is eliminated. Existing build pruning removes only unreferenced originals. A built-file regression check verifies full native dimensions, no embedded private metadata, generated-file existence and at least 30% total size reduction.

Validation: link-only baseline passed all 63 suite/build steps; image build and 20 image-delivery groups passed. Final combined suite/hosted checks are recorded with the release. Ask index dry run found 50 source chunks; a real rebuild was attempted and refused because local Cloudflare AI credentials are absent. The checked-in Gemini index does not contain this permit guide or either old municipal URL, so this link-only change cannot leave a stale URL in it. Broader Ask content coverage/re-embedding remains a separate follow-up.


## 2026-10-22 - Siding page: pricing list removed

Keith (from Mark): remove the per-type "Labor priced per square foot" list (new construction, existing home, board and batten, cedar, tear-off and plywood, dry rot) from `/siding`, because all siding is priced by the square foot with labor and materials included. The pricing section now says so in one sentence and keeps the square-foot definition; the "How much does siding cost?" answer says materials and labor are both in the square foot price (it also feeds the page's FAQ structured data). No dollar figure appears anywhere. VERIFY for Keith/Mark: the internal siding quote builder still uses the earlier labor-only rates ($2 to $4 per sq ft) and labels them "labor"; if the all-in rate differs, those numbers and labels need Mark's confirmation. The dry-rot FAQ answer (extra labor, its own line) was left because it was not part of the removed area.

## 2026-10-22 - Production analytics and confirmed lead collection

The production marketing container now loads only on windowsbyclearview.com and www.windowsbyclearview.com. Pages aliases, previews, local hosts and lookalike suffixes are excluded by an executable runtime hostname check. Removed the noscript iframe because shared prerendered HTML cannot enforce that check without JavaScript.

The static /estimate/sent page no longer emits generate_lead on visits or refreshes. Both forms require x-clearview-lead-accepted: 1 before sending the existing generate_lead event. Only the final delivered-response branch sets that non-personal marker; honeypot and error responses never do. Both forms block overlapping and repeat submits after success, with retry allowed after failure. No customer fields or record IDs go to GA4. No-JS inquiries remain counted in D1; events are accepted submissions, not qualified customers or sales.

Validation: all 63 suite/build steps passed, plus executable host isolation and both-form conversion tests. Endpoint tests cover real success, honeypot, validation and delivery failure. Live GTM method parameter forwarding was prepared separately; deployment and GA4 receipt require verification. Existing historical data and the GA4 internal-traffic Testing filter are preserved. No production customer inquiry submitted.


## 2026-10-21 - Find a customer (Dashboard and Today)

Keith asked to continue on Command Center improvements. New: one search box over leads, quotes and jobs at the top of the Dashboard and Today, for the moment a customer phones and Mark needs their record. Name, phone in any format, address, city, email or quote/job number; results link to the quote, the job, or Leads filtered to that person. Read only (`/internal/api/search`), reuses existing tables, no schema change, no production step. Pressure test: small (one endpoint, one component), on the daily path and reusable, so not infrastructure ahead of revenue.

## 2026-10-21 - Command Center round thirteen: keyboard focus, public-site accessibility check

Ran axe-core on all 40 public pages at phone and desktop width (clean) and tabbed through 20 Command Center pages. Fixed: text fields, selects and textareas had no visible focus ring (the site-wide `input:focus{outline:none}` left only a faint bottom border), so keyboard users could not see where they were; the Command Center now draws a 2 px ring. The "Command Center" brand subtitle on the dark header was 4.49:1, now above 4.5:1. Left for Keith: the same `input:focus` rule affects the public estimate form (a ring on click would change the look, so it was not touched). No production step.

## 2026-10-20 - Command Center round twelve: accessibility pass (axe-core)

New method: axe-core on every Command Center page at phone width. Fixed what it found: nested `<main>` landmarks on Build plan, Approval, Visualizer, Field mode and Closeout; the install list was an `<ol>` of `<div>`s; the quote page had no level-one heading; the Copilot subtitle and the job-prep VERIFY callout missed text contrast; locked Field mode gates were dimmed with opacity so their text failed contrast (now tinted with a dashed rail); scrollable tables (Analytics, Visualizer flow) were not keyboard-reachable and are now named regions. The browser audit runs the axe pass when `axe-core` is installed (0 findings). No production step.

## 2026-10-20 - Command Center round eleven: tablet width

First look at 768 px (and 1440 px, which was fine). Fixed: the scrolling top nav cut the current page's link ("Paymen") and gave no hint that Analytics, Tools and Ask were out of view (it now scrolls the current link into view and fades the side with more links); the job header squeezed the customer name to one word per line beside six buttons (now stacks under 1000 px); the Jobs status chips ran off the screen (toolbar wraps); the Schedule "Today" button used a different font size. No production step.

## 2026-10-20 - Command Center round ten: job prep, production health, lead analyzer, build plan

Screenshots of the job-side pages found a regression from round three: the 44 px checkbox-label rule in the layout turned every job-prep checklist row into a shrink-to-fit inline box (status "Open" wrapped to "Ope / n", borders stopped short). The rule now skips `.check-row`. Also fixed: job-prep plan counts had no padding ("7openings"), production-health rows did not line up on a phone, the lead analyzer showed a lead's whole notes (now three lines), and the build-plan purchase list cut text off at the edge of one-line inputs (now growing text boxes). No production step.

## 2026-10-20 - Command Center round nine: Mail pilot, Ask activity, Google tools, Copilot, Measurements

Audited the five pages at phone and desktop width with seeded data (the browser audit now seeds Ask activity, a small Mail pilot load and one supplier permit). Fixed: chart value axes repeated the same label on small counts ("1, 1, 0" on a chart whose tallest bar is 1; steps are now whole numbers); Ask activity shows long questions and answers folded with a toggle, filters (Couldn't answer / Used a tool), links to our own source pages, a wrapping meta row and a Try again on failure, and builds cards as nodes; Google tools folds tools that are not connected to a name and status line and lists them after the working ones; Copilot keeps the typed question when a request fails, has starter questions and Ctrl/Cmd+Enter; Measurements can undo a removed opening and flags (never changes) an unusual size or quantity. No production step.

## 2026-10-19 - Supplier permits: do-not-contact flag and call log

Keith asked for a do-not-contact flag and call log after the question of whether permit phones need a registry check. Every phone number in the Analytics permit list and builder tables now has a Log call button (outcome, note, history); "asked not to be contacted" blocks the number everywhere in one step, a blocked number is plain text, takes no new entries and is marked in the spreadsheet, and lifting needs a written reason. Tables `supplier_contact_blocks` and `supplier_contact_log` are created on first use (not part of the weekly load SQL). No production step is needed; it does not replace a registry scrub, and owner calling stays out of scope.

## 2026-10-18 - Leads: compact requests and usable phone search

Merged #268 as `e0aacca` after both GitHub/Pages checks passed; production reports that build and passes PWA assets/app-gate checks. `codex/leads-phone-context` previews requests over 240 characters with a native keyboard/touch disclosure for the complete escaped text; short requests remain visible. The seeded 1,800-character request card is 378 px tall closed instead of 1,064 px at 390 x 844. Email and punctuation-independent phone search, a live result count and Clear search with restored input focus help find and recover the queue. Clear keeps the active work-type filter. That filter now wraps at 200% text. All 62 suite/build steps, 9 interaction flows and focused Chrome checks at 320–1280 px and 150%/200% text pass; interaction audit covers search, request expansion and lead-to-follow-up navigation. This proposed UI awaits PR merge. Physical devices and signed-in production UI remain unverified.

## 2026-10-18 - Follow-up: full phone titles and confirmed saves

Merged #267 as `a8ee95d` after GitHub/Pages checks passed; production PWA assets and app gate pass for that build. `codex/follow-up-phone-readability` shows full task titles on phone Today/Follow-up, focuses Task when Add follow-up opens, and displays/focuses a visible Follow-up saved status only after a confirmed 201 response with a record ID. Failed/auth/HTML responses preserve text and do not claim success. Follow-up form fields now fit at enlarged text sizes. All 62 suite/build steps and 9 interaction flows pass; focused checks cover save/retry, 401/HTML failures, title readability, 320–1280 px and 150%/200% text. This proposed UI awaits PR merge; physical devices and signed-in production UI remain unverified.

## 2026-10-18 - Photos: reachable phone capture and correct return context

Merged #266 as `c52616c` after GitHub/Pages checks passed; production PWA files and app gate pass for that build. `codex/photos-phone-capture` compacts the phone header/context, moves backup actions into a native disclosure, and adapts stage buttons to enlarged text. On a 390 x 844 phone, capture starts at 703 px instead of 1190 px, above bottom navigation at 773 px. Missing-job capture stays disabled with a clear instruction. Return to Field now follows the current opening/project-wide selection. All 62 suite/build steps and 9 interaction flows pass. Focused checks cover local photo/note persistence, stage filters, JSON backup/restore, 320–1280 widths and 150%/200% text. Cloud responses are mocked; no physical camera, signed-in production UI or live cloud upload is claimed for this proposed round.

## 2026-10-18 - Measurements: usable phone rows and stable editing

Merged #265 as `3b51633` after GitHub/Pages checks passed; production PWA assets and app gate pass for that build. On `codex/measurements-phone-cards`, runtime worksheet rows now receive their intended styles: phone cards have full-width room/type/notes, paired dimensions, and a 44px remove action. Editing a field no longer rebuilds its row and loses focus. Desktop/print retain table rows. All 62 suite/build steps and 8 interaction flows pass; focused browser checks cover reload, export/restore, 320–1280 px and 150%/200% text. The new UI awaits PR merge. Physical devices and physical printouts remain unverified. Next: review remaining field-tool ergonomics and reproduce #77 in production.

## 2026-10-18 - Google tools: direct phone navigation

Merged #264 after GitHub/Pages checks passed as `01b41a8`; production PWA files and app-gate checks pass for that build. `codex/google-tools-phone-navigation` adds a native Choose a tool disclosure with 12 direct links, plus a configured-connection count that preserves per-tool statuses and the live-test qualification. Form/label tracks and date/time inputs can shrink at enlarged text sizes. All 62 suite/build steps pass. Focused browser checks cover every shortcut, keyboard use, 320–1280 px, 150%/200% text, configured/missing/failed connection responses and a mocked report action. This UI round awaits PR merge; no Google service access, production writes or physical-device validation is claimed. Remaining: laptop title size and production reproduction of #77.

## 2026-10-18 - Tools: everyday work first on a phone

PR #263 is merged as `a534bb7`; production PWA health/gate checks pass for that build. On `codex/tools-phone-work-first`, Tools opens with measurements, installation photos and field mode, ahead of phone setup and email checks. Jump links reach both setup panels. Phone cards use their content height instead of a 13rem minimum. All 14 tool cards, panel explanations and interaction scripts are preserved. Validation: all 62 suite/build steps pass; local Chrome checks at 320/360/390/768/1280 px and 360 px at 150%/200% text show no horizontal overflow or script errors. First tool starts at 357 px instead of 1197 px on a 390 x 844 phone. Publication: new PR; not production until merged. Remaining: Google tools connection summary, laptop title size, issue #77 reproduction.

## 2026-10-18 - Command Center continuation: Jobs queue first

The finalized-quote creation form is a native expandable panel, initially closed, so existing jobs are reachable sooner on a phone. Its instructions, finalized-quote list and approval gates remain inside the panel. Browser flow audit now opens it with Enter and checks the first job against the phone navigation. Three existing Windows test-runner issues are corrected (file URLs and CRLF handling), and browser audit paths use URL slashes so nested screens receive their fixture IDs. Validation: all 62 suite steps/build and the corrected 297-view browser audit pass. PR #262 is merged as `49bc333`; production PWA health/gate checks pass for that build. Audit-path follow-up: `codex/windows-audit-paths`. Signed-in production layout still requires a current browser login. Remaining: Google tools connection summary, Tools page order, laptop title size, and issue #77 reproduction.

## 2026-10-18 - Command Center, round eight

Job screen jump buttons, the quote document header and Copilot's margins fixed for a phone. Open: Google tools repeats "Not connected" per panel, Tools page order, Jobs create-form placement, laptop title size.

## 2026-10-18 - Command Center, round seven

Analytics, Schedule and Invoices polished for a phone. Open: Tools page order (email test and offline text sit above the tools), Jobs create-form placement, laptop title size.

## 2026-10-18 - Command Center, round six

Today and Follow-up hide repeated stat cards on a phone, so the first task is above the fold. Open: Jobs create-form placement, laptop title size; remaining ideas are small.

## 2026-10-18 - Command Center, round five

The browser audit now presses the everyday buttons (flows pass, 7 flows). Payments confirms a save ("Saved 7:59 PM"). Open: Jobs create-form placement, laptop title size.

## 2026-10-18 - Command Center, round four

Quote builder on a phone has a sticky total-and-save dock above the bottom navigation. Field keyboards were checked and are already right. Open: Jobs create-form placement, laptop title size.

## 2026-10-18 - Command Center, round three

Five places where a short label, badge or price was squeezed to one letter per line by the global `overflow-wrap: anywhere` are fixed, and the audit detects the class. Phone first screens are shorter (`phone-hide`). Open: the Jobs list still starts low (the create form sits above it).

## 2026-10-18 - Command Center, round two

Every Command Center load failure is retryable and in plain words (one rule in `InternalLayout`); touch targets are 44 px; the browser audit's failure pass checks both. Open: laptop title size (74 px), an in-place Try again (instead of Reload) on list screens other than Today.

## 2026-10-18 - Command Center failure states, phone header, reduced motion

Every `/internal` screen now says so when its data does not arrive (13 page views were stuck on "Loading…" before; the audit's new failure pass reports 0). `src/lib/load-failed.ts` and `InternalLayout.astro` carry the shared pieces; `test:load-failed` guards them (`test:all` is 62 steps). Phone page titles are smaller; one reduced-motion rule covers every screen. Manual proof: `scripts/audit-command-center.mjs` (needs Playwright; not in CI). Open: laptop title size, a retry button on screens other than Today.

## 2026-10-16 - /new-construction: diagram out, gable-windows photos in

The flashing diagram (the "Window Flashing: Give Water a Way Out" graphic) is removed everywhere as inaccurate: `/new-construction`, the `what-your-openings-need` guide, its component and image file, and the `flashing-order` diagram options. Do not reinstate it without Mark's say-so. Also on `/new-construction`: five photos of one gable-windows job are in as their own block (`newBuildGableWork` in `src/data/work.ts`) and in the gallery's New construction group. Details: `.ai/CHANGELOG.md` (2026-10-16).

## 2026-10-16 - Prices editable on the quote screen

`/internal/quotes/view` has a "Prices" panel (draft quotes only) to change any line's unit price in place. Details: `.ai/CHANGELOG.md` (2026-10-16).

## 2026-10-16 - Fin naming, $850 fin slider, price edits

Internal quoting says "fin" everywhere (builder, saved line labels, Build Plan, job view). Slider (vinyl, Cascade) starts at $850 via `quotePrice` in `src/data/pricing.ts`; fin is only the method label and never changes a price. A line's price can be changed on any draft quote, including after Build Plan approval, without making the plan stale. Details: `.ai/CHANGELOG.md` (2026-10-16). **VERIFY with Mark:** only the slider has a `quotePrice`; other openings start at their range midpoint until he gives his number.

## 2026-10-16 - Repo-wide bug sweep

Two real bugs fixed (a quote accepted nonsense amounts and saved a NULL or imprecise total; a JSON `null` body crashed the build-plan, build-plan-state and jobs handlers), both with failing-first tests in `test:internal-audit`. Everything else swept was clean (Command Center audit 232 views, axe 152 views, links, redirects, prune step, client navigation, CI coverage). Detail and the list of what was checked: `.ai/CHANGELOG.md`.

## 2026-10-16 - Home hero and footer line reworded

Hero lede (`VideoHero.astro`) and footer blurb (`Footer.astro`) now read "Replacement windows, sliding glass doors, and new construction. Window installation and siding done right." (footer adds "in Vancouver, WA and surrounding Clark County"). Title, H1 and description untouched. Detail: `.ai/CHANGELOG.md`.

## 2026-10-16 - ClearView audit and repairs

Audit branch `codex/clearview-audit-2026-10-16`: all shared siding estimate links preserve service, URL cleanup retains service through refresh, diagrams offer their largest optimized file, and the build prunes only unreferenced originals with optimized variants. Cold-build reproduction left 50–56 unused originals (64.5–78.1 MiB); warm builds could pass and hide it. Production Pages inspection confirmed `INTERNAL_SESSION_SECRE` exists but `INTERNAL_SESSION_SECRET` does not; session signing and verification now share a resolver that accepts the existing binding and prefers the canonical name. No secret read, rotation, Access-policy change, or production business-data mutation. Final local full suite passed all 59 steps, including login/access and abuse suites. Additional fixes keep footer/estimate mailto links independent of the edge decoder, constrain the 320px chat welcome grid, and clarify the home service label. See `docs/AUDIT-2026-10-16.md` for final validation, deployment state, and limitations.

## 2026-10-15 - One-window job, signed in pen: flow run in a real browser (branch `claude/1-window-job-quote-contract-8fl5yx`)

Mark has a one-window job to quote and sign on paper. The whole path was driven in Chromium at phone width over the real handlers (`scripts/audit-command-center.mjs --serve`): new quote (price book, pen option) -> save -> Build Plan -> approval -> print -> Confirm it's signed -> Create job. It works; the quote-to-job, signing, command-center and internal-audit suites pass. Three real gaps fixed: (1) a saved quote had **no link to the Build Plan** (only the quotes list did), so after "Save & continue" Mark landed on a page that said "approve the Build Plan" with no way to it; a "Next step" panel now links to the plan and its approval and says what is blocking (no plan yet, plan stale, approved, siding has none), and the duplicate "signing link" message is gone; (2) on a phone the unit and total wrapped ("$1,00 / 0") and the email split mid-word; (3) the printed pen copy split the right-to-cancel notice from the signature, so the signature sat on page 2 with no quote number or price: the notice and signature now stay together, the signature block prints the quote number, customer and total, and there is a line for Clearview. Guard: `test:internal-audit` group 6 (fails against the old page). Contract wording and `TERMS_VERSION` are unchanged. Open: the price book pre-fills the midpoint of its range as an editable unit price (a $1,000 slider), so Mark must type his real price; the plan's dimensions stay a VERIFY warning until typed; the contract still says no deposit; no lawyer has reviewed the terms; a real phone and a real printer were not used.

## 2026-10-16 - Pricing audit and a ceiling on quote amounts

The pricing model, Ask mirror, calculator, public-price guards and payment bounds were checked and are consistent. Added `MAX_QUOTE_CENTS` ($5,000,000) in `functions/internal/_lib/quotes.mjs` so a typo cannot reach a stored quote or contract; `test:quote-amounts` guards it (`test:all` is 60 steps). Open: owner to confirm the ceiling; $0.00 custom lines still allowed.

## 2026-10-12 - Window trouble graphic replaces the signs photo guide

Keith supplied "Window Trouble: Know the Signs" (4096 px, `src/assets/guides/window-trouble-know-the-signs.png`) for `/guides/signs-you-need-new-windows`; it replaces the stock-photo checklist (`SignsChecklist`, `PhotoGuide` `symptoms`, both deleted). The export had a "!lock" glyph defect, retouched. Open: none specific to this graphic; the 1536 px graphics from earlier today remain source-limited (a Higgsfield 4K upscale was tried and rejected because it altered lettering).

## 2026-10-12 - Double-pane and flashing graphics replaced (branch `claude/bug-sweep-repair-ub27ah`)

Keith supplied two new owner graphics. "Double-Pane Glass: How It Works" (`src/assets/guides/double-pane-glass-how-it-works.png`) replaces the Canva desktop and mobile pair on `/guides/fogged-windows`; "Window Flashing: Give Water a Way Out" replaced the stock-photo flashing guide (since removed everywhere as inaccurate, 2026-10-16: see the top entry; the file and `FlashingOrder.astro` are deleted). Both are 1536 x 1024 RGB with metadata stripped, shown with full alt text and the graphic's own footnote as the visible caption. The old desktop/mobile pair is deleted (the double-pane graphic is one image at every width, so phone text is small). The `flashing` type is removed from `PhotoGuide.astro`. A third graphic, "Window Energy Ratings, Explained" (`window-energy-ratings-explained.png`), replaces the coded U-factor/SHGC gauge on `/window-features`; the gauge's unsourced "0.27 typical Clearview install" and rebate-range numbers are gone. Open: the supplied double-pane graphic has a washed-out subtitle ("Two panes. A sealed insulating space. Layers that work together."), so a clean re-export is wanted; the flashing graphic's "Overlapping layers..." line starts with a clipped "O".

## 2026-10-12 - Guide page diagram replaced (branch `claude/bug-sweep-repair-ub27ah`)

Keith supplied a second graphic, "Frame Strength. Slimmer Sightlines.", to replace the drawn diagram on `/guides/vinyl-vs-fiberglass-pacific-northwest`. It is now `src/assets/guides/vinyl-fiberglass-sightlines.png` (1536 x 1024, metadata stripped, one stray clipped duplicate word retouched out), shown through `CanvaGuideEmbed` (new optional `widths` prop) with a full alt text and the graphic's own footnote as caption. The drawn SVG component `FrameMaterials.astro` is deleted, with its `test:layout-guards` exception. The page's "answer" line now matches the graphic ("a stronger, more rigid material that can allow a slimmer sightline"; was "denser profile with a slimmer sightline"). `test:image-delivery`: guide graphics must offer 2000 px unless the page is in `SOURCE_LIMITED_GRAPHICS`, where it must offer the real width of the source (mutation-checked). No guide Markdown or FAQ changed, so no Ask index rebuild. Open: the graphic's small text is not legible on a phone (HANDOFF).

## 2026-10-12 - Vinyl vs fiberglass graphic replaced (branch `claude/bug-sweep-repair-ub27ah`)

Keith supplied a new vinyl vs fiberglass graphic (his own, blue branding). It replaces `src/assets/guides/vinyl-fiberglass-guide.png` (shown on `/window-features` and `/replacement`): 1536 x 1024, metadata stripped, flattened to RGB, `widths` capped at the source (760, 1140, 1536), alt text rewritten for what it shows, and the `/replacement` caption no longer says "at the same scale" (the graphic's own footnote says the profiles are illustrative). `test:image-delivery` passes. The 1536 px source is the most a 2x laptop can be given (about 0.6 of the pixels the slot wants; a phone gets the 1140 px file, which is enough); an upscale would sharpen the small text on a retina laptop. Open: the guide page's own SVG (`FrameMaterials.astro`) still calls fiberglass "solid pultruded", which the new graphic contradicts (HANDOFF).

## 2026-10-12 - Bug sweep, thirteenth round: the Command Center, run for real (branch `claude/bug-sweep-repair-ub27ah`)

#221 is merged. New tool: `scripts/audit-command-center.mjs` (`npm i --no-save playwright`, `npm run build`, then `CHROMIUM_PATH=... node scripts/audit-command-center.mjs`; not in CI). It serves `dist/` and routes `/internal/api/*` to the real handlers over seeded SQLite, then opens every `/internal` page (29) with four data sets (normal, long text, siding, general job) at phone and laptop width and reports script errors, failed API calls and sideways scroll. First run found three real bugs, fixed: (1) `job-closeout.js` read `job_checklist_items` and `job_opening_evidence` without creating them, so on a database where no job had been through Field the closeout page was a 500 ("Could not load closeout."); it now creates them through the exported `ensureSchema` in `job-checklist.js`; (2) long unbroken text (a long email, a pasted link, a long note) pushed 22 of 58 page views sideways, the leads list by 11,000 px, because `overflow-wrap: break-word` does not lower a grid or flex item's minimum width; `.internal-main` now uses `overflow-wrap: anywhere`, with buttons, selects, tabs, `.btn`-style classes and table headers reset to normal wrapping (a global rule alone crushed the job page's action buttons into one-letter columns and the /jobs filter tabs into slivers; measured candidate by candidate); (3) the leads and lead-analyzer lists use `minmax(0, 1fr)` tracks. Guard: `test:internal-mobile` (source assertions, mutation-checked both ways). Final audit: 232 page views, 0 problems. `test:all` is 59 steps.

## 2026-10-12 - Bug sweep, twelfth round: a refusal that says what to do (branch `claude/bug-sweep-repair-ub27ah`)

#220 (login rate limit) is merged. This round read the job and closeout flow and probed limits. One finding looked like data loss and was not: `jobs.js` stores `JSON.stringify(plan).slice(0, 150000)`, which would write invalid JSON for a huge plan, but a Build Plan is already refused at 100,000 characters when saved (about 1 KB per opening, so roughly 100 openings; measured with the real handlers), and a job adds only a few hundred characters, so the cut-off cannot be reached. What was real: that refusal said only "Build plan is too large to save." A builder bid of more than about 100 openings simply cannot be saved, approved or made a job, with no hint why. The message now gives the limit and says to split the work into more than one quote (`build-plan.js`; `test:command-center`, which failed against the old wording). Also checked, clean: all 84 `functions/` and `workers/` files bundle with esbuild without a warning (no broken import or export), CSV exports neutralise formulas, quotes and newlines, the mail-pilot band and segment edges, `job-closeout.js`. `test:all` is 59 steps.

## 2026-10-12 - Bug sweep, eleventh round: the Command Center login is rate limited (branch `claude/bug-sweep-repair-ub27ah`)

#219 (`test:duplicated-facts`) is merged; `test:all` is 59 steps. This round checked production headers and domains. Live: every host variant (`http`, `www`, the legacy `windowsbyclearveiw.com`) 301s to `https://windowsbyclearview.com`; `/areas/x/` and `/x.html` 308 to the clean URL; security headers on every response; `_headers` cache rules apply except `/ops-sw.js` (Cloudflare's 4 h default wins; already documented, harmless because the worker registers with `updateViaCache: 'none'`). One real gap: `/internal/api/login` (one shared password, no throttle) is the only door on **`windowsbyclearveiw.pages.dev`**, which serves the whole site (canonical points at production, so no duplicate-content problem) and where Cloudflare Access does not apply. Fixed: `login.js` now allows 10 attempts per visitor per 15 minutes (`LOGIN_RATE_LIMIT`, the same D1 limiter the estimate and Ask endpoints use), refusing before the password is compared; the login page shows "Too many sign-in attempts". Test: `test:abuse-guard` group 8 (10 wrong guesses, then the right password is refused too, another visitor still signs in). Verified on `pages.dev` that every `/internal` page and API redirects to the login. Open for Keith (dashboard, not repo): add `windowsbyclearveiw.pages.dev` to the Access application, or turn the `pages.dev` domain off for production (`internal/README.md`, "Sign-in attempts are limited").

## 2026-10-12 - Bug sweep, tenth round: duplicated facts guarded (branch `claude/bug-sweep-repair-ub27ah`)

#218 (Pacific weeks on the lead chart, real sources on the dashboard) is merged. This round found no live defect, and added a guard for three "kept equal by hand" pairs, because Pages Functions and the ops Worker cannot import from `src/`. New `test:duplicated-facts` (CI step before the build; `test:all` is now **59 steps**): (1) `TERMS_VERSION` is equal in `src/data/contractTerms.ts` and `functions/internal/_lib/quotes.mjs`, and the contract wording is pinned by hash to its version, so a one-sided bump (every customer's signing fails with "terms updated") or a wording change without a bump (a customer signs terms their quote does not record) fails the test; (2) every phone number in `functions/` and `workers/` equals `site.phone`; (3) every site address there is `https://windowsbyclearview.com` and no address uses `@windowsbyclearview.com` (mail stays on the legacy domain). Each rule mutation-checked. Checked and clean: the digest's Pacific day bounds against `pacificDayRange` (30,613 instants across 2026, zero differences), client and server quote rounding (identical), a secrets and personal-data scan of `dist/` and tracked files (none; nothing tracked under `data/`), the cron times (7:30 AM Pacific in winter, 8:30 in summer, as documented).

## 2026-10-12 - Bug sweep, ninth round: lead numbers (branch `claude/bug-sweep-repair-ub27ah`)

#217 (Ask names Milgard; non-text JSON) is merged. This round read the numbers Mark reads: the pipeline and revenue summaries (sound), `pacificDayRange` across spring-forward, fall-back and midnight edges (sound), and the lead aggregations. Two real bugs, each fixed with a test that failed first: (1) the Analytics weekly lead chart bucketed by **UTC** weeks, so a lead at 6 pm on a Sunday (Pacific) was counted in the week that had not started, and its week list stepped back in 7 x 24-hour blocks from `now` (`lead-sources.mjs` now uses Pacific calendar dates, tested across both daylight-saving changes); (2) the home page's "Top sources" panel grouped on the **raw referrer URL**, so one site split into a row per page it linked from (`google.com/` and `google.com/search?q=...`), UTM names split on capitals ("Nextdoor"/"nextdoor"), and Clearview's own pages counted as a source (`dashboard.js` now labels with the same `sourceLabel` the Analytics page uses). `test:all` is still 58 steps. Not changed: quote, invoice and job IDs carry the UTC date (`Q-20261013-...` for a quote written at 6 pm on the 12th); cosmetic, and an ID is never parsed for its date.

## 2026-10-12 - Bug sweep, eighth round: public endpoints under hostile input (branch `claude/bug-sweep-repair-ub27ah`)

#216 (navigation and planner without JavaScript) is merged. This round fuzzed and executed the public handlers (331 malformed requests against quote signing, estimate, Ask handoff and Ask chat on real SQLite; `chat.js` bundled with esbuild and run with stubbed model replies, since no test executed it). Two real bugs, each fixed with a test that failed first: (1) Ask refused to talk about **Milgard**: `chat.js` listed it as a competitor, but Milgard is one of the two window lines Clearview installs (`/window-features`, `/replacement`, the Cascade vs Milgard guide the assistant retrieves from, quote line items), so any answer naming it was rewritten and then replaced with "The assistant isn't available" (`COMPETITOR` now lists only real competitors); (2) a JSON body with `{"toString": 1}` as the Ask `message`, or as the signing `name` on a valid link, made `String()` throw, so the endpoint answered with an unhandled 500 instead of a 400. Live check: every `/internal` page and API (GET, POST, PATCH, DELETE) redirects to the Cloudflare Access login. `test:all` is still 58 steps. Open for Keith/Mark: confirm Milgard should be nameable by the assistant (it is on every product page); the rest of the Ask rules are unchanged.

## 2026-10-12 - Bug sweep, seventh round: JavaScript off (branch `claude/bug-sweep-repair-ub27ah`)

New angle: every public page loaded in a real browser with JavaScript disabled. One real bug: at 1400 px and below (every phone, tablet and most laptops) the header's primary navigation was unreachable, because it collapses into a Menu panel that only JavaScript opens, so visitors saw a dead Menu button and zero links. `BaseLayout.astro` now carries a `<noscript>` style that shows the 13 links as a wrapped row, hides the button and un-sticks the header (verified at 320 to 1400 px: 13 links, no sideways scroll; unchanged with JS on). The project planner showed nine dead +/- buttons and no explanation; it now says it needs JavaScript, points to `/estimate` and the phone, and hides the dead controls. Guard 15 in `test:layout-guards` (mutation-checked, ties the fallback to the header's own 1400 px breakpoint). Clean: home hero fades in without JS (full opacity by ~12 s), `/ask` already explains itself, `/estimate` is a plain form post. Server side read and found sound this round: follow-up tasks, quote follow-ups, review requests, lead alerts, abuse guard, Ask chat and handoff, job photos, quote arithmetic, 143 HTML-building templates in the Command Center (every stored value escaped; no stored XSS). `test:all` is still 58 steps. Open for Keith: `/ask/api/health` and `/ask/api/models` are `GET` handlers behind a `POST`-only middleware, so both answer 405 on the live site and never worked; opening them would let anyone spend the AI keys, so they would need to move behind the Command Center login (or be deleted). `window installation` copy shipped in #215.

## 2026-10-12 - "Window installation" on the public pages (branch `claude/bug-sweep-repair-ub27ah`)

Mark wants window installation on the site because it has its own search intent. The structured data already said "Window installation"; nothing a visitor or snippet saw did. Now: city pages (H1 "Window Replacement & Installation in {City}, WA", an exact `metaTitle`, description, one sentence of body copy), `/areas`, `/replacement`, `/estimate` description, home title and description and hero line, and the footer blurb. New `metaTitle` city field and `exactTitle` layout prop (title used exactly, no brand appended). Guards: `test:seo` city-title rule rewritten; `/`, `/replacement` and `/areas` must say "installation". Rules and what was left alone: `.ai/references/public-copy-positioning.md` "Window installation". `test:all` is still 58 steps. Not done: gallery, guides and FAQs (see the reference). Watch: the home page and `/areas/vancouver` now have close titles, kept apart by word order as before; check Search Console for the two competing before adding more.

## 2026-10-12 - Bug sweep, sixth round: duplicate leads on retry (branch `claude/bug-sweep-repair-ub27ah`)

Keith asked for bug sweep and repair passes. Baseline `test:all` was green (58 steps). Read line by line and found sound: the estimate, quote-signing, payments, invoice and Copilot handlers, quote ID generation, the ops-cron backup, request-body parsing across `functions/`; `npm audit --omit=dev` is clean; no broken internal links in `dist/`. One real bug fixed: `/api/estimate` saves the lead before it sends the email, so a Resend failure told the visitor "failed" while Mark already had the lead, and their retry saved a second identical lead. `logLead` now skips an exact repeat (same name, phone, email and notes) within 30 minutes (`DUPLICATE_WINDOW_MS`); a different phone, different notes or a later resend is still a new lead. Guard: `test:estimate` group 6 (failed before the fix). `test:abuse-guard` now sends six distinct inquiries to reach its limit (it relied on identical ones being stored). `test:all` is still 58 steps. Open: the `company` honeypot and first-touch attribution decisions in HANDOFF are unchanged; the visitor is still told "failed" when mail fails after the lead is saved (the lead and the phone push do reach Mark).

## 2026-10-11 - Home "Recent work" shows the newer photos (branch `claude/recent-work-newer-photos-2026-10-11`)

Keith asked that "our recent work" show the newer images. The home grid is now six photos taken from the top of the gallery additions (`recentWorkPhotos`, the 2026-10-07 and 2026-10-11 batches, door excluded, no kind labels) instead of the older `featured` workPhotos. `test:all` gains one `test:image-delivery` group (still 58 steps). Open: Keith's reply on the door photo; the 2026-10-07 photos' provenance (four of the six) is not recorded in the repo, only the 2026-10-11 batch is confirmed as ours.

## 2026-10-11 - Bug sweep, fifth round: large text (branch `claude/bug-sweep-5-2026-10-11`)

Keith asked to keep fixing public-facing bugs; #211 (patio door leads the doors grid) is merged, main CI green. This round raised the phone's text size to 150 and 200% and found that nearly every page scrolled sideways (the nowrap licence, insurance and bond tags and the footer's email and credit pill), the header's Menu button left the screen, 40 bare `1fr` grid tracks would not shrink (`/estimate`, `/new-construction`, `/siding`...), the bottom "Request an estimate" band, the home claim strip and the service tiles were clipped, and long words ran off the screen. All fixed in CSS with guards 10 to 14 in `test:layout-guards` (mutation-checked). Verified: scrollWidth equals clientWidth on all 34 pages at 125 to 200% text (390 and 360 px; 412 px at 200%; 320 px to 150%); screenshots of all 34 pages at four widths are pixel-identical before and after (apart from lazy-image paint timing) except the planner rows at 390 px, which now put the +/- buttons under a readable label. `test:all` is 58 steps and passes. Open: which door photo for the home card and doors hero (Keith); 320 px at 200% text still has a few pixels of overflow in the planner and the 3D viewer.


## 2026-10-11 - 2026-10-11 photos confirmed as Clearview jobs (branch `claude/photos-confirmed-2026-10-11`)

Keith confirmed the 2026-10-11 gallery photos are Clearview jobs. The patio door now leads the `/sliding-glass-doors` "Finished patio door installs" grid (it was already the home card and the doors hero); it stays out of `workPhotos` so `/gallery` shows it once. The doors-page social card is unchanged (the new door crops badly to 1200x630). The guard against the "every photo is from one of our jobs" line was removed; captions still describe only what is visible. `test:all` is still 58 steps. Open: Keith's reply on whether the door hero and card need a different photo (options sheet sent, A is live).


## 2026-10-11 - Bug sweep, fourth round (branch `claude/bug-sweep-4-2026-10-11`)

Keith asked to keep fixing public-facing bugs. Round 3 (#209) is merged and live. This round tested behaviour, not just pages, and found three real bugs, each fixed with a mutation-checked guard in `test:layout-guards`: the open phone menu could not scroll, so on a phone held sideways, a 568 px phone or a short laptop window its lower links (down to "Request an estimate") were unreachable (`Header.astro`); the Ask message box was 14 px, which makes iOS zoom the page on tap (`ask.css`); and jump links (guide tables of contents, gallery) scrolled their target under the sticky header (`html { scroll-padding-top: 5.25rem }`). Clean: keyboard and focus on 12 pages, axe in dark mode, 320 px, reduced motion and forced colours on all 34 pages, outside links, structured data, layout shift, the planner. `test:all` is still 58 steps. Open: no `Content-Security-Policy` header; the 1.5 MB home video loads on phones; the La Center permit link could not be checked from here (403 to this network).


## 2026-10-11 - Bug sweep, third round (branch `claude/bug-sweep-3-2026-10-11`)

Keith asked to keep fixing public-facing bugs. One real bug found by a real-browser crawl of the built site (80 page loads, phone and desktop): the "NEW CONSTRUCTION" tag on `WorkCard` photo cards was clipped on phones (home, gallery). Fixed in `WorkCard.astro` (`.work-kind` may shrink and wrap) with `test:layout-guards` guard 6. Everything else checked was clean: live site status, redirects, sitemap and og:image for all 34 URLs; build-level emails, phones, domains, links and anchors; axe-core 0 violations on 10 pages. `test:all` is still 58 steps. Open: no `Content-Security-Policy` header site-wide (hardening; needs a report-only trial). The 2026-10-11 gallery photos are still unconfirmed as Clearview jobs (VERIFY with Mark).


## 2026-10-11 - Bug sweep, second round (branch `claude/bug-sweep-2026-10-11`)

Keith said "Keep going". #203 and #204 are merged and live. New fixes, each with a mutation-tested test: the Ask page showed "Something went wrong." when the model failed, instead of the server's "call or text us at (564) 208-0801" answer (`fallbackAnswer`); phone numbers broke across two lines in 19 of 918 places measured, mostly the area pages (`keepPhoneTogether`, `test:text-gaps`). `test:all` is still 58 steps. The public lead and signing endpoints were read line by line and are sound. Open for Keith (details in HANDOFF): first-touch attribution never refreshes, so door-hanger scans by returning visitors are not recorded on the lead; the `company` honeypot could in theory be autofilled.

## 2026-10-10 - Bug sweep (branch `claude/bug-sweep-2026-10-10`)

Keith asked to keep finding and fixing bugs. Found and fixed with a regression test each: CI never ran `test:pagination`; the estimate form and quote-signing page showed the browser's "Failed to fetch" to customers (`visitorMessage`); the Copilot summary compared ISO timestamps to SQLite's clock format (`copilotSnapshot`); bond and insurance detail unreachable by screen readers, a logo link whose name did not contain its visible text, 12 gallery link labels, six unlabelled-group divs; the two-column `.split` section shared a rule with `.btn` (flush left on wide screens, small text), its phone grid and the estimate form grew to their widest child, and the Turnstile widget (300 px) made `/estimate` scroll sideways at 360 px and below; public text under 12 px failed Lighthouse's legible-font audit on `/gallery` (21.89% legible, now 99.78%); and sentences ran into their links (`wall.Plan your project first`) because Astro drops a line break before an inline element.

Guards (all in CI): `test:pagination`, `test:visitor-errors`, `test:copilot-snapshot`, `test:layout-guards` (before the build), `test:a11y-names` and `test:text-gaps` (after it). `test:all` is 58 steps. Public text is 12 px (0.75rem) or larger (`--step--2` is fixed; the logo sub-label and SVG diagram text are the two exceptions). Browser tools, not in CI: `scripts/audit-a11y.mjs` (axe-core, 152 page-views, last run clean) and the existing image audit. Docs: `docs/ACCESSIBILITY.md`.

Bond and insurance coverage limits are now page text for screen readers (they were only a hover title); `test:no-public-pricing` and `test:siding` exempt exactly those two sentences. Not verified: a real phone, screen reader or live Turnstile submission. Before merging, look at the Cloudflare preview of `/about`, `/` and `/estimate` on a phone and a wide screen: the `.split` change makes those sections' text larger and centred.

## 2026-10-11 - New gallery photos and a better sliding glass door (branch `claude/new-photos-2026-10-11`)

Mark added 55 phone photos to the shared Drive folder; Keith asked for the best ones on the site and a better sliding glass door on the main-page card and the hero. Added 10: the door (home "Sliding glass doors" tile and the `/sliding-glass-doors` hero background) and 9 gallery photos (gallery additions 12 to 22, 72 photos in the gallery). The sources are 600 to 1200 px phone photos, so each was upscaled to 3072x4096 with Higgsfield (11 upscales, about 22 credits), EXIF-free. Selection, exclusions, privacy findings and provenance: `docs/GALLERY-PHOTOS-2026-10-11.md`.

Privacy: the upscale made a face legible in the door glass (retouched out) and a person visible inside another house (photo dropped); a photo of another contractor's paperwork with a customer's details was not used. Guard: `test:image-delivery` is now 16 groups (door on the tile and doors hero, door not a `workPhoto`, visual-only alt and captions with no install claims, no EXIF, gallery renders all 22). `test:all` is still 58 steps.

Provenance: Keith confirmed (2026-10-11, later the same day) that the batch is Clearview jobs; see the "photos confirmed" entry above. Captions still describe only what is visible. The paperwork photo should be deleted from the shared Drive folder. "Hero" was read as the doors page; the home hero (a windows photo in the video reveal) is unchanged. Not verified: the live site (pending merge) or a real phone.

Follow-up (same day, branch `claude/best-photos-first-2026-10-11`): Keith asked that the best images be displayed higher. The gallery's 22 additions are now ordered by strength across both batches (blue transoms, the door, landscaped triple, garden chimney, dark-house slider, garden grids first; cluttered kitchens last), not by batch. The first photo row also sat at the fold (774 px down at 1440x900, not visible at 1280x720 or on a phone), so the gallery hero and the section above the grid got less padding (first row at 667 px, 107 px higher on desktop, 55 px on a phone) and the first three photos load eagerly (the old eager rule pointed at the "Finished elevations" group, which sits far below the additions). On a short laptop and on a phone the first row still starts at or below the fold; going further means shrinking the hero or its jump links, which is a design call. The existing sections (Finished elevations and so on) were not re-ranked.

Second follow-up (branch `claude/gallery-no-counts-2026-10-11`): Keith asked to remove the photo counts on the gallery (the hero "72", "22 photos" and the per-section counts) because they read as the number of jobs Mark has done, and said wording like "What the street sees once the job is done" is weird and had been ruled out before. The gallery's own wording is now plain ("From the street", "What the new windows look like from outside."), photo captions and alt text say "house" instead of "elevation", and the hero no longer says "Every photo here is from one of our jobs" (the 2026-10-11 photos are not confirmed as Clearview jobs). Guards: `test:image-delivery` (no count) and `test:public-terminology` (no jargon, no every-photo claim, no "elevation" in captions). Still open: "elevation" in six guide sentences (needs the owner for the FAQ and an Ask index rebuild). Also fixed a clipped card label ("FINISHED RESU") on phones.

## 2026-10-10 - Photo delivery and framing (branch `claude/image-display`)

Keith asked for better images and image display. Measured every photo in a real browser (desktop 1x, laptop 2x, 390 px phone at 3x; 37 pages, 141 photos), found four causes of soft or over-cropped pictures, and fixed them: `sizes` now match the real tile widths (`SLOT_SIZES` in `src/lib/image-sizes.ts`), cropped photos are downloaded wide enough for `object-fit: cover` (`coverScale`), all-landscape groups (siding, new construction) get a landscape frame, and the home hero, lead photos, service tiles, guide heroes and guide graphics offer larger files. Soft photos (<0.9x) on the 12 key pages: desktop 14 to 0, laptop 2x 18 to 2, phone 41 to 0. Three remain site-wide on a 2x laptop, all source-limited or capped (0.85 to 0.89).

Guard: `npm run test:image-delivery` (new CI step after `test:no-public-pricing`; 12 groups, reads `dist/`). It includes a trap that cost 71 MB once: reading `photo.image.width` on an imported photo publishes the original; use `dimensionsOf` (reads through `.clone`). Manual tool: `scripts/audit-image-delivery.mjs` (needs Playwright; not in CI). Evidence, rules and how to add a photo: `docs/IMAGE-DELIVERY.md`.

Not verified: a real phone or retina laptop (measured in Chromium with emulated pixel ratios), and the live site (pending merge and deploy). Cost: phones download more (audited key pages 6.6 to 9.0 MB with the whole page scrolled); `dist/_astro` 39 MB to 49 MB. Not built: tap-to-enlarge for gallery photos, a landscape home-hero photo, the phone hero's logo crop.

## 2026-10-10 - Dependency audit: sharp high advisory closed (branch `claude/improve-next`)

`npm audit` had one high advisory: `sharp` below 0.35.5 (librsvg CVE-2026-96889), pulled in by Astro. Fixed with a lockfile-only update to 0.35.5 (Astro asks for `^0.35.4`, so `package.json` is unchanged); all 51 `test:all` steps and the build pass. Four moderate advisories remain, all through `gray-matter` (`js-yaml` 3 / `sprintf-js`). `gray-matter` is a dev dependency used only by `scripts/build-guides-index.mjs` on the repo's own guide files, and `npm audit fix --force` would "fix" it by downgrading to gray-matter 2.0.1, so it is left alone. GitHub's own Dependabot list was not readable from this environment (HTTP 403), so Keith should compare it with this.

## 2026-10-09 - Supplier permit list in the Command Center (branch `claude/supplier-permit-list`)

Keith asked to enrich the weekly permit report from Mark's supplier (Construction Monitor, week 40: Oct 1 to 7, Portland / Vancouver / Salem) and load it into the internal platform. New: Analytics > "Supplier permit list" (counts, two charts, a builders table, a filterable permit list and a spreadsheet download), the endpoint `/internal/api/supplier-permits` (summary without personal data; list and CSV as separate requests behind the session gate, `no-store`), tables `supplier_permits` / `supplier_import_meta` (created by the SQL file), and the pipeline: `parse-construction-monitor.py` (PDF to JSON by position, self-checked against the report's own week totals) then `npm run build:supplier-permits` (joins each Clark County permit to its county parcel by permit case or street, latest sale, WA L&I license by exact business name, the permit-leads and mail-pilot lists, and five equal-weight fit signals on remodel / ADU / re-roof permits). Loading is a merge keyed by permit number: weekly reports add up, first_seen is kept, nothing is deleted, an older file never overwrites newer rows. Week 40 build: 197 Clark County permits (48 new homes, 44 remodels, 8 ADUs, 56 commercial), 178 matched to a county parcel (19 left blank: no street, new lot, or several parcels at one address), 170 with an owner phone printed in the report, 26 already in permit leads and 4 in the mail pilot, 41 contractors matched to an active L&I license. Oregon permits (428 in this report) are skipped: no free parcel, sale or license source is wired in.

Licence and privacy: the report is licensed to one subscriber and forbids sharing, and it holds owner names, mailing addresses and phones, in a public repository. The PDF, the parsed JSON, the SQL and the CSV stay outside git (`data/supplier-permits/` is git-ignored; the parser and the build refuse any other folder in the repo). Owner phones render as plain text; Washington restricts unsolicited calls and texts, so mail is the channel for homeowners. Keith gave the go-ahead to load it after these caveats were raised; this session did not see Mark told what the section holds, so Keith should make sure he knows. Contract: `.ai/workflows/supplier-permits/CONTEXT.md`; steps: `internal/README.md`. Tests: `npm run test:supplier-permits` (report validation, parcel / builder / license joins, fit signals, query safety, merge SQL on a real SQL engine, endpoint, session gate, CSV safety, page and docs wiring) and `npm run test:internal-pwa` (the API is never cached), both in `npm run test:all` and CI. The PDF parser is not in CI (it needs a licensed report); its totals self-check is the guard.

Production load: DONE 2026-10-09, before the merge (the tables are new and nothing reads them until this deploys). `data/supplier-permits/supplier-permits.sql` was run against `clearveiw-quotes` in Mark's account with the scratch-config method; wrangler reported 210 statements, 207 changes and no error. Row counts were not re-read from the database afterwards. VERIFY once this deploys: the Analytics section shows week 40 with 197 permits (the SQL stays outside git). Revenue note: this is research data; it adds no customer, quote or job, and production still has few of those. Treat it as a way to find window and trim work on permits already pulled, not as more tooling to build.

## 2026-10-10 - Supplier permit list shows connected records

Analytics > Supplier permit list: the list has a "Connected to" column with the number and name of the same project in Permit leads, the Mail pilot, Clearview quotes and jobs (same street, read at request time, linked to the page) and the tracked builder; builders open to their own permits; the spreadsheet has Subdivision and Connected records. No new data load (the production load of 2026-10-09 stands). Merged to main 2026-10-10 (PR #200, f5247ce): build, Pages and smoke passed and the live PWA check reports that build. VERIFY after deploy (needs a person signed in through Access): open the list and confirm a permit on a street with a quote or job shows that quote or job with a working link.

## 2026-10-09 - Google operations tools (account activation pending)

Added Command Center > Tools > Google tools: Search Console top queries/pages, Business Profile metrics/reviews, address validation, Routes waypoint planning, five-day Weather, Document AI receipt/invoice extraction, Cloud Vision label OCR, owned Calendar reads/reviewed appointment creation, and manually reviewed USD expenses. Reports and proposals stay separate from job state; no automatic customer messaging, payments, quote changes or schedule changes. Scoped server credentials, authenticated same-origin writes, bounded uploads/results, fixed endpoints/timeouts and D1 daily attempt caps enforce the boundary. Conflicting retry IDs are rejected; expense saves use integer cents. Full 50-step suite passed with a 69-page build; final 69-page build passed after the attribution and upload controls. Merged code commit b8b6d34 to main; Cloudflare production deployment 4b98c654-f62c-43e2-81d4-dac32607fa2b is Active. Canonical PWA files carry b8b6d34 and pass the live check; both new page and API redirect unauthenticated requests to Access. Authenticated UI/API/provider tests remain VERIFY.

VERIFY: browser control repeatedly timed out, so no new APIs/credentials/roles/OAuth grants or Document AI processor have been activated this turn. Existing GA4 reader may supply Search Console auth only after that service-account email receives property access. Business Profile project approval can block reports/reviews. New connections must be live-tested; configured flags do not assert access. Authenticated desktop/phone UI and production connection tests await browser reconnection. Setup details: `.ai/references/google-operations.md` and `internal/README.md`.



## 2026-10-09 - Website buying intent and Tag Manager audit

Added fixed, privacy-limited buying-intent events for service/pricing/reviews visits, calculator starts/results/handoffs, estimate and callback form progress/errors, consultant starts, FAQ opens, review/email/download/outbound clicks, active reading and studio starts. Browser counters expire after 90 days and honor GPC/DNT. Submitted leads carry bounded, allowlisted activity to a lazily added intent_json column; Leads displays fixed signals, browser sessions and deterministic engagement score. GA4 Analytics adds a fail-soft 28-day behavior chart. Updated privacy disclosures. No form contents or internal visitor ID enter GA4.

Browser GTM audit paused duplicate generated GA4 config/event bridge tags, sanitized URLs/referrers/clicks, narrowed Meta's broad custom trigger and limited Ahrefs initialization to once per page. GA4 enhanced automatic form/search/outbound/download events were disabled in favor of explicit counts. Synthetic local calculator and form-start flow appeared in Google DebugView; transport URLs exclude scope/query notes. Chrome DNT=1 independently suppressed new events. The local test fixture is discarded by the final rebuild. After integrating main's new quote planner, all 49 required checks passed and the final build produced 68 pages. GTM version 12 is live, including separate sanitized public campaign identifiers; Cloudflare deployed 0587d5f successfully to the canonical domain. Live requests verified clean page URLs and separate public campaign metadata. Disabled Google tag user-provided data capabilities after identifying automatic contact-data detection. Estimate handoff removes project details while retaining only sanitized campaign identifiers, preventing late tag loading from losing campaign attribution. The revised 49-step suite and final 68-page build passed. Internal live UI sign-in rejected the active Cloudflare account; authorized sign-in is pending, so GA4 server reader connection remains unverified.
## 2026-10-09 - No public pricing (calculator is now a quote funnel)

Owner direction (Mark): no dollar figures anywhere on the public site. One switch, `publicPricing = false` in `src/data/pricing.ts`, mirrored as `PUBLIC_PRICING` in `functions/ask/_lib/pricing.mjs` (`npm run test:ask-pricing` fails on drift). The price data itself is untouched and still feeds the Command Center quote builder. The calculator page (URL unchanged) is now a project planner: count openings, pick window line and details, then "Get my free quote" carries the scope into `/estimate` notes (existing `scope` handoff). Its serialised model carries no prices. Dollar figures and price-like claims were removed from the siding page (rates stay in src/data/siding.ts (deleted 2026-10-22)), sliding glass doors (rows and `Offer` schema), the cost / Cascade-vs-Milgard / vinyl-vs-fiberglass guides (information kept, numbers dropped), About, tools index, shared CTA and hero links, and the JSON-LD `priceRange`. Ask no longer offers `estimate_price`, its prompt and facts say Clearview does not publish prices, and any `$` figure in a reply is a violation that triggers the repair path. Guard: `npm run test:no-public-pricing` (scans built public HTML, after build); `test:siding`, `test:pricing-health` updated.

**Not done / open:** the Ask guide index text was patched in place (no embedding keys here); re-run `npm run build:guides-index` when a key is available. The site tagline "Great prices." is unchanged (a claim, not a figure; Mark's call). Legal pages (terms, privacy, accessibility) only had the tool's name adjusted; Keith should eyeball them.

## 2026-10-08 - Google reviews visibility and branded panel

Added Reviews to desktop and mobile navigation, and live Google rating badges to the home hero, shared estimate CTA, footer and estimate form sidebar. A shared browser request updates ratings across page transitions without extra requests for each badge. Failed feeds leave a plain reviews link without a rating claim. The reviews page now leads with a white Google-branded panel, Google logo, gold stars, live rating/count, three written customer reviews and a direct write-review button. Customer text still uses textContent. Corrected the dated fallback to the verified 5.0 / 4 ratings on 2026-10-08. Review cards now reinitialize on client navigation.

Validation: all 48 test:all steps; browser checks at 320, 390, 1401, 1440, 1481 and 1920 px found no horizontal overflow or desktop navigation overlap. Live Google feed was used in the local preview; repeat menu navigation loads all three written reviews and the estimate sidebar shows the live rating. Generic fallback was checked with the endpoint unavailable. Publication and final live verification follow the main push.

## 2026-10-08 - Audit and bug-fix pass on the Command Center and phone app (branch `claude/internal-pwa-audit`)

Five bugs fixed with regression tests (`npm run test:internal-audit`, a new CI step): Field mode's evidence save used snake_case keys the API refuses, so the Verify gate and therefore job completion could not be done from the phone; the Build Plan editor accepted client-supplied state, approver and history; a malformed `cv_session` cookie caused a 500; the quote builder blocked the save without a message on a fractional or blank quantity; the Mail pilot break-even box showed a profit message when profit was not the problem. The phone app (service worker, offline, expiry, Access redirect, logout) held up under a real-browser test and was not changed. Decisions left open for Mark or Keith (approval actor, photo-count trust, Origin checks, 30-day cookie after logout, fractional quantities, a few gate and dashboard edge cases) are in `HANDOFF.md`. Not testable here: a real iPhone and the live Access sign-in. Full detail: `.ai/CHANGELOG.md` (2026-10-08, audit).

## 2026-10-08 - Mail pilot in the Command Center (branch `claude/mail-pilot-internal`)

New page `/internal/mail-pilot` (Tools > Mail pilot) for the direct-mail test: homes in Clark County WA that sold or pulled a re-roof/remodel permit, built from public county records, sorted into groups A-E by one deterministic rule set (`functions/internal/_lib/mail-pilot.mjs`), with charts, a break-even box that takes Mark's own numbers, and a mail-merge CSV. The first pull holds 528 homes; wave 1 (groups A, B, C) is 193. Data is loaded by hand into D1 tables `mail_pilot_properties` / `mail_pilot_meta` from the git-ignored `data/mail-pilot/` (the repository is public and the data is street addresses); loading is a merge, so printed `CV-####` codes never change. Contract: `.ai/workflows/mail-pilot/CONTEXT.md`; steps and privacy: `internal/README.md`. Tests: `npm run test:mail-pilot` (rules, loader validation, merge SQL on a real engine, endpoint, session gate and address-file guards, CSV safety, break-even math) and `npm run test:internal-pwa` (the API is never cached by the service worker), both in `npm run test:all` and CI; real-browser pass at desktop and phone width, empty state included.

**Not done / owner-side:** (1) Done 2026-10-08: the 528 homes were loaded into Mark's production D1 (CV-0001 to CV-0528; groups 13 / 45 / 135 / 150 / 185; counts and checksums matched the load file). Re-pulls are merge loads (see `internal/README.md`, "Which database": the repo's `wrangler.toml` is not the production database). (2) The reference-code link (`utm_campaign=CV-####`) rides the site's existing first-touch UTM capture but has not been proven end to end in production; check the first real request in Leads. (3) The county pull that produces the properties file is not scripted in this repo yet, so the mid-November re-pull (about six weeks after the window, to catch late-posted sales) needs that step rebuilt or repeated by hand. (4) Clearview's average job value, margin and close rate are not known; the break-even box shows nothing until they are typed in. (5) Group D is an optional later comparison batch, not a withheld control.

## 2026-10-08 - Permit answers on city pages and door-hanger tracking link

Camas, Battle Ground, Ridgefield, La Center and Brush Prairie city pages each gain a permit FAQ item and a short section linking the permit guide; wording restates the guide's primary-source findings only (Vancouver, Washougal, Woodland unchanged until verified). `/neighbors` redirects (302) to `/estimate?utm_source=doorhanger&utm_medium=print&utm_campaign=jobsite-neighbors` so a printed QR code is short and leads show as "Arrived via doorhanger/print". Print file lives outside the repo (4.25 x 11 in door hanger with the QR). Validation: all 46 test:all steps. Production verification follows the main push.

## 2026-10-07 - Existing repository photo resolution refresh

Audited all 87 tracked raster assets. Fourteen existing photographs below 4K are enhanced with Higgsfield at its maximum 4K setting and replace their sources at the same paths. The unused window-features-installation.jpg reuses the existing window-features-installation-4k.png master. Existing high-resolution job photos, logos, diagrams and model posters are retained. Original photo order, captions, alt text and page placements are unchanged; source aspect ratios are preserved within the upscaler's minor dimension rounding. JPEG exports omit EXIF. Before/after comparisons are inspected, including the retained door-number privacy blur.

WorkCard now supplies 680px and 900px WebP variants for high-density screens, retaining its 450px fallback and the same layout. Inventory and source dimensions: docs/REPO-PHOTO-AUDIT-2026-10-07.md. Validation: all 46 test:all steps and a separate production build passed. Local Edge checks at 1440px, 375px and 320px verify gallery photo order/alt text, image decoding on gallery/siding/guide pages, no horizontal overflow, and 900px image delivery on a 2x desktop screen. Production verification follows the main push.


## 2026-10-07 - Curated 4K gallery additions

Reviewed 239 owner-supplied Drive entries: 187 unique photographs and 52 byte-identical repeat files. Selected 12 clear exterior and interior views, upscaled with Higgsfield at its maximum 4K setting (3072 x 4096), and inspected before/after comparisons. New photos appear first in a separate gallery section; all 50 existing gallery photos, their order and captions, and hero/service assets remain unchanged. Responsive WebP previews keep downloads small; each new photo links to its full-resolution JPEG. Exported JPEGs contain no EXIF metadata. Source provenance: docs/GALLERY-PHOTOS-2026-10-07.md.

Validation: all 46 test:all checks passed. Final image production build and Edge checks at 1440px, 375px and 320px verify image loading, full-photo links, preserved existing captions/order, and no horizontal overflow. Production verification follows publication to main.


## 2026-10-07 - 1Commerce footer credit

Added a subtle teal pill badge, Built by 1Commerce, below the shared public footer. Links to https://1commercesolutions.com in a new tab with noopener noreferrer. Includes a 44px tap target, keyboard focus outline, and reduced-motion support.

Validation: all 46 test:all steps passed, including the production build. Edge browser checks passed at 1440px, 375px and 320px: correct link, visible focus, and no horizontal overflow. Desktop and phone screenshots inspected. Production verification follows the main publication.


## 2026-10-06 - Hali Kimball review card

Added the exact owner-supplied five-star Google quote to /reviews, with source attribution, accessible stars, and no inferred city or posting date. Updated the dated Google summary to 5.0 from two reviews. Static and live cards share the bordered style; live author/quote matches hide duplicate static cards while failures retain the fallback.

Validation: all 46 test:all steps passed, including production build. Browser checked at default desktop and 375px; no horizontal overflow. A simulated Google response showed one live Hali card and hid its static duplicate. Interception was cleared afterward. Production /api/google-reviews returned unconfigured; no live automatic feed or deployment is claimed. Setup: docs/REVIEW-CARDS.md and internal/README.md. Places needs the server-side key and verified Place ID; every-review import needs approved Business Profile API and owner OAuth.


## 2026-10-05 - Window Studio integration

Embedded an optional Blender-backed viewer on /window-features, using site tokens and the existing estimate scope handoff. Four v005 GLBs and posters; client navigation cleanup and error fallback. Fixed an Astro transitive advisory and Windows regression-test portability. All 46 test:all steps pass, including build. Implementation/audit: docs/WINDOW-STUDIO.md. Awaiting owner/installer visual review; no production publication.

## Status

**Phase 2 implementation in progress:** hardened ICM foundation + deterministic Build Plan lifecycle + quote/job approval gates + Ask specialist runtime + internal AI surfaces.

## What exists

- Root `CLAUDE.md` defines the agent operating contract.
- `.ai/CONTEXT.md` is the router.
- `.ai/RULES.md` defines evidence, uncertainty, safety, synchronization, and approval rules.
- `.ai/STATE.md` records current architecture state (snapshot); dated history lives in `.ai/CHANGELOG.md`.
- `.ai/workflows/build-plan/` defines the complete Build Plan pipeline, including human approval.
- `.ai/specialists/` defines specialist contracts used by Ask and internal AI routing.
- `functions/_lib/build-plan-rules.mjs` owns durable installation/material/QC rules and quality linting.
- `functions/_lib/build-plan-state.mjs` owns allowed Build Plan lifecycle transitions and source-snapshot invariant.
- `functions/internal/api/build-plan-state.js` persists state, recalculates live quality, detects quote drift, records approval, and locks approved plans until explicitly reopened.
- `src/pages/internal/quotes/build-plan-approval.astro` exposes the human approval gate with live quality/freshness checks.
- `functions/ask/_lib/icm-router.mjs` deterministically routes public and internal AI requests to one specialist.
- `functions/ask/_lib/icm-specialists.mjs` provides bounded runtime specialist contracts while `.ai/specialists/*/CONTEXT.md` remains canonical.
- `functions/ask/api/chat.js` injects the selected specialist contract before retrieval/model generation and returns route metadata.
- `/internal/copilot` provides an authenticated, read-only operational AI surface with bounded history and provider fallback.
- `/internal/leads/analyze` provides a human-invoked Lead Analyzer workflow.
- `functions/internal/api/lead-analyzer.js` reads bounded lead data from D1 and performs advisory analysis without mutation.
- `functions/internal/api/copilot-summary.js` converts a bounded Command Center snapshot into an advisory operational summary without mutation.
- `functions/api/estimate.js` preserves note line breaks and sends the customer receipt at most once per address per 24h (Mark's notification is never suppressed); behaviour is covered by `npm run test:estimate`, which executes the handler rather than regex-matching it.
- The quote â†’ plan â†’ approval â†’ signature â†’ job pipeline is executed end to end by `npm run test:quote-to-job` on a real SQL engine; build-plan state transitions never refresh the quote snapshot (only an editor re-save reconciles).
- Speed-to-lead: `functions/_lib/lead-alert.mjs` sends a PII-free ntfy push per valid lead (off unless `LEAD_ALERT_NTFY_TOPIC` is set). Review request: `functions/internal/api/review-request.js` asks once per job after a finalized closeout (email or Mark's own SMS) and records it in `review_requests`.
- **Permit guide (2026-10-03).** `/guides/window-replacement-permit-washington` answers the permit question from primary sources for Clark County, Camas, Battle Ground, Ridgefield, La Center and the state energy code. Vancouver, Washougal and Woodland are intentionally absent until verified (`.ai/WORKING.md` "Public copy log"). The Ask index still needs `npm run build:guides-index` with credentials.
- **Schedule and quote discovery (2026-10-03).** Schedule requests its selected Pacific calendar week using validated from/to bounds before pagination and reads all matching pages, excluding cancelled jobs. Quote search and status filters now run before pagination with matching item snapshots; the job-creation dropdown loads every finalized-quote page. Search is debounced and cancels late responses. Tests: `test:command-center`, `test:pagination`, `test:quote-to-job`, full local suite. Browser/iPhone checks remain VERIFY.
- **Queue reliability follow-up (2026-10-03).** Job status filters and active counts now cover the whole database before pagination. Follow-up lists request open tasks only and get whole-queue open/today/overdue totals from D1 using the shared Pacific business-day helper. Queue refreshes reject stale responses, handle an emptied last page and offer retry; failed Done saves show errors outside the hidden Add form. PATCH dueAt:null explicitly clears the date. Tests: `test:command-center`, `test:pagination`, full local suite. Browser/real-phone checks remain VERIFY.
- **Dashboard reliability follow-up (2026-10-03).** Scheduled job dates are formatted as calendar dates in UTC so the dashboard cannot show the previous day in Pacific time; follow-up Done buttons disable during saving, ignore repeated taps and surface server errors. The mobile More menu scrolls within short viewports and Escape restores focus. Regression: `test:command-center`; browser/real-iPhone visual checks remain VERIFY.
- **Command Center bug sweep (2026-10-03).** Money is shown to the cent (`src/lib/money.ts` + `functions/internal/_lib/money.mjs`, kept in step by `npm run test:command-center`); the quote builder keeps focus while typing and stacks lines on a phone; Mark's signature pad scales to the screen and submits strokes that the server renders (raw SVG is no longer accepted). Open items needing a human decision (field-gate unchecking, closeout editability) are listed in `CHANGELOG.md`.
- **Ask log keeps scrubbed questions for 30 days (2026-10-03, owner decision).** `ask_logs` stores the question and answer after `functions/ask/_lib/log-scrub.mjs` removes contact details (best effort); expired rows are deleted on insert, hidden on read and purged nightly by `workers/ops-cron`, whose backup leaves the text out. Privacy policy updated the same day. Tests: `npm run test:ask-logs`. **The ops-cron Worker deploys separately** (`cd workers/ops-cron && npx wrangler deploy`); until it is redeployed the policy's backup sentence is not yet true. Detail: `CHANGELOG.md`.
- **Ask â†’ person hand-off (2026-09-30).** `/ask` can end in a call-back request that posts to the existing `/api/estimate`; taps are counted in D1 (`ask_handoffs`, no text) and in GA4. Tests: `npm run test:ask-handoff`. Detail: `CHANGELOG.md`.
- `functions/api/google-reviews.js` + `functions/_lib/google-reviews.mjs` serve the pinned Google Business Profile's reviews to `/reviews`. Fully deterministic (no AI): fixed Place ID, name guard, bounded/sanitised output, fail-soft. It reports what Google returns and never generates or edits review text.
- `/internal/analytics` shows a deterministic requestsâ†’quotesâ†’signedâ†’jobsâ†’collected pipeline from D1 (`functions/internal/_lib/pipeline-summary.mjs`); stage totals are independent counts; per-source revenue is traced through `quotes.lead_id` (set by *Start quote* or confirmed by Mark from exact phone/email suggestions, never auto-linked; `functions/internal/_lib/lead-links.mjs`).
- `/internal/analytics` renders its numbers as dependency-free SVG charts (`src/lib/charts.ts`, `npm run test:charts`). Charts are a view; D1/GA4 remain the truth. Detail: `CHANGELOG.md`.
- **General (non-window) jobs, track-only (2026-09-30).** Mark can add a customer and job at `/internal/jobs/new` with no quote or Build Plan (`work_type='general'`). Validation: `functions/internal/_lib/general-jobs.mjs`. Tests: `npm run test:general-jobs`, `test:contact-import`. Not built by design: quotes/invoices/signing, warranty text for non-window work. Detail: `CHANGELOG.md`.
- **AI Gateway + model-aware embeddings (2026-10-01).** Groq/Gemini route through Cloudflare AI Gateway when `AI_GATEWAY_URL` is set; Ask embeds with the model named in `guides-index.json`. Tests: `npm run test:embeddings`. Detail: `CHANGELOG.md`.
- Home hero + Homeowners card (2026-10-02): `heroPhoto` in `src/data/work.ts` and `replacementTile` in `src/pages/index.astro` use `gray-lap-siding-triple-hung` (owner-supplied; also the default social-preview image). The hero and the Builders / Sliding glass doors card photos (`new-build-tan-corner`, `gray-siding-white-slider-deck`) were upscaled to 4K with Higgsfield. Detail: `CHANGELOG.md`.
- Images (2026-10-02): page-hero backgrounds come from `getHeroBg` in `src/lib/hero-bg.ts` (1600px / q60); any `<Image widths={[...]}>` must also set `width` to its largest candidate or Astro ships the full-size original as the fallback `src`. Titles <= 60 and descriptions <= 155 on every indexable page (`scripts/test-seo-meta.mjs`, no allowlist). Detail: `CHANGELOG.md`.
- **Phone app card shows photo-backup status and can copy diagnostics (2026-10-04).** `job-photos?status=1`, worker event log (no customer data), `diagnosticsText`. Whether `JOB_PHOTOS` is bound in production is unknown until someone opens that row. Detail: `CHANGELOG.md`.
- **Phone usability floor (2026-10-03).** Touch screens get 16 px form controls (no iOS focus zoom), thumb-sized tap-to-call/mail and brand links, labelled build-plan inputs; guard `npm run test:internal-mobile`. Production holds 0 leads, 0 quotes, 1 job (read-only check 2026-10-03): volume, not tooling, is the constraint. Detail: `CHANGELOG.md`.
- **Command Center PWA (2026-10-03).** `/internal` is installable (manifest `public/ops.webmanifest`, scope `/internal`) and tolerates no signal: `public/ops-sw.js` saves pages and assets, and a fixed allowlist of read-only data (dashboard, tasks, jobs, job-checklist, job-evidence) for 3 days; warm-up also saves each active job's Field-mode reads. **Writes are never queued** (approvals/price/state stay online); photos stay local-first as before. Logout and the login page wipe saved data; Tools â†’ Phone app shows status, install, refresh, clear. Installed copies update themselves on every deploy (build id stamped into the worker and pages; see the reference). Contract: `.ai/references/internal-pwa.md`. Test: `npm run test:internal-pwa` (in CI, after the build). Behind Access, a session end (any redirect on a data/write fetch) answers 401 `SESSION_ENDED` and wipes all saved data. Not verified on a real iPhone (iOS Safari/standalone, and the Access sign-in inside the installed app, are unproven).
- **Cloudflare Access for /internal (2026-09-30), built, off until configured.** `functions/internal/_lib/access.mjs` + `_middleware.js`: a verified Access JWT is a sign-in; the password still works unless `ACCESS_REQUIRED=1`. Needs `ACCESS_TEAM_DOMAIN` + `ACCESS_AUD` in Pages (steps in `internal/README.md`). Test: `npm run test:access` (in CI).
- **Companion Worker `workers/ops-cron/` (2026-09-30), built, not deployed.** Nightly D1 backup to private R2 and a weekday follow-up push; owner must deploy it (`internal/README.md`). Test: `npm run test:ops-cron`.
- **Abuse protection (2026-09-30).** `functions/_lib/abuse-guard.mjs`: D1 per-visitor rate limits (estimate 6/h, Ask chat 60/h, handoff 10/h, hashed IP, fail-open) are live; Turnstile: site key is wired (widget shows on /estimate); enforcement starts when the `TURNSTILE_SECRET_KEY` Pages secret is set (not yet) (steps in `internal/README.md`). Test: `npm run test:abuse-guard` (in CI).
- **Job photo backup to R2 (2026-09-30), built but not connected.** Until R2 and the `JOB_PHOTOS` binding are set up, the API answers 503 `PHOTO_STORAGE_NOT_CONFIGURED` and phone-only behavior is unchanged. Gap: Field-mode Photograph gate still trusts phone-reported counts. Tests: `npm run test:job-photos`, `test:photo-sync`. Detail: `CHANGELOG.md`.
- **Estimator pricing (2026-10-02, owner-provided).** `src/data/pricing.ts` is the source; `functions/ask/_lib/pricing.mjs` is a hand-kept copy (`npm run test:ask-pricing` fails on drift). Window openings (lowâ€“high, installed): Slider $600â€“$1,400, Double-hung $700â€“$1,400, Single-hung $700â€“$1,400, Picture/fixed $600â€“$1,500, Casement $700â€“$1,500, Awning $800â€“$1,500, Bay or bow $800â€“$1,500. The calculator and Ask show base prices only: no frame-work allowance is added to the range (removed 2026-10-02; `pricing.fullFrame` remains for the internal quote builder). Doors, the Milgard upcharge, the frame-level figure and the add-on modifiers were restored to their pre-15%-cut values on 2026-10-02 (owner confirmed), so the whole table is the owner's original (see `.ai/CHANGELOG.md`).
- **House siding page (2026-10-04).** `/siding` (`src/pages/siding.astro`): fiber cement lap and board and batten (primarily James Hardie), LP products such as SmartSide board, other wood siding; permit facts for Clark County, Camas, Battle Ground and Ridgefield from their own pages. Labor starts at $2 per sq ft on new construction and $3 on an existing home (square foot = total wall area, height times width); board and batten $3 new construction / $4 existing home, cedar $4 on any job; tear-off and new plywood $2; dry rot adds $1,500-$3,000 in labor depending on severity; material separate; src/data/siding.ts (deleted 2026-10-22)); manufacturer's warranty: 30 years for James Hardie siding (Hardie's own product pages), no length for other makers; four real siding photos (page hero, page section, `/gallery` Siding group); no certification claims. Linked from the primary nav (the header row is widened to 1340px above 1400px to make room for the eleventh link), the footer, home, `/replacement`, city pages and JSON-LD. Requests carry the note "House siding". Test `npm run test:siding`. Open owner items and the 90-day review rule are in `.ai/WORKING.md` "Public copy log".
- **Siding vs window work in the Command Center (2026-10-04).** Quotes carry `work_type` ('windows' | 'siding', fixed at creation; `functions/internal/_lib/work-types.mjs`); invoices copy it, jobs use it (jobs already had 'general'), leads have `service` ('siding' from the siding page, otherwise untagged = windows). Lists (quotes, invoices, jobs, leads) filter by type and every row shows a badge; the quote builder has a siding mode with the per-sq-ft labor rates from src/data/siding.ts (deleted 2026-10-22) (wall area = height x width). **A siding quote skips the window Build Plan** (it describes openings): signature alone approves it, `requireApprovedBuildPlan` returns early for siding and the Build Plan APIs answer 409 `SIDING_NO_BUILD_PLAN`. A signed siding quote becomes a job with no plan snapshot, no window checklist and no opening closeout (those answer 409 `SIDING_JOB`); schedule, notes, photos, payments and completion work as for any job. Window quotes keep every gate. Columns are added lazily. Test `npm run test:siding-work`. No siding install/QC knowledge is encoded (VERIFY, `.ai/WORKING.md`).
- Guide heroes (index + every article) carry an animated, reduced-motion-aware backdrop from `src/components/HeroAurora.astro` (decorative only; ambient period token `--dur-ambient`). Other `.page-hero` pages are unchanged. Detail: `CHANGELOG.md`.
- Quote follow-up cadence: `functions/internal/_lib/quote-follow-ups.mjs` creates day 2/7/14 reminders for unsigned draft quotes in `follow_up_tasks` (synced on queue reads, unique per step, auto-closed on sign/delete, never contacts customers).
- Permit leads (2026-10-02): `/internal/analytics` has a Permit leads section reading D1 tables `permit_prospects` / `permit_builders` / `permit_import_meta`, loaded by hand from `npm run build:permit-leads` (public county + L&I data; snapshot in git-ignored `data/permit-leads/`). Research data, not leads; no homeowner phone/email. Refresh and privacy steps: `internal/README.md`. Detail: `CHANGELOG.md`.
- Mail pilot (2026-10-08): `/internal/mail-pilot` reads D1 tables `mail_pilot_properties` / `mail_pilot_meta`, loaded by hand from `npm run build:mail-pilot` (public county records; address file in git-ignored `data/mail-pilot/`, merge-load keeps printed `CV-####` codes). Research data, not leads; segment rules in one module. Loaded into production 2026-10-08 (528 homes). Contract: `.ai/workflows/mail-pilot/CONTEXT.md`. Detail: `CHANGELOG.md`.
- Customer signing links: `/sign#<token>` + `functions/api/quote-sign.js` (public, token-authorized, stroke-only signatures, same Build Plan + terms gates) managed from `functions/internal/api/quote-share.js`; see `functions/internal/_lib/quote-signing.mjs`.

## Internal AI boundary

Internal AI follows deterministic routing first. AI may summarize, classify uncertainty, identify missing information, and recommend a next human action. It cannot approve gates, invent measurements/specifications/pricing/credentials/legal status, directly execute arbitrary SQL, or silently mutate business state.

Lead page-view behavior is contextual evidence only; it is not proof of customer intent. Lead Analyzer output is advisory and must be verified against the underlying record.

Command Center summarization uses a bounded server-generated snapshot rather than unrestricted D1 export. Numerical counts, totals, statuses, and transactional state remain application-owned facts.

## Deterministic Build Plan system

The application now:

- derives a plan from quote/items;
- versions and persists plans in D1;
- snapshots quote source data;
- detects stale plans when quote data changes;
- records authority/manufacturer source metadata;
- lints for missing openings, unsupported hard quantities, invented fastener specs, missing water management, missing drainage/operation checks, and quote/opening mismatches;
- recalculates quality against the current quote at state-check time;
- blocks approval on live quality blockers or stale quote data;
- records reviewer/state history;
- requires an explicit source snapshot for approval/job eligibility;
- locks an approved plan at the database layer until explicitly reopened;
- requires an approved current Build Plan before a quote can be finalized;
- requires an approved current Build Plan before a finalized quote can become a Job;
- rejects Job creation when the approved plan has changed after approval;
- snapshots the approved Build Plan into the Job;
- displays the plan in the internal Job view.

## CI / verification

The canonical test order is `.github/workflows/build.yml`; run it locally with `npm run test:all` and then `npm run build`. **GitHub Actions currently cannot run (billing issue, owner, 2026-10-01), so a missing or red Actions run is not a test result and local runs are the gate.** Cloudflare Pages previews are the independent build signal. When billing is fixed, the same suite runs in Actions with no change. Dated feature history lives in `CHANGELOG.md`.

Direct production execution of `/ask`, `/internal/copilot`, Lead Analyzer, and the Cloudflare Workers AI binding remains a deployment verification task.

## Public copy boundaries

Public pages must not state or imply who performs each step of the work: no team/staff/office claims, no "one-person" disclaimer, no personal owner name. Describe the process instead. The ICM specialists and internal pages may name the owner. See the 2026-09-27 entry in `HANDOFF.md`.

Public pages also must not name install methods (insert, full-frame, pocket, block frame, nail fin) for existing-home replacement; they say Clearview measures every opening and puts the right approach in the written estimate. Guarded by `npm run test:public-terminology`. See the 2026-09-29 entry in `HANDOFF.md`.

## Known architectural boundaries

Do not turn `.ai/` into a second database. Working artifacts can document decisions, but committed business state must remain in the application's transactional store.

Do not add an AI intent-classification hop ahead of the deterministic ICM router.

Do not treat generated confidence as human approval or evidence.

## Walk-test target

A fresh agent with no conversation memory should be able to read `CLAUDE.md`, `.ai/CONTEXT.md`, this file, and the relevant workflow contract and immediately determine where to work, what evidence is allowed, what output is required, and what remains incomplete.

### 2026-10-06 visual refinement

Replaced the initial outline card with a full-width teal gradient spotlight,
gold stars and initials avatar, larger quote, Google source badge and separate
author footer. Shared review-cards.css applies to both curated and live cards.
Checked desktop and 375px layout without horizontal overflow; review tests and
production build passed. Updated the same PR branch; production is still pending.

## 2026-10-29 — Preserve original hero reveal
Restored the original five-second ClearView reveal MP4 after owner clarification. The refreshed satin logo remains in website branding; the hero retains its original reveal film and existing playback/fallback behavior. Asset URL revised to bypass the replaced clip's cache. Production verification follows deployment.


## 2026-10-29 — Hero trust-strip spacing
Added left padding inside the Both, Local, and Free columns so text clears the vertical dividers. First-column alignment and responsive two-column/single-column layouts are preserved.


## 2026-10-30 — Homepage Google review trust bar

Added HomeReviews below the homepage hero, using the existing shared Google feed: actual aggregate rating/count, reviewer photos with initials fallback, names, dates, stars, unedited review text, and source links. Four columns on desktop, two on tablet, one on phones; long reviews expand with native details. Feed failure keeps an honest Google link. No fabricated reviews or rating schema.

Validation: 88/89 canonical checks passed initially; image-delivery guard flagged DOM image width/height assignments as imported-photo reads. Changed to equivalent HTML attributes and its 20 groups passed. Build passed (70 pages). Headless Edge at 1440/768/390/320 showed four live-feed reviews with no horizontal overflow; unavailable-feed fallback passed. Physical phones not tested. Publication verification pending.

## 2026-10-30 — Mobile review carousel

Owner requested sideways scrolling instead of stacked homepage reviews. At 540px and below, reviews now use a native horizontal scroll-snap carousel with the next card partially visible, a swipe hint, and keyboard-focusable region. Desktop/tablet grids remain. All 89 canonical checks and the 70-page build passed. Headless Edge verified horizontal scrolling at 320/390/540 and grids at 768/1440, without page overflow. Physical phones not tested; production verification follows deployment.

## 2026-10-30 — Mobile reviews autoplay

Owner requested automatic review scrolling and explicitly no buttons. Mobile reviews advance every six seconds while at least half the carousel is visible, loop to the first review, and stop after touch, wheel or keyboard focus for the page visit. No controls were added. Reduced-motion preference, desktop widths and hidden tabs suspend autoplay; navigation cleans up timers/listeners. All 89 canonical checks passed before removal of the initially proposed button; focused review checks and final 70-page build passed afterward. Browser checks passed for automatic advance, loop, no buttons, touch pause, focus pause and reduced motion. Production verification follows deployment.

## 2026-10-30 — Resume reviews after swiping

Owner requested autoplay restart after swiping. Mobile reviews resume four seconds after the final manual scroll (including momentum); a held pointer, keyboard focus, open review details, reduced motion, offscreen carousel and hidden tab suppress autoplay. Normal rotation remains six seconds, without buttons. All 89 canonical checks and 70-page build passed. Headless Edge confirmed held-touch pause, final-scroll delay and looping, keyboard pause, resume after blur, and reduced motion. Production verification follows deployment.

## 2026-10-30 — Smooth mobile review glides

Owner requested smoother mobile transitions. Automatic advances now use a one-second cosine ease-in/out animation (1.4 seconds for the longer return to the start), temporarily disabling scroll snap to prevent it competing with the animation. Touch, focus, visibility, reduced motion and teardown cancel animation and restore native snap. Four-second manual-scroll resume and six-second reading interval are retained; no buttons. All 89 checks and the 70-page build passed. Headless Edge captured 59 distinct positions during a transition and verified arrival, restored snapping, touch interruption, four-second resume and reduced motion. Production verification pending deployment.

## 2026-10-30 — Simplified mobile estimate request

Owner requested less mobile form friction and delivery verification. Estimate intro now states the free-estimate next step briefly; removed the preparation checklist and planning detour above the form. Name, phone and city come first; optional email, notes and customer role are in a disclosure that opens for builder/siding/planner prefills or invalid fields. Removed reveal animation from the form wrapper. At 390x844, Name moved from about 846px to 382px and submit from 1489px to 675px before security-widget loading. Fresh 320px and 1440px layouts checked, including compact security widget selection. Validation and prefills checked in Chrome. Final build passed; initially blocked build-dependent checks were rerun successfully after markup/encoding repairs (all 89 canonical steps accounted for).

Delivery audit: production notification uses owner@windowsbyclearveiw.com and D1 QUOTES_DB binding 5bd299fc-0ca2-4d75-94f5-95c3943e9d79. Resend UI confirms the October 22 synthetic notification was delivered at 12:47 PM; not proof of current inbox arrival. Today's automated test CV-20261030-01 was rejected by Turnstile (300030); no successful current submission claimed, security not weakened. Requested owner phone test TEST ONLY CV-20261030-02 to complete current end-to-end verification. Publication verification pending.
