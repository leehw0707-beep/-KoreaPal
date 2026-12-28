# KoreaPal — Korea life, in your pocket

A free, sign-up-free pocket app (PWA) for living, studying, working and visiting Korea.
Five tabs — Home, Tools, Guides, My Pocket, SOS — in English, 中文, Tiếng Việt, 한국어 and ภาษาไทย (5 languages).

**v8.3.1 (cache `koreapal-v8.3.1`) — PC visual polish: nav rail · hero search · floating cards · larger type (≥960px only; phone pixel-identical).**
- **Phone ≤959px: 0 pixel change.** All new wrappers (`.home-hero`, `.home-left`, `.home-right`, `.tools-colL/R`, `.sos-colL/R`) are `display: contents` below 960px, `.home-hero-hd` / `.v6-searchbar-ph-pc` / `.side-langs` are `display:none`, and CSS `order` restores the v8.1 Home sequence — 390×844 before/after diff = **0 px** on all 5 tabs (viewport + full page).
- **Outer white shell gone**: the light `#f3f7f6` canvas carries white cards directly (no second panel, no tall floating sidebar slab). The left navigation is now an edge-to-edge full-height white rail (268px, hairline right border; 284px / 1380px content at ≥1600px) like Notion/Linear — brand, language select, 5 vertical tabs (15.5px), then version `KoreaPal v8.3.1` + language line. **The duplicate My Status at the bottom of the rail is removed on PC** — My Status lives once, as a single-line bar at the top of Home.
- **Home hero**: `H1` “What do you need in Korea today?” (26px, 28px ≥1600) + sub-line, My Status 1-line summary bar (visa · day · phone/ARC/bank), then the full-width unified search command bar (“Ask anything — ARC, SIM, taxi, hospital…”) — brought up from the bottom corner. Below: left = Apps you can use now (2 cards + See all) + e-Arrival urgent banner · right = My Pocket wallet (dark emerald) + News & notices + Deadline radar. 1440×900 fits in one screen (docH 923 incl. bottom pad).
- **PC type scale** (≥960px): body 15.5px, section titles 20px (tab H1s 24px), card titles 17–18.5px, body copy 14.5–15px, buttons/chips 13.5–15px, meta ≥12px — automated audit: **visible text under 12px = 0** on all 5 tabs at 1024 / 1440 / 1920. Hover states (lift + border + shadow) added for cards & buttons under `@media (hover:hover)`.
- **Tools** fills the screen: 6 Everyday-tools tiles are big horizontal cards (icon 68 + 19px label, 2-col × 3 rows), subway card below; right column = Korean-cards search + 2×2 big k-cards + My Status banner. **Guides**: category chips + search share one row, guide cards 3-up ≥1360px (2-up below), wide quick-tool tiles + Q&A banner. **Pocket**: balanced 2-column flow. **SOS**: 112 · 119 · 1330 · 1345 as 310px crimson tiles (54px number, 21px label; darker red on PC so white text passes 4.5:1), tip + hospitals & emergency links in the right column; embassy view pairs cards 2-up. Dialogs (sheets, search overlay, show card) re-scaled for desktop.
- New i18n keys ×5 languages: `home.heroTitle`, `home.heroSub`, `home.searchPhPc` (nothing else changed in i18n). Files: `styles.css` (v8.3.0 PC block replaced by the v8.3.1 960/1180/1360/1600 blocks), `app.js` (wrapper divs in `renderHome` / `renderTools` / `renderSos`), `index.html` (rail footer line, `?v=8.3.1`), `data/i18n.js`, `sw.js` (cache `koreapal-v8.3.1`), `data/genui.js` (meta `8.3.1`), `README.md`. No data / link / state / element-ID changes.
- QA: `saebom/koreapal-v831-pc-polish/` (dev scripts) · `browser/koreapal-v831/` (screenshots). 1440×900 + 1920×1080 (KO) + 1024 + 5 languages × 5 tabs overflow/clip 0, contrast <4.5 = 0, click-all (home 23 · tools 14 · guides 17 · pocket 28) JS errors 0.

**v8.3.0 (cache `koreapal-v8.3.0`) — desktop wide layout, ≥960px only (phone untouched).**
- **Phone ≤959px: zero change.** `index.html` now wraps the app bar + tab bar in `<aside class="side" id="side">`, which is `display: contents` below 960px, and `.side-bottom` is hidden — so the phone renders exactly as before (390×844 before/after pixel diff = 0 on home / guides / pocket / SOS; tools differs only in the live clock chip).
- **≥960px desktop shell**: soft mint/slate canvas (`#E9F0F0` gradient), centered frame `max-width: 1120px`, sticky white 252px sidebar (KoreaPal brand · 5-language select · the same 5 tabs as a vertical nav · My Status summary at the bottom filled by `app.js paintSide()` · `KoreaPal v8.3.0`) + main panel (`var(--bg)`, 26px radius). The fixed bottom tab bar becomes the sidebar nav on desktop only.
- **≥1180px wide boards** (2-column document flow, blocks never split): Home = left My Status + “Apps you can use now” · right My Pocket + News & notices + Deadline Radar; Tools = left Everyday tools + subway · right Korean cards; Guides = 2-col guide cards + 2-col tool tiles (search capped at 460px); Pocket = 2-col card flow; SOS = 2-col (112/119/1330/1345 tiles | tip + hospitals; embassies 2-col). 960–1179px keeps the sidebar shell with one comfortable column.
- **Overlays on desktop**: sheets and the unified search become centered dialogs (`min(92vw, 640px)`); the Korean show card (`#cardRoot`, non-billboard) is a centered 620px dialog on a blurred backdrop (billboard mode stays full-screen).
- Files: `styles.css` (+165 lines — one `@media (min-width: 960px)` shell block + one `@media (min-width: 1180px)` board block), `index.html` (sidebar wrapper, `?v=8.3.0`), `app.js` (`paintSide()` + 3 call sites), `sw.js` cache `koreapal-v8.3.0`, `data/genui.js` meta `8.3.0`, `README.md`. No data / i18n / link / localStorage / element-ID changes; `document.startViewTransition` stays removed.
- QA: `saebom/koreapal-v830-pc-wide/` (dev scripts + REPORT.md) · `browser/koreapal-pc-upgrade/` (before/after screenshots) — 1440×900 + 390×844, width sweep 360→1920 (`scrollWidth == innerWidth`, console errors 0), 5 languages × 5 tabs overflow/clip 0, all tabs + sidebar nav + language menu + sheets + search + show card clicked.

**v8.2.4 (cache `koreapal-v8.2.4`) — Naver Search Advisor ownership meta tag (2026-12-27).**
- `index.html` `<head>`: added `<meta name="naver-site-verification" content="4713ef28cce494a675841fbdd0519759e0e381fe" />` right below the Google tag (token from user's Naver Search Advisor site-ownership screen for `https://koreapal.pages.dev`). No UI/data change. Version bump: `sw.js` cache `koreapal-v8.2.4`, `index.html` `?v=8.2.4`, `data/genui.js` meta `8.2.4`. Naver ownership check `[소유확인]` is the user's next click.

**v8.2.3 (cache `koreapal-v8.2.3`) — Google Search Console ownership meta tag (2026-12-27).**
- `index.html` `<head>`: added `<meta name="google-site-verification" content="DeJWRx2lU-KcfSn7Wek-RWPlHYSOkKoIqjcBaaKwg4k" />` (same Google account-level token as the 3 telecom sites) → GSC property `https://koreapal.pages.dev/` verified 2026-12-27, `sitemap.xml` submitted. No UI/data change. Version bump: `sw.js` cache `koreapal-v8.2.3`, `index.html` `?v=8.2.3`, `data/genui.js` meta `8.2.3`. Naver Search Advisor tag: pending (needs user Naver login).

**v8.2.2 (cache `koreapal-v8.2.2`) — external link audit fixes (2026-12-27).**
- **Emergency room · pharmacy · hospital map — real E-Gen maps (Korean)**: `er` → `https://www.e-gen.or.kr/egen/search_emergency_room.do` + `tel:119` + `tel:1330`; `pharmacy` → `https://www.e-gen.or.kr/egen/search_pharmacy.do` + `https://www.pharm114.or.kr/` (holiday & night pharmacies) + `tel:1330`; `clinic` → `https://www.medicalkorea.or.kr/en/index` + `tel:1330` + `https://www.e-gen.or.kr/egen/search_hospital.do`. The old `e-gen.or.kr/english/main.do` (an English intro page with no search) and the Korean medical-tourism registry URL are gone from every file. Every card/SOS line says the map is Korean only and 1330 interprets free (5 languages).
- **NHIS** (`nhis`, card `nhis`, SOS) → `https://www.nhis.or.kr/english/wbheaa02900m01.do` ("Guidance for foreigners", English) instead of the old "Contact us" page.
- **Housing** (`lease`, `deposit`, card `global-seoul-center`) → English deep links with `&lang=en`: Find Housing + Rental Contract Guide; `deposit` adds `https://www.iros.go.kr/` (property register, Korean) and `https://www.gov.kr` (move-in report / date stamp, Korean), each labelled "(Korean)"; the Seoul Global Center card opens the center's own English page (02-2075-4180 confirmed there).
- **Alipay+ · WeChat Pay · UnionPay card** → `https://english.visitkorea.or.kr/svc/contents/infoHtmlView.do?vcontsId=140734` (VisitKorea "Shopping in Korea", last updated 2026-10-19 — "Payments and tax refunds" covers Alipay / WeChat Pay / UnionPay at ZeroPay stores) instead of the expired 2025 event page (`vcontsId=228311`).
- **Kakao T** (`kakaot`) → ① `https://kride.kakaomobility.com/` (k.ride — Kakao's English visitor taxi app) ② `https://play.google.com/store/apps/details?id=com.kakao.taxi&hl=en` (app download) ③ `https://www.kakaomobility.com/service-kakaot` (Kakao T service guide, Korean).
- **Kept as-is**: HelloUSIM links on `phone-number` / `roaming-esim`, no phone number anywhere (digit grep = 0 hits), no `document.startViewTransition`, i18n key count unchanged (only the 6 `sos.link.*` texts per language rewritten). `data/genui.js` meta `8.2.2`, `sw.js` cache `koreapal-v8.2.2`, `index.html` `?v=8.2.2`.
- **Small layout guard**: `.genui-dt-acts .btn-block` in `styles.css` now lets long 5-language link labels wrap to two lines (`white-space: normal; height: auto; min-height: 48px`) instead of clipping (EN / VI / TH labels clipped at 390 px); `egen` card `langs` → `["ko"]` and `medicalkorea` → `["en"]` so the language badges match the linked pages.
- Live QA: `saebom/koreapal-v822-live-check/` — 390×844 + 880×1000 screenshots of the 7 replaced action cards + details, SOS medical links, guide cards, console errors 0.

**v8.2.1 (cache `koreapal-v8.2.1`) — HelloUSIM buttons on the phone-number & roaming/eSIM cards.**
- **`한국 번호 개통` (`phone-number`) and `로밍 · eSIM` (`roaming-esim`) now lead with two HelloUSIM buttons** — ① `헬로유심 카톡 상담` → `https://pf.kakao.com/_ZgTDX/chat` ② `헬로유심 홈페이지 (10개국어·요금제)` → `https://hello-usim.pages.dev/` (both checked HTTP 200; the site's language menu has 10 languages). The existing `1345` / `1330` call buttons and the Korean show-card stay below them on `phone-number`; every other card keeps its own official links.
- **Transparency note in 5 languages** (`it.note`) right under the link buttons, on the action card and in the detail sheet: HelloUSIM is the foreigner prepaid-phone help channel run alongside this app; a prepaid SIM works with a passport, while identity verification and postpaid plans come after ARC.
- **No phone number anywhere** — a repo-wide grep for the old mobile number digits → 0 hits. Links are HTTPS (KakaoTalk channel / website) and `tel:1345` / `tel:1330` only.
- Link labels in `links[i][1]` are now 5-language objects (`gLinkLabel()` picks the current language); `data/genui.js` meta version `8.2.1`, `sw.js` cache `koreapal-v8.2.1`, `index.html` `?v=8.2.1`; `app.js` `genuiCardHtml()` / `openGenItem()` render `it.note`; `.genui-note` contrast raised to `#566970`. `document.startViewTransition` stays removed (v8.1.1).
- Live QA: `saebom/koreapal-v821-live-check/` — 390×844 + 880×1000, no-phone branch → `한국 번호 개통` card & detail, HelloUSIM link click, 5-language overflow check, console errors 0.

**v8.2.0 (cache `koreapal-v8.2.0`) — solution-first My Status: "지금 딱 1개만 하면 돼요" card.**
- **My Status bottom — the three dead number boxes (works / blocked / checklist) are gone.** In their place one solution card is computed from the real state (`effectiveVisa()`, phone · ARC · bank, checklist, e-Arrival):
  ① no Korean number → *Get a Korean phone number first* ② number, no ARC → *Apply for your ARC* ③ number + ARC, no bank → *Open a bank account* ④ all three → the next unfinished checklist step ⑤ all done → *All set for your first days in Korea!* + 4 quick tools.
  Tourists → e-Arrival 3-min pack (sub-line carries the Jan 6 maintenance note; paper card) or, once exempt / after arrival, *Set up transport, payment & SIM right after arrival* pointing at the top "apps you can use now" card.
- **The "N apps will open" count is simulated, never invented** — `solUnlockCount()` switches on only that flag on the real matrix (`genuiAllEntries('')`) and counts blocked → works (D-2/D-4 · 90+ days · phone · bank state: ARC → 6 apps). If 0 it says *This is the next required step*.
- **`[지금 해결하기 ›]` opens the real action sheet** with a back button to My Status — ARC → HiKorea link · 1345 · Korean card · Paper Decoder; phone → 1345 / 1330 call + new Korean card ("I'd like to get a prepaid SIM number…"); bank → new Korean card; checklist steps → their action card, or the My Pocket checklist row highlighted.
- **3 small links under the card (all live)** — *Apps you can use now 36* → Full plan with the works list expanded and scrolled into view; *Apps you can't use yet 9* → blocked list + workarounds expanded; *My to-do 2/11* → My Pocket checklist.
- **People wording in 5 languages (EN · ZH · VI · TH · KO)** — 가능 / 막힘 / 우회 → 지금 쓸 수 있는 앱 / 아직 못 쓰는 앱 / 대신 이렇게 하세요 (`sec.works`, `sec.needs`, `sec.work`, `st.open`, `why`, `when`, `sub`, `tool.sub`, `plan.q-blocked`, `v6.search.worksNow`) and checklist → 내 할 일 / My to-do (`pocket.check`, `v6.wallet.check`, `v6.wallet.chkAria`).
- **Across the 5 tabs** — Home heading "지금 쓸 수 있는 앱 36개"; Full plan header shows a one-line solution ("ARC만 챙기면 6개 앱이 더 열려요 ›") instead of a bare item count; Tools banner sub updated; Pocket checklist heading "내 할 일 · 입국 후 14일"; action detail badges use the evaluated state ("지금 쓸 수 있어요") instead of the static requirement; the ARC booking checklist row auto-ticks once ARC is there.
- `sol.*` 23 new UI keys × 5 languages (`data/genui.js` meta version 8.2.0); `sw.js` cache `koreapal-v8.2.0`; `index.html` `?v=8.2.0`. `document.startViewTransition` stays removed (v8.1.1).
- Live QA: `saebom/koreapal-v82-live-check/` — screenshot-state card, 5 branches (phone · ARC · bank · all three · done) + tour (e-Arrival / arrival), all 3 links, back, in-sheet toggles / rapid burst, 5 languages, both viewports 390×844 · 880×1000.

**v8.0.0 (cache `koreapal-v8.0.0`) — Thai (th, ภาษาไทย) added as the 5th language.**
- **578/578 i18n keys × 5 languages** (en / zh / vi / ko / th): 0 missing, 0 empty, 0 raw keys; plus **KP_DATA 38 Thai fields** (5 notices title+body, embassies, 8 medicine sentences, 5 source names), **genui.js** (`ui` 83 + `quick` 5 + `plan` 20 + 197 item fields + 186 Thai search keywords), **cards** (31 × sub/desc, 30 × showcard `tr.th` + `tip.th`), **v7.js** 145 localized objects (e-Arrival pack, Paper Decoder ×4, Deadline Radar, search), **qa-seed.js** +6 Thai rows (ids 25–30), `functions/api/qa.js` `LANGS` + `th`.
- **Thai search** — `gNorm()` keeps `\u0E00-\u0E7F` and `gIsCjk()` treats Thai as a phrase script, so `เงิน` · `รถไฟ` · `วีซ่า` · `ธนาคาร` match across action cards, guides and Q&A.
- **Gregorian year** — `LOCALE.th = 'th-TH-u-ca-gregory'` (plain `th-TH` would print Buddhist year 2570); `TTS_BCP47.th = 'th-TH'`; `html lang="th"`; `detectLang()` maps `th*` → `th`.
- **Self-hosted Noto Sans Thai** — `fonts/noto-sans-thai.woff2` (26,924 B, variable wght 100–900, Thai subset U+0E01–0E5B) with `@font-face` + `unicode-range`; `:lang(th)` typography neutralises negative letter-spacing, sets `word-break: normal` / `overflow-wrap: anywhere` and line-height 1.62 so Thai tone marks are not clipped; file added to `sw.js` `ASSETS`.
- **Language menu** — 5th button `ภาษาไทย / ไทย`; `lang.soon` drops ไทย in all languages; `index.html` meta/og/twitter say “5 languages”.
- **Existing 4 languages untouched** — only `lang.soon` changed (ไทย removed); everything else byte-identical. Banned words 0. (D1 `qa_items` Thai rows need `ADMIN_TOKEN`; `migrations/0002_qa_th.sql` is prepared, and the app serves Thai seeds locally until then.)

**v7.3 (cache `koreapal-v7.3.0`) — EN · VI real-use polish (final 4-language pass before Thai).**
- **Substitute-holiday duplicate removed (EN/ZH/VI/KO)** — holiday rows no longer append a second “Substitute / 替代 / Nghỉ bù / 대체” badge, because the `hol.n.*Sub` names already carry it (and 9.16 Chuseok is a regular holiday day, not a substitute day).
- **Korean admin terms glossed in EN / VI** — `주민센터 (neighborhood community center)` / `주민센터 (trung tâm hành chính phường)` and `관리실 (building management office)` across situation plans, items, Paper Decoder (address change) and the Gov24 card; VI `ban quản lý tòa nhà` unified.
- **EN wording** — “Moved home?” → “Moving home?” (situation plan + Paper Decoder).
- **Unified search false positive fixed** — Latin queries now match at word boundaries (`gPhrase`), so `e-Arrival` no longer returns NAVER Map (“live arrival times”), `ARC` no longer hits “search”, `SIM` no longer hits “simple”; CJK and Vietnamese queries still match.
- **Toggle chips fit in every state** — VI `hs.bank` → `TK` (`TK · Không`), EN `hs.phone` “Number” → “Phone” (`Phone · Yes` no longer clipped when the tick shows); `.g-toggle` padding 4→3 px, gap 4→2 px; day chip “Trên 90 ngày” fits (`.genui-grid4 .genui-chip` padding 6→4 px).
- **VI phrasing** — guide search placeholder shortened to “Tìm trong 31 liên kết (vd: ARC, bản đồ)”, and `tool.big` Chữ lớn · `tool.wage` Lương làm thêm · `big.title` Cho họ xem câu tiếng Hàn · `big.customKoPh` …muốn cho họ xem.
- `sw.js` cache bumped to `koreapal-v7.3.0`; i18n keys stay 578 × 4; banned words 0. (Q&A board verified date stays 2026-12-24 until D1 is updated with `ADMIN_TOKEN`.)

**v7.2 (cache `koreapal-v7.2.0`) — “📲 Add to Home Screen” (PWA install nudge) in EN / ZH / VI / KO.**
- **My Pocket tab, top 1-row card** — `📲 Add to Home Screen` / `📲 添加到主屏幕` / `📲 Thêm vào màn hình chính` / `📲 홈 화면에 추가` + one-line subtitle (“open it offline from your home screen icon”). The Home 3-block layout is untouched.
- **Auto-hides** when already installed / opened as an app (`display-mode: standalone` or `navigator.standalone === true`), and after install (`appinstalled` → card disappears + thank-you toast).
- **Per-device flow** — Android/desktop Chrome: tap → native install popup via the captured `beforeinstallprompt` (`prompt()`). iPhone/iPad: 2-step bottom sheet (Share □↑ → Add to Home Screen). In-app browsers (KakaoTalk, WeChat, LINE, Instagram, Facebook…): amber banner first — “open in browser (Safari / Chrome) from the ⋯/⋮ menu”. Other browsers: manual steps (browser menu → Add to Home screen / Install app).
- All copy lives in `data/i18n.js` (14 new `pwa.*` keys × 4 languages → 578 keys per language, equal counts, 0 empty). Banned-word check: 0 hits.
- `index.html` links `manifest.webmanifest`, `apple-touch-icon`, 192/512 icons; `sw.js` cache bumped to `koreapal-v7.2.0`.

**v7.1 (cache `koreapal-v7.1.0`) — ZH real-use bug fixes + a CNY-payment guide card.**
- `a11y.skip` now translated in EN / ZH / VI / KO (no raw key in the skip link).
- WOWPASS ZH prepaid-card wording corrected to `预付卡` (was a mistyped character).
- e-Arrival “Save to My Pocket” no longer mixes English: ZH `保存到我的口袋`, VI `Lưu vào Ví của tôi`; GenUI `My Pocket` leaks in ZH/VI/KO fixed.
- e-Arrival field examples per language: ZH `中国 / +86 138 0013 8000`, EN `United States / +1 202 555 0123`, VI `Việt Nam / +84 90 123 4567` (plus localized purpose/occupation examples).
- All “verified / checked” dates unified to `2026-12-25` (i18n, 31 guide cards, 45 GenUI notes, notice sheet).
- **New Guide card — `Alipay+ · WeChat Pay · UnionPay`** in Guides › Money (and Unified Search: 알리페이 / 위챗페이 / 은련 / Alipay / WeChat / 支付宝 / 微信 / 银联). Covers where they work (ZeroPay & Alipay+ shops, convenience stores, Olive Young, department stores, duty-free, Seoul taxis; UnionPay cards & ATMs) and the limits (small restaurants, markets, stalls, cash-only T-money top-up machines, app settings / exchange rate / fees). Sources: VisitKorea Mobile Pay (vcontsId=228311), Alipay+ Dec 2025 Korea briefing, UnionPay cardholder page for Korea — checked 2026-12-25.

**v7 — the Top 3 killer upgrades (cache used: `koreapal-v7.0.0`).**
1. **e-Arrival Card — 3-minute pack** — 30-second exemption checker (ARC / valid K-ETA / crew / none → Required),
   D-3 submission-window + 72-hour validity helper (arrival date → submit-from date, saved to My Pocket D-days),
   offline 4-item prep checklist, 13-field plain-language guide, top mistakes, a prominent 4-language
   anti-scam banner (**100% FREE — any $20–90 site is third-party**) and the free link
   `https://www.e-arrivalcard.go.kr/` at the very bottom. Contextual Home card for Visit / arrival stage.
   **Live 2026-12-25 finding:** e-arrivalcard.go.kr redirects to a maintenance notice page
   (EAC system maintenance 2026-12-14 21:30 – 2027-01-06 KST; the notice asks travellers to fill out a
   paper arrival card on the flight or at the airport). So the sheet carries a 4-language amber maintenance
   banner (under the anti-scam banner and again above the bottom link) and the Home card carries an amber
   subline “Online filing paused until Jan 6 — use a paper card”. When the site comes back on Jan 7, remove
   `v7.ea.maint.*` blocks from `app.js` (2 divs) and the Home subline, or simply keep the wording current.
2. **Paper Decoder — 4 forms × 6 blocks** — ARC registration · HiKorea visit booking · address change (15 days)
   · re-entry permit. Every form: ① what to bring (checkable offline list) ② form fields explained
   ③ show at the counter (large Korean card + `ko-KR` TTS + big-card view) ④ fee & timeline ⑤ common
   rejection mistakes ⑥ government link at the very bottom. Facts verified 2026-12-25 (₩35,000 ARC,
   ₩60,000 extension, ₩30,000/₩50,000 re-entry, 15-day fine up to ₩1,000,000, 1-year re-entry exemption).
3. **Deadline Radar — your 4 dates** — ARC expiry/extension window (opens 4 months before), address-change
   15-day deadline, travel/re-entry check (return by min(departure+1y, stay expiry)), NHIS monthly 25th
   (students ~₩79,320/month in 2026). Compact 1-line colour-coded D-day strip on Home (most urgent first,
   short labels that fit 390 px — NHIS (25th) / 건강보험 (25일) / 医保 (25日) / NHIS (ngày 25)),
   4 cards inside My Pocket, one-tap Edit dates / Save / Clear / Mark done / Undo, 100% localStorage + offline.
4. **Wired into the v6 flow** — Home (3-block layout kept), My Pocket section, Guides “3-minute tools” tiles,
   Unified Search group (conditionally shown when a v7 tool matches), and a 45th GenUI card
   `re-entry-permit` whose detail sheet opens the decoder. All 44 original GenUI cards, 30 show cards,
   30 guides, Q&A seeds, checklist and URLs are byte-identical to v6.

QA for this preview: `saebom/koreapal-v7-qa/audit_v7.py` (4-language parity, banned words, TTS) and
`saebom/koreapal-v7-qa/qa_v7.py` (Playwright mobile 390×844 + desktop 1280×800).
Screenshots: `shots-v7/`.

**v6 — one My Status, a 3-block Home, one search box and a visa-aware 14-day checklist.**
1. **My Status** (`S.status`) — one object (`visa · day · phone · arc · bank · modeOverride`) drives the
   GenUI cards, guide order, Q&A default chip and the checklist. `living` / `visit` follows the visa
   (tourist → visit) with a 1-tap override. Same `localStorage` key `kp3.v1` as v5 — saved D-days,
   addresses, memos and checklist ticks (1..8) migrate automatically.
2. **Home in 3 blocks** — My Status 1-line bar + unified search + “Works right now” cards (2 by default,
   “See all N”); My Pocket wallet (D-day + First 14 Days pill + 6 instant chips); Q&A + News compact card.
   Each card ends with a quiet hairline footer row holding the right-aligned `Outdated? Report` action.
3. **Unified 1-box search** — one query across Action cards (44 GenUI), Guides (30) and Q&A (seeds/D1);
   every result opens its real detail / show-card / TTS view.
4. **Visa-aware First 14 Days checklist** — per visa (D-2/D-4, E-9/E-7, H-1, tourist, other) + auto ticks
   from phone / ARC / bank; progress bar, next #1 step highlight, saved per item.
5. **Outdated? / 정보 바뀜 신고** — 1-tap on GenUI cards and detail sheets, saved to `localStorage`
   (`kp_reports_v6`) with a toast. `REPORT_API_ENDPOINT` stays empty in v6.0.0 → nothing is posted;
   reports remain on this device until a `/api/reports` Pages Function + D1 table is added.
6. Korean wording cleanup — the Korean word for “official” was removed from UI copy and replaced with
   neutral phrasing (0 occurrences in the shipped files, including `data/cards.json` and the seed SQL).
7. **Korean show-cards expanded to 30** — the 11 original phrases (ids unchanged) plus 19 everyday phrases:
   food & café (less spicy, pork check, takeout, receipt, more water), transport & convenience store
   (T-money top-up, next stop, lost on the subway), health & pharmacy (cold, stomach, headache,
   receipt + doctor's note for insurance) and everyday life & work (restroom, leave at the door,
   boiler, payslip, haircut, international parcel, lost card). New **Transport** group; every card has
   Korean text, EN/ZH/VI translation, a 4-language tip and plays its Korean aloud (ko-KR TTS).
8. **External link fixes (verified 2026-12-24)** — Gov24 `https://www.gov.kr` (the old `/main` path
   showed an error screen), Uzbekistan Embassy `https://korea.mfa.uz` (the old domain no longer resolves),
   Medical Korea `…/korp/institutions/registered` (final URL), Toss `https://toss.im/`, and the
   convenience-store parcel card now links to GS Postbox and Korea Post (the old CU Post host did not respond).

**v5 — Generative UI live situation assembler** (kept in v6). Tap your status (visa · arrival stage ·
Korean number / ARC / bank), type one word in any of the 4 languages (synonyms, partial words and typos
accepted) and the screen reassembles: what works right now, what is still blocked (why + when it opens),
the workaround, and a 72-hour plan for that exact state. Share button puts the state in the URL
(`?v=d4&d=1&p=0&a=0&b=0&q=delivery&lang=en`) — nothing is stored on a server. Powered by
`document.startViewTransition` was removed in v8.1.1 (it lifted the `view-transition-name` boards above the open
`#sheetRoot` in the top layer on Android Chrome Custom Tab and made the My Status sheet flash away; the boards now
get a light CSS `genui-pop` only when no overlay is open), a 45-item verified matrix (`data/genui.js`) and
custom SVG icons.

Live: https://koreapal.pages.dev/

## What's inside

- **Home** — My Status bar, unified search, Works right now cards, My Pocket wallet card, Q&A + News compact card
- **Tools** — Situation assembler entry + everyday tools (exchange rate, subway, holidays, and more)
- **Guides** — guides and show cards, official links, medical & embassy links, Q&A board banner
- **My Pocket** — D-day items, First 14 Days checklist, saved cards, Living / Visit mode
- **SOS** — 112 · 119 · 1330 · 1345 and emergency contacts
- **Q&A board (v4)** — public, no-sign-up questions & answers in 4 languages, served from
  Cloudflare D1 through Pages Functions. New questions are stored as `pending` and appear only
  after an admin approves them. Offline or when the API is unreachable, the built-in seed
  Q&A (6 questions × 4 languages, verified 2026-12-24) is shown from `data/qa-seed.js`.

## API

- `GET /api/qa?category=&q=&limit=50` — approved items only (seeds included), newest first
- `POST /api/qa` — `{ category, nickname?, question, lang, website?(honeypot) }` → stored as `pending`;
  validates length 8–500, rejects phone / e-mail / passport / ARC-number patterns, IP-hash rate limit
- `GET | PATCH | DELETE /api/admin/qa` — requires `Authorization: Bearer <ADMIN_TOKEN>`
  (Cloudflare Pages production secret `ADMIN_TOKEN`); never linked from the public UI

## Database

- D1 database `koreapal-qa`, bound to the Pages project as `DB`
- `migrations/0001_qa.sql` — tables `qa_items` (+ `qa_rate_limit`) and the 24 seed rows

## Run locally

```bash
python3 -m http.server 8099
# http://localhost:8099/   (no /api/qa locally → Q&A falls back to the built-in seeds)
```

## Files

- `index.html`, `styles.css`, `app.js`
- `data/i18n.js`, `data/cards.js`, `data/cards.json`, `data/qa-seed.js`, `data/genui.js` (45-item matrix × 4 languages, UI strings, 72h plan templates, short visa labels `vs.*` + `v.h1`), `data/v7.js` (e-Arrival fields/mistakes/checklist, Paper Decoder 4 forms, v7 search entries — all 4 languages)
- `functions/api/qa.js`, `functions/api/admin/qa.js` (Pages Functions)
- `migrations/0001_qa.sql`
- `manifest.webmanifest`, `sw.js` (network-first service worker, offline fallback, cache `koreapal-v7.3.0`)
- `icons/`, `fonts/` (Inter / Inter Tight, self-hosted)
- `og-koreapal-1200x630.png` — Open Graph share thumbnail

Static site + Pages Functions, no build step. Hosted on Cloudflare Pages (auto-deploy on `main`).
Cloudflare Web Analytics is injected by Cloudflare Pages at the edge; no beacon code lives in this repo.
