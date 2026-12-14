# pnow-mobile · test plan for 2026-12-11

Owner: Hashim. Sessions: **code** (`Requirements review`, writes `~/ERP-mobile/src`,
`App.tsx`) and **docs** (this one: `docs/`, bench checks, review). App repo:
`~/ERP-mobile` → `github.com/pn-erp/pnow-mobile`, main, no PRs.
Backend for every check: the bench on the office Wi-Fi (`http://172.17.3.189:8001`,
Administrator or `qa.*@test.localhost`; Hashim signs users in himself).

Goal for the day: every box below ticked or written up as a finding, then the
**v1 bench APK** (`npx --yes eas-cli build -p android --profile bench`).
Rule from Hashim: no APK before everything is tested.

Before starting: `git pull`, `npm run typecheck`, `npm test`, `npx expo-doctor`
on main; the sweep from 2026-12-10 (accessibility, common mistakes, performance,
platform) must be committed; DEV pill gone from the header; ITA-00014 and
ticket 6612 restored on the bench.

How each check is written up: `~/ERP-mobile/docs/LOG.md` gets one dated line
per check (what, where, result). Bugs go to the code session as
numbered findings with a reproduction; "fixed in <hash>" closes them.

---

## A. Access and permission checks (docs session, then Hashim with qa.* users)

The app must never show, and never let anyone change, what the web would not.
Compare every result with the same user on `/pn` in the browser.

| # | Check | How | Pass |
|---|---|---|---|
| A1 | Department gating | Sign in as each qa.* user; open the launcher | Only departments that user can read; others absent, not greyed |
| A2 | List read gating | Open every list in the Menu for a user with no read on that DocType | "No access" screen, no request for rows (check bench logs / network tab) |
| A3 | Record read gating | Deep-open a record the user cannot read (type the ID in the web, copy URL into the preview) | "No access", nothing from the record shown, not even the title |
| A4 | Edit gating | Record the user can read but not write | No Edit button; no editable fields; long-press bulk bar absent |
| A5 | Lifecycle gating | Submittable record (Purchase Invoice) as a user without submit/cancel | No Submit / Cancel / Amend in the record menu |
| A6 | Delete gating | User without delete | No Delete in the menu; and a forced call (curl with that user's cookie) is refused by the server, so the gate is also server-side |
| A7 | Field-level permlevel | A field with permlevel > 0 (find one in `docs/field-maps/`) | Hidden or read-only exactly as on the web |
| A8 | Helpdesk agent vs non-agent | Non-agent user opens a ticket | Reply, Assign agent and internal comment absent |
| A9 | Session expiry | Sign in, then delete the `sid` cookie on the bench (`bench --site pnow.localhost console` → `frappe.db.delete('Sessions', ...)`, commit) and tap anything | One "Signed out" message, back to Login, no half-rendered screen, no retry storm (one check, reused 15 s) |
| A10 | Sign out | Me → Sign out | Secure store cleared (`expo-secure-store` key gone), back stack cleared, Back does not return to a record |
| A11 | Server lock | `production` profile: server field hidden/locked; `bench` profile: editable | Matches `eas.json`; locked build cannot be pointed elsewhere |
| A12 | Role sweep record | For each qa.* user one row: departments seen, lists opened, one record read, one write refused | Table in LOG.md |

Users to sign in (Hashim): `qa.it`, `qa.finance`, `qa.hr`, `qa.helpdesk`,
`qa.readonly` (whichever exist on the bench; list them with
`frappe.get_all('User', filters={'name':['like','qa.%']})`).

## B. Bad-network checks (docs session, preview pane and a phone on Wi-Fi)

Tools: Chrome DevTools throttling in the pane is not available, so use the
bench itself: `tc qdisc` on the PC's Wi-Fi interface for latency and loss, and
`bench stop` / firewall drop for "server down". On the phone: airplane mode,
walk out of Wi-Fi range, switch Wi-Fi → mobile data mid-request.

| # | Scenario | Expected (from DESIGN.md and PLAN.md) |
|---|---|---|
| B1 | Server unreachable on launch | Login shows "Can't reach the server · Retry"; no spinner forever; Retry works |
| B2 | Server unreachable after sign-in (list) | Skeleton → "Couldn't load · Retry" within the timeout; cached last list shown marked "cached" if R21 is in (else plain error) |
| B3 | 2 s latency, 0 loss | Skeletons pulse, no layout jump when data lands, pull-to-refresh spinner ends |
| B4 | 10 % packet loss | Requests still complete or fail cleanly; no duplicate rows, no duplicate inserts on retry |
| B5 | Save with the network cut mid-request | Error toast, form stays in Edit with the user's values, Save enabled again; the record is NOT saved twice when the network returns and the user taps Save once |
| B6 | Insert (New) with the network cut | Same; after reconnect exactly one record exists with that name (check DB) |
| B7 | Upload attachment with the network cut | One error, file stays pending, retry uploads once (no duplicate File rows) |
| B8 | Reply with files, network cut after upload | Files are not uploaded again on retry (code session's 5e3731f) |
| B9 | Timestamp conflict | Edit the same record on the web while the phone is in Edit, then Save on the phone | 417 → "Someone else changed this record · Reload", no silent overwrite |
| B10 | Airplane mode on, open app from cold | Login screen or cached home, clear offline message, no crash |
| B11 | Switch Wi-Fi → mobile data during a list load | Load completes or shows Retry; no stuck skeleton |
| B12 | Very slow (5 s) link search | Link sheet shows its own loading state; typing more cancels the stale search (no old results overwriting new) |
| B13 | Expired CSRF token | After the server restarts, first write retries once with a fresh token and succeeds |

Every write scenario: dump the DB baseline first, use `e2e-2026-12-11` names,
and clean up (assets, comments, to-dos, files).

## C. Other security checks (docs session; Hashim where a phone is needed)

| # | Check | How | Pass |
|---|---|---|---|
| C1 | No secrets in repo or bundle | `git grep -iE "password|api_key|secret|sid="`; `npx expo export --platform android` then grep the bundle | Nothing but the public server URL |
| C2 | Session token storage | Code: cookie/session only via `expo-secure-store`; never AsyncStorage or logs | Grep for AsyncStorage, console.log of headers |
| C3 | Logging | `console.log` of request bodies, cookies or user data | None in production path; `__DEV__` guarded |
| C4 | Transport | prod/erp-dev profiles use `https://` only; app refuses `http://` unless `EXPO_PUBLIC_SERVER_LOCKED=0` | Check `app.config.js`, `eas.json`, the server-field validator |
| C5 | Android cleartext | `usesCleartextTraffic` only in the bench profile | `app.config.js` per variant |
| C6 | Screenshots / recents | Decide: allow (default) or `FLAG_SECURE` on record screens; CEO call | Decision logged |
| C7 | Input escaping | Comment and reply text with `<script>`, `{{ }}`, quotes | Rendered as text in the app and on the web; nothing executed |
| C8 | Deep links | Open `pnow-mobile://record/IT Asset/ITA-00001` while signed out | Lands on Login, then the record only if permitted |
| C9 | Error messages | Server traceback never shown raw | Mapped to the short messages in SCREENS.md |
| C10 | Dependencies | `npm audit --omit=dev` | No high/critical, or each one noted with why it is fine |
| C11 | Permissions manifest | Android permissions requested | Only camera (photos), storage read for documents; nothing else |
| C12 | Back-stack after sign out | A10 above | Covered |

## D. Responsiveness on phones and tablets (code session fixes, docs session checks)

Widths from DESIGN.md 1d. Check in the preview pane with `resize_window`, then
on real devices: Hashim's phone, one small phone (360 wide if anyone has one),
and a tablet or the Android emulator's tablet profile once Android Studio is
installed (Hashim, system terminal).

| # | Width | What to look at |
|---|---|---|
| D1 | 360 × 640 | Login, launcher tiles 2-up, list rows, record header with a long name, Save bar above the keyboard, chip row scrolls with edge fade |
| D2 | 390 × 844 | Same; the reference size |
| D3 | 430 × 932 | No stretched tiles; KPI numbers not wrapping |
| D4 | 768 × 1024 tablet portrait | Content column 720 centred, tiles 3-up, lists full width with readable rows, sheets not full-screen |
| D5 | 1024 × 768 tablet landscape | Column 960, tiles 4-up, record sections 2-up, keyboard does not cover Save |
| D6 | 1280 wide (web) | Same as D5; no horizontal scroll |
| D7 | Font scale 1.3× (phone accessibility setting) | Nothing clipped, rows grow, buttons still 44 high |
| D8 | Rotation mid-edit | Form keeps its values; no remount |
| D9 | Split-screen on Android | App usable at half height |
| D10 | Notch / punch-hole and gesture nav | Safe areas: header below the status bar, tab bar above the gesture bar, sheets above it |

**Decided (Hashim, 2026-12-10 21:50): v1 is phones only, portrait.**
Orientation locked to portrait in `app.json`; tablets get the phone layout
centred in a 480-wide column. D4, D5 and D8 drop to a single check that the
app opens, locks portrait and is usable on a tablet; D6 stays for the web
preview only. Tablet and landscape layouts move to v2.

## E. FPS, animation, premium and smooth feel (code session, docs session measures)

Measure, do not guess. Numbers go in LOG.md.

| # | Check | How | Pass |
|---|---|---|---|
| E1 | List scroll FPS | Expo dev menu → Perf monitor on a real Android phone; scroll IT Assets (573 rows) fast for 10 s | UI and JS both ≥ 55 fps, no blank cells |
| E2 | Record open time | Tap row → sections visible | Skeleton within 100 ms, content ≤ 1 s on Wi-Fi |
| E3 | Section expand/collapse | Reanimated layout animation 200 ms | No jump, no flash, same on Expand all / Collapse all |
| E4 | Bottom sheet | Spring 250 ms, drag to dismiss, backdrop fade | 60 fps on device, no stutter on first open |
| E5 | Tab switch | 150 ms cross-fade | No white flash, header does not re-layout |
| E6 | Press feedback | Every row, tile, button | Ripple (Android) / opacity within 100 ms; nothing feels dead |
| E7 | Skeleton | Pulse 1.2 s | Same shape as the loaded content (no layout shift when data lands) |
| E8 | Toast | 3 s, one at a time | Never covers Save; dismisses on tap |
| E9 | Keyboard | Open a text field at the bottom of a long form | Field and Save bar scroll into view; closing the keyboard does not jump the list |
| E10 | Reduce motion on | Android "Remove animations" | All durations 0, nothing broken |
| E11 | JS thread work | Perf monitor while opening a record with 15 sections | JS thread stays responsive (no 500 ms+ freezes); heavy maps memoised |
| E12 | Cold start | Kill app, open | Splash → launcher ≤ 2 s on Wi-Fi; fonts loaded before first paint (no font swap) |
| E13 | Premium feel review | Hashim and CEO use the bench APK for 10 minutes each, write down every moment that felt slow, cheap or confusing | List of moments → fixes or decisions |
| E14 | Web consistency | Side by side with `/pn` for the same record | Same fonts, colours, status tones, labels (DESIGN.md 1c); any difference is a bug unless NAVIGATION/SCREENS say so |

Skills the code session uses for E: `expo:expo-animation`, `expo:expo-native-ui`,
`expo:expo-design-system`, `frontend-design`, and the project skill
`.claude/skills/mobile-app-design` (performance-patterns.md).

## Open from 2026-12-10 (decide first thing)

- Ticket 6612 `agent_group` was "Billing" before the stray save on 10 Dec and is
  still empty: HD Team "Billing" is disabled on the bench, so no picker (app or
  desk) can choose it. Leave it empty, or approve one direct `set_value` on the
  local bench to put it back. Nothing else from the two stray saves is open
  (ITA-00014 fully restored, verified 22:05).
- Accessibility sweep (aa155c4) left these for Hashim: (1) inputs now use the
  web's darker input border (3.56:1) instead of the light one (1.74:1); keep or
  revert. (2) Touch targets are 44 (DESIGN.md); Android's own guide says 48dp.
  (3) Three web-token pairs fail WCAG and were left as they are on the web:
  muted text on the page grey 4.47:1, white on the medium-risk pill 4.18:1,
  faint chevrons 2.66:1. Fix in the web tokens (TL) or accept.
- Sent to the code session 10 Dec 22:25, for tomorrow: (a) remove the
  "each row opens the records" hint from the Action queue card header on every
  home; (b) KPI tiles misalign when one label wraps (Engineering home: "Unconfirmed critical" takes
  two lines, so its number and caption sit lower than the other tiles'). Fix:
  fixed label height (two lines) or stretch rows so number baselines and
  caption tops line up across the row; check IT and Finance homes too.
- Code session's sweep: whatever steps 2–4 it did not finish tonight continue
  before section A.

## G. CEO test over Expo Go (QR), same day

No build needed. The CEO's phone loads the app from this PC over the office
Wi-Fi, so the PC must stay on and awake and both the bench and Metro must
listen on the LAN.

1. Bench on the LAN with the site fixed: ERP-Mockup launch entry `bench-lan`
   (binds 0.0.0.0:8001, `site='pnow.localhost'`, so any Host works). Check from
   another device: `http://172.17.3.189:8001/api/method/ping` → pong.
2. Metro for phones, in a terminal tab (not the web one on 8082):
   `cd ~/ERP-mobile && EXPO_PUBLIC_SERVER_URL=http://172.17.3.189:8001 npx expo start --no-dev --minify`
   `--no-dev --minify` gives release-like speed so the feel is judged fairly.
   The terminal prints the QR and `exp://172.17.3.189:8081`.
3. Firewall: ports 8001 and 8081 open on the PC for the office subnet (check
   `sudo ufw status` in a system terminal; Hashim).
4. CEO's phone: install **Expo Go** (Play Store / App Store), join the office
   Wi-Fi, scan the QR (Android: inside Expo Go; iPhone: Camera app). First load
   takes up to a minute while Metro bundles; later loads are quick.
5. Sign in: the server field is prefilled with the LAN address. Decided
   (Hashim, 10 Dec 22:45): the CEO explores as **Administrator** on the local
   bench; Hashim sends him the credentials himself, outside these sessions.
   Before he starts, take a bench backup so anything he changes can be put
   back afterwards: `cd ~/frappe-bench && bench --site pnow.localhost backup`
   (note the file name in LOG.md). His saves are not tagged, so the backup is
   the only clean way back.
6. Send the QR as a picture if he is not at the PC: screenshot the terminal
   QR, or the Expo dev tools page in the browser shows the same QR.
7. Fallback when the phone cannot see the PC (guest Wi-Fi, client isolation):
   `npx expo start --tunnel` moves Metro behind an Expo tunnel, but the bench
   stays LAN-only, so sign-in still needs the office network.

After the v1 bench APK exists, prefer the APK for feel (true release build,
no Expo Go banner); the QR route is for the same-day look.

## F. Order of the day

1. Hashim: decision on D (portrait-only or tablets in); install Android Studio;
   sign in the qa.* users when asked.
2. Docs session: A1–A12 with Administrator first (gates visible), then with
   each qa.* user as Hashim signs them in. Findings to the code session.
3. Docs session: C1–C11 while the code session fixes A findings.
4. Docs session: B1–B13 on the preview and the phone. Findings to the code session.
5. Code session: D fixes; docs session D1–D10 checks.
6. Code session: E tuning; docs session E1–E12 measurements on a phone; E14.
7. Both: LOG.md complete, main clean and pushed, PROGRESS.md updated.
8. v1 bench APK → link to Hashim → E13 with the CEO.

After v1: erp-dev build (`preview` profile, real accounts, reads only until the
TL approves writes), then prod.

## Verified 2026-12-10 night
Sweep steps 1-4 pushed to pnow-mobile main, last commit 81d5c3c. Re-checked here: typecheck clean, 130 tests pass, expo-doctor 20/20, tree clean. Not checked on a device: hardware back, iOS swipe, ripple, status-bar icons, keyboard cover, SSO top inset, tab bar at 1.3x text. Steps 3 and 4 checked at 390 only. Start tomorrow with these on the emulator (sections A-E).

## Route sweep, data layer (2026-12-11, Administrator, read-only, app at c9cd96c)
- 438 DocType links over every sidebar (incl. linked workspaces): 435 list fine from the DB with meta fields. 3 point at DocTypes that don't exist here: Repost Accounting Ledger Settings, Vendor Invoice, Wiki Feedback.
- 160 report links: 2 point at reports that don't exist: Professional Tax Deductions, Wiki Broken Links.
- To check in the app: those 5 must show a plain "not available on this server", no crash, no retry loop.
- Still to do: screen sweep (every department menu opens at 390), qa.* sign-ins for A2-A8, device checks.

## A: Administrator pass (2026-12-11, read-only)
- A1 pass: launcher shows 9 departments; server has_permission(read) is true for all 9 probes as Administrator.
- A9 and A10 not run on Administrator (they end Hashim's preview session). Run them last, with him.
- Expected read access per qa.* user from the DB (IT w/s/d = IT Asset write/submit/delete):

| user | Tasks | Fin | HR | IT | Eng | Ins | Sec | Mkt | HD | IT w/s/d |
|---|---|---|---|---|---|---|---|---|---|---|
| qa.secmgr | - | - | - | Y | - | - | - | - | Y | none |
| qa.exec | - | Y | Y | Y | - | Y | - | Y | Y | none |
| qa.itonly | - | - | - | Y | - | Y | Y | Y | Y | w+d |
| qa.sana | Y | - | Y | Y | Y | Y | Y | Y | Y | w+d |
| qa.omar | - | - | - | Y | - | - | - | - | Y | none |
| qa.devansh | - | - | - | Y | - | - | - | - | Y | none |
| qa.priya | - | - | - | Y | - | Y | Y | Y | Y | w+d |

- No qa.* user can submit Purchase Invoice (A5 works with any). None is an HD Agent (A8: any is the non-agent). IT Asset has no permlevel>0 field (A7 needs another DocType).
- First users to sign in: qa.omar, qa.sana, qa.itonly.

## A: server-side access matrix (2026-12-11, DB script as each qa.* user, read-only)
- For 18 app DocTypes x 7 qa.* users: `has_permission(read)` agrees with a real `get_list` in every case (0 mismatches). So the app's canRead gate equals what the server enforces.
- Row scope works: non-agent qa.omar, qa.sana, qa.exec see 0 of 940 HD Tickets, 0 of 4507 Salary Slips, 0 of 3548 Leave Applications; qa.omar and qa.exec see all 573 IT Assets (read only), qa.sana too (write+delete).
- A6 (delete): only qa.itonly, qa.sana, qa.priya hold delete on IT Asset; the others are refused by the server whatever the app shows. Forced delete through the REST route not fired (would delete); has_permission is the same check `frappe.client.delete` runs.
- A1-A8 expected results now proven at the server. Still to see on screen: the app hides what the server refuses, per user (needs Hashim's sign-in).

## C: static security review of the app source (2026-12-11, app at c1240f7)
Clean: no console logging, no secrets in src, the password field is held in state only and never stored, SecureStore holds only the server URL, department and section toggles, logout POSTs the server logout and clears the CSRF token, report scripts are no longer executed.
Findings sent to the code session: (1) BLOCKER: the bench profile is http://, and a release Android build blocks cleartext, so the bench APK would not reach the server (Expo Go hides it). Needs expo-build-properties usesCleartextTraffic true for http profiles only. (2) android.allowBackup false. (3) The SSO WebView keeps the Microsoft sign-in session after app sign-out (shared phone: next person is signed in as the previous user). (4) SSO WebView navigation not restricted to https. (5) confirm no logging / password stored.

## B: bad network in the preview (fetch faked on the server calls)
- B1/B2 pass: server unreachable on a list shows "Couldn't load · Can't reach the server · Retry"; one request per Retry (no storm); Retry after recovery loads the list.
- 500 shows "Couldn't load" with the server's raw exception text (finding 7). A 2.5 s delay still loads (IT menu needs about 27 calls).
- FINDING 6: no request timeout anywhere, so a stalled network waits forever. FINDING 7: 5xx shows body.exception to the user.
- Not run: packet loss, mobile-data switch, airplane mode (need the phone or tc), duplicate insert after timeout (waits on finding 6).

## Device checks on the emulator (2026-12-11, Android 15 pn_phone, Expo Go, Administrator, app at af01557+)
Emulator font scale was already 1.3, so every screen below was seen at 1.3x text.
- Pass: launcher has no tabs; IT home KPI numbers align, no hint line; hardware back walks record > list > home > launcher, then "Leave the app?" with Stay/Leave; search with keyboard filters the list (typed "pnow"); filter sheet Min/Max pills side by side, Apply (1) stays visible with the field focused, the badge, the removable chip and the filtered rows all agree; record page (hero, Identity card, label/value rows) fine; portrait stays locked with the screen rotation forced; Helpdesk menu and ticket page render (Conversation tabs, pinned reply box with Reply/Internal comment, Edit bar, 3 tabs).
- Smoothness (gfxinfo, 16 swipes up/down a long list): 744 frames, 1 janky (0.13%), p50 to p99 16 ms, 0 missed vsync, 0 slow UI frames. Emulator GPU, so a real phone still needs a look.
- Log: logcat shows no JS errors or crashes during the session.
- Notes: (1) the ticket page at 1.3x leaves little room for the conversation: reply box + Edit bar + tab bar take about 30% of the screen; propose collapsing the reply box to one line until tapped, or hiding Edit while composing. (2) Changing the system font size remounts the app on the launcher (acceptable). (3) The round gear over the avatar is Expo Go's own tools button; not in the real build.
- Not done: iOS (swipe back, status bar), real keyboard docked (emulator keyboard was floating), Edit/New forms with the keyboard, Microsoft sign-out then sign-in again, packet loss / airplane mode on this emulator, other qa.* users on screen, a physical phone.
- Ticket composer (83cfcbe) re-checked on the emulator at 1.3x: idle = one row (input, attach, send), Conversation shows about 3 entries instead of 2; focused = Reply/Internal chips appear, Edit bar hidden, input sits above the keyboard. Pass. (The emulator needed a double-R reload to pick up the new bundle.)

## On-screen access pass with throwaway users (2026-12-11, web preview at 390 wide, local bench)
Users e2e1211.omar / itonly / sana / exec cloned the roles of the qa.* users, were created after a DB backup (20261211_172737) and deleted afterwards (users back to 122).
- omar (baseline only): launcher shows IT, Marketing, Helpdesk. IT home shows 0 tracked assets, licence tile "—" (403), Assets list "No assets". Matches server row scope. Pass.
- itonly: sees IT (573 assets, 45 licences, 23 audits overdue), Insights, Security (10 open incidents, 300 critical vulns), Marketing, Helpdesk. Pass.
- exec: sees Finance, HR & LMS, IT, Insights, Marketing, Helpdesk; Finance home loads, bank tile "—" (403). Pass.
- sana: sees My Tasks, HR & LMS, IT, Engineering (27 services), Insights, Security, Marketing, Helpdesk. Pass.
Findings for the code session:
1. Finance KPI wording: "Bills unpaid 0" next to "Bills overdue 9", and "Invoices unpaid 7" next to 57 overdue sales invoices. Unpaid counts only status Unpaid, so overdue ones are excluded. Label as "Unpaid, not yet due" or count Unpaid + Overdue + Partly Paid.
2. Security KPI wording: "Open incidents 10" next to "S1 / S2 92 critical and high incidents" reads as 92 of 10. The 92 is not limited to open ones; say "all-time" or filter to open.
3. For a user who may read a DocType but is row-scoped to nothing (omar on IT Assets), tiles show 0 and the list "No assets". It is correct, but a short "You may see only your own records" hint would stop it looking like an empty system.

## Writes, group 1 (fa6d3ef) on the bench, web preview 390 wide, Administrator
DB backup first (20261211_175317). Test row tagged e2e-1211, deleted afterwards (Designation count back to 77).
- (a) Designation, generic screen: New (required field, Save) works; Edit saves a description (checked in the DB); Delete asks for confirmation and removes the row. Pass. Notes: on the New and Edit forms the inputs sit in a narrow right-hand column beside the label, so Description and long names are cramped at 390; stacked label-over-input would use the full width. The Skills child-table sheet opens, but the Skill picker has no records on this bench ("No matches"), so adding a row was not exercised.
- Not yet run: (b) submit/cancel/amend, (c) depends_on + child rows with data, (d) user without write.
- The HR menu logs one 500 resource error on open (the old untraced one); not caused by group 1.

## UI consistency audit (web preview 390 wide, computed styles, launcher + HR home + Employees list + New Employee form)
- Consistent: all inputs, selects and Save are 48 px tall with a 1 px #828895 border (3.6:1 on white, passes 3:1 for controls); header buttons 48x48; list rows 56-87 px; body text 13/15/16/22; secondary grey text 6:1 or better.
- Inconsistent: (1) filter chips (All, Active, Joined this year, Left) are 32 px tall while every other control is 48; (2) the search box is 46 px tall beside the 48 px Filter and New buttons; (3) the bottom tab labels are 11 px, the smallest text in the app (13 px secondary text is the next size up); (4) date fields on the web are typed text (YYYY-MM-DD) while phones use our month sheet: expected, but the phone sheet is untested on a device.
- No sub-44 px tappable controls other than the chips. No text below 4.5:1 except the white title on the navy header (false positive from the probe) and icon glyphs at 3.6:1 (3:1 is the bar for icons).

## Writes group 2 (record actions), tested 2026-12-11 on the uncommitted working tree

Local bench, web preview at 375 wide, as Administrator. DB backup 20261211_194111 taken first. Test rows tagged e2e-1211 and deleted afterwards; the one existing bill used (PINV-26-06185) was put back (on_hold 0, no release date, no hold comment).

| Action | Result |
|---|---|
| Purchase Invoice: Block invoice | Works. Saved on_hold=1, release date and reason; toast "Invoice blocked". |
| Purchase Invoice: Change release date | Works ("Release date changed"). |
| Purchase Invoice: Unblock invoice | Works (after confirm); on_hold 0, release date cleared. Menu items switch correctly while blocked. |
| Purchase Invoice: Create payment entry | Works. Opens a prefilled draft (paid amount = outstanding). Server asked for Reference No; saved as a draft with the reference row to the bill and the right allocated amount. |
| Purchase Invoice: Payment request | Declines with "create it on the web ERP" for a bill that has payment schedule lines (picker not built). |
| Purchase Invoice: Debit note | Opens a prefilled draft. First save fails (server: uncheck "Update Outstanding for Self"); after unchecking, the server rejects the total (3167.18 > outstanding 1391.22). Not tested through to a saved note. |
| Leave Application: Approve | Reaches the server, which refuses: "Leave is applied and approved in Keka until the cutover… Decide it in Keka." (417). The app shows the message correctly. |

Findings for the code session
1. Leave Approve / Approve as unpaid / Reject will always fail until the Keka cutover. Hide them, or show them only when the server allows it.
2. Debit/credit note: set update_outstanding_for_self to 0 when return_against is set, as the web form does; otherwise every first save fails.
3. Debit note total (3167.18) is more than the bill's total (1391.22). Check what make_mapped_doc returns for that bill (items, conversion rate) before blaming the sample.
4. Native confirm() is suppressed in the Browser pane, so the confirm path still needs a check on a real phone.

Not tested: credit note on a Sales Invoice, Reject leave, submitted payment entry, held-back list.

## Record screen priority + group 2 fixes, checked 2026-12-11 (web preview at 390, uncommitted tree)

- IT Asset ITA-00014: "Asset events · 6" chip sits directly under the header; tapping it opens Asset events already filtered to that asset (6 rows). Identity opens first. Order: Identity, Lifecycle, Assignment, Physical audit, Notes, Compliance, Defender, Vulnerabilities, Purchase, Hardware, Network, Warranty, Cloud, then System IDs, Last seen per source, Discovery, then Attachments, Assigned to, Activity. Matches the brief.
- Child tables on this asset (Relationships 3, Components 5, Installed Software 42, Software History 76) are not in the chip row; check whether they should be.
- Debit note total question closed: bill PINV-26-06185 has a line item of 3167.18 but a grand total of 1391.22 (inconsistent imported data). make_debit_note maps the item correctly, so the server and app are right.
- Not yet checked on screen: chip row at 1.3x font scale (emulator), leave actions hidden with the Keka note, return note first save after the update_outstanding_for_self fix.

## Keka gating and return notes, checked 2026-12-11 (web preview at 390, uncommitted tree)

- Leave Application (Open, HR-LAP-2026-04438): the Keka note ("Leave is applied and approved in Keka until the cutover…") shows under the header, and the record menu offers only Open on web, Email, Delete. Approve / As unpaid / Reject are hidden. Verified.
- Credit note on a Sales Invoice (INV-01637): first save no longer fails on "Update Outstanding for Self" (fix works). The next server rule then rejects it: the mapped credit note (34122.39) exceeds the invoice's outstanding (11402.57).
- Cause is the bench data, not the app: for this invoice and for bill PINV-26-06185 the line item amount does not match the document total (imported QuickBooks rows). No unpaid invoice with consistent lines exists, and creating one needs GST fields (Place of Supply), so a saved credit/debit note was not achieved. Treat as: request reaches the server, mapping correct, server rules surface as readable messages.
- Nothing was written in this pass (the draft was discarded); no cleanup needed.
- Still open: chip row and sections at 1.3x font scale on the emulator (emulator not running), a real saved return note, Reject leave (blocked by Keka rule on this site anyway).

## Smoothness, measured 2026-12-11 (emulator pn_phone, 1.3x font, Expo Go, dumpsys gfxinfo)

Software-rendered emulator: compare before/after, do not read as absolute. A real phone should do better.

| Action | Frames | gfxinfo "janky" | Worst frame |
|---|---|---|---|
| Scroll IT Assets list (12 swipes) | 561 | 1 (0.18%) | n/a |
| Scroll a long asset record (20 swipes) | 830 | 6 (0.72%) | n/a |
| Switch tabs x18 | 1007 | 19 (1.9%) | n/a |
| Open and close a record x6 | 443 | 24 (5.4%) | 33.5 ms (2 frames over 33 ms of 120, none over 50 ms) |
| Expand/collapse a section x6 | 85 | 13 | 16.9 ms, no frame over 33 ms |

Notes
- gfxinfo's "janky" counts frames that miss their deadline, including by a fraction of a millisecond. The real stutter measure is frames over two vsync periods (33 ms): none while toggling a section, two while opening six records.
- History of the section toggle: height tween 13/113; opacity + mount/unmount 19/110; mounted + height tween 13/108; mounted + one-step height + fade 13/85 (no frame over 16.9 ms). The last one shipped (b685ff4).
- Chip row: edge fades removed, half-cut chip is the scroll cue; wraps on wide web.
- Org Chart (HR menu): opens the web org chart page (/pn#page/org-chart) instead of the "has no menu" error. A native screen is not built.
- Test user e2e1211.perf@example.com created for the emulator and deleted afterwards (122 users, as before).

## Parallel department sweep, 2026-12-11 (4 workers, web preview 390x844, local bench, tag e2e-1211)

Workers: IT + Engineering, Finance, HR/LMS/My Tasks, Security/Helpdesk/Insights/Marketing. Each used its own tab; they shared the pn_dept localStorage key, so tabs sometimes jumped department and a few steps were repeated or script-clicked. Reproduce any single odd result before treating it as a bug.

Cleanup verified by DB after all workers finished: 17 doctypes back to baseline, 0 tagged records left, 0 emails queued. Script deletes: SECINC-0630, HD Ticket 6632 and one orphan Communication (the app could not delete them, see S1). Version table grew by a few audit rows.

CRUD passed (create, read, edit persisted, delete, count restored): IT Asset, Software Licence, Engineering Service, Product Release, PN Task, Payment Entry draft, Bank Transaction draft, Security Incident (create/edit only), Vulnerability, Helpdesk ticket (with requester).
Blocked in the app: Journal Entry, Purchase Invoice, Sales Invoice (no line-items tables), Expense Claim (no Expenses table, exchange rate 0). Not attempted by design: leave create, employee create, payroll and other held-back actions.

Defects, in priority order
- P1 Bank Transaction saves completely empty (no date, account, amount 0) instead of a required-field message.
- P1 Security Incident create also creates an HD Ticket (raised_by a real staff email on the local copy); the two block each other's delete. Backend behaviour: report to TL, no app fix.
- P1 get_count is called on Single doctypes (Leave Control Panel, IT Sync Settings, Collections/Stable/Plaid/Vendor/Subscription settings): 500 every time. IT Sync Settings screen shows a "Couldn't load" that Retry cannot fix. App fix: skip counts for single doctypes, show the settings record or a web-only row.
- P1 Insights Menu: "Workspace Sidebar Insights not found" raw text. App fix: friendly fallback or web-only row.
- P2 Forms that cannot be completed: Journal Entry (no Accounts rows, raw "Stock In Hand" server text), Purchase/Sales Invoice (no Items table, Place of Supply only after save), Expense Claim (no Expenses table, exchange rate 0 not defaulted, Save & Submit still offered). Decide per doctype: add child-table editing, or make New open on web.
- P2 Payment Entry: required fields not shown up front (exchange rates, received amount, reference no/date); account pickers list other companies' and wrong-type accounts.
- P2 Leave application on Keka-owned setting still offers Edit/Submit and New Leave has no Keka note; HR Home says "66 Leave applications to approve".
- P2 Helpdesk New ticket: "Administrator is not a valid Email Address" (Raised By not marked required); Ticket analytics/summary show "0 rows" with empty filters while Marketing shows "needs filters, open on web".
- P2 Stale "Fill in: ..." banner stays after fields are filled; required fields are not highlighted (seen on IT Asset, Journal Entry, others).
- P2 Invalid Release Date gives "Something went wrong"; date inputs are plain YYYY-MM-DD text.
- P2 Employees filter: list stays scrolled down after Apply, first matches hidden.
- P2 PN Task: cannot be completed, subject/status not editable, priority not set.
- P3 Misleading empty state "You may only see records assigned to you" for Administrator on truly empty lists; old rows stay under a new filter until data loads.
- P3 Raw developer labels: "Asset Name (label, not key)", "Purchase Invoice (finance site id)", "Assigned To (Entra UPN)"; labels wrap at half width; "Series" shows raw pattern "HR-EXP-.YYYY.-".
- P3 Money drops trailing zeros ("INR 1,56,205.9"); spaced minus "USD -3,335.85".
- P3 Headers truncate titles next to New ("Purchase invo...", "Software licen..."); avatar/New/⋯ order differs between screens; "New Software License" spelling.
- P3 Raw IDs where names belong (Reports to HR-EMP-00024), "1 lessons", "1658 The policy", raw "B · 10000" in salary slip.
- P3 Menu: duplicate section "LEAVE & ATTENDANCE" and "LEAVE AND ATTENDANCE", empty-circle icons, Helpdesk menu lacks Tickets entry, Security Ticket Queue mixes ticket types.
- P3 Bottom tab highlight wrong on several screens (Home stays active); missing accessibility names on chips, menu items, related chip; hidden screens stay in the accessibility tree.
- P3 Finance Home fires about 100 get_count requests at once.
- Not covered: Suppliers/Customers, Expense claims list, most Finance menu entries, 1440 layout, emulator at 1.3x, real device, iOS.

## Defect fixes and polish, re-tested 2026-12-11 (web preview 390 wide, local bench)

| Commit | What changed | Re-test |
|---|---|---|
| cfbc295 | P1: bank transactions need date and account, no counts on Single doctypes, calm Insights menu fallback | Re-run of the 17-doctype count check matched the baselines; no 500s on Single doctypes |
| 98543f2 | P2: forms with required table rows open the web ERP, live field errors, friendly messages, Keka leave gating, honest empty states, Inter Bold registered | Worker re-test passed; test records tagged e2e-1211 removed, counts back to baseline |
| bb8bbf9 | Polish: one control size (44) and one radius scale, two-line link picker rows, calendar for dates, clean labels, two-decimal money, batched counts | Checked on web at 390; not yet on a phone or iOS |

## Phone sign-in against the local bench (2026-12-11 evening)

- The bench listens on 0.0.0.0:8001. A phone reached it and loaded IT counts, the Helpdesk menu and a record (all 200 in the bench log).
- Cause of "can't reach the server": the Android password manager wrote "Administrator" into the Server field, and a saved server address overrode the default. Browser pages on :8083 are also blocked by the bench's CORS list (only http://pnow.localhost:8082).
- Fix in the working tree, not committed: Server shown as text with Check and Change, autofill off on it, Email/Password marked as the login pair, address normalising, exact-address errors. 185 jest tests pass, tsc clean.
- Still open: Microsoft sign-in on erp-dev from a phone, any iOS check, and a real-phone pass of the sign-in fix.

## Minor notes

- Finance Home sends each of six counts twice (not deduped when sequential).
- "Predict Leads" chip was not reproducible.
- Open-in-web link target not checked at runtime.

## Department sweep on the new pages, 2026-12-14 (app at d0d6795, web 390 wide, 3 workers, tag e2e-1214)

All test records deleted; counts back to baseline for every doctype checked.

**Passed:** Org Chart (1 fetch of 125 rows, 0 refetch on taps, 0 blank frames, manager chain, "No direct reports", back navigation); child-row sheet; Journal Entry, Payment Entry, Bank Transaction create/edit/delete; payment-schedule sheet; Expense Claim web fallback; IT Asset, Software License, Engineering Service, Product Release, Vulnerability, Helpdesk CRUD; no horizontal scroll; inputs share one 8px radius.

**P2 found (sent to the code session):** wrong server message shown on failed insert (informational Item Price alert instead of the real error); Save/Submit errors offscreen when scrolled; Payment Entry Party Type lists every DocType; item pickers offer items the doctype rejects; duplicate React keys in the child-row sheet; Vulnerability Severity blank saves as Critical; year shown as "2,023"; HD ticket HTML loses breaks.

**P3 found:** touch targets under 44px (New 32, chips 40, search 42, Add a row 36); child-row sheet no gutter; native confirm() on delete; stale error banner; Org Chart clipping and scroll position; stale tab highlight; Org Chart 404 request; assorted wording.

**Not an app bug, for the TL:** Sales Invoice save blocked on the bench by the India GST category check; HD ticket delete leaves orphan Comment/ToDo/Communication and reuses numbers; Security Incident and its HD ticket block each other's delete; Helpdesk Edit has no Status control (decision needed).

**Not tested:** keyboard over Save (no soft keyboard in the pane), Reply to requester (sends email), Leave create (Keka gating), ERPNext Task CRUD (no menu row), Sales Invoice save/edit/delete and Purchase Invoice end to end (bench data).
