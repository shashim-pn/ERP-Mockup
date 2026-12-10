# PROGRESS.md: IT /pn work, resumable task board

> **Any new session: read this file first, then follow "Resume protocol".**
> This file is the single source of progress. Chat history is not; a reboot
> or a new session loses it.

---

> Bench-side writes: `bench console` rolls back on exit even after `frappe.db.commit()`; use a script with `frappe.init(site=...)`, `frappe.connect()`, commit, `frappe.destroy()` run by `env/bin/python` from `sites/`.

## Now

| | |
|---|---|
| **Current task** | **Nothing in flight.** PR 434 (QA fixes 3 Dec) and PR 396 (QA fixes 1 Dec) are MERGED into dev. No open IT/Eng PR, branch or worktree. |
| **Last updated** | 2026-12-10 |
| **Mobile (pnow-mobile)** | Tomorrow's plan: `docs/mobile-test-plan-2026-12-11.md` (access, bad network, security, responsiveness, FPS/animation, then the v1 bench APK). App docs live in `~/ERP-mobile/docs/`. |
| **State** | Bench `~/frappe-bench/apps/pnow_core` on `dev` = upstream/dev `d849a66c`, migrated + built, served via launch.json "bench" on 127.0.0.1:8001 (Redis 13001/11001). erp-dev serves dev. **Prod serves `upstream/main`** (forked from dev 6 Nov, promote PRs only): IT fixes from 396/434 are not there yet; Engineering is. Reports: `docs/it-qa-test-2026-12-01.md`, `docs/it-qa-test-2026-12-03.md`. |
| **Next action** | (0) Ask the TL whether the brand layer's serif h1 and non-mono IDs on IT/Eng are intended (checked 8 Dec: nothing broken). (1) Role sweep for the shared files touched by 396/434 (Hashim signs in the qa.* users). (2) Promote of IT fixes to main is the TL/ERP owner's call; ask before opening anything. (3) Open small items: qa.* users keep/delete; Finance/People toolbar overflow + Vendor Review 390px (TL); finding 6 (no HD ticket for Administrator) needs a real user; IT Sync Settings `note` field wording is backend. (4) Hashim: make ERP-Mockup repo private. |

## Resume protocol (for the agent)

1. Read, in this order: this file → `CLAUDE.md` → only the
   `PROJECT_CONTEXT.md` sections that the current task names.
   Do **not** read the whole playbook (`pn-frontend-playbook.md`, 839 lines).
   Read only the sections the task lists.
2. Find the current task in "Now". If it is `DONE`, take the first `TODO`
   task whose dependencies are `DONE`.
3. Tell the user in 2–3 lines: where we are, which task is next, and what it
   will touch. Then do it.
4. **Write as you go.** Put findings into the task's output file as soon as
   you have them, not at the end. If the session dies mid-task, the file
   still holds the work.
5. When a task finishes:
   - set it to `DONE` in its card and in the board;
   - fill in its `Result:` line (1–3 lines);
   - add a line to "Session log";
   - move "Now" to the next task.
6. If blocked: mark the task `BLOCKED`, write why in "Blockers", and move on
   to another task with no unmet dependencies, or stop and ask.
7. Never mark a task `DONE` unless its "Done when" is met. Report failures
   as they are.

### Context hygiene (keep each task small)

- **One task at a time.** Each task should fit in one working session. If a
  task grows, split it into `T1.3a`, `T1.3b` and so on, and record the split.
- **Read narrowly.** Use `grep -n` to find something, then read only that
  range. Don't read a whole `app.js` or `adapter.js`. Read the `src/` slice
  or the function you need.
- **Broad sweeps go to a subagent.** For example, "find every `ws:'it'` in
  CFG". The subagent writes its conclusion into the output file; you don't
  paste file dumps into the chat.
- **Files over memory.** Facts belong in `docs/discovery/*.md` or
  `docs/field-maps/*.md`. Decisions belong in "Decisions". This file holds
  status only.
- **Update this file before the context gets long,** not after.

---

## Environment (fill in during T0.1–T0.2)

| Item | Value |
|---|---|
| ERP-Mockup (this repo, notes home) | `/home/hashim/ERP-Mockup` |
| Bench root | `/home/hashim/frappe-bench` (Py 3.14.8, frappe version-16) |
| pnow-core main checkout | `/home/hashim/frappe-bench/apps/pnow_core` (branch `dev`) |
| Git remote name for pnow-core | `upstream` → git@github.com:pn-erp/pnow-core.git ✓ |
| Local site | `pnow.localhost` → http://pnow.localhost:8001/pn (bench picked 8001/9001/11001/13001). mute_emails=1, pause_scheduler=1 |
| Versions (Frappe / ERPNext / hrms) | 16.55.2 / 16.53.0 / 16.53.1; helpdesk 1.32.0 (main); lms v2.61.0, crm v1.81.1, insights v3.12.5, wiki v2.0.0, india_compliance v16.8.4, payments v16, telephony develop |
| Backup restored? | yes, 2026-11-05, masked erp-dev (`.clean.sql`, __Auth rows stripped). IT data present: IT Asset 572, IT Asset Event 986, EC Software Title 4982, Portal Access 968, Entra User 163, M365 License Assignment 123, Software Reclamation 179 |
| Test users | tagged `e2e-2026-11-05`, all `@example.com`, each with an Employee (PNR). Roles as they stand on the site 2026-11-09: `ritika.menon` (HR-EMP-00321 — Access: Baseline, Access: IT, Desk User, Employee, LMS Student), `vikram.iyer` (HR-EMP-00322 — the same plus Access: IT Admin), `sana.qureshi` (HR-EMP-00323 — Access: Baseline, Desk User, Employee, LMS Student). Passwords: Hashim's password manager, never a file, never a command. |

**How to start a session so both repos are visible:**

```bash
cd /home/hashim/ERP-Mockup
claude --add-dir <bench>/apps/pnow_core
# then type: "resume from PROGRESS.md"
```

Start from `ERP-Mockup` so `CLAUDE.md` and this project's memory load.
Never write notes or progress files inside pnow-core.

---

## Task board

Status: `TODO` · `DOING` · `DONE` · `BLOCKED` · `SKIP`

| ID | Task | Depends | Status |
|---|---|---|---|
| **P0** | **Setup** | | |
| T0.1 | Clone or update pnow-core; confirm remote, branch, paths | none | DONE |
| T0.2 | Run the bench, open /pn, record versions | T0.1 | DONE |
| T0.3 | Masked erp-dev backup: add erp-dev apps (minus pnow_mcp), restore, clear __Auth, migrate | T0.2 | DONE |
| T0.4 | Baseline checks on clean `dev` | T0.1 | DONE |
| T0.5 | Local IT test users | T0.3 | DONE |
| T0.6 | Privacy check of ERP-Mockup repo | none | DOING: repo is PUBLIC; Hashim to make it private |
| **P1** | **Discovery (read-only, no code changes)** | | |
| T1.1 | IT in `14-it.js` | T0.1 | DONE |
| T1.2 | IT in navigator / scope (`03-app.js`, `20-app-scope.js`) | T0.1 | DONE |
| T1.3 | IT in `CFG` and `catalogue.json` | T0.1 | DONE |
| T1.4 | `tokens.css` vs mockup theme | T0.1 | DONE |
| T1.5 | ⌘K and IT (`19-command-palette.js`) | T0.1 | DONE |
| T1.6 | IT in `adapter.js` / `live-dash.js` | T0.1 | DONE |
| T1.7 | IT DocTypes on the site | T0.3 | DONE |
| T1.8 | Field map per IT screen (one screen per sub-task) | T1.7 | DOING (5 of ~12 done) |
| T1.9 | Screen → DocType → /pn mechanism map, plus gaps | T1.1–T1.8 | TODO |
| **P2** | **Agreements** | | |
| T2.1 | Write TL question list | T1.9 | TODO |
| T2.2 | Record TL answers in "Decisions" | T2.1 | TODO |
| **P3** | **Build (one worktree + one draft PR per task)** | | |
| T3.1 | Pilot: IT Assets list live (PR 1) | T2.2 | DONE (shipped in PR #106, merged `a8f7cacb`) |
| T3.2 | IT Home page `#it` (PR 2) | T3.1 | DONE (shipped in PR #106, merged `a8f7cacb`) |
| T3.3 | Identity, exception reports, ITSM lists (PR 3) | T3.1 | DONE: shipped inside PR 106 (merged 2026-11-10) |
| T3.4+ | One task per remaining IT screen (list made in T1.9) | T3.1 | ONGOING as fix PRs (latest: 351 merged; fix/pn-it-renew-30d local) |
| **P4** | **Engineering** | | |
| T4.0 | Wait for Engineering DocTypes, then repeat P1–P3 | backend | UNBLOCKED: Engineering Service + 6 Eng doctypes on dev; ENG-0003 tabs shipped; prod promote is PR 137 (backend, not ours) |

---

## Task cards

Each card says what to read, what to do, when it is done, and where the
output goes. Read only the sources listed.

### T0.1: Clone or update pnow-core · DONE
- **Read:** playbook §2.3 (lines 121–144).
- **Do:** In the bench, check whether `apps/pnow_core` exists. If not, run
  `bench get-app git@github.com:pn-erp/pnow-core.git --branch dev`.
  If it does: `git remote -v`, `git fetch upstream`, `git status`, current
  branch. The main checkout should be on `dev` and clean.
- **Done when:** the Environment table has the bench root, checkout path,
  remote and branch.
- **Output:** the Environment table.
- **Result:** 2026-11-05: cloned pn-erp/pnow-core `dev` into `~/frappe-bench/apps/pnow_core`, remote `upstream`. Clone is shallow (depth 1): run `git fetch --unshallow upstream` before the first worktree/merge.

### T0.2: Run the bench, open /pn · TODO
- **Read:** playbook §2.2 (lines 103–119).
- **Do:** `bench start`. In another shell run
  `bench --site <site> migrate && bench --site <site> clear-cache`. Open
  `/pn` and log in. Record versions with `bench version`.
- **Done when:** /pn loads and versions are recorded.
- **Output:** the Environment table.
- **Result:**

### T0.3: Sanitized backup · TODO
- **Read:** playbook §2.1 (line 101) and §7.5.
- **Do:** Ask the ERP owner for a sanitized backup **that includes IT data**,
  and restore it locally. Never restore raw production data. Check the counts
  of a few IT DocTypes (filled in from T1.7).
- **Done when:** restored, and it's known whether IT data is present.
- **Output:** the Environment table.
- **Result:**

### T0.4: Baseline checks on clean dev · DONE
- **Read:** playbook §7.1–7.2 (lines 517–548).
- **Do:** In the main checkout on clean `dev`, run the Node tests,
  `node --check`, the `src concat == app.js` check and pytest. Record the
  pass counts. This is the "before" picture; later failures can be compared
  to it.
- **Done when:** the counts are recorded (failures included, as they are).
- **Output:** `docs/discovery/baseline-tests.md`
- **Result:** 2026-11-06: dev `c090303` pytest 1844 passed / 2 failed (pre-existing, same on our branch); Node tests, `node --check`, concat all OK on both. Numbers in the output file.

### T0.5: Local IT test users · DONE
- **Read:** playbook §5.1 (roles) and §7.5 (data hygiene).
- **Do:** On the **local** site only, create realistic users with
  `@example.com` addresses:
  - one with `Access: IT`;
  - one with `Access: IT Admin`;
  - one Employee-only user with no IT access.

  Tag each with `e2e-<date>`. Keep passwords in a password manager, never in
  a file.
- **Done when:** the users exist and their names are in the Environment table.
- **Result:** 2026-11-05: three users + Employee records created on pnow.localhost (see Environment), tagged `e2e-2026-11-05`. Note: `Access: Baseline` already grants read on IT Asset, so an Employee-only user gets the IT app tile and an IT home with zero / "not in your access" blocks; whether that is intended is a TL question.

### T0.6: Privacy check of ERP-Mockup · TODO
- **Do:** `gh repo view shashim-pn/ERP-Mockup --json visibility`. If it is
  public, tell Hashim. `src/data/itData.ts` contains real-looking colleague
  names and emails.
- **Done when:** the visibility is known and reported.
- **Result:**

### T1.1: IT in `14-it.js` · DONE
- **Read:** `pnow_core/public/pn/src/14-it.js` in chunks. Use `grep -n
  "function\|PN_MODE\|CFG\|PNAdapter"` first.
- **Do:** Record:
  - what it renders;
  - its routes;
  - whether it is fixture-only or live;
  - which helpers and DocTypes it uses.
- **Done when:** there is a summary of at most ~60 lines, with
  file:line references.
- **Output:** `docs/discovery/14-it.md`
- **Result:** 2026-11-05: covered by `docs/discovery/it-plan.md` §1–§2 (bench session crawl), reviewed in `docs/discovery/plan-review-2026-11-05.md`.

### T1.2: Navigator and scope · DONE
- **Read:** `grep -n` for `it` / `IT` / `areaOf` / `APP_OWN` / `PERSONA_APP`
  in `src/03-app.js` and `src/20-app-scope.js`.
- **Do:** Record:
  - the IT app entry in `APPS`, with its sections and items;
  - the `areaOf` mappings;
  - whether there is an IT persona.
- **Output:** `docs/discovery/nav-and-scope.md`
- **Result:** 2026-11-05: covered by `docs/discovery/it-plan.md` §1–§2 (bench session crawl), reviewed in `docs/discovery/plan-review-2026-11-05.md`.

### T1.3: CFG and catalogue · DONE
- **Read:** `grep -n "ws:'it'\|ws: 'it'"` in `src/02-doctype-list-configs.js`;
  IT slugs and aliases in `catalogue.json`.
- **Do:** Make a table of slug → DocType → columns → in catalogue (y/n).
- **Output:** `docs/discovery/cfg-catalogue-it.md`
- **Result:** 2026-11-05: covered by `docs/discovery/it-plan.md` §1–§2 (bench session crawl), reviewed in `docs/discovery/plan-review-2026-11-05.md`.

### T1.4: tokens.css vs mockup · DONE
- **Read:** `public/pn/tokens.css`; `PROJECT_CONTEXT.md` §2 and §4.
- **Do:** Map each mockup token to the nearest /pn token. Note any IT accent
  (`--acc-it`?). List anything in the mockup look that has no token.
- **Output:** `docs/discovery/tokens-map.md`
- **Result:** 2026-11-05: covered by `docs/discovery/it-plan.md` §1–§2 (bench session crawl), reviewed in `docs/discovery/plan-review-2026-11-05.md`.

### T1.5: ⌘K and IT · DONE
- **Read:** `grep -n "OUT\|PAL_PAGE_DT\|PAL_ALT"` in
  `src/19-command-palette.js`.
- **Do:** Confirm the `OUT` set. Note what it would take for IT to appear in
  search for IT users only.
- **Output:** `docs/discovery/palette-it.md`
- **Result:** 2026-11-05: covered by `docs/discovery/it-plan.md` §1–§2 (bench session crawl), reviewed in `docs/discovery/plan-review-2026-11-05.md`.

### T1.6: adapter / live-dash · DONE
- **Read:** `grep -n` for IT DocType names, `it-`, `wait(` redirects and `CS`
  entries in `adapter.js` and `live-dash.js`.
- **Do:** List the IT-related hooks, pages and redirects. Note which are
  shared.
- **Output:** `docs/discovery/adapter-it.md`
- **Result:** 2026-11-05: covered by `docs/discovery/it-plan.md` §1–§2 (bench session crawl), reviewed in `docs/discovery/plan-review-2026-11-05.md`.

### T1.7: IT DocTypes on the site · DONE
- **Do:** On the local bench (read-only), run `bench --site <site> console`
  or use the API. List the DocTypes in the IT-related modules (Asset, custom
  IT modules) and the IT workspace's shortcuts, cards and links (sections →
  sub-sections), with record counts.
- **Output:** `docs/field-maps/_it-doctypes.md`
- **Result:** 2026-11-05: covered by `docs/discovery/it-plan.md` §1–§2 (bench session crawl), reviewed in `docs/discovery/plan-review-2026-11-05.md`.

### T1.8: Field maps (split per screen: T1.8a, T1.8b, …) · TODO
- **Read:** `PROJECT_CONTEXT.md` §5 (the mockup's IT screen list); the
  DocType meta for each.
- **Do:** For **one** screen per sub-task, compare the mockup columns with the
  real fieldnames, types and options. Mark each one found / missing / needs
  derive.
- **Output:** `docs/field-maps/<slug>.md` (one file per screen)
- **Result:** 2026-11-05: `docs/field-maps/it-asset.md` (incl. warranty-expiring and physical-audit views; warranty field = `warranty_expiry`), `software-licence.md` (incl. renewal watch, expiry calendar; compliance/cost = gaps), `it-asset-event.md`, `entra-user.md`, `m365-license-sku.md`, all from live meta. Still to map: entra-group, entra-application, directory-role-assignment, portal-access, ec-software-title, software-reclamation, change-request, problem, it-request.

### T1.9: Mapping and gaps · TODO
- **Do:** For each IT screen, record the DocType, the /pn mechanism (see the
  table in `PROJECT_CONTEXT.md` §1), and whether it is UI-only or needs
  backend. Fill in `PROJECT_CONTEXT.md` §6. Create T3.3+ cards for each
  screen.
- **Output:** `PROJECT_CONTEXT.md` §6 and new task cards here.
- **Result:**

### T2.1 / T2.2: TL agreements · TODO
- **Topics:**
  - ⌘K `OUT`;
  - the IT accent, area and app key;
  - IT roles in the role sweep;
  - the mockup confirmed as the IT design reference;
  - definitions for the IT Home numbers;
  - Engineering setup;
  - whether `pn-frontend-playbook.md` may stay in this repo.
- **Output:** questions in `docs/discovery/tl-questions.md`, answers in
  "Decisions".
- **Result:**

### T3.1: Pilot, IT Assets live · DONE
- **Read:** playbook §4.1–4.2, §6, §7, §8 (only those).
- **Do:** Full cycle:
  1. a worktree `feat/pn-it-assets` from `upstream/dev`;
  2. catalogue / APPS / CFG edits;
  3. regenerate `app.js`;
  4. tests and the role sweep;
  5. design loop at 1440/1280/390;
  6. CHANGELOG entry;
  7. a draft PR into `dev`.
- **Done when:** the draft PR is open and its link is recorded here.
- **Result:** built on `feature/IT-0001-it-home` as part of checkpoint `74c3bd6` (+ `ec4f36c`). **PR split (planned 2026-11-05, nothing pushed):**
  - **PR 1 = T3.1 "IT app registration + IT Assets list live"**: `src/03-app.js` (IT entry in `APPS` with all six sections, `areaOf` `it` + IT-only drawer fallback, `show()` allow-list and dispatch, `kpi`/`modTile`/`modChip` icons), `src/20-app-scope.js` (`SCOPE_NAMES.it`), `tokens.css` (`--acc-it`, `--acc-it-bg`), `app.css` (`[data-a=it]`, `.kpis.n3`), `src/11-list.js` + `src/12-record-forms.js` (`it:'IT'` in the area label map), `catalogue.json` (all 16 IT slugs + doctype map, so every drawer link resolves, plus the `it-asset` aliases), `app.js`, `CHANGELOG.md`. `14-it.js` keeps its fixture-only `renderIT` so `#it` is a plain placeholder. Shared files flagged in the PR text; areaOf's IT-only fallback explained there (generic would re-colour 40 Finance/HR drawer items).
  - **PR 2 = T3.2 "IT Home"**: `src/14-it.js` (home: `itLoad`, KPIs, bars, action queue, estate, identity strip, renewals, cost, work), `live.css` (`.it-*`), `www/pn.html` (`#itWrap` → `wrap dash`), `catalogue.json` (`software-licence` aliases), `app.js`, `CHANGELOG.md`. Depends on PR 1. Numbers per `docs/discovery/it-home-kpis.md`.
  - **PR 3 = T3.3 "Identity, exception reports, ITSM"**: `src/14-it.js` (`#it/identity`, `#it/exceptions`, view tabs), `app.js`, `CHANGELOG.md`. Depends on PR 2. Carries the TL questions on Entra visibility for `Access: IT`.
  - Not in any PR: `pn.py` (`PN_SCREENS`), ⌘K `OUT`. Hashim reshapes the two local commits into these three branches/PRs when ready.
- **SHIPPED & MERGED 2026-11-10:** the 3-way split was abandoned — everything went out as the single PR **[#106](https://github.com/pn-erp/pnow-core/pull/106)** ("/pn IT: Home, lists, records and status bars for the IT app"), reviewer mfaizan-pn, **merged into `dev` as `a8f7cacb`**. Covers **T3.1 + T3.2** and T3.3's identity / exception-reports / ITSM content. Post-review follow-ups also merged: mfaizan review 5842322920 desk→/pn wiring (`f6069d05`) and the IT-Asset event-first revert (`cf50404f`).

---

## Decisions
- 2026-12-10 — pnow-mobile v1 is phones only, portrait locked (Hashim). Tablet and landscape layouts are v2.

| Date | Decision | By |
|---|---|---|
| 2026-11-04 | Hashim owns IT, then Engineering, in /pn. Other departments are off-limits. | Hashim |
| 2026-11-04 | Rebuild the bench from scratch (v16, Py3.14) instead of fixing the old v15 one. Never rename a bench folder. | Hashim |
| 2026-11-04 | Branch names follow the TL's rule `feature/<ticket-no>-short-name`; PR into `dev`; reviewer mfaizan-pn. Overrides `feat/pn-<topic>`. | TL |
| 2026-11-05 | Never copy prod/erp-dev data or passwords locally, except the masked backup the TL shares (see below). Apps: erpnext, hrms, helpdesk, pnow_core only. Repo is pn-erp/pnow-core (new invite). Desk changes go into code/fixtures. | TL |
| 2026-11-05 | TL shared a masked erp-dev DB backup (`erp-dev-masked-noauth.sql.gz`, __Auth stripped) for local use. Restore it into pnow.localhost; set own Administrator password after. Keep the file out of every git repo. | TL |
| 2026-11-05 | TL: restore the masked backup and match erp-dev apps except pnow_mcp (Claude connector, writes to erp-dev). Versions: payments version-16, telephony develop, lms v2.61.0, crm v1.81.1, insights v3.12.5, wiki v2.0.0, india-compliance v16.8.4. After restore: remove-from-installed-apps pnow_mcp, DELETE FROM __Auth, set-admin-password, migrate. | TL |
| 2026-11-05 | TL work rules: only the apps Boss assigned (IT, Engineering); UI only; local only, don't expose the local site on the office network; branch from dev with ticket no., PR into dev, reviewer mfaizan-pn; never change erp-dev directly. | TL |
| 2026-11-04 | ERP-Mockup is the visual reference only; the shipped UI is /pn in pnow-core. | Hashim (from TL playbook) |
| 2026-11-06 | Navigation (Hashim): Home (launcher) → IT dashboard (`#it`) is the entry. The sidebar under it lists every IT screen as a simple flat list grouped by the mockup's section headings, one line per screen, no nesting, no counts or extras. | Hashim |
| 2026-11-06 | CEO brief (via Hashim): opening the app shows the useful things at once, no click-chains; no section carries too much data; the mockup is the reference: clean table view, sidebar that says what to look at next, tabbed record form (no long scroll). Decision: trim `#it` Home to the mockup (4 KPIs, 2 status cards, action queue); move identity, renewals, cost, estate-by-type, exception table and work list to the sub-pages/sidebar. | Hashim |

## Blockers

| Task | Blocker | Since |
|---|---|---|
| T4.0 | Engineering DocTypes are still under development (resolved: on dev by 2026-11-16) | 2026-11-04 |
| V1-1 | Four Query Reports crash on an unescaped `%` (3 IT + 1 Finance). Fix is one character each but it is backend — DB + `fixtures/report.json` — so it needs ERP-owner approval. Kept out of PR #106; written up in docs/archive/progress-log-2026-11.md (V1 notes removed 2026-12-03) | 2026-11-10 |

## Session log (newest first, one line each)
- 2026-12-10 — Mobile: CRUD check passed on the bench; design skill added to the app repo; DEV pill to be removed from the header; code session running the four-step sweep. Test plan for 11 Dec written: `docs/mobile-test-plan-2026-12-11.md`.
- 2026-12-08 (visual check of IT/Eng under PR 455 brand layer, pane as Administrator, 1440 + 800): layout intact on IT Home, IT Assets list, Eng Home, launcher; no overflow, 0 JS errors (only the known Finance get_count 417s). Visible deltas vs brand off (toggled the stylesheet in-page only): h1 now Georgia serif 24px ("IT", "Engineering", launcher greeting); record IDs / KPI numbers in Inter instead of JetBrains Mono; card radius 6px; pills 999px; IT accent teal #12676d, Eng blue #2d4da5. Nothing broken; whether the serif h1 and non-mono IDs are wanted is a TL/brand call, not a bug. No code changed.
- 2026-12-08 (bench pulled to dev d849a66c, 45 commits): backup 20261208_224525, migrate OK except fixture warning "Workspace Brand Hub skipped: MandatoryError module" (from PR 455, not ours), build OK, app.js == src. IT/Eng-relevant: PR 455 (mfaizan, HD-9357) adds pn-brand.css (1984 lines, inlined by pn.html after apps.css): brand tokens, IT teal / Engineering blue accents on launcher tiles, and ~45 [data-a=it],[data-a=eng] overrides that change our look without touching 14-it.js/14-eng.js: h1.page 24px/600, section titles 15px, cards radius 6px, KPI values and record IDs (.dt .id, .hm .id, .mono) switched from JetBrains Mono to var(--font), stagebar labels 12px, pills 999px. Shared files also touched: 01-data-grid (PR 421 Finance detail edit), 00-core/02-configs/03-app (PR 449 TDS Challan list, fin only), www/login.html+login.py. Open akhan-pn drafts 470-476 change list behaviour globally (hide ID column by default, header one line, drop view switcher on HR lists): watch for IT impact. Visual check of IT/Eng under the brand layer pending Hashim sign-in.
- 2026-12-04 (bench pulled to dev 315e5f23): 19 new commits, all Marketing/infra (marketing_post.json, areas.js/css, marketing.js); nothing IT/Eng. Backup 20261204_172614, migrate OK, build OK, app.js == src. Server up via launch.json "bench" on :8001 (Redis 13001/11001 already running). Login page console error "login[route] is not a function" is Frappe login.js choking on a #hash in the URL, pre-existing, not ours.
- 2026-12-03 (late): prod https://erp.proficientnow.com serves upstream/main (app.js + adapter.js byte-identical to main a817ac2d, asset v=1796255915), NOT dev: PR 396/434 IT fixes are not on prod until someone promotes dev -> main (TL/ERP owner call). Engineering on prod is fine (#eng and /app/engineering -> /pn#eng). Read-only checks only. Cleanup: deleted .playwright-mcp, docs/screenshots, dist, build-progress, docs/V1, root pngs, 9 unreferenced prompt docs; log archived to docs/archive/progress-log-2026-11.md. Hashim also assigned LMS course-content work (separate chat, not this board).
- 2026-12-03 (updates check): erp-dev serves PR 396 (lcNoun + colW present; deployed 2026-12-02 19:04:16 GMT, app.js = dev 4130cebc..9266c292, adapter/live.css = dev). dev moved 82 commits to d5804598: IT/Eng-relevant = shared form file drag-drop (PR 405: 12-record-forms + app.css, gated by attCan = canWrite and not cs.readOnly), Engineering Phase 1 doctype stamps (PR 411, modified only), HD-owned Engineering attendance sheet (403/407). No open PRs, review requests or mentions for Hashim; akhan-pn draft 421 touches shared 01-data-grid (Finance).
- 2026-12-03 (bench pulled to dev d5804598): backup 20261203_154458, pnow_core ff b419beec..d5804598, migrate exit 0 (no errors, fixtures 0 imported / 821 unchanged; Engineering Service modified = 2026-12-02 22:00). Web restarted via launch.json bench. Static: node --check ok, src concat == app.js, served app.js/adapter.js/live.css/app.css = dev, it_qa_fixes_test ok. Playwright profile session expired; Hashim signed in via the app browser pane instead (use tab-1 there).
- 2026-12-03 (smoke on dev d5804598, pane as Administrator, 1440/1280/390): 10 IT/Eng lists (asset, licence, domain, event, request, portal access, eng service, release, access review campaign, vendor review) + IT/Eng home + 3 records: 0 console errors, 0 'Couldn't load', no bad text; New on screen and no h-scroll at 1440/1280; at 390 all IT/Eng lists fine. New drag-drop: ITA-00004 and ITL-0049 get rec+files drop zones, Entra User EUSR-0605 (synced, readOnly) gets none, as intended. Vendor Review at 390 overflows (New off, page 943px): it is a Finance list (02-doctype-list-configs area 'fin', Finance sidebar 'Vendors · SaaS usage', opens with data-a=finance and Finance's fb- toolbar); Eng only links to it from the Engineering Service field. Not changed since 0c739220, not ours: same Finance toolbar overflow already flagged for the TL.
- 2026-12-03 (lifecycle + vendor + UI test on dev d5804598, pane as Administrator): report docs/it-qa-test-2026-12-03.md. Dev adds nothing on our side (only modified stamps on Engineering Service / Business Risk / Risk Statement). PASS: IT Request workflow Draft→Awaiting Manager→Awaiting IT→Awaiting Finance→Approved via the header pill (confirm dialog d-wfchg, apply_workflow), Reject path, approvals/fulfilment tabs; kanban drag refused by server on IT Request (clear toast), confirmed+saved on Eng Service; group-by menus with view-only reasons; Eng Service→Supplier→Vendor Review chain incl. inline Edit Outcome; all selects skinned (.sel-pop), menus .dt-pop; density/Columns/Group/Export/⋯; IT/Eng tables measure identical. FINDINGS: (1) HIGH refused workflow transition: optimistic success toast, server reason never shown, pill menu gone until full reload (12-record-forms wfGo + adapter refresh/workflow, shared); (2) MED refused delete shows 'deleted' toast beside 'Not deleted' and navigates away (12-record-forms, shared); (3) MED workflow-state chips/kanban columns read once per session: first Rejected record has no chip/column and is off the board until reload (adapter kanOpts, shared); (4) low remembered kanban grouping; (5) info Vendor Review keeps Finance table style under Eng; (6) local-only: no HD ticket because Administrator has no email (raised_by) -> needs a real user; (7) subject 'Hardware: Hardware for'; (8) approval raises a Draft Material Request that blocks delete. Cleanup: all e2e records deleted in UI, MR via frappe.delete_doc, 4 Error Log rows removed, DB = baseline. Pickers ignore synthetic input events: drive them with real typing (computer tool), not JS.
- 2026-12-03 (fixes for findings 1-3, branch fix/pn-it-qa-1203 checked out IN the bench app dir from upstream/dev d5804598, NOT pushed): adapter.js mutate toasts a workflow action only after apply_workflow resolves; showErr always toasts the refusal too; workflow() keeps the last transitions when get_transitions fails; new stateChips()/stateViews() re-read get_group_by_count after refresh/create/delete and redraw the list only when it is the screen on hash (a hidden list's render moved the hash, found while testing); 12-record-forms wfGo toasts only in mock mode, delete's p.then(done, noop). Verified live: refused Mark Fulfilled -> 'Not saved' toast + alert, pill keeps menu; refused delete -> only 'Not deleted', stays on record; Reject -> 'Rejected 1' chip + kanban column at once; chips also drop after delete. Node: new it_qa_1203_test ok; suite 134 pass, 5 fail (seo_dashboard, checkin_truth, integrations, password_field, report_pickers: all fail on clean dev too). Cross-area smoke 12 routes no errors. Cleanup: MR deleted via frappe.delete_doc, requests via UI, DB = baseline. Bench serves the fix branch; switch back to dev after push/merge.
- 2026-12-03 (PUSHED as draft PR 434 https://github.com/pn-erp/pnow-core/pull/434, head bb404818, on Hashim's 'Yes, SS and push'): 3 before/after pairs (transition, delete, chips) from the real bench via pane screenshots (800px jpg; before = dev's /pn files served temporarily, then restored) on pr-assets pr434/, body patched via REST, shared files flagged, no attribution. pytest 34 failed / 2952 passed. Test requests + the Material Request the approval raised deleted, DB = baseline. Bench app dir stays on fix/pn-it-qa-1203 (= dev + fix) until merge; then git checkout dev. Open: role sweep for the shared files.
- 2026-12-03 (eve): PR 434 merged into dev (ff70300b). Bench app folder back on dev, fast-forwarded, fix branch deleted, migrate + build done; #eng and the PR 434 adapter verified on the bench. CEO's local build predates ENG-0001 (10 Nov), which is why Engineering opened on IT there.
- 2026-12-01 (bench synced to dev 0c739220): erp-dev already serves 0c739220 (app.js/adapter.js/live.css hash = dev, Last-Modified 03:07:50 GMT). Bench pnow_core moved from test/it-1126 (kept, only held the report-header merge) to dev, ff to upstream/dev. Backup 20261201_160703 then migrate OK (new ERP Leave Count + Line, Keka Payroll Register, Engineering Attendance Sheet, patch paid_bills_approved_by_rule; fixtures 1 imported). Machine had restarted: started redis 13001/11001 by hand; web now runs from launch.json "bench" bound to 127.0.0.1:8001 only (bench serve hardcodes 0.0.0.0 + debugger). Local session gone: Hashim to sign in again.
- 2026-12-01 (signed-in check on dev 0c739220): IT Home loads after the company-switcher removal (573 tracked, 45 licences, 23 audits overdue, 11 compliance). Renew view chip 1 = Home "1 renew within 30 days". IT: Physical Audit Due: 28px primary pill "All 23", ID column pinned, 23 rows = Home. Console: 2 get_count 417s are Finance launcher counts (adapter 1645 purchase-invoice workflow_state; 1652 custom_approved_by_payment), local DB lacks the PI workflow and that custom field; not IT. Other 404/401 from the pre-login pages.
- 2026-12-01 (Playwright UI/UX + CRUD test as Administrator, dev 0c739220): report docs/it-qa-test-2026-12-01.md. 46 IT/Eng routes x 1440/1280/390: no console errors, no failed API, pills consistent. CRUD in UI passed on all 10 creatable DocTypes, e2e-2026-12-01 records all deleted, DB = baseline. Findings: (1) HIGH shared .tbl-bar nowrap: lists overflow ~1290-1520px, New button off screen at 1366 (IT + People + Finance); (2) delete confirm lowercases "it asset" (12-record-forms:628, shared); (3) list New IT Asset Event From/To State do not move the asset (by design since cf50404f), UX question; (4) quick-entry long-label split (app.css:327, shared); (5) quick-entry native selects vs review rule 9 (shared). Bench web now via launch.json "bench" on 127.0.0.1.
- 2026-12-01 (QA fixes, branch fix/pn-it-qa-1201 in ~/pn-worktrees/it-qa-1201, 10 local commits on 0c739220, NOT pushed): toolbar wrap (live.css IT/Eng), lcNoun acronyms (00-core/12-record-forms/01-data-grid SHARED), new-event From State + note (adapter), quick-entry label (live.css), licence Status colW (adapter). #5 native selects = not a bug (skinned popover). Tests: new it_qa_fixes_test ok; node 125/130 (5 fail on dev too); pytest 34F/2924P = dev. Cross-area smoke: no JS errors. Bench serves local test/it-1201 (dev + branch). Open: role sweep for shared files, PR shots, push on OK.
- 2026-12-01 (PUSHED as draft PR 396 https://github.com/pn-erp/pnow-core/pull/396 on Hashim's 'Yes, SS and push'): 9 commits regrouped into 6 (one per fix + test/changelog; tree identical, old head kept as local branch backup/it-qa-1201-pre-squash). Shots from the real bench (before = dev's /pn files served temporarily, then restored), Playwright at 1366/1440: list-1366/1440, delete-confirm, event, quick-entry before/after on pr-assets pr396/ (da433732), body patched via REST, no attribution, shared files flagged, People/Finance toolbar overflow left for the TL. No CI checks on the PR; no reviewer requested. Open: role sweep for the shared files (needs qa.* sign-in by Hashim); bench still on test/it-1201 until merge.
- 2026-12-01 (PR 396 MERGED): mfaizan-pn approved, Hashim merged 15:31:49Z; dev = b419beec (also has Finance PR 400, Python only, no schema). Bench pnow_core back on dev (ff to b419beec, no migrate needed: no doctype JSON/patch changes), web restarted, local app.js = dev. Deleted local test/it-1201 (only held the pre-squash copy), worktree ~/pn-worktrees/it-qa-1201, fix/pn-it-qa-1201 and backup/it-qa-1201-pre-squash; remote branch left alone. erp-dev still served 0c739220 at 15:49Z, 18 min after merge (Last-Modified 03:07:50, cache-busted GET same): deploy not run yet; server-side, nothing visible to check from here.

(Older entries: docs/archive/progress-log-2026-11.md)
- 2026-12-10 — CEO asked for a mobile ERP app. Built an Expo (React Native) proof of concept in `~/ERP-mobile` (own git repo, not pushed): login, IT Home KPIs, IT Assets list + detail, read-only over Frappe REST. Local site `allow_cors` set to `http://pnow.localhost:8082` for web dev. Launch entry `mobile-web` added. Next: CEO/TL decide scope (users, store presence, screens), then EAS builds.
- 2026-12-10 — Hashim chose to bind the bench to the office Wi-Fi (172.17.3.189:8001, launch entry `bench-lan`, `site='pnow.localhost'` so any Host works) for phone testing of ERP-mobile in Expo Go as Administrator. Session-only override of the "keep the local site off the office network" rule; switch back to the `bench` entry (127.0.0.1) when done. `sites/currentsite.txt` added.
- 2026-12-10 — ERP-mobile pushed to github.com/pn-erp/pnow-mobile (private, main) on TL's instruction.
- 2026-12-10 — Pulled upstream/dev 8df07bea (37 commits: HR list rework PRs 478/480, INFRA-286 salary masking). Backup 20261210_175701, migrate + build clean, concat == app.js. Redis cache/queue had died; restarted both from config/. Bench back up (bench-lan).
