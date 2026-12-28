/* KoreaPal v8.2.2 — v6 core + e-Arrival Card 3-minute pack,
   Paper Decoder (4 forms, 6 blocks each) and Deadline Radar (4 local dates). No build step.
   v8.1.1: removed document.startViewTransition from genuiPaint() — on Android Chrome Custom Tab /
   foldables the View Transition snapshot lifted #homeWorks/#sgResults above #sheetRoot and made the
   open My Status sheet flash and vanish on every chip tap. My Status now repaints in place.
   v8.2.0: solution-first My Status — the three dead number boxes became one "지금 딱 1개만" card
   (solModel / solCardHtml / solLinksHtml) with a real simulated unlock count, 3 deep links, a
   solution line at the top of the Full plan sheet, and people wording in 5 languages.
   v8.2.1: phone-number + roaming-esim show HelloUSIM (KakaoTalk chat / website) buttons first and
   render each item's 5-language transparency note (it.note) under the buttons — on the card and in
   the detail sheet. No phone number is shown anywhere.
   v8.2.2: SOS medical links → E-Gen emergency room map (Korean), Medical Korea English, NHIS Guidance for
   foreigners; the matching action-card / guide-card links live in data/genui.js + data/cards.json. */
(function () {
  'use strict';

  var I18N = window.KP_I18N, D = window.KP_DATA, C = window.KP_CARDS;
  var QASEED = window.KP_QA_SEED || { items: [], verified: '' };
  var V7 = window.KP_V7 || { ea: { fields: [], mistakes: [], checkKeys: [], checks: [], url: '' }, forms: [], search: [] };
  var LANGS = ['en', 'zh', 'vi', 'ko', 'th'];
  var STORE = 'kp3.v1';            /* same key as v5 → existing D-days / addresses / memos / checks survive */
  var REPORTS_KEY = 'kp_reports_v6';
  /* D1 wiring on deploy: set REPORT_API_ENDPOINT to '/api/reports' (Pages Function + D1 table).
     v6.0.0 keeps it '' → reports stay on this device and NO network POST is ever sent. */
  var REPORT_API_ENDPOINT = '';
  /* th-TH-u-ca-gregory forces the Gregorian year (2026/2027); plain 'th-TH' would print Buddhist 2570 */
  var LOCALE = { en: 'en-US', zh: 'zh-CN', vi: 'vi-VN', ko: 'ko-KR', th: 'th-TH-u-ca-gregory' };
  var LANGCODE = { en: 'EN', zh: '中文', vi: 'VI', ko: '한국어', th: 'ไทย' };
  var TABS = ['home', 'tools', 'guides', 'pocket', 'sos'];

  /* ---------------- PWA add to Home Screen (v7.2) ---------------- */
  var PWA = { deferred: null, installed: false, standalone: false };
  function pwaStandalone() {
    try { if (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) return true; } catch (e) {}
    return navigator.standalone === true;
  }
  function pwaUA() { return String(navigator.userAgent || ''); }
  function pwaInApp() {
    return /KAKAOTALK|MicroMessenger|WeChat|Line\/|Instagram|FBAN|FBAV|FB_IAB|FBIOS|Twitter|TikTok|BytedanceWebview|musical_ly|Snapchat|NAVER\(inapp/i.test(pwaUA());
  }
  function pwaIOS() {
    var ua = pwaUA();
    if (/iPhone|iPad|iPod/i.test(ua)) return true;
    return /Macintosh/i.test(ua) && (navigator.maxTouchPoints || 0) > 1; /* iPadOS 13+ reports as Mac */
  }
  function pwaHidden() { return PWA.standalone || PWA.installed; }
  PWA.standalone = pwaStandalone();
  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault();
    PWA.deferred = e;
  });
  window.addEventListener('appinstalled', function () {
    PWA.deferred = null; PWA.installed = true;
    if (sheetType === 'pwa') closeSheet();
    if (S.tab === 'pocket') renderPocket();
    toast(t('pwa.toast.installed'));
  });
  try {
    var pwaMQ = window.matchMedia && window.matchMedia('(display-mode: standalone)');
    if (pwaMQ && pwaMQ.addEventListener) pwaMQ.addEventListener('change', function () {
      PWA.standalone = pwaStandalone();
      if (S.tab === 'pocket') renderPocket();
    });
  } catch (e) {}

  /* ---------------- state ---------------- */
  /* My Status — ONE object drives GenUI cards, guides order, Q&A default chip and the checklist.
     visa: d4 (D-2/D-4 student) · e9 (E-9/E-7) · h1 (H-1 working holiday) · tour · other */
  var V6_VISAS = ['d4', 'e9', 'h1', 'tour', 'other'];
  var VISA_GROUP = { d4: 'd2d4', e9: 'e9e7', h1: 'other', tour: 'tour', other: 'other' };
  var V5_CHECK_MAP = { '1': 'arc-book', '2': 'arc-apply', '3': 'nhis', '4': 'bank', '5': 'address', '6': 'tmoney', '7': 'save-numbers', '8': 'part-time-permit' };
  function deriveMode(visa) { return visa === 'tour' ? 'visit' : 'living'; }
  function defaultStatus() { return { visa: 'd4', day: 0, phone: 0, arc: 0, bank: 0, modeOverride: null }; }
  function sanitizeStatus(st) {
    var d = defaultStatus();
    if (!st || typeof st !== 'object') st = {};
    d.visa = V6_VISAS.indexOf(st.visa) >= 0 ? st.visa : 'd4';
    d.day = (st.day === 1 || st.day === 2 || st.day === 3) ? st.day : 0;
    d.phone = st.phone ? 1 : 0; d.arc = st.arc ? 1 : 0; d.bank = st.bank ? 1 : 0;
    d.modeOverride = (st.modeOverride === 'living' || st.modeOverride === 'visit') ? st.modeOverride : null;
    return d;
  }
  function migrateChecks(ch) {
    var out = {};
    if (!ch || typeof ch !== 'object') return out;
    for (var k in ch) {
      if (!Object.prototype.hasOwnProperty.call(ch, k) || !ch[k]) continue;
      if (V5_CHECK_MAP[k]) out[V5_CHECK_MAP[k]] = true;      /* v5 numeric checklist 1..8 → v6 ids */
      else if (!/^[0-9]+$/.test(k)) out[k] = true;
    }
    return out;
  }
  function detectLang() {
    var n = (navigator.language || 'en').toLowerCase();
    if (n.indexOf('ko') === 0) return 'ko';
    if (n.indexOf('zh') === 0) return 'zh';
    if (n.indexOf('vi') === 0) return 'vi';
    if (n.indexOf('th') === 0) return 'th';
    return 'en';
  }
  function defaultV7() {
    return {
      eaDate: '', eaExempt: null, eaChecks: {}, pdChecks: {},
      radar: { arcExpiry: '', moveIn: '', travel: '', addressDone: false, nhisDone: '' }
    };
  }
  function isISO(iso) { return /^\d{4}-\d{2}-\d{2}$/.test(String(iso || '')); }
  function mergeV7(o) {
    var d = defaultV7();
    if (!o || typeof o !== 'object') return d;
    d.eaDate = isISO(o.eaDate) ? o.eaDate : '';
    d.eaExempt = (o.eaExempt === 'arc' || o.eaExempt === 'keta' || o.eaExempt === 'crew' || o.eaExempt === 'none') ? o.eaExempt : null;
    d.eaChecks = (o.eaChecks && typeof o.eaChecks === 'object') ? o.eaChecks : {};
    d.pdChecks = (o.pdChecks && typeof o.pdChecks === 'object') ? o.pdChecks : {};
    var r = (o.radar && typeof o.radar === 'object') ? o.radar : {};
    d.radar.arcExpiry = isISO(r.arcExpiry) ? r.arcExpiry : '';
    d.radar.moveIn = isISO(r.moveIn) ? r.moveIn : '';
    d.radar.travel = isISO(r.travel) ? r.travel : '';
    d.radar.addressDone = !!r.addressDone;
    d.radar.nhisDone = typeof r.nhisDone === 'string' ? r.nhisDone : '';
    return d;
  }
  function v7State() { if (!S.v7) S.v7 = defaultV7(); return S.v7; }
  function defaults() {
    return {
      lang: detectLang(), mode: 'living', tab: 'home', guideCat: 'first', guideCatUser: false, guideQuery: '',
      status: defaultStatus(),
      ddays: [{ id: 'seed-arc', k: 'seed.arc', noteK: 'seed.arcNote', date: '2027-01-05' }],
      addresses: { home: null, work: null }, memos: [], checks: {}, custom: null, fxCache: null,
      v7: defaultV7()
    };
  }
  function load() {
    try {
      var raw = localStorage.getItem(STORE);
      if (raw) {
        var o = JSON.parse(raw), d = defaults();
        for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) d[k] = o[k];
        /* v5 → v6 migration: old S.g {v,d,p,a,b} + old S.mode become ONE S.status */
        if (o.status && typeof o.status === 'object') {
          d.status = sanitizeStatus(o.status);
          /* in v6 S.mode is only a legacy mirror of S.status — never read it back as an override */
        } else {
          var st = defaultStatus();
          if (o.g && typeof o.g === 'object') {
            st.visa = V6_VISAS.indexOf(o.g.v) >= 0 ? o.g.v : 'd4';
            st.day = (o.g.d === 1 || o.g.d === 2 || o.g.d === 3) ? o.g.d : 0;
            st.phone = o.g.p ? 1 : 0; st.arc = o.g.a ? 1 : 0; st.bank = o.g.b ? 1 : 0;
            if (o.mode && (o.mode === 'living' || o.mode === 'visit') && o.mode !== deriveMode(st.visa)) st.modeOverride = o.mode;
          } else if (o.mode === 'visit') {
            st.visa = 'tour';
          }
          d.status = st;
        }
        d.checks = migrateChecks(o.checks);
        d.v7 = mergeV7(o.v7);
        d.guideCatUser = !!o.guideCatUser;
        return d;
      }
    } catch (e) {}
    return defaults();
  }
  var S = load();
  function statusMode() {
    var st = S.status || defaultStatus();
    return (st.modeOverride === 'living' || st.modeOverride === 'visit') ? st.modeOverride : deriveMode(st.visa);
  }
  /* v8.1 — ONE visa the whole app agrees on (cards, checklist, Q&A, guides, e-Arrival, radar).
     "Visit" mode makes any visa behave as tourist; a tourist visa + "Living" override behaves as long-stay (other). */
  function effectiveVisa() {
    var st = S.status || defaultStatus();
    if (statusMode() === 'visit') return 'tour';
    if (st.visa === 'tour') return 'other';
    return st.visa;
  }
  function statusSync() {
    if (!S.status) S.status = defaultStatus();
    S.mode = statusMode();                         /* legacy mirror (v5 code / rollback) */
    S.g = { v: S.status.visa, d: S.status.day, p: S.status.phone, a: S.status.arc, b: S.status.bank };
  }
  statusSync();
  function save() { statusSync(); try { localStorage.setItem(STORE, JSON.stringify(S)); } catch (e) {} }

  /* ---------------- helpers ---------------- */
  function el(id) { return document.getElementById(id); }
  function t(key, vars) {
    var dict = I18N[S.lang] || I18N.en;
    var s = dict[key];
    if (s == null) s = I18N.en[key];
    if (s == null) s = key;
    if (vars) for (var k in vars) s = s.split('{' + k + '}').join(vars[k]);
    return s;
  }
  function esc(v) {
    return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c];
    });
  }
  function L(obj) { return obj ? (obj[S.lang] || obj.en || obj.ko || '') : ''; }
  function exText(v) { return (v && typeof v === 'object') ? L(v) : v; }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function ymd(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function todayStart() { var n = new Date(); return new Date(n.getFullYear(), n.getMonth(), n.getDate()); }
  function parseISO(iso) { var p = String(iso).split('-'); return new Date(+p[0], +p[1] - 1, +p[2]); }
  function addDays(d, n) { var c = new Date(d.getFullYear(), d.getMonth(), d.getDate()); c.setDate(c.getDate() + n); return c; }
  function daysTo(iso) { return Math.round((parseISO(iso) - todayStart()) / 86400000); }
  function dday(iso) { var n = daysTo(iso); return n === 0 ? 'D-day' : (n > 0 ? 'D-' + n : 'D+' + (-n)); }
  function ddayCls(iso) { var n = daysTo(iso); return n < 0 ? ' overdue' : (n <= 3 ? ' warn' : ''); }
  function fmtDate(iso) {
    try { return new Intl.DateTimeFormat(LOCALE[S.lang], { year: 'numeric', month: 'short', day: 'numeric' }).format(parseISO(iso)); }
    catch (e) { return iso; }
  }
  function fmtDateLong(iso) {
    try { return new Intl.DateTimeFormat(LOCALE[S.lang], { year: 'numeric', month: 'short', day: 'numeric', weekday: 'short' }).format(parseISO(iso)); }
    catch (e) { return iso; }
  }
  function fmtWeekday(iso) {
    try { return new Intl.DateTimeFormat(LOCALE[S.lang], { weekday: 'short' }).format(parseISO(iso)); }
    catch (e) { return ''; }
  }
  function fmtMonthDay(d) {
    try {
      var ml = (S.lang === 'ko' || S.lang === 'zh') ? 'long' : 'short';
      return new Intl.DateTimeFormat(LOCALE[S.lang], { month: ml, day: 'numeric', weekday: 'short' }).format(d);
    } catch (e) { return ''; }
  }
  function fmtTime(unix) {
    try { return new Intl.DateTimeFormat(LOCALE[S.lang], { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }).format(new Date(unix * 1000)); }
    catch (e) { return ''; }
  }
  function fmtNum(n, digits) {
    try {
      return new Intl.NumberFormat(LOCALE[S.lang], { minimumFractionDigits: digits || 0, maximumFractionDigits: digits || 0 }).format(n);
    } catch (e) { return String(Math.round(n)); }
  }

  /* ---------------- svg icon system (custom duotone, 1.8px, no OS emoji) ---------------- */
var ICONS = {
  home: '<path d="M3.5 10.7L12 3.9l8.5 6.8V20a1 1 0 0 1-1 1h-4.7v-6H9.2v6H4.5a1 1 0 0 1-1-1z"/><path class="ic-fill" d="M9.2 21v-6h5.6v6z"/>',
  grid: '<rect x="3.5" y="3.5" width="7" height="7" rx="2.2"/><rect x="13.5" y="3.5" width="7" height="7" rx="2.2"/><rect x="3.5" y="13.5" width="7" height="7" rx="2.2"/><rect x="13.5" y="13.5" width="7" height="7" rx="2.2"/>',
  book: '<path d="M4 5.2c2.8-.8 5.4-.5 8 1 2.6-1.5 5.2-1.8 8-1v13c-2.8-.8-5.4-.5-8 1-2.6-1.5-5.2-1.8-8-1z"/><path d="M12 6.2v13"/>',
  wallet: '<path d="M3.6 8.2a2 2 0 0 1 2-2h12.8a2 2 0 0 1 2 2v9.6a2 2 0 0 1-2 2H5.6a2 2 0 0 1-2-2z" class="ic-fill"/><path d="M3.6 8.2a2 2 0 0 1 2-2h12.8a2 2 0 0 1 2 2v9.6a2 2 0 0 1-2 2H5.6a2 2 0 0 1-2-2z"/><path d="M3.6 8.2V7a2 2 0 0 1 2-2h9.2"/><path d="M15.2 12.6h5.2v3.2h-5.2a1.6 1.6 0 0 1 0-3.2z"/>',
  pin: '<path d="M12 21s6.5-5.5 6.5-10.5a6.5 6.5 0 1 0-13 0C5.5 15.5 12 21 12 21z"/><circle cx="12" cy="10.4" r="2.3"/>',
  house: '<path d="M3.5 10.7L12 3.9l8.5 6.8V20a1 1 0 0 1-1 1h-4.7v-6H9.2v6H4.5a1 1 0 0 1-1-1z" class="ic-fill"/><path d="M3.5 10.7L12 3.9l8.5 6.8V20a1 1 0 0 1-1 1h-4.7v-6H9.2v6H4.5a1 1 0 0 1-1-1z"/>',
  school: '<path d="M3.5 20.5h17M5.5 20.5V10l6.5-4.5 6.5 4.5v10.5" class="ic-fill"/><path d="M5.5 20.5V10l6.5-4.5 6.5 4.5v10.5"/><path d="M9.5 20.5v-5h5v5M9.5 11h5M12 8.5V6h3l1 2"/>',
  drawer: '<rect x="4" y="5" width="16" height="14" rx="2.8"/><path d="M4 10h16M10 14h4"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  calendar: '<rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M3.5 9.5h17M8 3v4M16 3v4"/><path class="ic-fill" d="M3.5 9.5h17v8a3 3 0 0 1-3 3h-11a3 3 0 0 1-3-3z"/>',
  clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
  holiday: '<path d="M6 21V4"/><path d="M6 5.2c3.2-1.6 5.6 1.4 9 0 1.7-.7 3 0 3 0v7.2s-1.3.7-3 0c-3.4 1.4-5.8-1.6-9 0"/><path d="M16 16.6l.7 1.5 1.6.2-1.2 1.1.3 1.6-1.4-.8-1.4.8.3-1.6-1.2-1.1 1.6-.2z"/>',
  lock: '<rect x="4.5" y="10.5" width="15" height="10" rx="3"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/><circle cx="12" cy="15.5" r="1.2" fill="currentColor" stroke="none"/>',
  globe: '<circle cx="12" cy="12" r="8.8"/><path d="M3.5 12h17M12 3.2c2.5 2.6 3.8 5.6 3.8 8.8s-1.3 6.2-3.8 8.8c-2.5-2.6-3.8-5.6-3.8-8.8S9.5 5.8 12 3.2z"/>',
  phone: '<path d="M5.2 4.6h3l1.4 3.6-1.9 1.2a12.8 12.8 0 0 0 5.9 5.9l1.2-1.9 3.6 1.4v3a1.9 1.9 0 0 1-2.1 1.9A15.6 15.6 0 0 1 3.3 6.7a1.9 1.9 0 0 1 1.9-2.1z" class="ic-fill"/><path d="M5.2 4.6h3l1.4 3.6-1.9 1.2a12.8 12.8 0 0 0 5.9 5.9l1.2-1.9 3.6 1.4v3a1.9 1.9 0 0 1-2.1 1.9A15.6 15.6 0 0 1 3.3 6.7a1.9 1.9 0 0 1 1.9-2.1z"/>',
  phoneAdd: '<rect x="6" y="2.8" width="12" height="18.4" rx="3"/><path d="M6 16.8h12"/><path d="M12 8v5M9.5 10.5h5"/>',

  mapPin: '<path d="M12 21s6.5-5.5 6.5-10.5a6.5 6.5 0 1 0-13 0C5.5 15.5 12 21 12 21z"/><circle cx="12" cy="10.4" r="2.3"/>',
  alertCircle: '<circle cx="12" cy="12" r="8.8"/><path d="M12 7.5v5.2"/><circle cx="12" cy="16.2" r="1" fill="currentColor" stroke="none"/>',
  alert: '<path d="M12 3.5L2.8 19.8a.9.9 0 0 0 .8 1.4h16.8a.9.9 0 0 0 .8-1.4z" class="ic-fill"/><path d="M12 3.5L2.8 19.8a.9.9 0 0 0 .8 1.4h16.8a.9.9 0 0 0 .8-1.4z"/><path d="M12 9.3v4.8"/><circle cx="12" cy="17.3" r="1" fill="currentColor" stroke="none"/>',
  search: '<circle cx="10.8" cy="10.8" r="6.8"/><path d="M20 20l-3.6-3.6"/>',
  chev: '<path d="M9 6l6 6-6 6"/>',
  x: '<path d="M6 6l12 12M18 6L6 18"/>',
  trash: '<path d="M4 7h16M9 7V4.8h6V7M6.5 7l.8 12.2h9.4L17.5 7M10 11v5M14 11v5"/>',
  swap: '<path d="M4.5 8h13.5l-3.2-3.2M19.5 16H6l3.2 3.2"/><path d="M9 12h6" opacity=".45"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  arrowUpRight: '<path d="M7 17L17 7M9 7h8v8"/>',
  sun: '<circle cx="12" cy="12" r="3.6"/><path d="M12 2.8v2.4M12 18.8v2.4M2.8 12h2.4M18.8 12h2.4M5.5 5.5l1.7 1.7M16.8 16.8l1.7 1.7M18.5 5.5l-1.7 1.7M7.2 16.8l-1.7 1.7"/>',
  speaker: '<path d="M4 9.5v5h3.5L12 18V6L7.5 9.5z" class="ic-fill"/><path d="M4 9.5v5h3.5L12 18V6L7.5 9.5zM15.4 9.2a4 4 0 0 1 0 5.6M18 6.6a7.4 7.4 0 0 1 0 10.8"/>',
  pen: '<path d="M4 20l1-4.5L16.5 4a2.1 2.1 0 0 1 3 3L8 18.5z" class="ic-fill"/><path d="M4 20l1-4.5L16.5 4a2.1 2.1 0 0 1 3 3L8 18.5zM14.5 6l3.5 3.5"/>',
  sparkle: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M18.5 16l.6 1.7 1.7.6-1.7.6-.6 1.7-.6-1.7-1.7-.6 1.7-.6z"/>',
  bulb: '<path d="M9 18h6M10 21h4M8.2 14.5a6 6 0 1 1 7.6 0c-.6.5-1 1.2-1 2H9.2c0-.8-.4-1.5-1-2z"/><path class="ic-fill" d="M10 12a2 2 0 0 1 4 0c0 1.5-1 1.7-1 3h-2c0-1.3-1-1.5-1-3z"/>',
  chat: '<path d="M4 6.4A2.4 2.4 0 0 1 6.4 4h11.2A2.4 2.4 0 0 1 20 6.4v7.2a2.4 2.4 0 0 1-2.4 2.4H11l-4.8 3.5V16A2.4 2.4 0 0 1 4 13.6z" class="ic-fill"/><path d="M4 6.4A2.4 2.4 0 0 1 6.4 4h11.2A2.4 2.4 0 0 1 20 6.4v7.2a2.4 2.4 0 0 1-2.4 2.4H11l-4.8 3.5V16A2.4 2.4 0 0 1 4 13.6z"/><circle cx="8.6" cy="10" r=".9" fill="currentColor" stroke="none"/><circle cx="12" cy="10" r=".9" fill="currentColor" stroke="none"/><circle cx="15.4" cy="10" r=".9" fill="currentColor" stroke="none"/>',
  subway: '<rect x="5.5" y="3" width="13" height="15" rx="3.5"/><path d="M5.5 10.5h13M9.5 15h.01M14.5 15h.01M8.5 18L7 21M15.5 18l1.5 3"/><rect class="ic-fill" x="9" y="6.5" width="6" height="3.4" rx="1"/>',
  train: '<rect x="5" y="3.5" width="14" height="14" rx="3"/><path d="M5 9.5h14M8.5 17.5L7 21M15.5 17.5L17 21M9.5 13h5"/><rect class="ic-fill" x="9" y="6.2" width="6" height="2.8" rx="1"/>',
  exchange: '<path d="M4 7.5h13l-3-3M20 16.5H7l3 3"/><circle cx="12" cy="12" r="2.3" class="ic-fill"/><circle cx="12" cy="12" r="2.3"/><path d="M10.7 12h2.6"/>',
  siren: '<path d="M7.5 16.5V12a4.5 4.5 0 0 1 9 0v4.5" class="ic-fill"/><path d="M7.5 16.5V12a4.5 4.5 0 0 1 9 0v4.5"/><rect x="5" y="16.5" width="14" height="3.5" rx="1.5"/><path d="M12 3v2M4.5 5.5L6 7M19.5 5.5L18 7"/>',
  big: '<path d="M4 18L8.3 6.5 12.6 18M5.8 14h5"/><path d="M15 9.5h5M15 13.5h4.2M15 17.5h5"/>',
  pill: '<g transform="rotate(-45 12 12)"><rect class="ic-fill" x="3.2" y="8.5" width="17.6" height="7" rx="3.5"/><rect x="3.2" y="8.5" width="17.6" height="7" rx="3.5"/><path d="M12 8.5v7"/></g>',
  ruler: '<rect x="2.8" y="8.2" width="18.4" height="7.6" rx="2"/><path d="M7 8.2v3M10.5 8.2v4M14 8.2v3M17.5 8.2v4"/>',
  receipt: '<path d="M6 3.5h12v17l-2-1.3-2 1.3-2-1.3-2 1.3-2-1.3-2 1.3z"/><path d="M9 8h6M9 12h6M9 16h3.5"/>',
  hospital: '<rect x="4" y="6" width="16" height="15" rx="2.8"/><path d="M12 9v6M9 12h6M8.5 21v-3h7v3"/>',
  taxi: '<path d="M4.5 16.5v-3.2l1.7-4A2 2 0 0 1 8 8h8a2 2 0 0 1 1.8 1.3l1.7 4v3.2"/><rect x="3" y="16" width="18" height="3.5" rx="1.5"/><path d="M10 8V5.8h4V8M7 19.5V21M17 19.5V21M7.5 12.5h9"/><circle cx="7.5" cy="17.8" r=".8" fill="currentColor" stroke="none"/><circle cx="16.5" cy="17.8" r=".8" fill="currentColor" stroke="none"/>',
  dining: '<path d="M7 3.5v6a2.5 2.5 0 0 0 5 0v-6M9.5 3.5V21M16.5 3.5c-1.6 1.5-2.2 3.5-2.2 5.5 0 1.4.7 2.4 2.2 2.5V21"/>',
  plane: '<g transform="rotate(42 12 12)"><path d="M12 2.5c.9 0 1.6.8 1.6 1.8V9l6.9 4.2v1.8L13.6 13v4.6l2 1.6v1.5L12 19.6l-3.6 1.1v-1.5l2-1.6V13L3.5 15v-1.8L10.4 9V4.3c0-1 .7-1.8 1.6-1.8z" class="ic-fill"/><path d="M12 2.5c.9 0 1.6.8 1.6 1.8V9l6.9 4.2v1.8L13.6 13v4.6l2 1.6v1.5L12 19.6l-3.6 1.1v-1.5l2-1.6V13L3.5 15v-1.8L10.4 9V4.3c0-1 .7-1.8 1.6-1.8z"/></g>',
  planeLanding: '<path d="M3 20.2h18M4.2 14.6l4.6-1 2.7-5.6 2.4-.4 1 5 4.7 1.4c.9.3.9 1.4 0 1.7l-4 1.2-2.5 1.7-4.4-2.2z"/><path d="M5 9.5l2.2-1.8"/>',
  briefcase: '<rect x="3.5" y="7.5" width="17" height="12" rx="2.8"/><path d="M9 7.5V6a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v1.5M3.5 12.5h17M10.5 12.5v2.5h3v-2.5"/>',
  stethoscope: '<path d="M6 3.5v5a4 4 0 0 0 8 0v-5M10 12.5v2a5 5 0 0 0 10 0V12"/><circle cx="20" cy="9.5" r="2.1"/><path d="M6 6h2M12 6h2"/>',
  passport: '<rect x="5" y="3" width="14" height="18" rx="2.8"/><circle cx="12" cy="10.2" r="2.9"/><path d="M9 16.7h6M12 7.3v5.8M9.2 10.2h5.6"/>',
  ticket: '<path d="M4 7.5A2.5 2.5 0 0 1 6.5 5h11A2.5 2.5 0 0 1 20 7.5v1.6a2.9 2.9 0 0 0 0 5.8v1.6a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 16.5v-1.6a2.9 2.9 0 0 0 0-5.8z"/><path d="M9 5v14" stroke-dasharray="2 2.4"/><path d="M12 10h5M12 14h3"/>',
  map: '<path d="M3.5 6.5l5.5-2 6 2 5.5-2v13l-5.5 2-6-2-5.5 2z"/><path d="M9 4.5v13M15 6.5v13"/>',
  scooter: '<circle cx="5.5" cy="17.5" r="2.5"/><circle cx="18.5" cy="17.5" r="2.5"/><path d="M8 17.5h5.5l2-7h2.5M13.5 10.5l3 7M11 10.5h3M5.5 15l2.5-4h4"/>',
  bag: '<path d="M5 8h14l-1.2 12.5H6.2z"/><path d="M9 8V6a3 3 0 0 1 6 0v2M8.5 12h7"/>',
  bowl: '<path d="M3.5 11.5h17a8.5 8.5 0 0 1-17 0z" class="ic-fill"/><path d="M3.5 11.5h17a8.5 8.5 0 0 1-17 0zM8 7.5c0-1.5 1-2 1-3.5M12 7.5c0-1.5 1-2 1-3.5M16 7.5c0-1.5 1-2 1-3.5"/>',
  headset: '<path d="M4.5 14v-2a7.5 7.5 0 0 1 15 0v2"/><rect x="3" y="12.5" width="3.6" height="6.2" rx="1.6"/><rect x="17.4" y="12.5" width="3.6" height="6.2" rx="1.6"/><path d="M19.2 18.7a3 3 0 0 1-3 2.8h-3"/>',
  building: '<path d="M4 21h16M6 21V9l6-4 6 4v12"/><path d="M9.5 11h1.2M13.3 11h1.2M9.5 14.5h1.2M13.3 14.5h1.2M10.5 21v-3h3v3"/>',
  send: '<path d="M21 3.5L10.5 14M21 3.5l-6.5 17-4-7.5-7.5-4z"/>',
  bank: '<path d="M3.5 9L12 4l8.5 5M5 10v7M9.5 10v7M14.5 10v7M19 10v7M3.5 20h17M4.5 17.5h15"/>',
  coins: '<ellipse cx="12" cy="7" rx="6.5" ry="2.8"/><path d="M5.5 7v4c0 1.5 2.9 2.8 6.5 2.8s6.5-1.3 6.5-2.8V7M5.5 11v4c0 1.5 2.9 2.8 6.5 2.8s6.5-1.3 6.5-2.8v-4"/>',
  card: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M3 9.5h18M7 14.5h4"/>',
  translate: '<path d="M4 5.5h8M8 3.5v2c0 3.5-2 6-4.5 7.5M5.5 8.5c1.3 2.5 3.3 4.2 5.5 5"/><path d="M13 19.5l3.5-8.5 3.5 8.5M14.3 16.5h4.4"/>',
  heart: '<path d="M12 20.2s-7.6-4.7-7.6-10.2A4.4 4.4 0 0 1 12 7.2a4.4 4.4 0 0 1 7.6 2.8c0 5.5-7.6 10.2-7.6 10.2z"/>',
  graduation: '<path d="M2.5 9L12 4.5 21.5 9 12 13.5z" class="ic-fill"/><path d="M2.5 9L12 4.5 21.5 9 12 13.5zM6.5 11v4.5c2 2 9 2 11 0V11M21 9.5V15"/>',
  clipboard: '<rect x="5" y="4.5" width="14" height="16" rx="2.8"/><path d="M9 4.5V3h6v1.5M8.5 10h7M8.5 14h5"/>',
  idCard: '<rect x="3" y="5" width="18" height="14" rx="3"/><circle cx="8.5" cy="11" r="2"/><path d="M5.8 16c.5-1.2 1.5-1.8 2.7-1.8s2.2.6 2.7 1.8M13.5 10h4.5M13.5 14h3"/>',
  chili: '<path d="M14.5 6.5c2 .5 4 2.5 4 6 0 4-3.5 7-7.5 7-2.8 0-5-1.2-6-3 2.5.3 4-1 5-3 1.2-2.4 2.5-5.8 4.5-7z" class="ic-fill"/><path d="M14.5 6.5c2 .5 4 2.5 4 6 0 4-3.5 7-7.5 7-2.8 0-5-1.2-6-3 2.5.3 4-1 5-3 1.2-2.4 2.5-5.8 4.5-7zM14.5 6.5c.3-1.7 1.4-2.8 3-3"/>',
  peanut: '<g transform="rotate(-28 12 12)"><ellipse cx="9" cy="8" rx="3.3" ry="4.4"/><ellipse cx="15" cy="16" rx="3.3" ry="4.4"/><path d="M11 10.5l2 3"/></g>',
  leaf: '<path d="M5 19c0-8 5-13 14-14 0 9-4.5 14-11 14-1.5 0-3-.5-3 0z" class="ic-fill"/><path d="M5 19c0-8 5-13 14-14 0 9-4.5 14-11 14-1.5 0-3-.5-3 0zM5 19c3-5 7-8 11-10"/>',
  moon: '<path d="M19.5 15.5A8 8 0 0 1 8.5 4.5a8 8 0 1 0 11 11z"/><path d="M17 4.5l.5 1.3 1.3.5-1.3.5-.5 1.3-.5-1.3-1.3-.5 1.3-.5z"/>',
  virus: '<circle cx="12" cy="12" r="4.5"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1"/><circle cx="10.5" cy="11" r=".7" fill="currentColor" stroke="none"/><circle cx="13.6" cy="12.5" r=".7" fill="currentColor" stroke="none"/>',
  headache: '<circle cx="12" cy="12" r="8.2" class="ic-fill"/><circle cx="12" cy="12" r="8.2"/><path d="M13.6 5.6L8.8 12.2h4L11 18.4l5.2-7h-4.1z"/>',
  thermometer: '<path d="M10 14.5V6a2 2 0 1 1 4 0v8.5a4 4 0 1 1-4 0z"/><path d="M12 11v5.5"/>',
  stomach: '<path d="M9 4v5c0 2-1 3-1 5 0 3 2.5 5 5.5 5s5-2 5-5c0-2-1.5-3.5-3.5-3.5-1.5 0-2.5.8-3 2"/>',
  bubble: '<circle cx="12" cy="11" r="4.5" class="ic-fill"/><circle cx="12" cy="11" r="4.5"/><path d="M5.5 18.5c1.3 2 3.7 3 6.5 3s5.2-1 6.5-3M9 4.5c0-1 .8-1.5.8-2.5M14 4.5c0-1 .8-1.5.8-2.5"/>',
  car: '<path d="M4.5 16.5v-3.2l1.7-4A2 2 0 0 1 8 8h8a2 2 0 0 1 1.8 1.3l1.7 4v3.2"/><rect x="3" y="16" width="18" height="3.5" rx="1.5"/><path d="M7 19.5V21M17 19.5V21M7.5 12.5h9"/><circle cx="7.5" cy="17.8" r=".8" fill="currentColor" stroke="none"/><circle cx="16.5" cy="17.8" r=".8" fill="currentColor" stroke="none"/>',
  drop: '<path d="M12 3.5c3 4 6 6.7 6 10.5a6 6 0 0 1-12 0c0-3.8 3-6.5 6-10.5z" class="ic-fill"/><path d="M12 3.5c3 4 6 6.7 6 10.5a6 6 0 0 1-12 0c0-3.8 3-6.5 6-10.5zM9.5 14a2.5 2.5 0 0 0 2.5 2.5"/>',
  police: '<path d="M12 3.5l7.5 2.8v5.5c0 4.4-3 7.7-7.5 9.2-4.5-1.5-7.5-4.8-7.5-9.2V6.3z" class="ic-fill"/><path d="M12 3.5l7.5 2.8v5.5c0 4.4-3 7.7-7.5 9.2-4.5-1.5-7.5-4.8-7.5-9.2V6.3zM9 12l2 2 4-4"/>',
  flame: '<path d="M12 21c3.6 0 6.2-2.5 6.2-6 0-2.5-1.6-4.8-3.6-6.2.2 1.7-.5 3-1.5 3.7C13.6 9 11.6 6 10.2 3.5c0 3.5-1.5 5.5-3 7.5-1 1.3-1.5 2.6-1.5 4 0 3.5 2.6 6 6.3 6z" class="ic-fill"/><path d="M12 21c3.6 0 6.2-2.5 6.2-6 0-2.5-1.6-4.8-3.6-6.2.2 1.7-.5 3-1.5 3.7C13.6 9 11.6 6 10.2 3.5c0 3.5-1.5 5.5-3 7.5-1 1.3-1.5 2.6-1.5 4 0 3.5 2.6 6 6.3 6zM10.5 18.5c0-1.5 1-2.5 2-3.5"/>',
  ambulance: '<path d="M3 7h11v9H3zM14 10h4l3 3v3h-7z" class="ic-fill"/><path d="M3 7h11v9H3zM14 10h4l3 3v3h-7zM8 9v4M6 11h4"/><circle cx="7" cy="18" r="2"/><circle cx="17.5" cy="18" r="2"/>',
  expand: '<path d="M14 4h6v6M20 4l-7 7M10 20H4v-6M4 20l7-7"/>',
  share: '<circle cx="18" cy="5.5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="18.5" r="2.5"/><path d="M8.2 10.8l7.6-4M8.2 13.2l7.6 4"/>',
  reset: '<path d="M4.5 12a7.5 7.5 0 1 0 2.4-5.5M4.5 4.5v4h4"/>',
  store: '<path d="M4 9.6L5.3 5h13.4L20 9.6"/><path d="M5 10v10a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V10"/><path d="M9.5 21v-6h5v6"/>',
  wifi: '<path d="M3.5 9.2a12.5 12.5 0 0 1 17 0M6.6 12.6a8 8 0 0 1 10.8 0M9.6 16a3.6 3.6 0 0 1 4.8 0"/><circle cx="12" cy="19.2" r="1" fill="currentColor" stroke="none"/>',
  scissors: '<circle cx="6" cy="18.5" r="2.6"/><circle cx="18" cy="18.5" r="2.6"/><path d="M8 16.6L18.2 4M16 16.6L5.8 4"/>',
};

var TONES = {
  plane: 'sky', planeLanding: 'sky', train: 'sky', subway: 'sky', map: 'green', pin: 'green', mapPin: 'green',
  taxi: 'amber', car: 'amber', scooter: 'amber', bag: 'amber', dining: 'rose', bowl: 'rose', chili: 'rose',
  peanut: 'amber', leaf: 'green', moon: 'violet', hospital: 'rose', ambulance: 'rose', stethoscope: 'teal',
  pill: 'rose', virus: 'blue', headache: 'violet', thermometer: 'rose', stomach: 'amber', bubble: 'teal', drop: 'sky',
  exchange: 'teal', send: 'teal', bank: 'green', coins: 'amber', card: 'violet', receipt: 'slate', briefcase: 'violet',
  building: 'slate', graduation: 'violet', clipboard: 'amber', passport: 'blue', idCard: 'blue', ticket: 'amber',
  headset: 'sky', translate: 'teal', heart: 'rose', chat: 'teal', siren: 'rose', police: 'rose', flame: 'rose',
  calendar: 'blue', clock: 'amber', holiday: 'rose', lock: 'teal', school: 'amber', house: 'teal', home: 'teal',
  drawer: 'violet', wallet: 'teal', big: 'amber', ruler: 'green', hospital2: 'rose',
  expand: 'slate', share: 'teal', reset: 'slate', store: 'green', wifi: 'sky', scissors: 'violet', phoneAdd: 'teal'
};

function toneOf(name) { return TONES[name] || 'teal'; }

function iconSvg(name, size) {
  var body = ICONS[name] || ICONS.sparkle;
  var sz = size || 24;
  return '<svg class="kp-ic" viewBox="0 0 24 24" width="' + sz + '" height="' + sz + '" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + body + '</svg>';
}

function iconDisc(name, tone, size, extra) {
  var sz = size || 48;
  var rad = Math.round(sz * 0.34);
  var ico = Math.round(sz * 0.56);
  return '<span class="ic-disc tone-' + (tone || toneOf(name)) + (extra ? ' ' + extra : '') + '" style="width:' + sz + 'px;height:' + sz + 'px;border-radius:' + rad + 'px" aria-hidden="true">' + iconSvg(name, ico) + '</span>';
}

var chev = iconSvg('chev', 17);
var xsvg = iconSvg('x', 16);
var searchSvg = iconSvg('search', 18);
var searchSvgSm = iconSvg('search', 18);
var swapSvg = iconSvg('swap', 18);
var trashSvg = iconSvg('trash', 17);
var checkSvg = '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
var arrowSvg = iconSvg('arrowUpRight', 14);

function subwaySvg() {
  var s = '<svg viewBox="0 0 360 112" aria-hidden="true" focusable="false">';
  var lines = [
    { d: 'M10 82 L92 82 L150 54 L238 54 L350 32', c: '#0C8A7E' },
    { d: 'M22 30 L104 30 L150 54 L206 84 L350 84', c: '#3B74E8' },
    { d: 'M68 104 L150 54 L264 14 L330 14', c: '#F29A2E' }
  ];
  lines.forEach(function (l) {
    s += '<path d="' + l.d + '" fill="none" stroke="' + l.c + '" stroke-opacity=".12" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>';
  });
  lines.forEach(function (l) {
    s += '<path d="' + l.d + '" fill="none" stroke="' + l.c + '" stroke-width="5.2" stroke-linecap="round" stroke-linejoin="round"/>';
  });
  var pts = [[30, 82, '#0C8A7E'], [92, 82, '#0C8A7E'], [238, 54, '#0C8A7E'], [300, 40, '#0C8A7E'], [350, 32, '#0C8A7E'],
    [22, 30, '#3B74E8'], [104, 30, '#3B74E8'], [206, 84, '#3B74E8'], [280, 84, '#3B74E8'], [350, 84, '#3B74E8'],
    [68, 104, '#F29A2E'], [110, 75, '#F29A2E'], [264, 14, '#F29A2E'], [330, 14, '#F29A2E']];
  pts.forEach(function (p) {
    s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="4" fill="#fff" stroke="' + p[2] + '" stroke-width="2.6"/>';
  });
  s += '<circle cx="150" cy="54" r="9" fill="#fff" stroke="#0B6E65" stroke-width="3.6"/><circle cx="150" cy="54" r="3.4" fill="#0B6E65"/>';
  s += '</svg>';
  return s;
}

/* ---------------- static text ---------------- */
  function applyStatic() {
    document.documentElement.lang = ({ en: 'en', zh: 'zh-CN', vi: 'vi', ko: 'ko', th: 'th' })[S.lang];
    document.title = 'KoreaPal — ' + t('app.tagline');
    var nodes = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < nodes.length; i++) nodes[i].textContent = t(nodes[i].getAttribute('data-i18n'));
    el('langCode').textContent = LANGCODE[S.lang];
    var mb = document.querySelectorAll('#langMenu [data-lang]');
    for (var j = 0; j < mb.length; j++) mb[j].classList.toggle('is-on', mb[j].getAttribute('data-lang') === S.lang);
    paintSide();
  }
  function toggleLangMenu() {
    var m = el('langMenu'); m.hidden = !m.hidden;
    el('langBtn').setAttribute('aria-expanded', m.hidden ? 'false' : 'true');
  }
  function closeLangMenu() { el('langMenu').hidden = true; el('langBtn').setAttribute('aria-expanded', 'false'); }
  function setLang(lang) {
    if (LANGS.indexOf(lang) < 0) return;
    S.lang = lang; save();
    closeLangMenu(); closeSheet(); closeCard();
    applyStatic(); rerender();
    if (G.touched) genuiSyncUrl();
  }

  /* ---------------- tabs ---------------- */
  function switchTab(tab) {
    if (TABS.indexOf(tab) < 0) tab = 'home';
    S.tab = tab; save();
    document.body.setAttribute('data-tab', tab);
    TABS.forEach(function (id) {
      var sec = el('tab-' + id); if (sec) sec.hidden = (id !== tab);
      var btn = document.querySelector('.tabbar [data-tab="' + id + '"]');
      if (btn) {
        if (id === tab) btn.setAttribute('aria-current', 'page'); else btn.removeAttribute('aria-current');
        btn.classList.toggle('is-active', id === tab);
      }
    });
    renderTab(tab);
    paintSide();
    try { history.replaceState(null, '', location.pathname + location.search + '#' + tab); } catch (e) {}
    window.scrollTo(0, 0);
  }
  function renderTab(tab) {
    if (tab === 'home') renderHome();
    else if (tab === 'tools') renderTools();
    else if (tab === 'guides') renderGuides();
    else if (tab === 'pocket') renderPocket();
    else if (tab === 'sos') renderSos();
  }
  function rerender() { renderTab(S.tab); }

  /* ---------------- HOME ---------------- */
function ddTitle(it) { return it.k ? t(it.k) : (it.title || ''); }
function ddNote(it) { return it.noteK ? t(it.noteK) : (it.note || ''); }
function quickBtn(iconName, label, act, badge, tone) {
  var b = badge ? '<span class="q-badge ' + (badge.kind || 'pink') + '">' + esc(badge.text) + '</span>' : '';
  return '<button type="button" class="quick-btn" data-act="' + act + '"><span class="q-ic ic-disc tone-' + (tone || toneOf(iconName)) + '">' + iconSvg(iconName, 28) + b + '</span><span class="q-lb">' + esc(label) + '</span></button>';
}
function noticeRow(n) {
  return '<button type="button" class="news-row" data-act="open-notice" data-id="' + n.id + '">'
    + '<span class="news-top"><span class="badge ' + (n.tag === 'important' ? 'imp' : 'inf') + '">' + esc(t(n.tag === 'important' ? 'badge.important' : 'badge.info')) + '</span><span class="news-date">' + esc(t('common.verified')) + '</span></span>'
    + '<span class="news-title">' + esc(L(n.title)) + '</span>'
    + '<span class="news-src">' + esc(L(D.src[n.srcKey])) + '</span></button>';
}
var homeWorksAll = false;
function renderHome() {
  var s = el('tab-home');
  var h = '';
  /* ---- v8.1 order: My Status → Works right now → e-Arrival (when relevant) → Search → Pocket → Q&A/News → Deadline Radar last ----
     v8.3.1 — PC (≥960px) hero: title + My Status 1-line + big search. On phone the .home-hero/.home-left wrappers are
     display:contents and the CSS `order` rules in styles.css reproduce the exact v8.1 sequence (phone pixels unchanged). ---- */
  h += '<section class="v6-block v6-b1">';
  h += '<div class="home-hero">';
  h += '<div class="home-hero-hd"><h1 class="home-h1">' + esc(t('home.heroTitle')) + '</h1><p class="home-sub">' + esc(t('home.heroSub')) + '</p></div>';
  h += '<button type="button" class="v6-statusbar" id="v6StatusBar" data-act="open-status" aria-label="' + esc(t('v6.status.title') + ' — ' + t('v6.status.tap')) + '">' + statusChipsInner() + '</button>';
  h += '<button type="button" class="v6-searchbar" id="v6HomeSearch" data-act="search-open" aria-label="' + esc(t('v6.search.bar')) + '">' + iconSvg('search', 18)
    + '<span class="' + (G.q ? 'v6-searchbar-q' : 'v6-searchbar-ph') + '">' + esc(G.q || t('v6.search.bar')) + '</span>'
    + (G.q ? '' : '<span class="v6-searchbar-ph-pc" aria-hidden="true">' + esc(t('home.searchPhPc')) + '</span>')
    + (G.q ? '<span class="v6-searchbar-go">' + iconSvg('x', 14) + '</span>' : '') + '</button>';
  h += '</div>';
  h += '<div class="home-left">';
  h += '<div id="homeWorks" class="v6-works">' + homeWorksHtml() + '</div>';
  h += '<div id="v7HomeEa">' + earrivalHomeHtml() + '</div>';
  h += '</div>';
  h += '</section>';
  /* ---- BLOCK 2 + 3: My Pocket wallet + Q&A/News (v8.3.1: wrapped in .home-right for the PC right column; display:contents on phone) ---- */
  h += '<div class="home-right">';
  h += '<section class="v6-block v6-b2">' + walletHtml() + '</section>';
  h += '<section class="v6-block v6-b3" id="homeQaNews">' + homeQaNewsHtml() + '</section>';
  /* ---- BLOCK 4: Deadline Radar — advanced setup, kept at the very bottom (inside .home-right so the PC right column reads Pocket · News · Radar) ---- */
  h += '<section class="v6-block v6-b4"><div id="v7HomeRadar" class="v7-hr">' + radarHomeHtml() + '</div></section>';
  h += '</div>';
  s.innerHTML = h;
}

function statusChipsInner() {
  var st = S.status;
  var h = '<span class="v6-st-top"><span class="v6-st-lbl">' + iconSvg('sparkle', 13) + '<span>' + esc(t('v6.status.label')) + '</span></span>';
  h += '<span class="v6-st-chips">';
  h += '<span class="v6-st-chip is-visa">' + esc(gt('vs.' + st.visa)) + '</span>';
  h += '<span class="v6-st-chip">' + esc(gt('d.' + st.day)) + '</span>';
  if (S.status.modeOverride) h += '<span class="v6-st-chip is-mode">' + esc(t(statusMode() === 'visit' ? 'pocket.visitShort' : 'pocket.livingShort')) + '</span>';
  h += '</span><span class="v6-st-edit">' + iconSvg('chev', 14) + '</span></span>';
  /* v8.1 — the three "what you have" icons get short labels (Phone · ARC · Bank) so they read at first glance */
  var ic = [['phone', st.phone, 'hs.phone'], ['idCard', st.arc, 'hs.arc'], ['bank', st.bank, 'hs.bank']];
  h += '<span class="v6-st-have">';
  for (var i = 0; i < ic.length; i++) {
    h += '<span class="v6-st-ic' + (ic[i][1] ? ' on' : '') + '" aria-label="' + esc(gt(ic[i][2]) + ': ' + gt(ic[i][1] ? 'on' : 'off')) + '">' + iconSvg(ic[i][0], 12) + '<span class="v6-st-iclbl">' + esc(gt(ic[i][2])) + '</span><i class="v6-dot"></i></span>';
  }
  h += '</span>';
  return h;
}
/* v8.3.0 — desktop sidebar (≥960px, CSS-only) shows the same My Status summary at its bottom; hidden on phone */
function paintSide() {
  var b = el('sideStatusBtn'); if (!b) return;
  b.innerHTML = statusChipsInner();
  b.setAttribute('aria-label', t('v6.status.title') + ' — ' + t('v6.status.tap'));
}
function homeWorksHtml() {
  var e = genuiAllEntries('');
  var works = e.works, total = works.length;
  if (!total) return '';
  var show = homeWorksAll ? works : works.slice(0, 2);
  var h = '<div class="v6-works-head"><div class="v6-works-title"><span class="v6-works-dot"></span><h2>' + esc(gt('sec.works')) + '</h2><span class="v6-works-cnt">' + esc(gt('count', { n: total })) + '</span></div>'
    + '<button type="button" class="v6-works-plan" data-act="open-genui"><span>' + esc(t('v6.status.fullPlan')) + '</span>' + chev + '</button></div>';
  h += '<div class="v6-works-list genui-list">' + show.map(function (w) { return genuiCardHtml(w, 'works', true); }).join('') + '</div>';
  if (total > 2) {
    h += '<button type="button" class="v6-works-all" data-act="home-works-toggle" aria-expanded="' + (homeWorksAll ? 'true' : 'false') + '">'
      + '<span>' + esc(homeWorksAll ? t('v6.works.less') : t('v6.search.seeAll', { n: total })) + '</span>' + iconSvg(homeWorksAll ? 'chev' : 'chev', 14) + '</button>';
  }
  return h;
}
function walletCheckPillHtml() {
  var m = chkModel();
  var pct = m.total ? Math.round(m.done / m.total * 100) : 0;
  return '<span class="wc-ic">' + iconSvg('clipboard', 15) + '</span>'
    + '<span class="wc-main"><span class="wc-t">' + esc(t('v6.wallet.check')) + '</span><span class="wc-bar"><i style="width:' + pct + '%"></i></span></span>'
    + '<span class="wc-n">' + m.done + '/' + m.total + '</span><span class="wc-chev">' + chev + '</span>';
}
function walletHtml() {
  var dds = S.ddays.slice().sort(function (a, b) { return a.date < b.date ? -1 : a.date > b.date ? 1 : 0; });
  var up = dds.filter(function (x) { return daysTo(x.date) >= 0; });
  var primary = up.length ? up[0] : (dds.length ? dds[dds.length - 1] : null);
  var m = chkModel();
  var h = '<div class="sec-head"><h2 class="sec-title">' + esc(t('home.pocket')) + '</h2>'
    + '<button type="button" class="sec-link manage-link" data-act="go-tab" data-tab="pocket">' + esc(t('common.manage')) + chev + '</button></div>';
  h += '<div class="card pocket-card wallet">';
  h += '<div class="wallet-top"><span class="wallet-label">' + iconSvg('wallet', 15) + '<span>' + esc(t('home.walletLabel')) + '</span></span>';
  if (primary) h += '<button type="button" class="wallet-edit" data-act="dd-edit" data-id="' + esc(primary.id) + '">' + iconSvg('pen', 13) + '<span>' + esc(t('common.edit')) + '</span></button>';
  h += '</div>';
  if (primary) {
    h += '<div class="wallet-main"><span class="dd-chip' + ddayCls(primary.date) + '">' + esc(dday(primary.date)) + '</span>'
      + '<div class="dd-main"><div class="dd-title">' + esc(ddTitle(primary)) + '</div><div class="dd-date">' + esc(fmtDate(primary.date)) + '</div></div></div>';
    var note = ddNote(primary);
    if (note) h += '<p class="dd-note">' + esc(note) + '</p>';
  } else {
    h += '<div class="wallet-main"><span class="dd-chip">D—</span><div class="dd-main"><div class="dd-title">' + esc(t('pocket.addDate')) + '</div><div class="dd-date">' + esc(t('pocket.dday')) + '</div></div></div>';
  }
  h += '<button type="button" class="v6-wchk" id="walletCheckPill" data-act="go-pocket-chk" aria-label="' + esc(t('v6.wallet.chkAria', { done: m.done, total: m.total })) + '">' + walletCheckPillHtml() + '</button>';
  var chips = [
    ['house', t('v6.chip.home'), 'addr-quick', ' data-type="home"'],
    ['school', t('v6.chip.work'), 'addr-quick', ' data-type="work"'],
    ['taxi', t('v6.chip.taxi'), 'kcard-taxi', ''],
    ['hospital', t('v6.chip.med'), 'open-meds', ''],
    ['chat', t('v6.chip.kcards'), 'open-kcards', ''],
    ['drawer', t('v6.chip.drawer'), 'open-drawer', '']
  ];
  h += '<div class="pocket-chips v6-chips">' + chips.map(function (c) {
    return '<button type="button" class="pchip" data-act="' + c[2] + '"' + c[3] + '>' + iconSvg(c[0], 14) + '<span>' + esc(c[1]) + '</span></button>';
  }).join('') + '</div>';
  h += '</div>';
  return h;
}
function latestNotice() {
  var n = null;
  for (var i = 0; i < D.notices.length; i++) if (!n || String(D.notices[i].date) > String(n.date)) n = D.notices[i];
  return n;
}
function homeQaNewsHtml() {
  var rows = qaRows();
  var cat = statusQaCat();
  var feat = null;
  for (var i = 0; i < rows.length; i++) if (rows[i].cat === cat) { feat = rows[i]; break; }
  if (!feat) feat = rows[0] || null;
  var n = latestNotice();
  var h = '<div class="sec-head"><h2 class="sec-title">' + esc(t('home.news')) + '</h2><button type="button" class="sec-link" data-act="open-notices">' + esc(t('common.more')) + chev + '</button></div>';
  h += '<div class="card v6-qn">';
  if (feat) {
    h += '<button type="button" class="v6-qn-qa" data-act="qa-open-one" data-key="' + esc(feat.key) + '">'
      + iconDisc('chat', 'teal', 38, 'qa-home-ic')
      + '<span class="v6-qn-main"><span class="v6-qn-top"><span class="qa-cat tone-' + (QA_TONE[feat.cat] || 'slate') + '">' + esc(t('qa.cat.' + feat.cat)) + '</span><span class="v6-qn-tag">' + esc(t('v6.qn.qaTag')) + '</span></span>'
      + '<span class="v6-qn-q">' + esc(feat.q) + '</span></span><span class="chev">' + chev + '</span></button>';
  }
  if (n) {
    h += '<div class="v6-qn-news"><button type="button" class="v6-qn-newsrow" data-act="open-notice" data-id="' + n.id + '">'
      + '<span class="badge ' + (n.tag === 'important' ? 'imp' : 'inf') + '">' + esc(t('v6.qn.newsTag')) + '</span>'
      + '<span class="v6-qn-newst">' + esc(L(n.title)) + '</span><span class="chev">' + chev + '</span></button></div>';
  }
  h += '</div>';
  return h;
}

/* ---------------- TOOLS ---------------- */
  function nextHoliday() {
    var t0 = todayStart();
    for (var i = 0; i < D.holidays.length; i++) if (parseISO(D.holidays[i].date) >= t0) return D.holidays[i];
    return null;
  }
  function toolTile(iconName, label, act, tone) {
  return '<button type="button" class="tool-tile" data-act="' + act + '"><span class="tool-ic ic-disc tone-' + (tone || toneOf(iconName)) + '">' + iconSvg(iconName, 25) + '</span><span class="tool-lb">' + esc(label) + '</span></button>';
}
function kcardTile(iconName, label, act, tone) {
  return '<button type="button" class="kcard-tile" data-act="' + act + '"><span class="tool-ic ic-disc tone-' + (tone || toneOf(iconName)) + '">' + iconSvg(iconName, 22) + '</span><span>' + esc(label) + '</span></button>';
}
function renderTools() {
  var s = el('tab-tools');
  var now = new Date();
  var timeTxt = pad(now.getHours()) + ':' + pad(now.getMinutes());
  var nh = nextHoliday();
  var h = '';
  h += '<div class="chipbar">'
    + '<span class="chip-tag">' + iconSvg('calendar', 14) + '<b>' + esc(fmtMonthDay(now)) + '</b></span>'
    + '<span class="chip-tag">' + iconSvg('clock', 14) + '<b>' + esc(timeTxt) + '</b></span>';
  if (nh) h += '<button type="button" class="chip-tag" data-act="open-holidays" style="font-family:inherit">' + iconSvg('holiday', 14) + esc(t('tool.holiday')) + '&nbsp;<b>' + esc(dday(nh.date)) + '</b></button>';
  h += '</div>';

  h += '<div class="tools-colL">';
  h += '<div class="sec-head"><h2 class="sec-title">' + esc(t('tools.life')) + '</h2></div>';
  h += '<div class="tool-grid">'
    + toolTile('exchange', t('tool.fx'), 'open-fx', 'teal')
    + toolTile('big', t('tool.big'), 'open-kcards', 'amber')
    + toolTile('holiday', t('tool.holiday'), 'open-holidays', 'blue')
    + toolTile('pill', t('tool.med'), 'open-meds', 'rose')
    + toolTile('ruler', t('tool.size'), 'open-sizes', 'green')
    + toolTile('receipt', t('tool.wage'), 'open-wage', 'violet')
    + '</div>';

  /* v8.1 — subway collapsed to a 1-line summary (city chips only; the map lives inside the sheet) */
  h += '<button type="button" class="subway-card subway-mini" data-act="open-subway">'
    + '<span class="subway-top"><span style="min-width:0"><span class="subway-title" style="display:block">' + esc(t('tools.subwayTitle')) + '</span><span class="subway-sub" style="display:block">' + esc(t('tools.subwaySub')) + '</span></span><span class="sec-link">' + esc(t('common.more')) + chev + '</span></span>'
    + '<span class="city-row">' + D.cities.map(function (c) { return '<span class="city-chip">' + esc(t('city.' + c.id)) + '</span>'; }).join('') + '</span>'
    + '</button>';
  h += '</div>';

  h += '<div class="tools-colR">';
  h += '<div class="sec-head"><h2 class="sec-title">' + esc(t('tools.kcards')) + '</h2></div>';
  h += '<button type="button" class="searchbar" data-act="open-kcards">' + searchSvg + '<span>' + esc(t('tools.kcardsPh')) + '</span></button>';
  h += '<div class="kcard-grid">'
    + kcardTile('hospital', t('kcard.hospital'), 'kcard-hospital', 'rose')
    + kcardTile('pill', t('kcard.pharmacy'), 'kcard-pharmacy', 'teal')
    + kcardTile('taxi', t('kcard.taxi'), 'kcard-taxi', 'amber')
    + kcardTile('dining', t('kcard.restaurant'), 'kcard-food', 'green')
    + '</div>';

  /* banner (My Status shortcut) moved to the bottom */
  h += '<div class="tools-banner">' + genuiToolCardHtml() + '</div>';
  h += '</div>';

  s.innerHTML = h;
}

/* ---------------- GUIDES ---------------- */
  function cardById(id) { for (var i = 0; i < C.cards.length; i++) if (C.cards[i].id === id) return C.cards[i]; return null; }
  function showById(id) { for (var i = 0; i < C.showcards.length; i++) if (C.showcards[i].id === id) return C.showcards[i]; return null; }
  function medById(id) { for (var i = 0; i < D.meds.length; i++) if (D.meds[i].id === id) return D.meds[i]; return null; }
  function findCat(id) { for (var i = 0; i < D.guideCats.length; i++) if (D.guideCats[i].id === id) return D.guideCats[i]; return D.guideCats[0]; }
  var GUIDE_ORDER = {
    d4: ['first', 'visa', 'money', 'transport', 'health', 'jobs'],
    e9: ['visa', 'jobs', 'first', 'health', 'money', 'transport'],
    h1: ['jobs', 'visa', 'first', 'money', 'health', 'transport'],
    tour: ['first', 'transport', 'health', 'money', 'visa', 'jobs'],
    other: ['first', 'visa', 'money', 'transport', 'health', 'jobs']
  };
  function guideCatOrder() {
    var all = D.guideCats.map(function (c) { return c.id; });
    var pref = GUIDE_ORDER[effectiveVisa()] || GUIDE_ORDER.other;
    return pref.filter(function (id) { return all.indexOf(id) >= 0; });
  }
  function guideBadges(c, compact) {
    var b = [];
    b.push('<span class="b ' + (c.phoneBadge === 'none' ? 'b-ok' : c.phoneBadge === 'helpful' ? 'b-help' : 'b-warn') + '">' + esc(t('phone.' + c.phoneBadge)) + '</span>');
    b.push('<span class="b ' + (c.cardBadge === 'ok' ? 'b-ok' : c.cardBadge === 'kr_only' ? 'b-warn' : 'b-mut') + '">' + esc(t('card.' + c.cardBadge)) + '</span>');
    var ls = (c.langs || []).filter(function (l) { return l !== 'ko'; }).map(function (l) { return l === 'en' ? 'EN' : l === 'zh' ? '中文' : l === 'vi' ? 'VI' : l === 'th' ? 'ไทย' : l; });
    if (ls.length) b.push('<span class="b b-mut">' + iconSvg('globe', 11) + esc(ls.join(' · ')) + (c.langs.indexOf('ko') >= 0 ? ' · KO' : '') + '</span>');
    else b.push('<span class="b b-mut">' + esc(t('guide.koOnly')) + '</span>');
    b.push('<span class="b b-mut">' + iconSvg('check', 11) + esc(compact ? '2026-12-25' : t('common.verified')) + '</span>');
    return b.join('');
  }
  function guideCard(c) {
    var sub = (c.sub && (c.sub[S.lang] || c.sub.en)) || '';
    return '<button type="button" class="gcard" data-act="guide-open" data-id="' + c.id + '">'
      + iconDisc(c.icon, toneOf(c.icon), 42, 'gc-ic')
      + '<span class="gc-main"><span class="gc-name" style="display:block">' + esc(c.name) + '</span><span class="gc-sub">' + esc(sub) + '</span><span class="gc-badges">' + guideBadges(c, true) + '</span></span>'
      + '<span class="chev" style="margin-top:10px">' + chev + '</span></button>';
  }
  function guideResultsHtml() {
    var q = (S.guideQuery || '').trim().toLowerCase();
    var h = '';
    if (q) {
      var all = C.cards.filter(function (c) {
        var hay = [c.name, c.sub[S.lang] || '', c.sub.en || '', c.desc[S.lang] || '', c.desc.en || '', c.id].join(' ').toLowerCase();
        return hay.indexOf(q) >= 0;
      });
      h += '<div class="group-title">' + esc(t('guides.count', { n: all.length })) + '</div>';
      if (!all.length) h += '<div class="empty-msg">' + esc(t('guides.empty', { q: S.guideQuery })) + '</div>';
      else h += '<div class="gcard-list">' + all.map(guideCard).join('') + '</div>';
      return h;
    }
    var c = findCat(S.guideCat);
    c.groups.forEach(function (g) {
      h += '<div class="group-title">' + esc(t(g.k)) + '</div><div class="gcard-list">';
      h += g.ids.map(function (id) { var card = cardById(id); return card ? guideCard(card) : ''; }).join('');
      h += '</div>';
    });
    return h;
  }
  function renderGuides() {
    var s = el('tab-guides');
    var order = guideCatOrder();
    if (order.indexOf(S.guideCat) < 0) S.guideCat = order[0];
    var h = '';
    h += '<div class="chipbar">' + order.map(function (id) {
      var c = findCat(id);
      return '<button type="button" class="gchip' + (id === S.guideCat && !S.guideQuery ? ' on' : '') + '" data-act="guide-cat" data-cat="' + id + '">' + esc(t(c.k)) + '</button>';
    }).join('') + '</div>';
    h += '<div class="gsearch">' + searchSvgSm + '<input id="guideSearch" type="search" autocomplete="off" placeholder="' + esc(t('guides.searchPh')) + '" value="' + esc(S.guideQuery) + '" aria-label="' + esc(t('guides.searchPh')) + '"></div>';
    /* v8.1 — urgent first: the guide cards for this category, then e-Arrival, then decoder · radar · Q&A at the bottom */
    h += '<div id="guideResults">' + guideResultsHtml() + '</div>';
    h += v7GuidesHtml('ea');
    h += v7GuidesHtml('rest');
    h += '<div class="qa-banner">' + iconDisc('chat', 'teal', 40, 'qa-b-ic')
      + '<button type="button" class="qa-b-main" data-act="open-qa"><span class="qa-b-title">' + esc(t('qa.title')) + '</span><span class="qa-b-sub">' + esc(t('qa.bannerSub')) + '</span></button>'
      + '<button type="button" class="qa-b-ask" data-act="qa-ask">' + esc(t('qa.askShort')) + '</button></div>';
    s.innerHTML = h;
  }

  /* ---------------- PWA add to Home Screen (v7.2) ---------------- */
  function pwaCardHtml() {
    if (pwaHidden()) return '';
    return '<button type="button" class="pwa-add" id="pwaAddBtn" data-act="pwa-add" aria-label="' + esc(t('pwa.add.title') + ' — ' + t('pwa.add.sub')) + '">'
      + '<span class="pwa-add-ic" aria-hidden="true">' + iconSvg('phoneAdd', 20) + '</span>'
      + '<span class="pwa-add-main"><span class="pwa-add-t">' + esc(t('pwa.add.title')) + '</span><span class="pwa-add-s">' + esc(t('pwa.add.sub')) + '</span></span>'
      + '<span class="pwa-add-go" aria-hidden="true">' + iconSvg('chev', 16) + '</span></button>';
  }
  function pwaStepHtml(n, text) {
    return '<li class="pwa-step"><span class="pwa-step-n" aria-hidden="true">' + n + '</span><span class="pwa-step-x">' + esc(text) + '</span></li>';
  }
  function pwaSheetBodyHtml() {
    var inApp = pwaInApp(), ios = pwaIOS();
    var touch = ios || /Android|Mobile/i.test(pwaUA());
    var h = '';
    if (inApp) h += '<div class="pwa-sheet-warn" role="note"><span class="pwa-sheet-warn-ic">' + iconSvg('alert', 18) + '</span><span>' + esc(t('pwa.sheet.inapp')) + '</span></div>';
    h += '<div class="pwa-sheet-head">' + esc(t('pwa.sheet.howto')) + '</div><ol class="pwa-steps">';
    if (ios) h += pwaStepHtml(1, t('pwa.sheet.iosShare')) + pwaStepHtml(2, t('pwa.sheet.iosAdd'));
    else if (touch) h += pwaStepHtml(1, t('pwa.sheet.menuOpen')) + pwaStepHtml(2, t('pwa.sheet.menuAdd'));
    else h += pwaStepHtml(1, t('pwa.sheet.desktopMenu')) + pwaStepHtml(2, t('pwa.sheet.desktopInstall'));
    h += '</ol><div class="pwa-sheet-tip">' + iconSvg('sparkle', 14) + '<span>' + esc(t('pwa.sheet.tip')) + '</span></div>'
      + '<div class="sheet-foot"><button type="button" class="btn btn-pri" data-act="close-sheet">' + esc(t('pwa.sheet.ok')) + '</button></div>';
    return h;
  }
  function openPwaSheet() { showSheet('pwa', t('pwa.sheet.title'), pwaSheetBodyHtml()); }
  function pwaAddClick() {
    PWA.standalone = pwaStandalone();
    if (pwaHidden()) { if (S.tab === 'pocket') renderPocket(); return; }
    var ev = PWA.deferred;
    if (ev && typeof ev.prompt === 'function' && !pwaInApp()) {
      PWA.deferred = null;
      try {
        var r = ev.prompt();
        if (r && typeof r.then === 'function') r.then(function () { return ev.userChoice; }).catch(function () {});
      } catch (e) { PWA.deferred = ev; openPwaSheet(); }
      return;
    }
    openPwaSheet();
  }

  /* ---------------- POCKET ---------------- */
  function renderPocket() {
    var s = el('tab-pocket');
    var h = '';
    h += '<div class="sec-head first"><h2 class="sec-title" style="font-size:18px;font-weight:800;letter-spacing:-.02em">' + esc(t('pocket.title')) + '</h2></div>';
    h += '<span class="privacy-pill">' + iconSvg('lock', 13) + '<span>' + esc(t('pocket.private')) + '</span></span>';

    /* v8.1 order: checklist → My Status → D-day → address → radar → decoder → e-Arrival → install tip last */
    // Checklist (visa-aware through effectiveVisa + phone/arc/bank)
    h += '<div class="sec-head"><h2 class="sec-title">' + esc(t('pocket.check')) + '</h2><button type="button" class="sec-link" data-act="open-status">' + esc(t('v6.status.label')) + chev + '</button></div>';
    h += '<div id="v6Checklist">' + checklistHtml() + '</div>';

    // My Status (one synchronized state)
    h += '<div class="sec-head"><h2 class="sec-title">' + esc(t('pocket.mode')) + '</h2></div>';
    h += '<div class="card mode-card v6-statuscard">'
      + '<button type="button" class="v6-statusbar v6-statusbar-card" data-act="open-status">' + statusChipsInner() + '</button>'
      + '<div class="mode-note">' + esc(t('v6.chk.statusHint')) + '</div>'
      + '</div>';

    // D-day list
    h += '<div class="sec-head"><h2 class="sec-title">' + esc(t('pocket.dday')) + '</h2></div>';
    var dds = S.ddays.slice().sort(function (a, b) { return a.date < b.date ? -1 : a.date > b.date ? 1 : 0; });
    dds.forEach(function (it) {
      var note = ddNote(it);
      h += '<div class="pd-card"><span class="dd-chip' + ddayCls(it.date) + '">' + esc(dday(it.date)) + '</span>'
        + '<div class="pd-main"><div class="dd-title">' + esc(ddTitle(it)) + '</div><div class="dd-date">' + esc(fmtDate(it.date)) + (note ? ' · ' + esc(note) : '') + '</div></div>'
        + '<button type="button" class="icon-btn" data-act="dd-del-ask" data-id="' + esc(it.id) + '" aria-label="' + esc(t('common.delete')) + '">' + trashSvg + '</button></div>';
    });
    h += '<button type="button" class="add-dash" data-act="dd-add">' + iconSvg('plus', 16) + '<span>' + esc(t('pocket.addDate')) + '</span></button>';

    // Address cards
    h += '<div class="sec-head"><h2 class="sec-title">' + esc(t('pocket.addr')) + '</h2></div>';
    ['home', 'work'].forEach(function (type) {
      var a = S.addresses[type];
      var pillIcon = type === 'home' ? 'house' : 'school';
      var pill = '<span class="acc-pill">' + iconSvg(pillIcon, 13) + '<span>' + esc(t(type === 'home' ? 'addr.pillHome' : 'addr.pillWork')) + '</span></span>';
      h += '<div class="acc-card"><div class="acc-top">' + pill + '</div>';
      if (a && a.ko) {
        h += '<div class="acc-ko">' + esc(a.ko) + '</div>' + (a.note ? '<div class="acc-note">' + esc(a.note) + '</div>' : '');
        h += '<div class="btn-row"><button type="button" class="btn btn-pri" data-act="addr-show" data-type="' + type + '">' + iconSvg('chat', 15) + '<span>' + esc(t('addr.show')) + '</span></button><button type="button" class="btn btn-out" data-act="addr-edit" data-type="' + type + '">' + iconSvg('pen', 14) + '<span>' + esc(t('common.edit')) + '</span></button></div>';
      } else {
        h += '<div class="acc-empty">' + esc(t(type === 'home' ? 'addr.emptyHome' : 'addr.emptyWork')) + '</div>'
          + '<div class="btn-row"><button type="button" class="btn btn-soft" data-act="addr-edit" data-type="' + type + '">' + iconSvg('plus', 15) + '<span>' + esc(t('pocket.addAddr')) + '</span></button></div>';
      }
      h += '</div>';
    });

    // v7 — Deadline Radar · Paper Decoder · e-Arrival Card (all local, offline)
    h += pocketRadarHtml();
    h += pocketDecoderHtml();
    h += pocketEaHtml();

    // v7.2 — Add to Home Screen (install tip) kept at the very bottom
    h += pwaCardHtml();

    h += '<div class="foot-note">' + esc(t('pocket.foot')) + '</div>';
    s.innerHTML = h;
  }

      /* ---------------- SOS ---------------- */
  var sosView = 'local';
  var CODE_TONE = { US: 'blue', CN: 'red', VN: 'rose', TH: 'violet', UZ: 'teal', KR: 'teal' };
  function embCard(e) {
    var maps = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(e.q);
    var code = e.code || 'US';
    return '<div class="emb-card"><div class="emb-top"><span class="code-badge tone-' + (CODE_TONE[code] || 'slate') + '">' + esc(code) + '</span>'
      + '<span class="emb-head"><span class="emb-name" style="display:block">' + esc(L(e.name)) + '</span>'
      + '<span class="emb-hours" style="display:block">' + esc(L(e.hours)) + '</span></span></div>'
      + '<div class="emb-urgent">' + iconSvg('alert', 13) + '<span>' + esc(L(e.urgentLabel)) + ': <b>' + esc(e.urgent) + '</b></span></div>'
      + '<div class="emb-phone">' + esc(e.phone) + '</div>'
      + '<div class="emb-addr">' + esc(S.lang === 'ko' ? e.addrKo : e.addr) + '</div>'
      + '<div class="emb-btns">'
      + '<a class="btn btn-red" href="tel:' + esc(e.phone) + '">' + iconSvg('phone', 15) + '<span>' + esc(t('sos.call')) + '</span></a>'
      + '<a class="btn btn-out" href="' + maps + '" target="_blank" rel="noopener">' + iconSvg('mapPin', 15) + '<span>' + esc(t('sos.map')) + '</span></a>'
      + '<a class="btn btn-red-soft emb-urgent-btn" href="tel:' + esc(e.urgent) + '">' + iconSvg('alert', 15) + '<span>' + esc(t('sos.urgent')) + ' ' + esc(e.urgent) + '</span></a>'
      + '</div>'
      + '<a class="emb-web" href="' + esc(e.web) + '" target="_blank" rel="noopener" style="color:var(--brand);font-weight:700">' + esc(t('subway.official')) + arrowSvg + '</a>'
      + '</div>';
  }
  function renderSos() {
    var s = el('tab-sos');
    var h = '';
    h += '<div class="sec-head first"><h2 class="sec-title" style="font-size:19px;font-weight:800;letter-spacing:-.02em">' + esc(t('sos.title')) + '</h2></div>';
    h += '<div class="seg red">'
      + '<button type="button" class="' + (sosView === 'local' ? 'on' : '') + '" data-act="sos-view" data-v="local">' + iconSvg('mapPin', 15) + '<span>' + esc(t('sos.local')) + '</span></button>'
      + '<button type="button" class="' + (sosView === 'emb' ? 'on' : '') + '" data-act="sos-view" data-v="emb">' + iconSvg('building', 15) + '<span>' + esc(t('sos.emb')) + '</span></button>'
      + '</div>';

    if (sosView === 'local') {
      var keys = ['112', '119', '1330', '1345'];
      var meta = {
        '112': { icon: 'police', tone: 'rose', tag: t('sos.free24') },
        '119': { icon: 'flame', tone: 'amber', tag: t('sos.free24') },
        '1330': { icon: 'headset', tone: 'sky', tag: t('sos.free24') },
        '1345': { icon: 'passport', tone: 'violet', tag: t('sos.1345.tag') }
      };
      h += '<div class="sos-colL">';
      h += '<div class="sos-tiles">' + keys.map(function (k) {
        var m = meta[k];
        return '<button type="button" class="sos-tile" data-act="call-ask" data-key="' + k + '"><span class="st-top"><span class="st-ic">' + iconSvg(m.icon, 21) + '</span><span class="st-tag">' + esc(m.tag) + '</span></span><span class="st-num">' + k + '</span><span class="st-lb">' + esc(t('sos.' + k + '.name')) + '</span><span class="st-short">' + esc(t('sos.' + k + '.short')) + '</span></button>';
      }).join('') + '</div>';
      h += '</div>';
      h += '<div class="sos-colR">';
      h += '<div class="sos-tip">' + iconSvg('bulb', 16) + '<span>' + esc(t('sos.note')) + '</span></div>';
      h += '<div class="sec-head"><h2 class="sec-title">' + esc(t('sos.medical')) + '</h2></div>';
      h += '<div class="card link-card">'
        + '<a class="link-row" href="https://www.e-gen.or.kr/egen/search_emergency_room.do" target="_blank" rel="noopener">' + iconDisc('ambulance', 'rose', 40, 'lr-ic') + '<span class="lr-main"><span class="lr-t" style="display:block">' + esc(t('sos.link.egen.t')) + '</span><span class="lr-d" style="display:block">' + esc(t('sos.link.egen.d')) + '</span></span><span class="chev">' + chev + '</span></a>'
        + '<a class="link-row" href="https://www.medicalkorea.or.kr/en/index" target="_blank" rel="noopener">' + iconDisc('hospital', 'teal', 40, 'lr-ic') + '<span class="lr-main"><span class="lr-t" style="display:block">' + esc(t('sos.link.medical.t')) + '</span><span class="lr-d" style="display:block">' + esc(t('sos.link.medical.d')) + '</span></span><span class="chev">' + chev + '</span></a>'
        + '<a class="link-row" href="https://www.nhis.or.kr/english/wbheaa02900m01.do" target="_blank" rel="noopener">' + iconDisc('stethoscope', 'blue', 40, 'lr-ic') + '<span class="lr-main"><span class="lr-t" style="display:block">' + esc(t('sos.link.nhis.t')) + '</span><span class="lr-d" style="display:block">' + esc(t('sos.link.nhis.d')) + '</span></span><span class="chev">' + chev + '</span></a>'
        + '</div>';
      h += '</div>';
    } else {
      h += '<div class="sec-head"><h2 class="sec-title">' + esc(t('sos.embList')) + '</h2></div>';
      h += D.embassies.map(embCard).join('');
      h += '<div class="emb-card"><div class="emb-top"><span class="code-badge tone-teal">KR</span><span class="emb-head"><span class="emb-name" style="display:block">' + esc(t('sos.consular.name')) + '</span><span class="emb-hours" style="display:block">' + esc(t('sos.consular.desc')) + '</span></span></div>'
        + '<div class="emb-phone">' + esc(D.consular.phone) + '</div>'
        + '<div class="emb-btns emb-btns-1"><a class="btn btn-out btn-block" href="tel:' + esc(D.consular.phone) + '">' + iconSvg('phone', 15) + '<span>' + esc(t('sos.call')) + ' ' + esc(D.consular.phone) + '</span></a></div></div>';
      h += '<div class="foot-note">' + esc(t('sos.embNote')) + '</div>';
    }
    s.innerHTML = h;
  }

  /* ---------------- sheets ---------------- */
  var sheetType = null;
  function showSheet(type, title, bodyHtml, opts) {
    sheetType = type;
    var backBtn = (opts && opts.back) ? '<button type="button" class="sheet-back" data-act="' + esc(opts.back) + '" aria-label="' + esc(t('common.back')) + '">' + iconSvg('chev', 16) + '</button>' : '';
    var sr = el('sheetRoot');
    sr.innerHTML = '<div class="sheet-backdrop" data-act="close-sheet"></div>'
      + '<div class="sheet-panel" role="dialog" aria-modal="true">'
      + '<div class="sheet-head">' + backBtn + '<button type="button" class="sheet-close" data-act="close-sheet" aria-label="' + esc(t('common.close')) + '">' + xsvg + '</button><div class="sheet-title">' + esc(title) + '</div></div>'
      + '<div class="sheet-body">' + bodyHtml + '</div></div>';
    sr.classList.add('open');
    sr.querySelector('.sheet-panel').scrollTop = 0;
    syncScrollLock();
  }
  function setSheetBody(bodyHtml) {
    var sr = el('sheetRoot'); var b = sr.querySelector('.sheet-body'); if (b) b.innerHTML = bodyHtml;
  }
  function closeSheet() {
    var sr = el('sheetRoot'); sr.classList.remove('open'); sr.innerHTML = ''; sheetType = null; syncScrollLock();
  }

  /* ----- D-day sheets ----- */
  function openDateSheet(mode, id) {
    var it = null;
    if (mode === 'edit') for (var i = 0; i < S.ddays.length; i++) if (S.ddays[i].id === id) it = S.ddays[i];
    var title = it ? t('dd.editTitle') : t('dd.addTitle');
    var v = it ? { title: ddTitle(it), date: it.date, note: ddNote(it) } : { title: '', date: ymd(addDays(todayStart(), 7)), note: '' };
    var body = '<label class="sheet-label" for="ddTitle">' + esc(t('dd.f.title')) + '</label><input id="ddTitle" class="field" type="text" placeholder="' + esc(t('dd.ph.title')) + '" value="' + esc(v.title) + '" maxlength="60">'
      + '<label class="sheet-label" for="ddDate">' + esc(t('dd.f.date')) + '</label><input id="ddDate" class="field" type="date" value="' + esc(v.date) + '">'
      + '<label class="sheet-label" for="ddNote">' + esc(t('dd.f.note')) + '</label><input id="ddNote" class="field" type="text" placeholder="' + esc(t('dd.ph.note')) + '" value="' + esc(v.note) + '" maxlength="120">'
      + '<div class="sheet-foot"><button type="button" class="btn btn-out" data-act="close-sheet">' + esc(t('common.cancel')) + '</button><button type="button" class="btn btn-pri" data-act="dd-save" data-id="' + (it ? esc(it.id) : '') + '">' + esc(t('common.save')) + '</button></div>';
    showSheet('date', title, body);
  }
  function saveDate(id) {
    var title = (el('ddTitle').value || '').trim();
    var date = el('ddDate').value;
    var note = (el('ddNote').value || '').trim();
    if (!title) { toast(t('dd.ph.title')); return; }
    if (!date) { toast(t('dd.f.date')); return; }
    if (id) {
      for (var i = 0; i < S.ddays.length; i++) {
        if (S.ddays[i].id === id) { S.ddays[i] = { id: id, title: title, date: date, note: note }; break; }
      }
    } else {
      S.ddays.push({ id: 'd' + Date.now(), title: title, date: date, note: note });
    }
    save(); closeSheet(); rerender(); toast(t('toast.saved'));
  }
  function openDeleteAsk(id) {
    showSheet('dddel', t('dd.deleteTitle'), '<div class="sheet-sub">' + esc(t('dd.deleteBody')) + '</div><div class="sheet-foot"><button type="button" class="btn btn-out" data-act="close-sheet">' + esc(t('common.cancel')) + '</button><button type="button" class="btn btn-red" data-act="dd-del" data-id="' + esc(id) + '">' + esc(t('common.delete')) + '</button></div>');
  }
  function doDeleteDate(id) {
    S.ddays = S.ddays.filter(function (x) { return x.id !== id; });
    save(); closeSheet(); rerender(); toast(t('toast.deleted'));
  }

  /* ----- Drawer ----- */
  function drawerListHtml() {
    if (!S.memos.length) return '<div class="empty-msg" style="padding:14px 4px">' + esc(t('drawer.empty')) + '</div>';
    return S.memos.map(function (m, i) {
      return '<div class="sheet-row" style="padding:11px 2px"><span style="flex:1;min-width:0;font-size:13.5px;font-weight:600;line-height:1.45;word-break:break-word">' + esc(m) + '</span><button type="button" class="icon-btn" data-act="drawer-del" data-i="' + i + '" aria-label="' + esc(t('common.delete')) + '">' + trashSvg + '</button></div>';
    }).join('');
  }
  function openDrawer() {
    var body = '<div class="sheet-sub">' + esc(t('drawer.sub')) + '</div><div id="drawerList">' + drawerListHtml() + '</div>'
      + '<label class="sheet-label" for="drawerInput">' + esc(t('common.add')) + '</label>'
      + '<div style="display:flex;gap:7px"><input id="drawerInput" class="field" type="text" placeholder="' + esc(t('drawer.ph')) + '" maxlength="160"><button type="button" class="btn btn-pri" data-act="drawer-add" style="height:46px;flex:none">' + esc(t('common.add')) + '</button></div>';
    showSheet('drawer', t('drawer.title'), body);
  }
  function addMemo() {
    var inp = el('drawerInput'); var v = (inp.value || '').trim();
    if (!v) { toast(t('drawer.ph')); return; }
    S.memos.unshift(v); save();
    inp.value = '';
    el('drawerList').innerHTML = drawerListHtml();
    toast(t('toast.added'));
  }
  function delMemo(i) { S.memos.splice(i, 1); save(); el('drawerList').innerHTML = drawerListHtml(); }

  /* ----- Address ----- */
  function openAddressSheet(type) {
    var a = S.addresses[type] || { ko: '', note: '' };
    var title = t(type === 'home' ? 'addr.homeTitle' : 'addr.workTitle');
    var body = '<label class="sheet-label" for="addrKo">' + esc(t('addr.field.ko')) + '</label><textarea id="addrKo" class="field" placeholder="' + esc(t('addr.field.koPh')) + '" maxlength="180">' + esc(a.ko || '') + '</textarea>'
      + '<label class="sheet-label" for="addrNote">' + esc(t('addr.field.note')) + '</label><input id="addrNote" class="field" type="text" placeholder="' + esc(t('addr.field.notePh')) + '" value="' + esc(a.note || '') + '" maxlength="120">'
      + '<div class="sheet-foot"><button type="button" class="btn btn-out" data-act="close-sheet">' + esc(t('common.cancel')) + '</button><button type="button" class="btn btn-pri" data-act="addr-save" data-type="' + type + '">' + esc(t('common.save')) + '</button></div>';
    showSheet('address', title, body);
  }
  function saveAddress(type) {
    var ko = (el('addrKo').value || '').trim();
    var note = (el('addrNote').value || '').trim();
    if (!ko) { toast(t('addr.field.koPh')); return; }
    S.addresses[type] = { ko: ko, note: note };
    save(); closeSheet(); rerender(); toast(t('toast.saved'));
    openAddressShow(type);
  }
  function openAddressShow(type) {
    var a = S.addresses[type];
    if (!a || !a.ko) { openAddressSheet(type); return; }
    openCard({ icon: type === 'home' ? 'house' : 'school', ko: a.ko, tr: t('addr.showSentence'), tip: a.note || '' });
  }

  /* ----- Notices ----- */
  function openNoticesSheet() {
    showSheet('notices', t('home.news'), '<div class="news-card">' + D.notices.map(noticeRow).join('') + '</div>');
  }
  function openNoticeSheet(id) {
    var n = null; for (var i = 0; i < D.notices.length; i++) if (D.notices[i].id === id) n = D.notices[i];
    if (!n) return;
    var body = '<div class="gc-badges" style="margin-top:0"><span class="badge ' + (n.tag === 'important' ? 'imp' : 'inf') + '">' + esc(t(n.tag === 'important' ? 'badge.important' : 'badge.info')) + '</span><span class="b b-mut">' + iconSvg('check', 11) + esc(t('common.verified')) + '</span></div>'
      + '<h3 style="font-size:17px;font-weight:800;letter-spacing:-.02em;line-height:1.35;margin:10px 0 8px">' + esc(L(n.title)) + '</h3>'
      + '<p style="font-size:13.5px;line-height:1.65;margin:0 0 12px">' + esc(L(n.body)) + '</p>'
      + '<div class="sheet-sub" style="margin-bottom:10px">' + esc(t('notice.source')) + ': ' + esc(L(D.src[n.srcKey])) + ' · ' + esc(t('notice.checked')) + ' 2026-12-25</div>'
      + '<a class="btn btn-pri btn-block" href="' + esc(n.srcUrl) + '" target="_blank" rel="noopener"><span>' + esc(t('notice.open')) + '</span>' + arrowSvg + '</a>';
    showSheet('notice', L(n.title), body);
  }

  /* ----- FX ----- */
  var fxFrom = 'USD', fxTo = 'KRW', fxAmt = '100';
  function curOptions(sel) {
    var list = D.currencies.concat(['KRW']);
    return list.map(function (c) { return '<option value="' + c + '"' + (c === sel ? ' selected' : '') + '>' + c + '</option>'; }).join('');
  }
  function krwPer(cur) {
    if (cur === 'KRW') return 1;
    var rc = S.fxCache;
    if (rc && rc.rates && rc.rates.KRW && rc.rates[cur]) return rc.rates.KRW / rc.rates[cur];
    return D.fxFallback[cur] || 1;
  }
  function openFxSheet() {
    var body = '<div class="fx-box">'
      + '<label class="sheet-label" style="margin-top:0" for="fxAmt">' + esc(t('fx.amount')) + '</label>'
      + '<input id="fxAmt" class="fx-amt" type="number" inputmode="decimal" min="0" step="any" value="' + esc(fxAmt) + '">'
      + '<div class="fx-cur-row"><label><span class="sheet-label" style="margin-top:0">' + esc(t('fx.from')) + '</span><select id="fxFrom" class="field">' + curOptions(fxFrom) + '</select></label>'
      + '<button type="button" class="fx-swap" data-act="fx-swap" aria-label="swap">' + swapSvg + '</button>'
      + '<label><span class="sheet-label" style="margin-top:0">' + esc(t('fx.to')) + '</span><select id="fxTo" class="field">' + curOptions(fxTo) + '</select></label></div>'
      + '<div class="fx-result"><div class="fx-res-cur" id="fxResCur"></div><div class="fx-res-num" id="fxResNum"></div></div>'
      + '<div class="fx-quick">' + [10, 50, 100, 500, 1000].map(function (v) { return '<button type="button" data-act="fx-quick" data-v="' + v + '">' + v + '</button>'; }).join('') + '</div>'
      + '</div>'
      + '<div class="fx-rate"><span id="fxRate"></span><span class="fx-status" id="fxStatus"><i class="dot"></i><span></span></span></div>'
      + '<div class="sheet-sub" style="margin-top:10px">' + esc(t('fx.note')) + '</div>';
    showSheet('fx', t('fx.title'), body);
    updateFx();
    loadFx();
  }
  function updateFx() {
    var a = el('fxAmt'), f = el('fxFrom'), to = el('fxTo');
    if (!a || !f || !to) return;
    fxAmt = a.value; fxFrom = f.value; fxTo = to.value;
    var amt = parseFloat(a.value); if (!isFinite(amt)) amt = 0;
    var res = amt * krwPer(fxFrom) / krwPer(fxTo);
    var dec = fxTo === 'KRW' ? 0 : (res < 10 ? 4 : 2);
    el('fxResCur').textContent = fxTo + ' · ' + t('cur.' + fxTo);
    el('fxResNum').textContent = (fxTo === 'KRW' ? '₩ ' : '') + fmtNum(res, dec) + (fxTo === 'KRW' ? '' : ' ' + fxTo);
    var rate1 = krwPer(fxFrom) / krwPer(fxTo);
    el('fxRate').textContent = '1 ' + fxFrom + ' = ' + fmtNum(rate1, rate1 < 1 ? 4 : 2) + ' ' + fxTo;
    var st = el('fxStatus');
    var live = !!(S.fxCache && S.fxCache.rates);
    st.classList.toggle('off', !live);
    st.querySelector('span').textContent = live ? (t('fx.live') + ' · ' + t('fx.updated') + ' ' + (S.fxCache.timeText || '')) : t('fx.offline');
  }
  function loadFx() {
    var c = S.fxCache;
    if (c && c.rates && (Date.now() - c.ts) < 6 * 3600 * 1000) { updateFx(); return; }
    if (typeof fetch !== 'function') return;
    fetch('https://open.er-api.com/v6/latest/USD', { cache: 'no-store' })
      .then(function (r) { return r.json(); })
      .then(function (j) {
        if (j && j.rates && j.rates.KRW) {
          S.fxCache = { ts: Date.now(), rates: j.rates, timeText: fmtTime(j.time_last_update_unix || Math.floor(Date.now() / 1000)) };
          save();
          if (sheetType === 'fx') updateFx();
        }
      })
      .catch(function () { if (sheetType === 'fx') updateFx(); });
  }

  /* ----- Subway ----- */
  var subwayCity = 'seoul';
  function openSubwaySheet(cityId) { subwayCity = cityId || subwayCity || 'seoul'; renderSubwaySheet(); }
  function renderSubwaySheet() {
    var c = D.cities.filter(function (x) { return x.id === subwayCity; })[0] || D.cities[0];
    var q = encodeURIComponent(c.q);
    var body = '<div class="sheet-sub">' + esc(t('subway.sub')) + '</div>'
      + '<div class="city-row" style="margin-top:0">' + D.cities.map(function (x) {
        return '<button type="button" class="city-chip' + (x.id === subwayCity ? ' on' : '') + '" data-act="subway-city" data-city="' + x.id + '">' + esc(t('city.' + x.id)) + '</button>';
      }).join('') + '</div>'
      + '<div class="subway-map" style="margin-top:12px">' + subwaySvg() + '</div>'
      + '<div class="stack" style="margin-top:12px">'
      + '<a class="btn btn-pri btn-block" href="' + esc(c.web) + '" target="_blank" rel="noopener">' + iconSvg('map', 16) + '<span>' + esc(t('subway.official')) + '</span>' + arrowSvg + '</a>'
      + '<div class="btn-row" style="margin-top:0"><a class="btn btn-out btn-block" href="https://map.naver.com/p/search/' + q + '" target="_blank" rel="noopener"><span>' + esc(t('subway.naver')) + '</span>' + arrowSvg + '</a><a class="btn btn-out btn-block" href="https://map.kakao.com/?q=' + q + '" target="_blank" rel="noopener"><span>' + esc(t('subway.kakao')) + '</span>' + arrowSvg + '</a></div>'
      + '</div>'
      + '<div class="sos-tip" style="margin-top:12px">' + iconSvg('bulb', 16) + '<span>' + esc(t('subway.tip')) + '</span></div>'
      + '<div class="sheet-sub" style="margin-top:10px;margin-bottom:4px">' + esc(t('subway.hours')) + '</div>';
    if (sheetType === 'subway') setSheetBody(body); else showSheet('subway', t('subway.title'), body);
  }

  /* ----- Korean cards gallery ----- */
  var kcCat = 'all', kcQuery = '';
  function openKCardGallery(cat) { kcCat = cat || 'all'; kcQuery = ''; renderKCardSheet(); }
  function kcListHtml() {
    var q = (kcQuery || '').trim().toLowerCase();
    var list = C.showcards.filter(function (s) {
      if (kcCat !== 'all' && s.group !== kcCat) return false;
      if (!q) return true;
      var hay = [s.id, s.group, s.ko, s.tr.en || '', s.tr.zh || '', s.tr.vi || '', s.tr[S.lang] || ''].join(' ').toLowerCase();
      return hay.indexOf(q) >= 0;
    });
    if (!list.length) return '<div class="empty-msg">' + esc(t('guides.empty', { q: kcQuery })) + '</div>';
    return list.map(function (s) {
      return '<button type="button" class="sc-row" data-act="kc-open" data-id="' + s.id + '">' + iconDisc(s.icon, toneOf(s.icon), 40, 'sc-e')
        + '<span class="sc-main"><span class="sc-ko" style="display:block">' + esc(s.ko) + '</span><span class="sc-tr" style="display:block">' + esc(S.lang === 'ko' ? (s.tr.en || '') : (s.tr[S.lang] || s.tr.en || '')) + '</span></span>'
        + '<span class="chev">' + chev + '</span></button>';
    }).join('');
  }
  function renderKCardSheet() {
    var body = '<div class="sheet-sub">' + esc(t('big.sub')) + '</div>'
      + '<div class="gsearch" style="margin-top:0">' + searchSvgSm + '<input id="kcSearch" type="search" autocomplete="off" placeholder="' + esc(t('tools.kcardsPh')) + '" value="' + esc(kcQuery) + '"></div>'
      + '<div class="chipbar" style="margin:10px 0 2px;padding:0;flex-wrap:wrap;overflow:visible">'
      + ['all'].concat((C.showgroups || []).map(function (g) { return g.id; })).map(function (g) { return '<button type="button" class="gchip' + (kcCat === g ? ' on' : '') + '" data-act="kc-cat" data-cat="' + g + '">' + esc(t('big.cat.' + g)) + '</button>'; }).join('') + '</div>'
      + '<div id="kcList" style="margin-top:8px">' + kcListHtml() + '</div>'
      + '<div class="d2-box" style="margin-top:6px"><div class="d2-title">' + esc(t('big.customTitle')) + '</div>'
      + '<label class="sheet-label" for="kcCustomKo">' + esc(t('big.customKo')) + '</label><textarea id="kcCustomKo" class="field" placeholder="' + esc(t('big.customKoPh')) + '" maxlength="180">' + esc(S.custom ? S.custom.ko : '') + '</textarea>'
      + '<label class="sheet-label" for="kcCustomTr">' + esc(t('big.customTr')) + '</label><input id="kcCustomTr" class="field" type="text" placeholder="' + esc(t('big.customTrPh')) + '" value="' + esc(S.custom ? (S.custom.tr || '') : '') + '" maxlength="140">'
      + '<button type="button" class="btn btn-pri btn-block" data-act="kc-custom" style="margin-top:10px">' + esc(t('big.customBtn')) + '</button></div>';
    if (sheetType === 'kcards') setSheetBody(body); else showSheet('kcards', t('big.title'), body);
  }
  function openCardFromShow(s) {
    openCard({
      icon: s.icon, ko: s.ko,
      tr: S.lang === 'ko' ? '' : (s.tr[S.lang] || s.tr.en || ''),
      tip: (s.tip && (s.tip[S.lang] || '')) || ''
    });
  }
  function openCardPreset(id) { var s = showById(id); if (s) openCardFromShow(s); }
  function submitCustom() {
    var ko = (el('kcCustomKo').value || '').trim();
    var tr = (el('kcCustomTr').value || '').trim();
    if (!ko) { toast(t('toast.needKo')); return; }
    S.custom = { ko: ko, tr: tr }; save();
    openCard({ icon: 'pen', ko: ko, tr: S.lang === 'ko' ? '' : tr, tip: '' });
  }

  /* ----- Medicine ----- */
  function openMedSheet() {
    var body = '<div class="sheet-sub">' + esc(t('med.sub')) + '</div>'
      + D.meds.map(function (m) {
        return '<button type="button" class="sc-row" data-act="med-open" data-id="' + m.id + '">' + iconDisc(m.icon, toneOf(m.icon), 40, 'sc-e')
          + '<span class="sc-main"><span class="sc-ko" style="display:block">' + esc(t(m.k)) + '</span><span class="sc-tr" style="display:block">' + esc(m.ko) + '</span></span>'
          + '<span class="chev">' + chev + '</span></button>';
      }).join('')
      + '<div class="sos-tip" style="margin-top:8px">' + iconSvg('stethoscope', 16) + '<span>' + esc(t('med.note')) + '</span></div>';
    showSheet('meds', t('med.title'), body);
  }

  /* ----- Holidays ----- */
  function openHolidaySheet() {
    var nh = nextHoliday();
    var body = '<div class="sheet-sub">' + esc(t('hol.sub')) + '</div>';
    if (nh) {
      body += '<div class="hol-next"><span class="dd-chip">' + esc(dday(nh.date)) + '</span><span style="flex:1;min-width:0">'
        + '<span style="display:block;font-size:11.5px;opacity:.85;font-weight:600">' + esc(t('hol.next')) + '</span>'
        + '<span style="display:block;font-size:16px;font-weight:800;letter-spacing:-.01em;line-height:1.3">' + esc(t(nh.k)) + '</span>'
        + '<span style="display:block;font-size:12px;opacity:.92;margin-top:2px">' + esc(fmtDateLong(nh.date)) + '</span></span></div>';
    }
    body += '<div class="group-title" style="margin-top:4px">' + esc(t('hol.list')) + '</div>' + D.holidays.map(function (hh) {
      var isNext = nh && nh.date === hh.date;
      var d = parseISO(hh.date);
      return '<div class="hol-row' + (isNext ? ' is-next' : '') + '"><div class="hol-date"><b>' + (d.getMonth() + 1) + '.' + d.getDate() + '</b><span>' + esc(fmtWeekday(hh.date)) + '</span></div>'
        + '<div class="hol-name">' + esc(t(hh.k)) + '</div></div>';
    }).join('');
    body += '<div class="sheet-sub" style="margin-top:12px">' + esc(t('hol.note')) + '</div>';
    showSheet('holidays', t('hol.title'), body);
  }

  /* ----- Sizes & temperature ----- */
  var sizeTab = 'shoes', sizeGender = 'women', sizeMm = 260, tempC = 20;
  function sizeBodyHtml() {
    if (sizeTab === 'shoes') {
      var opts = '';
      for (var mm = 220; mm <= 300; mm += 5) opts += '<option value="' + mm + '"' + (mm === sizeMm ? ' selected' : '') + '>' + mm + ' mm</option>';
      var row = D.shoes.filter(function (r) { return r[0] === sizeMm; })[0] || D.shoes[7];
      var uk = row[1] - 1;
      return '<label class="sheet-label" style="margin-top:0" for="sizeMm">' + esc(t('size.foot')) + '</label><select id="sizeMm" class="field">' + opts + '</select>'
        + '<div class="size-grid">'
        + '<div class="size-cell"><span>' + esc(t('size.usm')) + '</span><b>' + row[1] + '</b></div>'
        + '<div class="size-cell"><span>' + esc(t('size.usw')) + '</span><b>' + row[2] + '</b></div>'
        + '<div class="size-cell"><span>' + esc(t('size.eu')) + '</span><b>' + row[3] + '</b></div>'
        + '<div class="size-cell"><span>' + esc(t('size.uk')) + '</span><b>' + uk + '</b></div>'
        + '<div class="size-cell"><span>' + esc(t('size.vn')) + '</span><b>' + row[3] + '</b></div>'
        + '<div class="size-cell"><span>' + esc(t('size.cn')) + '</span><b>' + row[3] + '</b></div>'
        + '</div>'
        + '<div class="sheet-sub" style="margin-top:12px">' + esc(t('size.shoeNote')) + '</div>';
    }
    if (sizeTab === 'clothes') {
      var rows = D.clothes[sizeGender];
      return '<div class="seg" style="margin-bottom:10px">'
        + '<button type="button" class="' + (sizeGender === 'women' ? 'on' : '') + '" data-act="size-gender" data-g="women">' + esc(t('size.women')) + '</button>'
        + '<button type="button" class="' + (sizeGender === 'men' ? 'on' : '') + '" data-act="size-gender" data-g="men">' + esc(t('size.men')) + '</button></div>'
        + '<table class="ctable"><thead><tr><th>' + esc(t('size.kr')) + '</th><th>' + esc(t('size.us')) + '</th><th>' + esc(t('size.eu')) + '</th><th>' + esc(t('size.cnShort')) + '</th></tr></thead><tbody>'
        + rows.map(function (r) { return '<tr><td>' + r.kr + '</td><td>' + esc(r.us) + '</td><td>' + r.eu + '</td><td>' + esc(r.cn) + '</td></tr>'; }).join('')
        + '</tbody></table><div class="sheet-sub" style="margin-top:10px">' + esc(t('size.clothesNote')) + '</div>';
    }
    var f = Math.round((tempC * 9 / 5 + 32) * 10) / 10;
    return '<div class="temp-grid"><div class="temp-box"><label for="tempC">' + esc(t('size.cToF')) + '</label><input id="tempC" type="number" inputmode="decimal" step="any" value="' + tempC + '"></div>'
      + '<div class="temp-box"><label for="tempF">' + esc(t('size.fToC')) + '</label><input id="tempF" type="number" inputmode="decimal" step="any" value="' + f + '"></div></div>'
      + '<div class="sheet-sub" style="margin-top:12px">' + esc(t('size.tempNote')) + '</div>';
  }
  function renderSizeSheet() {
    var body = '<div class="size-tabs">' + ['shoes', 'clothes', 'temp'].map(function (k) {
      return '<button type="button" class="' + (sizeTab === k ? 'on' : '') + '" data-act="size-tab" data-k="' + k + '">' + esc(t('size.tab.' + k)) + '</button>';
    }).join('') + '</div>' + sizeBodyHtml();
    if (sheetType === 'sizes') setSheetBody(body); else showSheet('sizes', t('size.title'), body);
  }
  function openSizeSheet() { renderSizeSheet(); }

  /* ----- Wage calculator ----- */
  var wageHourly = 10700, wageHours = 20, wageCourse = 'c1', wageMet = false;
  function updateWage() {
    var hi = el('wageHourly'), hr = el('wageHours');
    if (!hi || !hr) return;
    wageHourly = Math.max(0, parseFloat(hi.value) || 0);
    wageHours = Math.max(0, parseFloat(hr.value) || 0);
    var holHours = wageHours >= 15 ? Math.min(wageHours, 40) / 40 * 8 : 0;
    var hol = holHours * wageHourly;
    var week = wageHours * wageHourly + hol;
    var month = (wageHours + holHours) * (209 / 48) * wageHourly;
    el('wageHol').textContent = '₩ ' + fmtNum(hol, 0);
    el('wageWeek').textContent = '₩ ' + fmtNum(week, 0);
    el('wageMonth').textContent = '₩ ' + fmtNum(month, 0);
    var msg = '';
    if (wageHourly < 10700) msg += '<div class="warn-line">' + iconSvg('alert', 15) + '<span>' + esc(t('wage.belowMin')) + '</span></div>';
    if (wageHours < 15) msg += '<div class="warn-line">' + iconSvg('alert', 15) + '<span>' + esc(t('wage.noHoliday')) + '</span></div>';
    el('wageMsg').innerHTML = msg;
    var cs = el('wageCourse'), mt = el('wageMet');
    if (cs) wageCourse = cs.value; if (mt) wageMet = mt.checked;
    var lim = wageCourse === 'c3' ? (wageMet ? 30 : 15) : (wageMet ? 25 : 10);
    el('d2Limit').textContent = t('wage.weekdayLimit', { h: lim }) + ' · ' + t('wage.unlimited');
    var st = el('d2Status');
    if (wageHours > lim) st.innerHTML = '<div class="warn-line">' + esc(t('wage.overLimit')) + '</div>';
    else st.innerHTML = '<div class="ok-line">' + esc(t('wage.underLimit')) + '</div>';
  }
  function renderWageSheet() {
    var body = '<div class="sheet-sub">' + esc(t('wage.minWage')) + '</div>'
      + '<div class="wage-grid"><label><span class="sheet-label" style="margin-top:0" for="wageHourly">' + esc(t('wage.hourly')) + '</span><input id="wageHourly" class="field" type="number" inputmode="numeric" min="0" step="10" value="' + wageHourly + '"></label>'
      + '<label><span class="sheet-label" style="margin-top:0" for="wageHours">' + esc(t('wage.hours')) + '</span><input id="wageHours" class="field" type="number" inputmode="numeric" min="0" max="80" step="1" value="' + wageHours + '"></label></div>'
      + '<div class="wage-out"><div class="wage-cell big"><span>' + esc(t('wage.monthly')) + '</span><b id="wageMonth"></b></div>'
      + '<div class="wage-cell"><span>' + esc(t('wage.holidayPay')) + '</span><b id="wageHol"></b></div>'
      + '<div class="wage-cell"><span>' + esc(t('wage.weeklyTotal')) + '</span><b id="wageWeek"></b></div></div>'
      + '<div id="wageMsg"></div>'
      + '<div class="d2-box"><div class="d2-title">' + esc(t('wage.d2Title')) + '</div>'
      + '<label class="sheet-label" style="margin-top:0" for="wageCourse">' + esc(t('wage.d2Course')) + '</label>'
      + '<select id="wageCourse" class="field"><option value="c1"' + (wageCourse === 'c1' ? ' selected' : '') + '>' + esc(t('wage.c1')) + '</option><option value="c2"' + (wageCourse === 'c2' ? ' selected' : '') + '>' + esc(t('wage.c2')) + '</option><option value="c3"' + (wageCourse === 'c3' ? ' selected' : '') + '>' + esc(t('wage.c3')) + '</option></select>'
      + '<label class="switch"><input id="wageMet" type="checkbox"' + (wageMet ? ' checked' : '') + '><span><b>' + esc(t('wage.met')) + '</b><span class="switch-hint">' + esc(t('wage.metHint')) + '</span></span></label>'
      + '<div class="ok-line" id="d2Limit"></div><div id="d2Status"></div>'
      + '<div class="sheet-sub" style="margin-top:10px;margin-bottom:0">' + esc(t('wage.d2Foot')) + '</div></div>'
      + '<div class="sheet-sub" style="margin-top:12px">' + esc(t('wage.note')) + '</div>';
    if (sheetType === 'wage') setSheetBody(body); else showSheet('wage', t('wage.title'), body);
    updateWage();
  }
  function openWageSheet() { renderWageSheet(); }

  /* ----- Guide detail ----- */
  function openGuideDetail(id) {
    var c = cardById(id); if (!c) return;
    var sub = c.sub[S.lang] || c.sub.en || '';
    var desc = c.desc[S.lang] || c.desc.en || '';
    var langsTxt = (c.langs || []).map(function (l) { return l === 'en' ? 'English' : l === 'zh' ? '中文' : l === 'vi' ? 'Tiếng Việt' : l === 'ko' ? '한국어' : l === 'th' ? 'ภาษาไทย' : l; }).join(' · ');
    var body = '<div class="sheet-sub" style="margin-bottom:8px">' + esc(sub) + '</div>'
      + '<p style="font-size:13.5px;line-height:1.65;margin:0 0 10px">' + esc(desc) + '</p>'
      + '<div class="gc-badges" style="margin-top:0">' + guideBadges(c) + '</div>'
      + '<div class="sheet-sub langs-line" style="margin-top:10px">' + iconSvg('globe', 14) + '<span>' + esc(langsTxt) + '</span></div>'
      + '<div class="stack" style="margin-top:12px">'
      + (c.id === 'fx-calc'
        ? '<button type="button" class="btn btn-pri btn-block" data-act="open-fx">' + iconSvg('exchange', 16) + '<span>' + esc(t('tool.fx')) + '</span></button>'
        : '<a class="btn btn-pri btn-block" href="' + esc(c.url) + '" target="_blank" rel="noopener"><span>' + esc(t('guide.open')) + '</span>' + arrowSvg + '</a>')
      + (c.phone ? '<a class="btn btn-out btn-block" href="tel:' + esc(c.phone) + '">' + iconSvg('phone', 15) + '<span>' + esc(t('guide.call')) + ' ' + esc(c.phone) + '</span></a>' : '')
      + (c.showcard ? '<button type="button" class="btn btn-soft btn-block" data-act="guide-show" data-sc="' + esc(c.showcard) + '">' + iconSvg('chat', 16) + '<span>' + esc(t('guide.show')) + '</span></button>' : '')
      + '</div>';
    showSheet('guide', c.name, body);
  }

  /* ----- Call confirm ----- */
  function openCallSheet(key) {
    var map = {
      '112': { icon: 'police', tone: 'rose', tel: '112', intl: '' },
      '119': { icon: 'flame', tone: 'amber', tel: '119', intl: '' },
      '1330': { icon: 'headset', tone: 'sky', tel: '1330', intl: '+82-2-1330' },
      '1345': { icon: 'passport', tone: 'violet', tel: '1345', intl: '+82-2-1345' }
    };
    var m = map[key]; if (!m) return;
    var name = t('sos.' + key + '.name'), desc = t('sos.' + key + '.desc');
    var body = '<div class="call-hero">' + iconDisc(m.icon, m.tone, 74)
      + '<div class="call-num">' + esc(key) + '</div>'
      + '<div class="call-name">' + esc(name) + '</div></div>'
      + '<div class="call-desc">' + esc(desc) + '</div>'
      + '<a class="btn btn-red btn-block" href="tel:' + m.tel + '">' + iconSvg('phone', 16) + '<span>' + esc(t('sos.confirmCall', { num: key })) + '</span></a>'
      + (m.intl ? '<div class="sheet-sub" style="text-align:center;margin-top:10px;margin-bottom:0">' + esc(t('sos.intl', { num: m.intl })) + '</div>'
        : '<div class="sheet-sub" style="text-align:center;margin-top:10px;margin-bottom:0">' + esc(t('sos.free')) + '</div>');
    showSheet('call', t('sos.confirm', { name: name }), body);
  }

  /* ---------------- Q&A board (Cloudflare D1 + Pages Functions) ---------------- */
  var QA_CATS = ['all', 'nophone', 'arrival', 'visa', 'hospital', 'work'];
  var QA_TONE = { nophone: 'amber', arrival: 'teal', visa: 'blue', hospital: 'rose', work: 'violet', other: 'slate' };
  var QA = { cat: 'all', tempCat: null, query: '', open: null, items: null, live: false, loading: false, failed: false, userCat: false };

  function qaNorm(x, seed) {
    return {
      key: (seed ? 's' : 'u') + x.id, id: x.id, cat: x.category || 'other', lang: x.lang || 'en',
      nickname: x.nickname || 'Anonymous', q: x.question || '', a: x.answer || '',
      seed: !!seed, verified: x.verified_date || ''
    };
  }
  function qaSeedRows(lang) {
    var all = QASEED.items || [], out = [], i, x;
    for (i = 0; i < all.length; i++) { x = all[i]; if (x.lang === lang) out.push(qaNorm(x, true)); }
    if (!out.length) for (i = 0; i < all.length; i++) { x = all[i]; if (x.lang === 'en') out.push(qaNorm(x, true)); }
    return out;
  }
  function qaRows() {
    if (QA.items) {
      var out = [], i, x;
      for (i = 0; i < QA.items.length; i++) {
        x = QA.items[i];
        if (x.is_seed) { if (x.lang === S.lang) out.push(qaNorm(x, true)); }
        else out.push(qaNorm(x, false));
      }
      if (out.length) return out;
    }
    return qaSeedRows(S.lang);
  }
  function qaFiltered() {
    var q = QA.query.trim().toLowerCase();
    var cat = QA.tempCat || QA.cat;
    return qaRows().filter(function (r) {
      if (cat !== 'all' && r.cat !== cat) return false;
      if (q && (r.q + ' ' + r.a + ' ' + (r.nickname || '')).toLowerCase().indexOf(q) < 0) return false;
      return true;
    });
  }
  function qaCardHtml(r) {
    var open = QA.open === r.key;
    var cat = t('qa.cat.' + r.cat);
    var h = '<div class="qa-card' + (open ? ' open' : '') + '">';
    h += '<button type="button" class="qa-q" data-act="qa-toggle" data-key="' + esc(r.key) + '" aria-expanded="' + (open ? 'true' : 'false') + '">'
      + '<span class="qa-q-top"><span class="qa-cat tone-' + (QA_TONE[r.cat] || 'slate') + '">' + esc(cat) + '</span>'
      + (r.verified ? '<span class="qa-ver">' + iconSvg('check', 11) + '<span>' + esc(t('qa.verifiedLbl', { d: r.verified })) + '</span></span>' : (r.a ? '<span class="qa-ver">' + iconSvg('check', 11) + '<span>' + esc(t('qa.answered')) + '</span></span>' : ''))
      + '</span>'
      + '<span class="qa-qtext">' + esc(r.q) + '</span>'
      + '<span class="qa-q-foot"><span class="qa-by">' + esc(t('qa.by', { n: r.nickname })) + '</span><span class="chev qa-chev' + (open ? ' open' : '') + '">' + chev + '</span></span>'
      + '</button>';
    if (open) {
      h += '<div class="qa-a">';
      if (r.a) {
        h += '<p class="qa-atext">' + esc(r.a) + '</p>'
          + '<div class="qa-a-foot">' + iconSvg('check', 11) + '<span>' + esc(t('qa.verifiedLbl', { d: r.verified || QASEED.verified || '' })) + '</span><span class="qa-dot">·</span><span>' + esc(t('qa.by', { n: r.nickname })) + '</span></div>';
      } else {
        h += '<p class="qa-atext qa-pending">' + esc(t('qa.noAnswer')) + '</p>';
      }
      h += '</div>';
    }
    h += '</div>';
    return h;
  }
  function qaListHtml() {
    var rows = qaFiltered();
    if (!rows.length) return '<div class="empty-msg">' + esc(t('qa.empty')) + '</div>';
    return rows.map(qaCardHtml).join('');
  }
  function qaOfflineHtml() {
    return QA.failed ? '<div class="qa-offline">' + iconSvg('bulb', 14) + '<span>' + esc(t('qa.offlineNote')) + '</span></div>' : '';
  }
  function qaSheetHtml() {
    var h = '<div class="sheet-sub qa-intro">' + esc(t('qa.bannerSub')) + '</div>';
    h += '<div class="gsearch qa-search">' + searchSvgSm + '<input id="qaSearch" type="search" autocomplete="off" placeholder="' + esc(t('qa.searchPh')) + '" value="' + esc(QA.query) + '" aria-label="' + esc(t('qa.searchPh')) + '"></div>';
    h += '<div class="chipbar qa-chips">' + QA_CATS.map(function (c) {
      return '<button type="button" class="gchip' + (!QA.tempCat && QA.cat === c ? ' on' : '') + '" data-act="qa-cat" data-cat="' + c + '">' + esc(t('qa.cat.' + c)) + '</button>';
    }).join('') + '</div>';
    h += '<button type="button" class="btn btn-pri btn-block qa-ask-btn" data-act="qa-ask">' + iconSvg('chat', 16) + '<span>' + esc(t('qa.askBtn')) + '</span></button>';
    h += '<div id="qaOffline">' + qaOfflineHtml() + '</div>';
    h += '<div id="qaList" class="qa-list">' + qaListHtml() + '</div>';
    h += '<div class="foot-note qa-foot">' + esc(t('qa.footNote')) + '</div>';
    return h;
  }
  function refreshQAList() {
    var l = el('qaList'); if (l) l.innerHTML = qaListHtml();
    var o = el('qaOffline'); if (o) o.innerHTML = qaOfflineHtml();
  }
  function openQASheet(opts) {
    opts = opts || {};
    if (opts.cat) { QA.cat = opts.cat; QA.userCat = true; }
    QA.tempCat = null;
    /* one-off filter (e.g. show a featured question) without touching the default chip —
       only needed when that question is not already visible under the default chip */
    if (opts.tempCat) {
      var tc = opts.tempCat;
      if (opts.open) {
        var rows0 = qaRows();
        for (var ri = 0; ri < rows0.length; ri++) if (rows0[ri].key === opts.open) {
          if (QA.cat === 'all' || rows0[ri].cat === QA.cat) tc = null;
          break;
        }
      }
      QA.tempCat = tc;
    }
    if (opts.userCat) QA.userCat = true;
    QA.open = opts.open || null;
    QA.query = opts.query || '';
    showSheet('qa', t('qa.title'), qaSheetHtml());
    loadQA();
    if (QA.open) setTimeout(function () {
      var c = document.querySelector('#sheetRoot .qa-card.open');
      if (c) { try { c.scrollIntoView({ block: 'center' }); } catch (e) {} }
    }, 40);
  }
  function loadQA() {
    if (QA.items || QA.loading) return;
    if (typeof fetch !== 'function') { QA.failed = true; return; }
    QA.loading = true;
    fetch('/api/qa?limit=100', { headers: { 'Accept': 'application/json' } })
      .then(function (r) { if (!r.ok) throw new Error('http ' + r.status); return r.json(); })
      .then(function (j) {
        if (!j || !Array.isArray(j.items)) throw new Error('bad payload');
        QA.items = j.items; QA.live = true; QA.failed = false; QA.loading = false;
        if (sheetType === 'qa') refreshQAList();
      })
      .catch(function () {
        QA.loading = false;
        if (!QA.items) QA.failed = true;
        if (sheetType === 'qa') refreshQAList();
      });
  }
  function askCatOptions(sel) {
    return ['nophone', 'arrival', 'visa', 'hospital', 'work', 'other'].map(function (c) {
      return '<option value="' + c + '"' + (c === sel ? ' selected' : '') + '>' + esc(t('qa.cat.' + c)) + '</option>';
    }).join('');
  }
  function askSheetHtml(preset) {
    var h = '<div class="sheet-sub qa-intro">' + esc(t('qa.askSub')) + '</div>';
    h += '<label class="sheet-label" for="qaCat">' + esc(t('qa.f.category')) + '</label>'
      + '<select id="qaCat" class="field">' + askCatOptions(preset) + '</select>';
    h += '<label class="sheet-label" for="qaNickname">' + esc(t('qa.f.nickname')) + '</label>'
      + '<input id="qaNickname" class="field" type="text" maxlength="24" autocomplete="off" placeholder="' + esc(t('qa.f.nicknamePh')) + '">';
    h += '<div class="qa-warn">' + iconSvg('alert', 15) + '<span>' + esc(t('qa.warn')) + '</span></div>';
    h += '<label class="sheet-label" for="qaQuestion">' + esc(t('qa.f.question')) + '</label>'
      + '<textarea id="qaQuestion" class="field qa-textarea" maxlength="500" placeholder="' + esc(t('qa.f.questionPh')) + '"></textarea>'
      + '<div class="qa-count" id="qaCount">0 / 500</div>';
    h += '<div class="qa-hp" aria-hidden="true"><label for="qaWebsite">Website</label><input id="qaWebsite" name="website" type="text" tabindex="-1" autocomplete="off"></div>';
    h += '<div id="qaErr" class="qa-err" role="alert" hidden></div>';
    h += '<div class="sheet-foot"><button type="button" class="btn btn-out" data-act="close-sheet">' + esc(t('common.cancel')) + '</button><button type="button" id="qaSubmit" class="btn btn-pri" data-act="qa-submit">' + esc(t('qa.submit')) + '</button></div>';
    return h;
  }
  function openAskSheet(preset) {
    var p = preset || (QA.cat !== 'all' ? QA.cat : 'nophone');
    if (p === 'all' || ['nophone', 'arrival', 'visa', 'hospital', 'work', 'other'].indexOf(p) < 0) p = 'nophone';
    showSheet('qaask', t('qa.askTitle'), askSheetHtml(p));
  }
  function qaErr(msg) {
    var e = el('qaErr'); if (!e) return;
    if (!msg) { e.hidden = true; e.textContent = ''; return; }
    e.textContent = msg; e.hidden = false;
  }
  var QA_PII = [/(?:\+?82[-\s.]?)?0?1[016789][-\s.]?\d{3,4}[-\s.]?\d{4}/, /\+\d{1,3}[-\s.]?\d{2,4}[-\s.]?\d{3,4}[-\s.]?\d{3,4}/, /\b\d{2,3}[-\s.]\d{3,4}[-\s.]\d{4}\b/, /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/, /\b[A-Z]{1,2}[-\s]?\d{7,8}\b/, /\b\d{6}[-\s]?[1-8]\d{6}\b/];
  function submitAsk() {
    var qEl = el('qaQuestion'); if (!qEl) return;
    var q = (qEl.value || '').replace(/\s+/g, ' ').trim();
    var nick = ((el('qaNickname') && el('qaNickname').value) || '').replace(/\s+/g, ' ').trim().slice(0, 24);
    var cat = (el('qaCat') && el('qaCat').value) || 'other';
    var hp = (el('qaWebsite') && el('qaWebsite').value) || '';
    if (q.length < 8) { qaErr(t('qa.err.short')); return; }
    if (q.length > 500) { qaErr(t('qa.err.long')); return; }
    for (var i = 0; i < QA_PII.length; i++) { if (QA_PII[i].test(q) || QA_PII[i].test(nick)) { qaErr(t('qa.err.pii')); return; } }
    qaErr('');
    var btn = el('qaSubmit'); if (btn) { btn.disabled = true; btn.style.opacity = '.6'; }
    fetch('/api/qa', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ category: cat, nickname: nick, question: q, lang: S.lang, website: hp }) })
      .then(function (r) {
        return r.json().catch(function () { return {}; }).then(function (j) { return { ok: r.ok, status: r.status, j: j || {} }; });
      })
      .then(function (res) {
        if (btn) { btn.disabled = false; btn.style.opacity = ''; }
        if (res.ok && res.j && res.j.ok) {
          QA.items = null; QA.live = false; QA.failed = false;
          if (sheetType === 'qaask') showAskThanks();
          return;
        }
        var code = res.j && res.j.error;
        if (code === 'personal_info') qaErr(t('qa.err.pii'));
        else if (code === 'question_length') qaErr(t('qa.err.short'));
        else if (res.status === 429 || code === 'rate_limited') qaErr(t('qa.err.rate'));
        else qaErr(t('qa.err.generic'));
      })
      .catch(function () {
        if (btn) { btn.disabled = false; btn.style.opacity = ''; }
        qaErr(t('qa.err.network'));
      });
  }
  function showAskThanks() {
    var body = '<div class="qa-thanks">' + iconDisc('check', 'teal', 64)
      + '<div class="qa-thanks-t">' + esc(t('qa.thanks')) + '</div>'
      + '<div class="qa-thanks-s">' + esc(t('qa.thanksSub')) + '</div></div>'
      + '<div class="stack"><button type="button" class="btn btn-pri btn-block" data-act="open-qa">' + iconSvg('chat', 16) + '<span>' + esc(t('qa.thanksBtn')) + '</span></button>'
      + '<button type="button" class="btn btn-out btn-block" data-act="close-sheet">' + esc(t('common.close')) + '</button></div>';
    showSheet('qaask', t('qa.askTitle'), body);
  }

  /* ---------------- full-screen show card ---------------- */
  var curCard = null;
  function syncScrollLock() {
    var open = el('sheetRoot').classList.contains('open') || el('cardRoot').classList.contains('open') || (!!el('searchRoot') && el('searchRoot').classList.contains('open'));
    document.body.style.overflow = open ? 'hidden' : '';
  }
  function openCard(o) {
    curCard = o;
    var cr = el('cardRoot');
    cr.classList.remove('billboard'); cr.classList.add('open');
    cr.innerHTML = '<div class="card-top"><button type="button" class="cbtn" data-act="card-close">' + iconSvg('x', 14) + '<span>' + esc(t('common.close')) + '</span></button><span class="spacer"></span>'
      + '<button type="button" class="cbtn" data-act="card-billboard">' + iconSvg('sun', 15) + '<span>' + esc(t('big.billboard')) + '</span></button>'
      + '<button type="button" class="cbtn" data-act="card-listen">' + iconSvg('speaker', 15) + '<span>' + esc(t('common.listen')) + '</span></button></div>'
      + '<div class="card-body">' + (o.icon ? iconDisc(o.icon, toneOf(o.icon), 78, 'card-icon') : '')
      + '<div class="card-ko">' + esc(o.ko) + '</div>'
      + (o.tr ? '<div class="card-tr">' + esc(o.tr) + '</div>' : '')
      + (o.tip ? '<div class="card-tip">' + esc(o.tip) + '</div>' : '')
      + '</div><div class="card-hint">' + esc(t('big.hint')) + '</div>';
    syncScrollLock();
  }
  function closeCard() {
    var cr = el('cardRoot'); cr.classList.remove('open'); cr.classList.remove('billboard'); cr.innerHTML = '';
    curCard = null;
    if ('speechSynthesis' in window) { try { window.speechSynthesis.cancel(); } catch (e) {} }
    syncScrollLock();
  }
  /* ---------------- TTS (speechSynthesis) — exact BCP-47 codes + graceful fallback ---------------- */
  var TTS_BCP47 = { en: 'en-US', zh: 'zh-CN', vi: 'vi-VN', ko: 'ko-KR', th: 'th-TH' };
  var TTS_VOICE_EVENT = false;
  function ttsCode(lang) { return TTS_BCP47[lang] || TTS_BCP47[S.lang] || 'en-US'; }
  function ttsVoiceFor(code) {
    /* returns { state: 'unsupported' | 'no-voice' | 'ok', voice } */
    if (!('speechSynthesis' in window) || typeof window.SpeechSynthesisUtterance === 'undefined') return { state: 'unsupported', voice: null };
    var vs = [];
    try {
      if (!TTS_VOICE_EVENT) {
        TTS_VOICE_EVENT = true;
        try { window.speechSynthesis.addEventListener('voiceschanged', function () { /* voices arrive late on Chrome */ }); } catch (e0) {}
      }
      vs = window.speechSynthesis.getVoices() || [];
    } catch (e) { vs = []; }
    if (!vs.length) return { state: 'ok', voice: null };   /* list not loaded yet — let the browser pick; onerror falls back */
    var want = String(code).toLowerCase(), base = want.split('-')[0], exact = null, prefix = null;
    for (var i = 0; i < vs.length; i++) {
      var vl = String(vs[i].lang || '').replace('_', '-').toLowerCase();
      if (vl === want) { exact = vs[i]; break; }
      if (!prefix && vl.split('-')[0] === base) prefix = vs[i];
    }
    if (exact || prefix) return { state: 'ok', voice: exact || prefix };
    return { state: 'no-voice', voice: null };
  }
  function speak(text, lang) {
    var code = ttsCode(lang || 'ko');
    var v = ttsVoiceFor(code);
    if (v.state === 'unsupported' || v.state === 'no-voice') { toast(t('toast.tts')); return false; }
    try {
      window.speechSynthesis.cancel();
      var u = new window.SpeechSynthesisUtterance(String(text || ''));
      u.lang = code; u.rate = 0.9;
      if (v.voice) u.voice = v.voice;
      u.onerror = function () { toast(t('toast.tts')); };
      window.speechSynthesis.speak(u);
      return true;
    } catch (e) { toast(t('toast.tts')); return false; }
  }

  /* ---------------- toast ---------------- */
  var toastTimer = null;
  function toast(msg) {
    var te = el('toast'); te.textContent = msg; te.classList.add('on');
    clearTimeout(toastTimer); toastTimer = setTimeout(function () { te.classList.remove('on'); }, 2200);
  }

  /* ---------------- First 14 Days — visa-aware checklist (v6) ---------------- */
  var CHK_BY_VISA = {
    d4: ['save-numbers', 'tmoney', 'wifi', 'school-office', 'arc-book', 'arc-apply', 'phone', 'bank', 'nhis', 'address', 'part-time-permit'],
    e9: ['save-numbers', 'tmoney', 'wifi', 'arc-book', 'arc-apply', 'phone', 'bank', 'nhis', 'contract-rules', 'wage-check', 'address'],
    h1: ['save-numbers', 'tmoney', 'wifi', 'arc-book', 'arc-apply', 'phone', 'bank', 'h1-jobs', 'h1-jobcenter', 'address'],
    tour: ['save-numbers', 'esim', 'exchange', 'tmoney', 'wifi', 'map-app', 'taxi-app', 'call-1330', 'delivery-app', 'tax-refund'],
    other: ['save-numbers', 'tmoney', 'wifi', 'arc-book', 'arc-apply', 'phone', 'bank', 'nhis', 'address']
  };
  var CHK_AUTO = { 'arc-apply': 'arc', 'arc-book': 'arc', 'phone': 'phone', 'bank': 'bank' };
  function chkModel() {
    var st = S.status;
    var visa = effectiveVisa();
    var ids = CHK_BY_VISA[visa] || CHK_BY_VISA.other;
    var items = [], done = 0, next = null;
    for (var i = 0; i < ids.length; i++) {
      var id = ids[i], auto = !!(CHK_AUTO[id] && st[CHK_AUTO[id]] === 1), manual = !!S.checks[id];
      var on = auto || manual;
      if (on) done++;
      if (!on && !next) next = id;
      items.push({ id: id, auto: auto, manual: manual, on: on });
    }
    return { visa: visa, items: items, done: done, total: items.length, next: next };
  }
  function checklistHtml() {
    var m = chkModel();
    var pct = m.total ? Math.round(m.done / m.total * 100) : 0;
    var h = '<div class="card chk-card v6-chk">';
    h += '<div class="chk-top"><div class="v6-chk-head"><span class="v6-chk-for">' + esc(t('v6.chk.for', { visa: gt('v.' + m.visa) })) + '</span>'
      + '<span class="chk-count">' + esc(t('pocket.progress', { done: m.done, total: m.total })) + '</span></div>'
      + '<div class="pbar"><i style="width:' + pct + '%"></i></div></div>';
    if (!m.next) h += '<div class="v6-chk-done">' + iconSvg('check', 15) + '<span>' + esc(t('v6.chk.allDone')) + '</span></div>';
    else h += '<div class="v6-chk-next"><span class="v6-chk-next-tag">' + esc(t('v6.chk.next')) + '</span><span class="v6-chk-next-t">' + esc(t('v6.chk.' + m.next)) + '</span></div>';
    for (var i = 0; i < m.items.length; i++) {
      var it = m.items[i];
      h += '<button type="button" class="chk-item' + (it.on ? ' on' : '') + (it.id === m.next ? ' is-next' : '') + '" data-act="chk-toggle" data-id="' + esc(it.id) + '" aria-pressed="' + (it.on ? 'true' : 'false') + '">'
        + '<span class="chk-box">' + checkSvg + '</span>'
        + '<span class="chk-txt">' + esc(t('v6.chk.' + it.id)) + (it.id === m.next ? ' <span class="v6-chk-nextpill">' + esc(t('v6.chk.nextOne')) + '</span>' : '') + '</span>'
        + (it.auto ? '<span class="v6-chk-auto">' + esc(t('v6.chk.auto')) + '</span>' : '')
        + '</button>';
    }
    h += '<div class="v6-chk-hint">' + esc(t('v6.chk.tapHint')) + '</div></div>';
    return h;
  }
  function refreshChecklist() {
    var c = el('v6Checklist'); if (c) c.innerHTML = checklistHtml();
    var p = el('walletCheckPill');
    if (p) { var m = chkModel(); p.innerHTML = walletCheckPillHtml(); p.setAttribute('aria-label', t('v6.wallet.chkAria', { done: m.done, total: m.total })); }
  }
  function toggleCheck(id) {
    var m = chkModel(), it = null;
    for (var i = 0; i < m.items.length; i++) if (m.items[i].id === String(id)) it = m.items[i];
    if (!it) return;
    if (it.auto) { toast(t('v6.chk.autoHint')); return; }
    if (S.checks[it.id]) delete S.checks[it.id]; else S.checks[it.id] = true;
    save();
    refreshChecklist();
  }

  /* ---------------- Outdated? report (localStorage kp_reports_v6) ---------------- */
  function loadReports() {
    try { var r = JSON.parse(localStorage.getItem(REPORTS_KEY) || '[]'); return Array.isArray(r) ? r : []; } catch (e) { return []; }
  }
  function saveReports(list) { try { localStorage.setItem(REPORTS_KEY, JSON.stringify(list)); } catch (e) {} }
  function reportFind(id) {
    var l = loadReports();
    for (var i = 0; i < l.length; i++) if (l[i] && l[i].id === id) return l[i];
    return null;
  }
  function reportBtnHtml(id, cls) {
    var rep = reportFind(id);
    var lab = rep ? t('v6.report.done') : t('v6.report');
    return '<button type="button" class="genui-report' + (rep ? ' is-done' : '') + (cls ? ' ' + cls : '') + '" data-act="g-report" data-id="' + esc(id) + '"'
      + (rep ? ' disabled aria-pressed="true"' : ' aria-pressed="false"') + ' aria-label="' + esc(t('v6.report.aria', { title: gItemTitle(id) })) + '">'
      + iconSvg('alertCircle', 12) + '<span>' + esc(lab) + '</span></button>';
  }
  function gItemTitle(id) { var it = gItem(id); return it ? gL(it.title) : id; }
  function reportOutdated(id) {
    if (!id) return;
    var list = loadReports(), exists = false;
    for (var i = 0; i < list.length; i++) if (list[i] && list[i].id === id) { exists = true; break; }
    var rec = { id: id, ts: new Date().toISOString(), lang: S.lang, visa: S.status.visa, day: S.status.day };
    if (!exists) { list.push(rec); saveReports(list); }
    /* D1 wiring on deploy only — v6.0.0 keeps REPORT_API_ENDPOINT = '' so nothing is sent to production */
    if (REPORT_API_ENDPOINT && typeof fetch === 'function' && /^https?:$/.test(location.protocol)) {
      try { fetch(REPORT_API_ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(rec) }).catch(function () {}); } catch (e) {}
    }
    var btns = document.querySelectorAll('[data-act="g-report"][data-id="' + id + '"]');
    for (var b = 0; b < btns.length; b++) {
      btns[b].classList.add('is-done'); btns[b].disabled = true; btns[b].setAttribute('aria-pressed', 'true');
      var sp = btns[b].querySelector('span'); if (sp) sp.textContent = t('v6.report.done');
    }
    toast(exists ? t('v6.report.already') : t('v6.report.doneToast'));
  }

  /* ---------------- My Status — sheet + sync ---------------- */
  function statusQaCat() {
    /* E-9 / H-1 used to land on 'work' (a D-2 student question) — map them to the visa Q&A instead */
    var map = { d4: 'visa', e9: 'visa', h1: 'visa', tour: 'arrival', other: 'visa' };
    return map[effectiveVisa()] || 'visa';
  }
  function modeRowHtml() {
    var cur = statusMode(), ov = S.status.modeOverride;
    var h = '<div class="v6-mode-row"><div class="v6-mode-top"><span class="genui-lbl">' + esc(t('pocket.mode')) + '</span>';
    if (ov) h += '<button type="button" class="v6-mode-auto" data-act="status-mode" data-m="auto">' + iconSvg('reset', 12) + '<span>' + esc(t('v6.status.auto')) + '</span></button>';
    h += '</div><div class="seg v6-mode-seg">'
      + '<button type="button" class="' + (cur === 'living' ? 'on' : '') + '" data-act="status-mode" data-m="living">' + esc(t('pocket.livingShort')) + '</button>'
      + '<button type="button" class="' + (cur === 'visit' ? 'on' : '') + '" data-act="status-mode" data-m="visit">' + esc(t('pocket.visitShort')) + '</button>'
      + '</div>';
    /* v8.1 — one plain line instead of the old jargon note */
    var one = ov ? t('v6.status.modeManual', { m: t(cur === 'visit' ? 'pocket.visitShort' : 'pocket.livingShort') }) : t('v6.status.modeAuto');
    h += '<div class="v6-mode-note' + (ov ? ' v6-mode-warn' : '') + '">' + esc(one) + '</div>';
    h += '</div>';
    return h;
  }
  /* ---------------- v8.2 — "지금 딱 1개만 하면 돼요" solution card (replaces the three dead number boxes) ---------------- */
  function solUnlockCount(keys) {
    /* real simulation: switch on ONLY these flags and count how many blocked apps open up */
    var before = genuiAllEntries('').blocked.length;
    var saved = {}, i;
    for (i = 0; i < keys.length; i++) { saved[keys[i]] = S.status[keys[i]]; S.status[keys[i]] = 1; }
    var after = genuiAllEntries('').blocked.length;
    for (var k in saved) S.status[k] = saved[k];
    return Math.max(0, before - after);
  }
  function solThings(keys) {
    var out = [];
    for (var i = 0; i < keys.length; i++) out.push(keys[i] === 'phone' ? gt('sol.have.phone') : keys[i] === 'arc' ? gt('sol.have.arc') : gt('sol.have.bank'));
    return out.join(gt('sol.join'));
  }
  function eaNeedState() {
    /* tour only: e-Arrival still to do / inside the D-3 window → 'todo' | 'window'; otherwise 'exempt' | 'past' */
    var v = v7State();
    if (v.eaExempt === 'arc' || v.eaExempt === 'keta' || v.eaExempt === 'crew') return 'exempt';
    if (isISO(v.eaDate)) return daysTo(v.eaDate) >= -2 ? 'window' : 'past';
    return S.status.day === 0 ? 'todo' : 'past';
  }
  /* checklist step → action card that actually has a link or Korean card (others land on the pocket checklist row) */
  var SOL_CHK_ITEM = {
    tmoney: 'tmoney', 'arc-book': 'hikorea-booking', 'arc-apply': 'arc', phone: 'phone-number', bank: 'bank-account',
    nhis: 'nhis', address: 'address-change', 'part-time-permit': 'time-work-permit', 'wage-check': 'minwage',
    'map-app': 'naver-map', 'taxi-app': 'kakaot', 'call-1330': 'call-1330', 'delivery-app': 'delivery'
  };
  function solModel() {
    var visa = effectiveVisa(), st = S.status, m = chkModel();
    var out = { visa: visa, kind: '', item: '', n: 0, done: m.done, total: m.total, next: m.next || '' };
    if (visa === 'tour') {
      var ea = eaNeedState();
      if (ea === 'todo' || ea === 'window') { out.kind = 'ea'; return out; }
      var ent = genuiAllEntries('');
      out.kind = 'arrive';
      out.n = ent.works.length;
      out.item = ent.works.length ? ent.works[0].it.id : '';
      return out;
    }
    if (!st.phone) { out.kind = 'phone'; out.item = 'phone-number'; out.n = solUnlockCount(['phone']); return out; }
    if (!st.arc) { out.kind = 'arc'; out.item = 'arc'; out.n = solUnlockCount(['arc']); return out; }
    if (!st.bank) { out.kind = 'bank'; out.item = 'bank-account'; out.n = solUnlockCount(['bank']); return out; }
    if (m.next) { out.kind = 'check'; out.item = m.next; return out; }
    out.kind = 'done';
    return out;
  }
  function solToolsHtml() {
    var tl = [
      ['fx', 'exchange', t('tool.fx')], ['subway', 'subway', gt('sol.tool.subway')],
      ['meds', 'hospital', t('v6.chip.med')], ['kcards', 'chat', t('v6.chip.kcards')]
    ];
    var h = '<div class="sol-tools-lbl">' + esc(gt('sol.tools')) + '</div><div class="sol-tools">';
    for (var i = 0; i < tl.length; i++) {
      h += '<button type="button" class="sol-tool" data-act="sol-tool" data-k="' + tl[i][0] + '">' + iconSvg(tl[i][1], 18) + '<span>' + esc(tl[i][2]) + '</span></button>';
    }
    return h + '</div>';
  }
  function solCardHtml() {
    var s = solModel();
    if (s.kind === 'done') {
      return '<section class="sol-card is-done" data-sol="done">'
        + '<div class="sol-eyebrow">' + iconSvg('check', 14) + '<span>' + esc(gt('sol.done.title')) + '</span></div>'
        + '<div class="sol-sub">' + esc(gt('sol.done.sub', { total: s.total })) + '</div>'
        + solToolsHtml() + '</section>';
    }
    var title = '', sub = '', ic = 'sparkle';
    if (s.kind === 'phone') { ic = 'phone'; title = gt('sol.phone.title'); sub = s.n > 0 ? gt('sol.unlock', { n: s.n }) : gt('sol.nextStep'); }
    else if (s.kind === 'arc') { ic = 'idCard'; title = gt('sol.arc.title'); sub = s.n > 0 ? gt('sol.unlock', { n: s.n }) : gt('sol.nextStep'); }
    else if (s.kind === 'bank') { ic = 'bank'; title = gt('sol.bank.title'); sub = s.n > 0 ? gt('sol.unlock', { n: s.n }) : gt('sol.nextStep'); }
    else if (s.kind === 'ea') { ic = 'planeLanding'; title = gt('sol.ea.title'); sub = t('v7.ea.maint.short'); }
    else if (s.kind === 'arrive') {
      ic = 'planeLanding'; title = gt('sol.arrive.title');
      var top = s.item ? gItem(s.item) : null;
      sub = gt('sol.arrive.sub', { n: s.n, title: top ? gL(top.title) : '' });
    }
    else if (s.kind === 'check') { ic = 'clipboard'; title = t('v6.chk.' + s.item); sub = gt('sol.check.sub', { done: s.done, total: s.total }); }
    return '<section class="sol-card" data-sol="' + esc(s.kind) + '">'
      + '<div class="sol-eyebrow">' + iconSvg(ic, 14) + '<span>' + esc(gt('sol.eyebrow')) + '</span></div>'
      + '<div class="sol-title">' + esc(title) + '</div>'
      + '<div class="sol-sub">' + esc(sub) + '</div>'
      + '<button type="button" class="sol-btn" id="solGo" data-act="sol-go"><span>' + esc(gt('sol.go')) + '</span>' + iconSvg('chev', 16) + '</button>'
      + '</section>';
  }
  function solLinksHtml() {
    var e = genuiAllEntries(''), m = chkModel();
    return '<div class="sol-links">'
      + '<button type="button" class="sol-link" data-act="sol-plan" data-sec="works"><span>' + esc(gt('sol.links.works', { n: e.works.length })) + '</span>' + iconSvg('chev', 12) + '</button>'
      + '<button type="button" class="sol-link" data-act="sol-plan" data-sec="blocked"><span>' + esc(gt('sol.links.needs', { n: e.blocked.length })) + '</span>' + iconSvg('chev', 12) + '</button>'
      + '<button type="button" class="sol-link" data-act="sol-todo"><span>' + esc(gt('sol.links.todo', { done: m.done, total: m.total })) + '</span>' + iconSvg('chev', 12) + '</button>'
      + '</div>';
  }
  /* one-line solution banner at the top of the Full plan sheet (replaces the bare "45 items" count) */
  function solPlanLineHtml() {
    var visa = effectiveVisa(), st = S.status, m = chkModel();
    var txt = '', act = 'sol-go', ic = 'sparkle';
    if (visa === 'tour') {
      var ea = eaNeedState();
      ic = 'planeLanding';
      if (ea === 'todo' || ea === 'window') txt = gt('sol.ea.title');
      else { var ent = genuiAllEntries(''); txt = ent.works.length ? gt('sol.arrive.sub', { n: ent.works.length, title: gL(ent.works[0].it.title) }) : gt('sol.arrive.title'); }
    } else {
      var miss = [];
      if (!st.phone) miss.push('phone');
      if (!st.arc) miss.push('arc');
      if (!st.bank) miss.push('bank');
      if (miss.length) {
        var n = solUnlockCount(miss);
        txt = n > 0 ? gt('sol.plan.unlock', { things: solThings(miss), n: n }) : gt('sol.nextStep');
        ic = miss[0] === 'phone' ? 'phone' : (miss[0] === 'arc' ? 'idCard' : 'bank');
      } else if (m.next) { txt = gt('sol.plan.check', { item: t('v6.chk.' + m.next) }); ic = 'clipboard'; }
      else { txt = gt('sol.done.title'); ic = 'check'; act = ''; }
    }
    var inner = '<span class="sol-planline-ic">' + iconSvg(ic, 15) + '</span><span class="sol-planline-t">' + esc(txt) + '</span>'
      + (act ? '<span class="sol-planline-go"><span>' + esc(gt('sol.go')) + '</span>' + iconSvg('chev', 14) + '</span>' : '');
    if (act) return '<button type="button" class="sol-planline" data-act="' + act + '">' + inner + '</button>';
    return '<div class="sol-planline is-done">' + inner + '</div>';
  }
  function solGo() {
    var s = solModel();
    var back = sheetType === 'status' ? 'open-status' : (sheetType === 'genui' ? 'genui-back' : '');
    if (s.kind === 'ea') { openEArrivalSheet(back); return; }
    if (s.kind === 'arrive') { if (s.item) openGenItem(s.item, back); return; }
    if (s.kind === 'phone' || s.kind === 'arc' || s.kind === 'bank') { openGenItem(s.item, back); return; }
    if (s.kind === 'check') {
      var gi = SOL_CHK_ITEM[s.item] || '';
      if (gi && gItem(gi)) { openGenItem(gi, back); return; }
      solGoToPocket(s.item);
      return;
    }
  }
  function solOpenPlan(sec) {
    if (sec === 'works') { G_MORE.works = true; G_MORE.blocked = false; }
    else { G_MORE.blocked = true; G_MORE.works = false; }
    openGenUISheet('open-status');
    setTimeout(function () {
      var p = document.querySelector('#sheetRoot .sheet-panel'); if (!p) return;
      var tgt = p.querySelector(sec === 'works' ? '.genui-sec-works' : '.genui-sec-needs'); if (!tgt) return;
      var hd = p.querySelector('.sheet-head');
      var hh = hd ? hd.getBoundingClientRect().height : 0;
      var top = tgt.getBoundingClientRect().top - p.getBoundingClientRect().top + p.scrollTop - hh - 8;
      p.scrollTop = Math.max(0, top);
    }, 70);
  }
  function solGoToPocket(chkId) {
    closeSheet();
    switchTab('pocket');
    setTimeout(function () {
      var c = el('v6Checklist'); if (!c) return;
      var row = chkId ? c.querySelector('.chk-item[data-id="' + String(chkId).replace(/"/g, '') + '"]') : null;
      if (row) {
        try { row.scrollIntoView({ block: 'center' }); } catch (e) {}
        row.classList.add('is-flash');
        setTimeout(function () { row.classList.remove('is-flash'); }, 1900);
      } else {
        try { c.scrollIntoView({ block: 'start' }); } catch (e) {}
      }
    }, 80);
  }
  function statusExtraHtml() { return modeRowHtml() + solCardHtml() + solLinksHtml(); }
  function statusSheetBody() {
    var h = '<div class="genui-sheet v6-status-sheet" id="statusSheet" data-genui>';
    h += '<p class="genui-sub genui-sub-sheet">' + esc(t('v6.status.sub')) + '</p>';
    h += '<div class="genui-deck" data-g-deck>' + genuiDeckRowsHtml() + '</div>';
    h += '<div class="v6-status-extra" data-g-extra>' + statusExtraHtml() + '</div>';
    h += '<button type="button" class="genui-share-btn v6-status-more" data-act="open-genui" data-back="open-status">' + iconSvg('sparkle', 16) + '<span>' + esc(t('v6.status.fullPlan')) + '</span></button>';
    h += '</div>';
    return h;
  }
  function paintStatusSheet() {
    var root = el('statusSheet'); if (!root) return;
    var deck = root.querySelector('[data-g-deck]'); if (deck) deck.innerHTML = genuiDeckRowsHtml();
    var extra = root.querySelector('[data-g-extra]'); if (extra) extra.innerHTML = statusExtraHtml();
  }
  function openStatusSheet() { showSheet('status', t('v6.status.title'), statusSheetBody()); }
  function setModeOverride(m) {
    var st = S.status;
    if (m === 'auto' || !m) st.modeOverride = null;
    else if (m === 'living' || m === 'visit') st.modeOverride = (m === deriveMode(st.visa)) ? null : m;
    statusChanged(true);
  }
  var lastStatusKey = null;
  function statusChanged(vt) {
    if (S.status.modeOverride === deriveMode(S.status.visa)) S.status.modeOverride = null;
    var ev = effectiveVisa();
    if (lastStatusKey === null) lastStatusKey = ev;
    /* v8.1 — only a real visa/mode change resets the guide category the user picked */
    if (ev !== lastStatusKey) {
      lastStatusKey = ev;
      S.guideCatUser = false; S.guideCat = guideCatOrder()[0];
      QA.userCat = false;
    }
    if (!QA.userCat) QA.cat = statusQaCat();
    QA.tempCat = null; QA.open = null; QA.query = '';
    G.touched = true;
    save();
    genuiSyncUrl();
    paintStatus(vt);
  }
  function paintStatus(vt) {
    genuiPaint(vt);
    if (S.tab === 'guides') renderGuides();
    if (S.tab === 'pocket') renderPocket();
    if (S.tab === 'tools') renderTools();
    if (sheetType === 'qa') refreshQASheetChips();
  }
  function queryAfterChange(vt) { saveGenui(); genuiSyncUrl(); genuiPaint(vt); }
  function refreshQASheetChips() {
    var chips = document.querySelectorAll('#sheetRoot .qa-chips .gchip');
    for (var i = 0; i < chips.length; i++) chips[i].classList.toggle('on', !QA.tempCat && chips[i].getAttribute('data-cat') === QA.cat);
    refreshQAList();
  }

  /* ---------------- Unified 1-box search (Action cards + Guides + Q&A) ---------------- */
  var SEARCH = { open: false };
  function searchQ() { return String(G.q || '').replace(/\s+/g, ' ').trim(); }
  function searchGuides(q) {
    var qn = gNorm(q); if (!qn) return [];
    var out = [];
    for (var i = 0; i < C.cards.length; i++) {
      var c = C.cards[i];
      var hay = [c.id, c.name, c.sub && c.sub.en, c.sub && c.sub[S.lang], c.desc && c.desc.en, c.desc && c.desc[S.lang], (c.langs || []).join(' ')].join(' ');
      var hn = gNorm(hay), nn = gNorm(c.name), sc = 0;
      if (gPhrase(nn, qn)) sc = 100;
      else if (gPhrase(hn, qn)) sc = 60;
      else { var ss = gTokScore(qn, nn); if (ss >= 60) sc = ss; }
      if (sc) out.push({ c: c, sc: sc });
    }
    out.sort(function (a, b) { return b.sc - a.sc; });
    return out;
  }
  function searchQA(q) {
    var qn = gNorm(q); if (!qn) return [];
    var rows = qaRows(), out = [];
    for (var i = 0; i < rows.length; i++) {
      var r = rows[i];
      if (gPhrase(gNorm([r.q, r.a, r.cat].join(' ')), qn)) out.push(r);
    }
    return out;
  }
  function searchResultsHtml() {
    var q = searchQ();
    var empt = '<div class="v6-sr-empty">' + esc(t('v6.search.empty', { q: q })) + '</div>';
    if (!q) {
      var list = (GENUI.ui.quick && (GENUI.ui.quick[S.lang] || GENUI.ui.quick.en)) || [];
      var h = '<div class="v6-sr-hint">' + iconSvg('bulb', 15) + '<span>' + esc(t('v6.search.hint')) + '</span></div>';
      h += '<div class="genui-quick v6-sr-quick"><span class="genui-quick-lbl">' + esc(gt('quickLabel')) + '</span>';
      for (var i = 0; i < list.length; i++) h += '<button type="button" class="genui-qchip" data-act="sr-quick" data-q="' + esc(list[i]) + '">' + esc(list[i]) + '</button>';
      h += '</div><div class="v6-sr-note">' + esc(t('v6.search.note')) + '</div>';
      return h;
    }
    var hits = gMatch(q), guides = searchGuides(q), qas = searchQA(q), j;
    var out = '';
    out += '<section class="v6-sr-group" data-group="cards"><div class="v6-sr-head"><span class="v6-sr-dot g-cards"></span><h3>' + esc(t('v6.search.gCards')) + '</h3><span class="v6-sr-n">' + hits.length + '</span></div>';
    if (hits.length) {
      out += '<div class="v6-sr-list">';
      for (j = 0; j < hits.length; j++) {
        var it = hits[j].it, ev = gEval(it, G);
        out += '<button type="button" class="v6-sr-row" data-act="sr-card" data-id="' + esc(it.id) + '">' + iconDisc(it.icon, toneOf(it.icon), 36, 'v6-sr-ic')
          + '<span class="v6-sr-main"><span class="v6-sr-t">' + esc(gL(it.title)) + '</span><span class="v6-sr-s">' + esc(gL(it.desc)) + '</span></span>'
          + '<span class="v6-sr-tag ' + (ev.blocked ? 'is-need' : 'is-ok') + '">' + esc(ev.blocked ? gt('st.' + it.status) : t('v6.search.worksNow')) + '</span>'
          + '<span class="chev">' + iconSvg('chev', 14) + '</span></button>';
      }
      out += '</div>';
    } else out += empt;
    out += '</section>';
    var v7hits = searchV7(q);
    if (v7hits.length) out += v7SearchGroupHtml(v7hits);
    out += '<section class="v6-sr-group" data-group="guides"><div class="v6-sr-head"><span class="v6-sr-dot g-guides"></span><h3>' + esc(t('v6.search.gGuides')) + '</h3><span class="v6-sr-n">' + guides.length + '</span></div>';
    if (guides.length) {
      out += '<div class="v6-sr-list">';
      for (j = 0; j < guides.length && j < 8; j++) {
        var gc = guides[j].c;
        out += '<button type="button" class="v6-sr-row" data-act="sr-guide" data-id="' + esc(gc.id) + '">' + iconDisc(gc.icon, toneOf(gc.icon), 36, 'v6-sr-ic')
          + '<span class="v6-sr-main"><span class="v6-sr-t">' + esc(gc.name) + '</span><span class="v6-sr-s">' + esc((gc.sub && (gc.sub[S.lang] || gc.sub.en)) || '') + '</span></span>'
          + '<span class="v6-sr-tag is-mut">' + esc(t('v6.search.guideTag')) + '</span><span class="chev">' + iconSvg('chev', 14) + '</span></button>';
      }
      out += '</div>';
    } else out += empt;
    out += '</section>';
    out += '<section class="v6-sr-group" data-group="qa"><div class="v6-sr-head"><span class="v6-sr-dot g-qa"></span><h3>' + esc(t('v6.search.gQa')) + '</h3><span class="v6-sr-n">' + qas.length + '</span></div>';
    if (qas.length) {
      out += '<div class="v6-sr-list">';
      for (j = 0; j < qas.length && j < 6; j++) {
        var r = qas[j];
        out += '<button type="button" class="v6-sr-row v6-sr-row-qa" data-act="sr-qa" data-key="' + esc(r.key) + '">' + iconDisc('chat', QA_TONE[r.cat] || 'teal', 36, 'v6-sr-ic')
          + '<span class="v6-sr-main"><span class="v6-sr-top"><span class="qa-cat tone-' + (QA_TONE[r.cat] || 'slate') + '">' + esc(t('qa.cat.' + r.cat)) + '</span></span><span class="v6-sr-t">' + esc(r.q) + '</span></span>'
          + '<span class="v6-sr-tag is-mut">' + esc(t('v6.search.qaTag')) + '</span><span class="chev">' + iconSvg('chev', 14) + '</span></button>';
      }
      out += '</div>';
    } else out += empt;
    out += '</section>';
    out += '<div class="v6-sr-note">' + esc(t('v6.search.note')) + '</div>';
    return out;
  }
  function openSearchOverlay(q, noFocus) {
    SEARCH.open = true;
    if (q != null) G.q = String(q).replace(/[\u0000-\u001f]/g, ' ').slice(0, 60);
    G.touched = true;
    saveGenui(); genuiSyncUrl();
    var root = el('searchRoot');
    var val = G.q || '';
    root.innerHTML = '<div class="v6-search-backdrop" data-act="search-close"></div>'
      + '<div class="v6-search-panel" role="dialog" aria-modal="true" aria-label="' + esc(t('v6.search.title')) + '">'
      + '<div class="v6-search-head"><div class="v6-search-field">' + iconSvg('search', 18)
      + '<input id="v6SearchInput" type="search" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="' + esc(t('v6.search.ph')) + '" aria-label="' + esc(t('v6.search.title')) + '" value="' + esc(val) + '">'
      + '<button type="button" class="genui-clear" data-act="search-clear" aria-label="' + esc(gt('clear')) + '"' + (val ? '' : ' hidden') + '>' + iconSvg('x', 14) + '</button></div>'
      + '<button type="button" class="v6-search-cancel" data-act="search-close">' + esc(t('v6.search.close')) + '</button></div>'
      + '<div class="v6-search-body" id="v6SearchBody">' + searchResultsHtml() + '</div>'
      + '</div>';
    root.classList.add('open');
    syncScrollLock();
    var inp = el('v6SearchInput');
    if (inp && !noFocus) { try { inp.focus(); var v = inp.value; inp.setSelectionRange(v.length, v.length); } catch (e) {} }
  }
  function renderSearchBody() {
    var b = el('v6SearchBody'); if (b) b.innerHTML = searchResultsHtml();
    var cl = document.querySelector('#searchRoot [data-act="search-clear"]'); if (cl) cl.hidden = !searchQ();
  }
  function closeSearchOverlay(silent) {
    SEARCH.open = false;
    G.q = '';                        /* closing search clears the query (and the ?q= share param) */
    clearTimeout(searchTimer);
    var root = el('searchRoot');
    if (root) { root.innerHTML = ''; root.classList.remove('open'); }
    syncScrollLock();
    if (!silent) { save(); genuiSyncUrl(); if (S.tab === 'home') renderHome(); }
  }
  var searchTimer = null;
  function onSearchInput(val) {
    G.q = String(val == null ? '' : val).replace(/[\u0000-\u001f]/g, ' ').slice(0, 60);
    G.touched = true;
    var cl = document.querySelector('#searchRoot [data-act="search-clear"]'); if (cl) cl.hidden = !searchQ();
    clearTimeout(searchTimer);
    searchTimer = setTimeout(function () { saveGenui(); genuiSyncUrl(); renderSearchBody(); }, 70);
  }
  function setSearchQuery(q) {
    G.q = String(q || '');
    G.touched = true;
    var inp = el('v6SearchInput'); if (inp) inp.value = G.q;
    clearTimeout(searchTimer);
    saveGenui(); genuiSyncUrl(); renderSearchBody();
  }

  /* ---------------- Generative UI — live situation assembler (v5 matrix, v6 status) ---------------- */
  var GENUI = window.KP_GENUI || { ui: {}, plan: {}, items: [] };
  var G_VISAS = V6_VISAS;
  /* G.v / G.d / G.p / G.a / G.b are accessors onto S.status — the ONE My Status object.
     Legacy v5 GenUI code keeps reading G.*, but every write lands in S.status. */
  var G = { q: '', touched: false };
  function gSetVisa(x) { if (V6_VISAS.indexOf(x) < 0 || S.status.visa === x) return; S.status.visa = x; S.status.modeOverride = null; }
  function gSetNum(k, x) { if (k === 'day') S.status.day = (x === 1 || x === 2 || x === 3) ? x : 0; else S.status[k] = x ? 1 : 0; }
  Object.defineProperty(G, 'v', { get: function () { return S.status.visa; }, set: gSetVisa });
  Object.defineProperty(G, 'd', { get: function () { return S.status.day; }, set: function (x) { gSetNum('day', x); } });
  Object.defineProperty(G, 'p', { get: function () { return S.status.phone; }, set: function (x) { gSetNum('phone', x); } });
  Object.defineProperty(G, 'a', { get: function () { return S.status.arc; }, set: function (x) { gSetNum('arc', x); } });
  Object.defineProperty(G, 'b', { get: function () { return S.status.bank; }, set: function (x) { gSetNum('bank', x); } });

  function gt(key, vars) {
    var ui = GENUI.ui || {};
    var v = ui[key];
    if (v == null) v = (ui.en ? ui.en[key] : null);
    if (v == null) return key;
    if (typeof v === 'object') v = v[S.lang] || v.en || v.ko || '';
    if (vars) for (var k in vars) v = String(v).split('{' + k + '}').join(vars[k]);
    return String(v);
  }
  function gL(obj) { return obj ? (obj[S.lang] || obj.en || obj.ko || '') : ''; }
  function gPlanText(id, vars) {
    var p = (GENUI.plan || {})[id];
    var s = p ? (p[S.lang] || p.en || p.ko || '') : id;
    if (vars) for (var k in vars) s = s.split('{' + k + '}').join(vars[k]);
    return s;
  }
  function gLinkLabel(l) { return (l && typeof l === 'object') ? (l[S.lang] || l.en || l.ko || '') : String(l || ''); }
  function gItem(id) { var it = GENUI.items || []; for (var i = 0; i < it.length; i++) if (it[i].id === id) return it[i]; return null; }

  /* --- text normalisation + fuzzy match (typo tolerant, 5 languages incl. Thai U+0E00–0E7F) --- */
  function gNorm(s) {
    s = String(s == null ? '' : s).toLowerCase();
    try { s = s.normalize('NFD').replace(/[\u0300-\u036f]/g, ''); } catch (e) {}
    s = s.replace(/\u0111/g, 'd');
    s = s.replace(/[^a-z0-9\u00c0-\u1ef9\uac00-\ud7a3\u3400-\u9fff\u3040-\u30ff\u0e00-\u0e7f]+/g, ' ');
    return s.replace(/\s+/g, ' ').replace(/^ | $/g, '');
  }
  /* CJK + Thai (no spaces between words) match anywhere inside a phrase */
  function gIsCjk(t) { return /^[\uac00-\ud7a3\u3400-\u9fff\u3040-\u30ff\u0e00-\u0e7f]+$/.test(t || ''); }
  /* phrase match: CJK queries match anywhere; Latin queries must start at a word boundary
     ("e arrival" must not hit "live arrival", "arc" must not hit "search") */
  function gPhrase(h, q) {
    if (!q || h.indexOf(q) < 0) return false;
    if (!/^[a-z0-9 ]+$/.test(q)) return true;
    return (' ' + h).indexOf(' ' + q) >= 0;
  }
  function gLevenshtein(a, b) {
    if (a === b) return 0;
    if (Math.abs(a.length - b.length) > 2) return 9;
    var prev = [], i, j;
    for (j = 0; j <= b.length; j++) prev[j] = j;
    for (i = 1; i <= a.length; i++) {
      var cur = [i];
      for (j = 1; j <= b.length; j++) {
        var cost = a.charAt(i - 1) === b.charAt(j - 1) ? 0 : 1;
        cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + cost);
      }
      prev = cur;
    }
    return prev[b.length];
  }
  function gTokScore(qn, k) {
    if (!k) return 0;
    if (k === qn) return 100;
    var best = 0, i;
    var kt = k.split(' '), qt = qn.split(' '), w, t;
    var padded = ' ' + k + ' ';
    if (qn.length >= 3 && padded.indexOf(' ' + qn + ' ') >= 0) best = Math.max(best, 78);
    for (i = 0; i < kt.length; i++) {
      w = kt[i];
      if (w === qn) best = Math.max(best, 96);
      else if (qn.length >= 2 && (qn.length >= 3 || gIsCjk(qn)) && w.indexOf(qn) === 0) best = Math.max(best, 76);
    }
    if (qn.length >= 2 && gIsCjk(qn) && k.indexOf(qn) >= 0) best = Math.max(best, 80);
    if (qt.length > 1) {
      var mn = 1000;
      for (i = 0; i < qt.length; i++) {
        t = qt[i]; var ts = 0;
        if (t.length < 2) { if (kt.indexOf(t) >= 0) ts = 45; }
        else {
          for (var j = 0; j < kt.length; j++) {
            w = kt[j];
            if (w === t) ts = Math.max(ts, 62);
            else if (t.length >= 3 && w.indexOf(t) === 0) ts = Math.max(ts, 52);
            else if (t.length >= 3 && w.indexOf(t) >= 0) ts = Math.max(ts, 40);
            else if (gIsCjk(t) && t.length >= 2 && w.indexOf(t) >= 0) ts = Math.max(ts, 50);
            else if (t.length >= 4 && w.length >= 4 && gLevenshtein(t, w) <= (t.length >= 7 ? 2 : 1)) ts = Math.max(ts, 34);
          }
        }
        if (ts < mn) mn = ts;
      }
      if (mn >= 62) best = Math.max(best, 70);
      else if (mn >= 52) best = Math.max(best, 60);
      else if (mn >= 40) best = Math.max(best, 48);
      else if (mn >= 34) best = Math.max(best, 34);
    }
    if (qt.length === 1 && qn.length >= 4) {
      for (i = 0; i < kt.length; i++) {
        w = kt[i];
        if (w.length >= 4 && gLevenshtein(qn, w) <= (qn.length >= 7 ? 2 : 1)) best = Math.max(best, 34);
      }
    }
    if (k.length >= 4 && (' ' + qn + ' ').indexOf(' ' + k + ' ') >= 0) best = Math.max(best, 84);
    return best;
  }
  (function () {
    var items = GENUI.items || [];
    for (var i = 0; i < items.length; i++) {
      var it = items[i], list = [], k;
      for (k = 0; k < (it.kw || []).length; k++) list.push(gNorm(it.kw[k]));
      for (k = 0; k < LANGS.length; k++) list.push(gNorm(it.title ? it.title[LANGS[k]] : ''));
      it._n = list;
    }
  })();
  function gScore(it, q) {
    var qn = gNorm(q); if (!qn) return 0;
    var best = 0, list = it._n || [];
    for (var i = 0; i < list.length; i++) { var s = gTokScore(qn, list[i]); if (s > best) best = s; }
    return best;
  }
  function gMatch(q) {
    var all = GENUI.items || [], hits = [], i, s;
    for (i = 0; i < all.length; i++) { s = gScore(all[i], q); if (s > 0) hits.push({ it: all[i], sc: s }); }
    if (!hits.length) return [];
    hits.sort(function (a, b) { return b.sc - a.sc || b.it.pri - a.it.pri; });
    var cut = hits[0].sc >= 45 ? 45 : 30;
    var out = [];
    for (i = 0; i < hits.length && out.length < 8; i++) if (hits[i].sc >= cut) out.push(hits[i]);
    return out;
  }

  /* --- state evaluation --- */
  function gVisaGroup(v) { return VISA_GROUP[v] || v; }
  function gVisaNow() { return gVisaGroup(effectiveVisa()); }
  function gEval(it, g) {
    var miss = [];
    if (it.visa && it.visa.indexOf(gVisaNow()) < 0) {
      return { blocked: true, visa: true, miss: ['visa'], why: gt('need.visa'), when: gt('when.visa') };
    }
    if (it.p && !g.p) miss.push('phone');
    if (it.a && !g.a) miss.push('arc');
    if (it.b && !g.b) miss.push('bank');
    if (it.status === 'permit') miss.push('permit');
    if (!miss.length) return { blocked: false, miss: [] };
    var parts = [];
    for (var i = 0; i < miss.length; i++) parts.push(gt('need.' + miss[i]));
    var when = gL(it.when);
    if (!when) {
      if (miss.indexOf('arc') >= 0) when = gt('when.arc');
      else if (miss.indexOf('phone') >= 0) when = gt('when.phone');
      else if (miss.indexOf('permit') >= 0) when = gt('when.arc');
      else when = gt('when.bank');
    }
    return { blocked: true, visa: false, miss: miss, why: parts.join(gt('needJoin')), when: when };
  }
  function gStateScore(it, g, ev) {
    var s = it.pri;
    var gv = gVisaNow();
    if (gv === 'tour' && !ev.blocked) {
      /* tourists: demote long-stay admin, promote travel/daily items */
      if (it.id === 'arc' || it.id === 'hikorea-booking' || it.id === 'nhis' || it.id === 'bank-account' || it.id === 'debit-card' || it.id === 'address-change' || it.id === 're-entry-permit' || it.id === 'pass-identity' || it.id === 'lease' || it.id === 'deposit' || it.id === 'garbage' || it.id === 'phone-number' || it.id === 'minwage' || it.id === 'weekly-allowance' || it.id === 'labor-counsel' || it.id === 'part-time' || it.id === 'time-work-permit' || it.id === 'activity-permit') s -= 80;
      if (it.id === 'tmoney' || it.id === 'wowpass' || it.id === 'exchange' || it.id === 'delivery' || it.id === 'shuttle-delivery' || it.id === 'cvs' || it.id === 'foreign-card' || it.id === 'atm-cash' || it.id === 'kride' || it.id === 'uber' || it.id === 'naver-map' || it.id === 'kakao-map' || it.id === 'roaming-esim' || it.id === 'call-1330' || it.id === 'subway-bus' || it.id === 'cvs-parcel' || it.id === 'daiso') s += 25;
    }
    /* v8.1 — arrival stage really reshuffles the cards (0 = 0–3d · 1 = 4–14d · 2 = 15–90d · 3 = 90d+) */
    if (gv !== 'tour') {
      if (g.d === 0 && !ev.blocked) {
        if (it.id === 'tmoney' || it.id === 'wowpass' || it.id === 'delivery' || it.id === 'cvs' || it.id === 'call-119' || it.id === 'foreign-card' || it.id === 'exchange') s += 12;
      } else if (g.d === 1) {
        if (it.id === 'phone-number' && g.p === 0) s += 45;
        if (it.id === 'roaming-esim' && !ev.blocked && g.p === 0) s += 35;
        if (it.id === 'public-wifi' && !ev.blocked && g.p === 0) s += 30;
        if (it.id === 'nhis' && g.a === 1) s += 30;
        if (it.id === 'address-change' && g.a === 1) s += 20;
      } else if (g.d === 2) {
        if (it.id === 'phone-number' && g.p === 0) s += 20;
        if (it.id === 'hikorea-booking' && !ev.blocked && g.a === 0) s += 40;
        if (it.id === 'nhis' || it.id === 'bank-account' || it.id === 'address-change') s += 35;
      } else if (g.d === 3) {
        if (it.id === 'hikorea-booking' && !ev.blocked && g.a === 0) s += 55;
        if (it.id === 'address-change') s += 55;
        if (it.id === 'nhis' || it.id === 'bank-account') s += 40;
        if (it.id === 're-entry-permit') s += 25;
        if (it.id === 'part-time' || it.id === 'time-work-permit') s += 30;
      }
    }
    if (ev.blocked) {
      if (gv === 'tour') {
        if (it.id === 'bank-account' || it.id === 'debit-card' || it.id === 'hikorea-booking' || it.id === 'nhis' || it.id === 'address-change' || it.id === 'pass-identity') s -= 45;
      }
      if (gv !== 'tour' && g.a === 0 && (it.id === 'bank-account' || it.id === 'nhis' || it.id === 'address-change')) s += 6;
      if (gv !== 'tour' && g.a === 1 && it.id === 'pass-identity') s += 30;
      if (gv !== 'tour' && g.a === 1 && g.p === 1 && g.b === 0 && it.id === 'bank-account') s += 40;
      if (gv === 'd2d4' && g.a === 1 && g.d >= 1 && (it.id === 'time-work-permit' || it.id === 'part-time')) s += 25;
      if (gv === 'd2d4' && g.a === 1 && g.d >= 1 && it.id === 'activity-permit') s += 15;
      return s;
    }
    if (it.id === 'arc') { if (g.a === 0) s += 60; else s -= 25; }
    if (gv !== 'tour' && it.id === 'arc' && g.a === 0) {
      if (g.d === 1) s += 25; else if (g.d === 2) s += 140; else if (g.d === 3) s += 180;
    }
    if (g.a === 0 && g.d <= 1 && (it.id === 'tmoney' || it.id === 'wowpass')) s += 20;
    if (g.a === 1 && (it.id === 'wowpass' || it.id === 'tmoney')) s -= 25;
    if (gv !== 'tour' && g.a === 1 && g.p === 0 && it.id === 'phone-number') s += 40;
    if (g.a === 1 && g.p === 1 && g.b === 1 && it.id === 'debit-card') s += 40;
    if (gv === 'd2d4' && g.d >= 2 && it.id === 'part-time') s += 20;
    if (gv !== 'tour' && g.a === 1 && it.id === 'time-work-permit') s += 30;
    if (gv === 'e9e7' && g.d >= 1 && it.id === 'labor-counsel') s += 25;
    if (g.b === 1 && it.id === 'unmanned-cafe') s += 10;
    return s;
  }
  function genuiAllEntries(q) {
    var qq = (q == null ? (G.q || '') : q).replace(/\s+/g, ' ').trim();
    var works = [], blocked = [], i, it, ev, entry;
    if (qq) {
      var hits = gMatch(qq);
      for (i = 0; i < hits.length; i++) {
        it = hits[i].it; ev = gEval(it, G);
        entry = { it: it, ev: ev, sc: hits[i].sc };
        if (ev.blocked) blocked.push(entry); else works.push(entry);
      }
      works.sort(function (a, b) { return b.sc - a.sc || b.it.pri - a.it.pri; });
      blocked.sort(function (a, b) { return b.sc - a.sc || b.it.pri - a.it.pri; });
    } else {
      var all = GENUI.items || [];
      for (i = 0; i < all.length; i++) {
        it = all[i]; ev = gEval(it, G);
        entry = { it: it, ev: ev, sc: gStateScore(it, G, ev) };
        if (ev.blocked) blocked.push(entry); else works.push(entry);
      }
      works.sort(function (a, b) { return b.sc - a.sc || b.it.pri - a.it.pri; });
      blocked.sort(function (a, b) { return b.sc - a.sc || b.it.pri - a.it.pri; });
    }
    return { q: qq, works: works, blocked: blocked };
  }
  var G_MORE = { works: false, blocked: false };
  function genuiModel(full) {
    var e = genuiAllEntries(G.q);
    var fullMode = arguments.length > 0 ? !!arguments[0] : false;
    var capW = e.q ? 6 : (fullMode ? 7 : 3);
    var capB = e.q ? 6 : (fullMode ? 5 : 2);
    if (fullMode && G_MORE.works) capW = 9999;
    if (fullMode && G_MORE.blocked) capB = 9999;
    return {
      q: e.q, total: e.works.length + e.blocked.length,
      works: e.works.slice(0, capW), blocked: e.blocked.slice(0, capB),
      allBlocked: e.blocked, allWorks: e.works, full: fullMode
    };
  }
  function genuiPlan(m) {
    var g = G, gv = gVisaNow(), hits = [];
    function R(id, cond, pri, item) { if (cond) hits.push({ id: id, pri: pri, item: item || null }); }
    if (m.q && m.allWorks.length) hits.push({ id: 'q-works', pri: 130, item: m.allWorks[0].it.id, vars: { title: gL(m.allWorks[0].it.title) } });
    if (m.q && m.allBlocked.length) hits.push({ id: 'q-blocked', pri: 125, item: m.allBlocked[0].it.id, vars: { title: gL(m.allBlocked[0].it.title) } });
    R('arc-late', gv !== 'tour' && g.a === 0 && g.d === 3, 120, 'arc');
    R('arc-urgent', gv !== 'tour' && g.a === 0 && g.d === 2, 110, 'arc');
    R('arc-book', gv !== 'tour' && g.a === 0 && g.d <= 1, 105, 'hikorea-booking');
    R('phone-open', gv !== 'tour' && g.a === 1 && g.p === 0, 100, 'phone-number');
    R('bank-open', gv !== 'tour' && g.a === 1 && g.p === 1 && g.b === 0, 95, 'bank-account');
    R('debit', gv !== 'tour' && g.a === 1 && g.b === 1, 85, 'debit-card');
    R('work-d2', gv === 'd2d4' && g.d >= 2, 88, 'time-work-permit');
    R('work-e9', gv === 'e9e7' && g.d >= 1, 88, 'labor-counsel');
    R('work-tour', gv === 'tour' && g.d >= 1, 86, 'call-1330');
    R('work-other', gv === 'other' && g.d >= 1, 80, 'activity-permit');
    R('wowpass', g.b === 0 && g.d <= 1, 78, 'wowpass');
    R('tmoney', g.d === 0, 76, 'tmoney');
    R('save-numbers', g.d === 0, 75, 'call-119');
    R('arc-gap', gv !== 'tour' && g.a === 0 && (g.d === 1 || g.d === 2), 70, 'arc');
    R('nhis-check', gv !== 'tour' && g.a === 1, 69, 'nhis');
    R('address-change', gv !== 'tour' && g.a === 1 && g.d >= 1, 60, 'address-change');
    R('fallback-pocket', true, 20, null);
    R('fallback-wifi', true, 10, 'public-wifi');
    hits.sort(function (a, b) { return b.pri - a.pri; });
    var out = [], seen = {};
    for (var i = 0; i < hits.length && out.length < 3; i++) {
      if (seen[hits[i].id]) continue;
      if (hits[i].id === 'fallback-pocket' && out.length >= 1) continue;
      seen[hits[i].id] = 1; out.push(hits[i]);
    }
    var fb = [{ id: 'fallback-pocket', item: null }, { id: 'fallback-wifi', item: 'public-wifi' }];
    for (var j = 0; j < fb.length && out.length < 3; j++) {
      if (!seen[fb[j].id]) { seen[fb[j].id] = 1; out.push(fb[j]); }
    }
    return out;
  }

  /* --- GenUI markup builders --- */
  function gIsTel(u) { return String(u || '').indexOf('tel:') === 0; }
  function gLinkOpen(url, label, cls, idAttr) {
    var tel = gIsTel(url);
    return '<a class="' + cls + '" href="' + esc(url) + '"' + (tel ? '' : ' target="_blank" rel="noopener"') + (idAttr ? ' ' + idAttr : '') + '>'
      + '<span>' + esc(label) + '</span>' + (tel ? iconSvg('phone', 14) : arrowSvg) + '</a>';
  }
  function genuiDeckRowsHtml() {
    var h = '', i, v;
    h += '<div class="genui-row"><span class="genui-lbl">' + esc(gt('lbl.visa')) + '</span><div class="genui-chips genui-grid2" role="group" aria-label="' + esc(gt('lbl.visa')) + '">';
    for (i = 0; i < G_VISAS.length; i++) {
      v = G_VISAS[i];
      h += '<button type="button" class="genui-chip' + (G.v === v ? ' on' : '') + '" data-act="g-set" data-k="v" data-v="' + v + '" aria-pressed="' + (G.v === v ? 'true' : 'false') + '">' + esc(gt('v.' + v)) + '</button>';
    }
    h += '</div></div>';
    h += '<div class="genui-row"><span class="genui-lbl">' + esc(gt('lbl.day')) + '</span><div class="genui-chips genui-grid4" role="group" aria-label="' + esc(gt('lbl.day')) + '">';
    for (i = 0; i < 4; i++) {
      h += '<button type="button" class="genui-chip genui-chip-sm' + (G.d === i ? ' on' : '') + '" data-act="g-set" data-k="d" data-v="' + i + '" aria-pressed="' + (G.d === i ? 'true' : 'false') + '">' + esc(gt('d.' + i)) + '</button>';
    }
    h += '</div></div>';
    var holds = [['p', 'phone', 'hs.phone'], ['a', 'idCard', 'hs.arc'], ['b', 'bank', 'hs.bank']];
    h += '<div class="genui-row"><span class="genui-lbl">' + esc(gt('lbl.have')) + '</span><div class="genui-chips genui-toggles" role="group" aria-label="' + esc(gt('lbl.have')) + '">';
    for (i = 0; i < holds.length; i++) {
      var hk = holds[i][0], hic = holds[i][1], hlb = holds[i][2], on = G[hk] === 1;
      h += '<button type="button" class="genui-chip g-toggle' + (on ? ' on' : '') + '" data-act="g-toggle" data-k="' + hk + '" aria-pressed="' + (on ? 'true' : 'false') + '">'
        + iconSvg(hic, 14) + '<span>' + esc(gt(hlb)) + ' · ' + esc(gt(on ? 'on' : 'off')) + '</span>' + (on ? '<span class="g-tick">' + checkSvg + '</span>' : '') + '</button>';
    }
    h += '</div></div>';
    return h;
  }
  function genuiQuickHtml() {
    var list = (GENUI.ui.quick && (GENUI.ui.quick[S.lang] || GENUI.ui.quick.en)) || [];
    var qn = gNorm(G.q), h = '<span class="genui-quick-lbl">' + esc(gt('quickLabel')) + '</span>';
    for (var i = 0; i < list.length; i++) {
      var on = qn && gNorm(list[i]) === qn;
      h += '<button type="button" class="genui-qchip' + (on ? ' on' : '') + '" data-act="g-quick" data-i="' + i + '" aria-pressed="' + (on ? 'true' : 'false') + '">' + esc(list[i]) + '</button>';
    }
    return h;
  }
  function genuiSummaryHtml(m) {
    var h = '<div class="genui-sum">';
    h += '<div class="genui-sum-tags">';
    h += '<span class="genui-tag t-visa">' + esc(gt('v.' + G.v)) + '</span>';
    if (S.status.modeOverride) h += '<span class="genui-tag t-mode">' + esc(t(statusMode() === 'visit' ? 'pocket.visitShort' : 'pocket.livingShort')) + '</span>';
    h += '<span class="genui-tag">' + esc(gt('d.' + G.d)) + '</span>';
    h += '<span class="genui-tag ' + (G.p ? 'is-on' : '') + '">' + esc(gt('hs.phone')) + ' ' + esc(gt(G.p ? 'on' : 'off')) + '</span>';
    h += '<span class="genui-tag ' + (G.a ? 'is-on' : '') + '">ARC ' + esc(gt(G.a ? 'on' : 'off')) + '</span>';
    h += '<span class="genui-tag ' + (G.b ? 'is-on' : '') + '">' + esc(gt('hs.bank')) + ' ' + esc(gt(G.b ? 'on' : 'off')) + '</span>';
    h += '</div>';
    var changed = G.q || G.v !== 'd4' || G.d !== 0 || G.p || G.a || G.b || S.status.modeOverride;
    if (changed) h += '<button type="button" class="genui-reset" data-act="g-reset">' + iconSvg('reset', 12) + '<span>' + esc(gt('reset')) + '</span></button>';
    h += '</div>';
    if (m.q) {
      h += '<div class="genui-headline"><span class="genui-for">' + esc(gt('forQuery', { q: m.q })) + '</span><span class="genui-cnt">' + esc(gt('matched', { n: m.total })) + '</span></div>';
    } else {
      /* v8.2 — one-line solution instead of a bare item count */
      h += solPlanLineHtml();
    }
    return h;
  }
  function genuiCardHtml(entry, mode, compact) {
    var it = entry.it, ev = entry.ev;
    var h = '<article class="genui-item' + (compact ? ' genui-item--compact' : '') + '" data-id="' + esc(it.id) + '">';
    h += '<div class="genui-item-top">' + iconDisc(it.icon, toneOf(it.icon), compact ? 36 : 40, 'genui-ic')
      + '<div class="genui-item-main"><div class="genui-item-t">' + esc(gL(it.title)) + '</div>'
      + '<div class="genui-item-d">' + esc(gL(it.desc)) + '</div></div></div>';
    if (mode === 'needs') {
      h += '<div class="genui-why"><span class="genui-k">' + esc(gt('why')) + '</span><span class="genui-v">' + esc(ev.why) + '</span></div>';
      h += '<div class="genui-when"><span class="genui-k">' + esc(gt('when')) + '</span><span class="genui-v">' + esc(ev.when) + '</span></div>';
    }
    if (!compact) h += '';   /* v8.1 — the long check-note lives inside "자세히" (openGenItem) so the buttons come first */
    h += '<div class="genui-acts">';
    var links = it.links || [];
    if (links.length && links[0][0]) h += gLinkOpen(links[0][0], gt('open') + ' · ' + gLinkLabel(links[0][1]), 'genui-act genui-act-pri', 'data-g-link="' + esc(it.id) + '"');
    if (it.card) h += '<button type="button" class="genui-act genui-act-card" data-act="g-card" data-id="' + esc(it.id) + '">' + iconSvg('speaker', 14) + '<span>' + esc(gt('cardBtn')) + '</span></button>';
    h += '<button type="button" class="genui-act genui-act-more" data-act="g-detail" data-id="' + esc(it.id) + '"><span>' + esc(gt('details')) + '</span>' + iconSvg('chev', 13) + '</button>';
    h += '</div>';
    /* v8.2.1 — small transparency note right under the HelloUSIM buttons (5 languages, item data) */
    if (it.note) h += '<div class="genui-note genui-note-card">' + iconSvg('lock', 11) + '<span>' + esc(gL(it.note)) + '</span></div>';
    /* Quiet meta footer row — always right-aligned on its own hairline row so it never dangles mid-wrap */
    h += '<div class="genui-footrow">' + reportBtnHtml(it.id, 'genui-report-foot') + '</div></article>';
    return h;
  }
  function genuiWorkHtml(entry) {
    var it = entry.it, ev = entry.ev;
    var wa = (ev.visa && it.waVisa) ? gL(it.waVisa) : gL(it.wa);
    var alt = it.alt ? gItem(it.alt) : null;
    var h = '<article class="genui-wa" data-id="' + esc(it.id) + '">';
    h += '<div class="genui-wa-top"><span class="genui-wa-tag">' + esc(gL(it.title)) + '</span><span class="genui-wa-ic">' + iconSvg('swap', 14) + '</span></div>';
    h += '<div class="genui-wa-txt">' + esc(wa) + '</div>';
    if (alt) {
      var l = (alt.links && alt.links[0]) || null;
      h += '<div class="genui-wa-alt">';
      if (l && l[0]) h += gLinkOpen(l[0], gL(alt.title), 'genui-act genui-act-pri genui-act-sm', 'data-g-link="' + esc(alt.id) + '"');
      h += '<button type="button" class="genui-act genui-act-more genui-act-sm" data-act="g-detail" data-id="' + esc(alt.id) + '"><span>' + esc(gt('details')) + '</span>' + iconSvg('chev', 13) + '</button>';
      h += '</div>';
    }
    h += '</article>';
    return h;
  }
  function genuiPlanHtml(steps) {
    var h = '<div class="genui-plan"><div class="genui-plan-head"><span class="genui-plan-ic">' + iconSvg('clock', 15) + '</span><h3>' + esc(gt('sec.plan')) + '</h3></div><ol class="genui-plan-list">';
    for (var i = 0; i < steps.length; i++) {
      var st = steps[i], txt = gPlanText(st.id, st.vars), inner = '<span class="genui-plan-n">' + (i + 1) + '</span><span class="genui-plan-t">' + esc(txt) + '</span>';
      if (st.item) h += '<li><button type="button" class="genui-step" data-act="g-detail" data-id="' + esc(st.item) + '">' + inner + '<span class="genui-plan-chev">' + iconSvg('chev', 14) + '</span></button></li>';
      else h += '<li><div class="genui-step is-static">' + inner + '</div></li>';
    }
    h += '</ol></div>';
    return h;
  }
  function genuiShareHtml() {
    var url = genuiShareUrl();
    return '<div class="genui-share">'
      + '<button type="button" class="genui-share-btn" data-act="g-share" data-share-url="' + esc(url) + '">' + iconSvg('share', 16) + '<span>' + esc(gt('share')) + '</span></button>'
      + '<div class="genui-share-note">' + iconSvg('lock', 12) + '<span>' + esc(gt('shareSub')) + '</span></div>'
      + '</div>';
  }
  function genuiMoreHtml(k, total, shown, full) {
    if (!full || !G_MORE.hasOwnProperty(k)) return '';
    if (!G_MORE[k] && total <= shown) return '';
    var less = G_MORE[k];
    return '<button type="button" class="genui-more" data-act="g-more" data-k="' + k + '" aria-expanded="' + (less ? 'true' : 'false') + '">'
      + '<span>' + esc(less ? gt('less') : gt('moreN', { n: total - shown })) + '</span>' + iconSvg('chev', 14) + '</button>';
  }
  function genuiBoardHtml(full) {
    var m = genuiModel(!!full);
    var plan = genuiPlan(m);
    var h = genuiSummaryHtml(m);
    if (m.q && m.total === 0) {
      h += '<div class="genui-empty">' + iconDisc('bulb', 'amber', 40, 'genui-ic')
        + '<div class="genui-empty-main"><b>' + esc(gt('noMatch', { q: m.q })) + '</b><span>' + esc(gt('noMatchSub')) + '</span></div></div>';
      h += genuiPlanHtml(plan);
      h += genuiShareHtml();
      return h;
    }
    if (m.works.length) {
      h += '<section class="genui-sec genui-sec-works"><div class="genui-sec-head"><span class="genui-sec-ic">' + iconSvg('check', 14) + '</span><h3>' + esc(gt('sec.works')) + '</h3><span class="genui-sec-n">' + esc(gt('count', { n: m.allWorks.length })) + '</span></div><div class="genui-list">';
      for (var i = 0; i < m.works.length; i++) h += genuiCardHtml(m.works[i], 'works');
      h += '</div>' + genuiMoreHtml('works', m.allWorks.length, m.works.length, m.full) + '</section>';
    }
    if (m.blocked.length) {
      h += '<section class="genui-sec genui-sec-needs"><div class="genui-sec-head"><span class="genui-sec-ic">' + iconSvg('lock', 14) + '</span><h3>' + esc(gt('sec.needs')) + '</h3><span class="genui-sec-n">' + esc(gt('count', { n: m.allBlocked.length })) + '</span></div><div class="genui-list">';
      for (var j = 0; j < m.blocked.length; j++) h += genuiCardHtml(m.blocked[j], 'needs');
      h += '</div>' + genuiMoreHtml('blocked', m.allBlocked.length, m.blocked.length, m.full) + '</section>';
    }
    if (m.works.length || m.blocked.length) {
      h += '<section class="genui-sec genui-sec-work"><div class="genui-sec-head"><span class="genui-sec-ic">' + iconSvg('swap', 14) + '</span><h3>' + esc(gt('sec.work')) + '</h3>' + (m.blocked.length ? '<span class="genui-sec-n">' + esc(gt('count', { n: m.allBlocked.length })) + '</span>' : '') + '</div>';
      if (m.blocked.length) {
        h += '<div class="genui-list">';
        for (var k = 0; k < m.blocked.length; k++) h += genuiWorkHtml(m.blocked[k]);
        h += '</div>';
      } else {
        h += '<div class="genui-wa-none">' + iconSvg('check', 14) + '<span>' + esc(gt('waNone')) + '</span></div>';
      }
      h += '</section>';
    }
    h += genuiPlanHtml(plan);
    h += genuiShareHtml();
    return h;
  }
  /* v6: the old genuiHomeHtml flagship card was replaced by Home block 1 (My Status bar + unified search + Works right now). */
  function genuiToolCardHtml() {
    return '<button type="button" class="genui-tool" data-act="open-genui">'
      + '<span class="genui-tool-ic">' + iconSvg('sparkle', 21) + '</span>'
      + '<span class="genui-tool-main"><span class="genui-tool-eyebrow">' + esc(gt('eyebrow')) + '</span><span class="genui-tool-t">' + esc(gt('tool.title')) + '</span><span class="genui-tool-s">' + esc(gt('tool.sub')) + '</span></span>'
      + '<span class="chev">' + iconSvg('chev', 17) + '</span></button>';
  }
  function genuiSheetBody() {
    var h = '<div class="genui-sheet" id="sgHome" data-genui>';
    h += '<p class="genui-sub genui-sub-sheet">' + esc(gt('sub')) + '</p>';
    h += '<div class="genui-deck" data-g-deck>' + genuiDeckRowsHtml() + '</div>';
    h += '<div class="genui-quick" data-g-quick>' + genuiQuickHtml() + '</div>';
    h += '<div class="genui-board genui-board-sheet" id="sgResults" data-g-board role="region" aria-label="' + esc(gt('aria.live')) + '">' + genuiBoardHtml(true) + '</div>';
    h += '</div>';
    return h;
  }

  /* --- GenUI actions / state --- */
  function genuiQueryString() {
    var q = (G.q || '').trim();
    return 'v=' + S.status.visa + '&d=' + G.d + '&p=' + G.p + '&a=' + G.a + '&b=' + G.b + '&m=' + statusMode() + (q ? '&q=' + encodeURIComponent(q) : '') + '&lang=' + S.lang;
  }
  function genuiShareUrl() {
    var base = location.origin && location.origin !== 'null' ? location.origin + location.pathname : location.href.split('?')[0].split('#')[0];
    return base + '?' + genuiQueryString();
  }
  function genuiSyncUrl() {
    if (!G.touched) return;
    try { history.replaceState(null, '', location.pathname + '?' + genuiQueryString() + (location.hash || '')); } catch (e) {}
  }
  function saveGenui() { save(); }
  function genuiAfterChange(vt) { saveGenui(); genuiSyncUrl(); genuiPaint(vt); }
  function genuiReadUrl() {
    var out = { shared: false };
    var p = null;
    try { p = new URLSearchParams(location.search || ''); } catch (e) {}
    if (!p) return out;
    if (p.has('lang')) { var lg = p.get('lang'); if (LANGS.indexOf(lg) >= 0) S.lang = lg; }   /* ?lang= alone is not a shared status link */
    if (p.has('v') && G_VISAS.indexOf(p.get('v')) >= 0) { G.v = p.get('v'); out.shared = true; }
    if (p.has('d') && ['0', '1', '2', '3'].indexOf(p.get('d')) >= 0) { G.d = +p.get('d'); out.shared = true; }
    var keys = ['p', 'a', 'b'];
    for (var i = 0; i < keys.length; i++) {
      if (p.has(keys[i])) { var val = p.get(keys[i]); if (val === '0' || val === '1') { G[keys[i]] = +val; out.shared = true; } }
    }
    if (p.has('q')) {
      var q = String(p.get('q') || '').replace(/[\u0000-\u001f]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 60);
      G.q = q; out.shared = true;
    }
    if (p.has('m')) {
      var mv = p.get('m');
      if (mv === 'living' || mv === 'visit') {
        S.status.modeOverride = (mv === deriveMode(S.status.visa)) ? null : mv;
        out.shared = true;
      }
    }
    if (out.shared) G.touched = true;
    return out;
  }
  function genuiPaint(vt) {
    function update() {
      if (el('v6StatusBar')) el('v6StatusBar').innerHTML = statusChipsInner();
      paintSide();
      var ws = el('homeWorks'); if (ws) ws.innerHTML = homeWorksHtml();
      var qn = el('homeQaNews'); if (qn) qn.innerHTML = homeQaNewsHtml();
      var hr = el('v7HomeRadar'); if (hr) hr.innerHTML = radarHomeHtml();
      var hea = el('v7HomeEa'); if (hea) hea.innerHTML = earrivalHomeHtml();
      var pill = el('walletCheckPill');
      if (pill) { var mm = chkModel(); pill.innerHTML = walletCheckPillHtml(); pill.setAttribute('aria-label', t('v6.wallet.chkAria', { done: mm.done, total: mm.total })); }
      if (SEARCH.open) renderSearchBody();
      if (sheetType === 'status') paintStatusSheet();
      var sg = el('sgHome');
      if (sg) {
        var deck = sg.querySelector('[data-g-deck]'); if (deck) deck.innerHTML = genuiDeckRowsHtml();
        var quick = sg.querySelector('[data-g-quick]'); if (quick) quick.innerHTML = genuiQuickHtml();
        var b = el('sgResults'); if (b) b.innerHTML = genuiBoardHtml(true);
      }
    }
    /* v8.1.1 — NEVER call document.startViewTransition here.
       On Android Chrome Custom Tab / foldable tablets the transition snapshot pulled the named
       #homeWorks / #sgResults layers (view-transition-name) into the top layer ABOVE the open
       #sheetRoot, so tapping any My Status chip flashed the sheet away; rapid taps also hit
       'Transition was skipped'. Repaint synchronously instead: no snapshot, no overlay remount. */
    update();
    if (vt) {
      var reduce = false;
      try { reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e2) {}
      var srNow = el('sheetRoot'), crNow = el('cardRoot'), qrNow = el('searchRoot');
      var overlayOpen = (srNow && srNow.classList.contains('open')) || (crNow && crNow.classList.contains('open')) || (!!qrNow && qrNow.classList.contains('open'));
      /* Light pop ONLY on the boards behind the page — and only while no modal/card/search is open.
         #sheetRoot / .sheet-panel are never animated or re-mounted by status changes. */
      if (!reduce && !overlayOpen) {
        var boards = [el('homeWorks'), el('sgResults')];
        for (var n = 0; n < boards.length; n++) {
          if (boards[n]) { boards[n].classList.remove('genui-pop'); void boards[n].offsetWidth; boards[n].classList.add('genui-pop'); }
        }
      }
    }
  }
  function genuiShare(btn) {
    var url = genuiShareUrl();
    if (btn) btn.setAttribute('data-share-url', url);
    try { window.__kpLastShareUrl = url; } catch (e) {}
    function fallback() {
      var ok = false;
      try {
        var ta = document.createElement('textarea');
        ta.value = url; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.left = '-9999px'; ta.style.top = '0'; ta.style.opacity = '0';
        document.body.appendChild(ta); ta.select(); ta.setSelectionRange(0, url.length);
        ok = document.execCommand('copy');
        document.body.removeChild(ta);
      } catch (e2) { ok = false; }
      toast(ok ? gt('shareDone') : gt('shareFail'));
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(function () { toast(gt('shareDone')); }, fallback);
    } else fallback();
  }
  var genuiBack = '';
  function openGenUISheet(back) {
    genuiBack = back || '';
    showSheet('genui', gt('sheetTitle'), genuiSheetBody(), back ? { back: back } : null);
  }
  function openGenCard(id) {
    var it = gItem(id); if (!it || !it.card) return;
    if (typeof it.card === 'string') {
      var sc = showById(it.card);
      if (sc) { openCardFromShow(sc); return; }
      return;
    }
    openCard({ icon: it.icon, ko: it.card.ko, tr: S.lang === 'ko' ? '' : (it.card.tr[S.lang] || it.card.tr.en || ''), tip: '' });
  }
  function openGenItem(id, back) {
    var it = gItem(id); if (!it) return;
    var ev = gEval(it, G);
    var bk = ev.blocked ? it.status : 'open';
    var body = '<div class="genui-dt-top">' + iconDisc(it.icon, toneOf(it.icon), 48, '')
      + '<span class="genui-dt-badge st-' + esc(bk) + '">' + esc(gt('st.' + bk)) + '</span></div>'
      + '<p class="genui-dt-desc">' + esc(gL(it.desc)) + '</p>';
    if (ev.blocked) {
      body += '<div class="genui-dt-row"><span class="genui-k">' + esc(gt('why')) + '</span><span class="genui-v">' + esc(ev.why) + '</span></div>'
        + '<div class="genui-dt-row"><span class="genui-k">' + esc(gt('when')) + '</span><span class="genui-v">' + esc(ev.when) + '</span></div>';
    }
    body += '<div class="genui-dt-row"><span class="genui-k">' + esc(gt('waTitle')) + '</span><span class="genui-v">' + esc((ev.visa && it.waVisa) ? gL(it.waVisa) : gL(it.wa)) + '</span></div>'
      + '<div class="genui-dt-row"><span class="genui-k">' + esc(gt('seeNote')) + '</span><span class="genui-v">' + esc(gL(it.verify)) + '</span></div>';
    var links = it.links || [];
    body += '<div class="stack genui-dt-acts">';
    for (var i = 0; i < links.length; i++) {
      var u = links[i][0], lab = gLinkLabel(links[i][1]), tel = gIsTel(u);
      body += '<a class="btn ' + (i === 0 ? 'btn-pri' : 'btn-out') + ' btn-block" href="' + esc(u) + '"' + (tel ? '' : ' target="_blank" rel="noopener"') + '>'
        + iconSvg(tel ? 'phone' : 'arrowUpRight', 15) + '<span>' + esc(lab) + '</span></a>';
    }
    /* v8.2.1 — small transparency note right under the link buttons */
    if (it.note) body += '<div class="genui-note genui-note-dt">' + iconSvg('lock', 12) + '<span>' + esc(gL(it.note)) + '</span></div>';
    if (it.card) body += '<button type="button" class="btn btn-soft btn-block" data-act="g-card" data-id="' + esc(it.id) + '">' + iconSvg('speaker', 15) + '<span>' + esc(gt('cardBtn')) + '</span></button>';
    if (PD_BY_GENUI[it.id]) body += '<button type="button" class="btn btn-soft btn-block" data-act="v7-pd-open" data-id="' + esc(PD_BY_GENUI[it.id]) + '">' + iconSvg('clipboard', 15) + '<span>' + esc(t('v7.pd.open')) + '</span></button>';
    body += '</div>';
    body += '<div class="v6-dt-foot">' + reportBtnHtml(it.id, 'genui-report-sheet') + '</div>';
    showSheet('genitem', gL(it.title), body, back ? { back: back } : null);
  }

  /* ---------------- v7: e-Arrival Card · Paper Decoder · Deadline Radar ---------------- */
  var V7UI = { eaExempt: null, eaDate: '', pdForm: 'arc', radarEdit: '' };
  var PD_BY_GENUI = { 'arc': 'arc', 'hikorea-booking': 'booking', 'address-change': 'address', 're-entry-permit': 'reentry' };
  function pdForm(id) { for (var i = 0; i < (V7.forms || []).length; i++) if (V7.forms[i].id === id) return V7.forms[i]; return null; }
  function v7SheetRefresh(bodyHtml) {
    var p = document.querySelector('#sheetRoot .sheet-panel');
    var sc = p ? p.scrollTop : 0;
    setSheetBody(bodyHtml);
    p = document.querySelector('#sheetRoot .sheet-panel');
    if (p) p.scrollTop = sc;
  }

  /* ---- Deadline Radar model ---- */
  function nhisThisMonth() { var n = new Date(); return n.getFullYear() + '-' + pad(n.getMonth() + 1); }
  function nhisNextDue() {
    var r = v7State().radar, n = todayStart(), y = n.getFullYear(), m = n.getMonth();
    var due = new Date(y, m, 25);
    if (r.nhisDone === (y + '-' + pad(m + 1)) || n > due) due = new Date(y, m + 1, 25);
    return due;
  }
  function arcOpenISO(expISO) {
    var e = parseISO(expISO);
    return ymd(new Date(e.getFullYear(), e.getMonth() - 4, e.getDate()));
  }
  function radarKeys() {
    /* v8.1 — a visitor/tourist has no ARC extension and no NHIS premium: hide those two cards */
    return effectiveVisa() === 'tour' ? ['address', 'travel'] : ['arc', 'address', 'travel', 'nhis'];
  }
  function radarItems() {
    var r = v7State().radar, out = [];
    var isTour = effectiveVisa() === 'tour';
    if (!isTour && isISO(r.arcExpiry)) {
      var dn = daysTo(r.arcExpiry), openIso = arcOpenISO(r.arcExpiry), isOpen = daysTo(openIso) <= 0;
      var atone = dn < 0 ? 'bad' : (dn <= 30 ? 'urgent' : (isOpen ? 'warn' : 'ok'));
      out.push({ key: 'arc', icon: 'idCard', title: t('v7.radar.arc.title'), date: r.arcExpiry, dday: dday(r.arcExpiry), tone: atone,
        sub: isOpen ? t('v7.radar.arc.open') : t('v7.radar.arc.soon', { d: fmtDate(openIso) }), sort: dn, active: dn >= -3650 });
    }
    if (isISO(r.moveIn)) {
      var dl = ymd(addDays(parseISO(r.moveIn), 15)), mn = daysTo(dl);
      if (!r.addressDone) {
        var mtone = mn < 0 ? 'bad' : (mn <= 3 ? 'urgent' : (mn <= 7 ? 'warn' : 'ok'));
        out.push({ key: 'address', icon: 'house', title: t('v7.radar.move.title'), date: dl, dday: dday(dl), tone: mtone,
          sub: t('v7.radar.move.deadline', { d: fmtDate(dl) }), sort: mn, active: true });
      } else {
        out.push({ key: 'address', icon: 'house', title: t('v7.radar.move.title'), date: dl, dday: dday(dl), tone: 'done',
          sub: t('v7.radar.move.done'), sort: 9999, active: false, done: true });
      }
    }
    if (isISO(r.travel)) {
      var tn = daysTo(r.travel), dep = parseISO(r.travel);
      var back = new Date(dep.getFullYear() + 1, dep.getMonth(), dep.getDate());
      if (isISO(r.arcExpiry)) { var ex = parseISO(r.arcExpiry); if (ex < back) back = ex; }
      var ttone = tn < 0 ? 'done' : (tn <= 7 ? 'warn' : 'ok');
      out.push({ key: 'travel', icon: 'plane', title: t('v7.radar.travel.title'), date: r.travel, dday: dday(r.travel), tone: ttone,
        sub: tn < 0 ? t('v7.radar.travel.past') : t('v7.radar.travel.by', { d: fmtDate(ymd(back)) }),
        sort: tn < 0 ? 9999 : tn, active: tn >= 0 });
    }
    if (!isTour) {
      var nIso = ymd(nhisNextDue()), nn = daysTo(nIso);
      out.push({ key: 'nhis', icon: 'stethoscope', title: t('v7.radar.nhis.title'), date: nIso, dday: dday(nIso),
        tone: nn <= 3 ? 'urgent' : (nn <= 7 ? 'warn' : 'ok'),
        sub: t('v7.radar.nhis.due', { d: fmtDate(nIso) }), sort: nn, active: true });
    }
    return out;
  }
  function radarTop() {
    var arr = radarItems().filter(function (x) { return x.active && x.sort < 9999; });
    arr.sort(function (a, b) { return a.sort - b.sort; });
    return arr.length ? arr[0] : null;
  }
  function radarHomeHtml() {
    /* v7.1 — default state (no radar dates entered yet): show the calm "add dates" prompt instead of the
       red NHIS day-25 alert. Date maths is unchanged; once any date is saved (or NHIS marked paid) the
       strip picks the most urgent item exactly as before. */
    var r0 = v7State().radar;
    var engaged = !!(r0.arcExpiry || r0.moveIn || r0.travel || r0.nhisDone);
    var it = engaged ? radarTop() : null;
    if (!it) {
      return '<button type="button" class="v7-rs is-empty" id="v7RadarStrip" data-act="v7-radar-open">'
        + '<span class="v7-rs-dot"></span><span class="v7-rs-lbl">' + esc(t('v7.radar.label')) + '</span>'
        + '<span class="v7-rs-main">' + esc(t('v7.radar.homeEmpty')) + '</span>' + iconSvg('chev', 14) + '</button>';
    }
    return '<button type="button" class="v7-rs t-' + it.tone + '" id="v7RadarStrip" data-act="v7-radar-open" aria-label="' + esc(t('v7.radar.title') + ' — ' + it.title + ' ' + it.dday) + '">'
      + '<span class="v7-rs-dot"></span><span class="v7-rs-lbl">' + esc(t('v7.radar.label')) + '</span>'
      + '<span class="v7-rs-main"><b>' + esc(it.title) + '</b><span class="v7-rs-sub">' + esc(it.sub) + '</span></span>'
      + '<span class="v7-rs-dday">' + esc(it.dday === 'D-day' ? t('v7.radar.today') : it.dday) + '</span>' + iconSvg('chev', 14) + '</button>';
  }
  function earrivalHomeHtml() {
    var st = S.status;
    var show = effectiveVisa() === 'tour' || (st.arc === 0 && (st.day === 0 || st.day === 1));
    if (!show) return '';
    return '<button type="button" class="v7-ea-home" id="v7EaCard" data-act="v7-ea-open">'
      + '<span class="v7-ea-ic">' + iconDisc('planeLanding', 'teal', 40, '') + '</span>'
      + '<span class="v7-ea-main">'
      + '<span class="v7-ea-tags"><span class="v7-tag-mand">' + esc(t('v7.ea.badge.mandatory')) + '</span><span class="v7-tag-free">' + esc(t('v7.ea.badge.free')) + '</span></span>'
      + '<span class="v7-ea-t">' + esc(t('v7.ea.homeTitle')) + '</span>'
      + '<span class="v7-ea-s">' + esc(t('v7.ea.homeSub')) + '</span>'
      + '<span class="v7-ea-maint">' + iconSvg('alertCircle', 12) + '<span>' + esc(t('v7.ea.maint.short')) + '</span></span></span>'
      + '<span class="v7-ea-cta">' + esc(t('v7.ea.homeCta')) + chev + '</span></button>';
  }

  /* ---- e-Arrival Card 3-minute pack ---- */
  function eaWindowHtml(iso) {
    if (!isISO(iso)) return '<div class="v7-win-empty">' + esc(t('v7.ea.date.need')) + '</div>';
    var arr = parseISO(iso), openIso = ymd(addDays(arr, -2));
    return '<div class="v7-win-row"><span class="v7-win-k">' + esc(t('v7.ea.date.open')) + '</span><b>' + esc(fmtDateLong(openIso)) + '</b></div>'
      + '<div class="v7-win-row"><span class="v7-win-k">' + esc(t('v7.ea.date.by')) + '</span><b>' + esc(fmtDateLong(iso)) + '</b></div>'
      + '<p class="v7-win-note">' + iconSvg('clock', 13) + '<span>' + esc(t('v7.ea.date.valid')) + '</span></p>';
  }
  function earrivalBodyHtml() {
    var ea = V7.ea || { fields: [], mistakes: [], checkKeys: [], checks: [] };
    var h = '';
    h += '<div class="v7-ea-hero"><div class="v7-ea-hero-ic">' + iconSvg('planeLanding', 26) + '</div>'
      + '<div class="v7-ea-hero-main"><div class="v7-ea-hero-t">' + esc(t('v7.ea.homeTitle')) + '</div>'
      + '<div class="v7-ea-tags"><span class="v7-tag-mand">' + esc(t('v7.ea.badge.mandatory')) + '</span><span class="v7-tag-free">' + esc(t('v7.ea.badge.free')) + '</span></div></div></div>';
    h += '<div class="v7-scam" role="alert">' + iconSvg('alert', 18) + '<span>' + esc(t('v7.ea.scam.banner')) + '</span></div>';
    h += '<div class="v7-maint" role="note"><div class="v7-maint-h">' + iconSvg('alertCircle', 16) + '<span>' + esc(t('v7.ea.maint.title')) + '</span></div><p class="v7-maint-p">' + esc(t('v7.ea.maint.body')) + '</p></div>';
    /* 1 — exemption checker */
    var opts = [['arc', 'v7.ea.opt.arc', 'v7.ea.why.arc'], ['keta', 'v7.ea.opt.keta', 'v7.ea.why.keta'], ['crew', 'v7.ea.opt.crew', 'v7.ea.why.crew'], ['none', 'v7.ea.opt.none', 'v7.ea.why.none']];
    h += '<section class="v7-sec"><div class="v7-h">' + esc(t('v7.ea.step1')) + '</div><p class="v7-p">' + esc(t('v7.ea.q')) + '</p><div class="v7-opts">';
    for (var i = 0; i < opts.length; i++) {
      var on = V7UI.eaExempt === opts[i][0];
      h += '<button type="button" class="v7-opt' + (on ? ' on' : '') + '" data-act="v7-ea-exempt" data-v="' + opts[i][0] + '" aria-pressed="' + (on ? 'true' : 'false') + '">'
        + '<span class="v7-opt-box">' + checkSvg + '</span><span class="v7-opt-tx">' + esc(t(opts[i][1])) + '</span></button>';
    }
    h += '</div>';
    if (V7UI.eaExempt) {
      var isEx = V7UI.eaExempt !== 'none';
      var whyKey = 'v7.ea.why.none';
      for (var j = 0; j < opts.length; j++) if (opts[j][0] === V7UI.eaExempt) whyKey = opts[j][2];
      h += '<div class="v7-res ' + (isEx ? 'is-exempt' : 'is-req') + '"><div class="v7-res-t">' + iconSvg(isEx ? 'check' : 'alert', 15) + '<span>' + esc(t(isEx ? 'v7.ea.res.exempt' : 'v7.ea.res.required')) + '</span></div>'
        + '<div class="v7-res-s">' + esc(t(whyKey)) + '</div></div>';
    } else {
      h += '<div class="v7-hint">' + esc(t('v7.ea.opt.hint')) + '</div>';
    }
    h += '</section>';
    /* 2 — D-3 window helper */
    h += '<section class="v7-sec"><div class="v7-h">' + esc(t('v7.ea.step2')) + '</div>'
      + '<label class="sheet-label" for="v7EaDate">' + esc(t('v7.ea.date.label')) + '</label>'
      + '<input id="v7EaDate" class="field" type="date" value="' + esc(V7UI.eaDate || '') + '">'
      + '<div id="v7EaWindow" class="v7-ea-win">' + eaWindowHtml(V7UI.eaDate) + '</div>'
      + '<button type="button" class="btn btn-pri btn-block v7-mt8" data-act="v7-ea-save">' + iconSvg('wallet', 15) + '<span>' + esc(t('v7.ea.date.save')) + '</span></button></section>';
    /* 3 — offline prep checklist */
    var ch = v7State().eaChecks, done = 0;
    for (var c = 0; c < ea.checkKeys.length; c++) if (ch[ea.checkKeys[c]]) done++;
    h += '<section class="v7-sec"><div class="v7-h v7-h-row"><span>' + esc(t('v7.ea.step3')) + '</span><span class="v7-prog">' + esc(t('v7.ea.chk.progress', { done: done, total: ea.checkKeys.length })) + '</span></div>'
      + '<p class="v7-p">' + esc(t('v7.ea.chk.intro')) + '</p><div class="v7-chks">';
    for (var d = 0; d < ea.checkKeys.length; d++) {
      var key = ea.checkKeys[d], con = !!ch[key];
      h += '<button type="button" class="v7-chk' + (con ? ' on' : '') + '" data-act="v7-ea-chk" data-i="' + d + '" aria-pressed="' + (con ? 'true' : 'false') + '"><span class="v7-chk-box">' + checkSvg + '</span><span class="v7-chk-tx">' + esc(L(ea.checks[d])) + '</span></button>';
    }
    h += '</div><div class="v7-hint">' + esc(t('v7.ea.chk.note')) + '</div></section>';
    /* 4 — field guide */
    h += '<section class="v7-sec"><div class="v7-h">' + esc(t('v7.ea.step4')) + '</div><div class="v7-fields">';
    for (var f = 0; f < ea.fields.length; f++) {
      var fl = ea.fields[f];
      h += '<div class="v7-field"><div class="v7-field-ko">' + esc(fl.ko) + '</div><div class="v7-field-mean">' + esc(L(fl.mean)) + '</div>'
        + '<div class="v7-field-ex"><span>' + esc(t('v7.ea.fields.ex')) + '</span> ' + esc(exText(fl.ex)) + '</div></div>';
    }
    h += '</div></section>';
    /* 5 — mistakes */
    h += '<section class="v7-sec"><div class="v7-h">' + esc(t('v7.ea.step5')) + '</div><ul class="v7-mist">';
    for (var m = 0; m < ea.mistakes.length; m++) h += '<li>' + iconSvg('alertCircle', 14) + '<span>' + esc(L(ea.mistakes[m])) + '</span></li>';
    h += '</ul></section>';
    /* 6 — free government link at the very bottom */
    h += '<div class="v7-foot"><div class="v7-foot-warn">' + iconSvg('alertCircle', 14) + '<span>' + esc(t('v7.ea.scam.short')) + '</span></div>'
      + '<div class="v7-maint v7-maint-sm" role="note">' + iconSvg('clock', 13) + '<span>' + esc(t('v7.ea.maint.again')) + '</span></div>'
      + '<a class="btn btn-pri btn-block" href="' + esc(ea.url || 'https://www.e-arrivalcard.go.kr/') + '" target="_blank" rel="noopener">' + iconSvg('arrowUpRight', 15) + '<span>' + esc(t('v7.ea.bottom.link')) + '</span></a>'
      + '<div class="v7-foot-note">' + esc(t('v7.ea.bottom.note')) + '</div></div>';
    return h;
  }
  function openEArrivalSheet(back) {
    V7UI.eaExempt = v7State().eaExempt || null;
    V7UI.eaDate = v7State().eaDate || '';
    showSheet('v7ea', t('v7.ea.title') + ' · ' + t('v7.ea.pack'), earrivalBodyHtml(), back ? { back: back } : null);
  }
  function toggleEaCheck(i) {
    var ea = V7.ea || { checkKeys: [] }, key = ea.checkKeys[i];
    if (!key) return;
    var st = v7State();
    if (st.eaChecks[key]) delete st.eaChecks[key]; else st.eaChecks[key] = true;
    save();
    v7SheetRefresh(earrivalBodyHtml());
  }
  function saveEaDate() {
    var inp = el('v7EaDate'), v = inp ? inp.value : '';
    if (!isISO(v)) { toast(t('v7.ea.date.need')); return; }
    var st = v7State(); st.eaDate = v;
    S.ddays = S.ddays.filter(function (x) { return x.id !== 'v7-earrival'; });
    S.ddays.push({ id: 'v7-earrival', k: 'v7.ea.pocketTitle', noteK: 'v7.ea.date.note', date: v });
    save();
    var w = el('v7EaWindow'); if (w) w.innerHTML = eaWindowHtml(v);
    toast(t('v7.ea.date.saved'));
    rerender();
  }

  /* ---- Paper Decoder (4 forms, 6 blocks each) ---- */
  function paperFormHtml(f) {
    if (!f) return '';
    var ch = (v7State().pdChecks[f.id] || {}), done = 0, i;
    for (i = 0; i < f.bring.length; i++) if (ch[i]) done++;
    var h = '<div class="v7-pd-form" data-form="' + esc(f.id) + '">';
    h += '<div class="v7-pd-head">' + iconDisc(f.icon, toneOf(f.icon), 46, '')
      + '<div class="v7-pd-head-main"><div class="v7-pd-title">' + esc(L(f.title)) + '</div><div class="v7-pd-one">' + esc(L(f.oneline)) + '</div></div></div>';
    h += '<div class="v7-deadline"><span class="v7-dl-lbl">' + iconSvg('clock', 13) + esc(t('v7.pd.deadline')) + '</span><span class="v7-dl-v">' + esc(L(f.deadline)) + '</span></div>';
    /* 1 — what to bring */
    h += '<section class="v7-blk"><div class="v7-blk-h"><h4>' + esc(t('v7.pd.block1')) + '</h4><span class="v7-prog">' + esc(t('v7.pd.progress', { done: done, total: f.bring.length })) + '</span></div><div class="v7-chks">';
    for (i = 0; i < f.bring.length; i++) {
      var on = !!ch[i];
      h += '<button type="button" class="v7-chk' + (on ? ' on' : '') + '" data-act="v7-pd-chk" data-id="' + esc(f.id) + '" data-i="' + i + '" aria-pressed="' + (on ? 'true' : 'false') + '"><span class="v7-chk-box">' + checkSvg + '</span><span class="v7-chk-tx">' + esc(L(f.bring[i])) + '</span></button>';
    }
    h += '</div></section>';
    /* 2 — fields explained */
    h += '<section class="v7-blk"><div class="v7-blk-h"><h4>' + esc(t('v7.pd.block2')) + '</h4></div><div class="v7-fields">';
    for (i = 0; i < f.fields.length; i++) {
      var fl = f.fields[i];
      h += '<div class="v7-field"><div class="v7-field-ko">' + esc(fl.ko) + '</div><div class="v7-field-mean">' + esc(L(fl.mean)) + '</div>'
        + '<div class="v7-field-ex"><span>' + esc(t('v7.ea.fields.ex')) + '</span> ' + esc(exText(fl.ex)) + '</div></div>';
    }
    h += '</div></section>';
    /* 3 — show at the counter (big Korean + TTS) */
    h += '<section class="v7-blk v7-blk-counter"><div class="v7-blk-h"><h4>' + esc(t('v7.pd.block3')) + '</h4></div><div class="v7-counter">'
      + '<div class="v7-counter-ko" lang="ko">' + esc(f.counter.ko) + '</div>'
      + (S.lang !== 'ko' ? '<div class="v7-counter-tr">' + esc(L(f.counter.tr)) + '</div>' : '')
      + '<div class="v7-counter-btns"><button type="button" class="btn btn-pri btn-sm" data-act="v7-pd-tts" data-id="' + esc(f.id) + '">' + iconSvg('speaker', 14) + '<span>' + esc(t('v7.pd.counterListen')) + '</span></button>'
      + '<button type="button" class="btn btn-out btn-sm" data-act="v7-pd-big" data-id="' + esc(f.id) + '">' + iconSvg('expand', 14) + '<span>' + esc(t('v7.pd.counterBig')) + '</span></button></div></div></section>';
    /* 4 — fee & timeline */
    h += '<section class="v7-blk"><div class="v7-blk-h"><h4>' + esc(t('v7.pd.block4')) + '</h4></div><div class="v7-fees">';
    for (i = 0; i < f.fee.length; i++) h += '<div class="v7-fee"><span class="v7-fee-k">' + esc(L(f.fee[i].label)) + '</span><span class="v7-fee-v">' + esc(L(f.fee[i].value)) + '</span></div>';
    h += '</div><div class="v7-steps-lbl">' + esc(t('v7.pd.timeline')) + '</div><ol class="v7-steps">';
    for (i = 0; i < f.timeline.length; i++) h += '<li>' + esc(L(f.timeline[i])) + '</li>';
    h += '</ol></section>';
    /* 5 — rejection mistakes */
    h += '<section class="v7-blk"><div class="v7-blk-h"><h4>' + esc(t('v7.pd.block5')) + '</h4></div><ul class="v7-mist">';
    for (i = 0; i < f.mistakes.length; i++) h += '<li>' + iconSvg('alertCircle', 14) + '<span>' + esc(L(f.mistakes[i])) + '</span></li>';
    h += '</ul></section>';
    /* 6 — government link at the very bottom */
    h += '<section class="v7-blk v7-blk-link"><div class="v7-blk-h"><h4>' + esc(t('v7.pd.block6')) + '</h4></div><p class="v7-link-note">' + esc(t('v7.pd.linkNote')) + '</p><div class="v7-link-btns">';
    for (i = 0; i < f.links.length; i++) {
      var u = f.links[i][0], lab = f.links[i][1], tel = u.indexOf('tel:') === 0;
      h += '<a class="btn btn-out btn-sm" href="' + esc(u) + '"' + (tel ? '' : ' target="_blank" rel="noopener"') + '>' + iconSvg(tel ? 'phone' : 'arrowUpRight', 14) + '<span>' + esc(tel ? (lab + ' ' + t('common.call')) : (t('v7.pd.linkBtn') + ' · ' + lab)) + '</span></a>';
    }
    h += '</div><div class="v7-foot-note">' + esc(t('v7.pd.checked')) + '</div></section></div>';
    return h;
  }
  function paperDecoderBodyHtml() {
    var h = '<p class="v7-pd-sub">' + esc(t('v7.pd.sub')) + '</p><div class="v7-pd-tabs" role="tablist">';
    var forms = V7.forms || [];
    for (var i = 0; i < forms.length; i++) {
      var f = forms[i], on = f.id === V7UI.pdForm;
      h += '<button type="button" class="v7-pd-tab' + (on ? ' on' : '') + '" role="tab" aria-selected="' + (on ? 'true' : 'false') + '" data-act="v7-pd-tab" data-id="' + esc(f.id) + '">' + iconSvg(f.icon, 14) + '<span>' + esc(L(f.title)) + '</span></button>';
    }
    h += '</div><div id="v7PdBody">' + paperFormHtml(pdForm(V7UI.pdForm) || forms[0]) + '</div>';
    return h;
  }
  function openPaperDecoder(id) {
    V7UI.pdForm = (id && pdForm(id)) ? id : 'arc';
    showSheet('v7pd', t('v7.pd.title'), paperDecoderBodyHtml());
  }
  function togglePdCheck(id, i) {
    var st = v7State(); if (!st.pdChecks[id]) st.pdChecks[id] = {};
    if (st.pdChecks[id][i]) delete st.pdChecks[id][i]; else st.pdChecks[id][i] = true;
    save();
    v7SheetRefresh(paperDecoderBodyHtml());
  }

  /* ---- Deadline Radar sheet + pocket section ---- */
  function radarSheetCard(key) {
    var r = v7State().radar, item = null, i;
    var items = radarItems();
    for (i = 0; i < items.length; i++) if (items[i].key === key) item = items[i];
    var cfg = {
      arc: { icon: 'idCard', title: t('v7.radar.arc.title'), rule: t('v7.radar.arc.rule'), field: t('v7.radar.arc.field'), val: r.arcExpiry },
      address: { icon: 'house', title: t('v7.radar.move.title'), rule: t('v7.radar.move.rule'), field: t('v7.radar.move.field'), val: r.moveIn },
      travel: { icon: 'plane', title: t('v7.radar.travel.title'), rule: t('v7.radar.travel.rule'), field: t('v7.radar.travel.field'), val: r.travel },
      nhis: { icon: 'stethoscope', title: t('v7.radar.nhis.title'), rule: t('v7.radar.nhis.rule'), field: '', val: '' }
    }[key];
    var tone = item ? item.tone : 'none';
    var h = '<div class="v7-rd t-' + tone + '" data-key="' + key + '">';
    h += '<div class="v7-rd-top"><span class="v7-rd-ic">' + iconSvg(cfg.icon, 18) + '</span><div class="v7-rd-main"><div class="v7-rd-title">' + esc(cfg.title) + '</div><div class="v7-rd-rule">' + esc(cfg.rule) + '</div></div>';
    if (item && item.done) h += '<span class="v7-dday is-done">' + esc(t('v7.radar.move.done')) + '</span>';
    else if (item) h += '<span class="v7-dday">' + esc(item.dday === 'D-day' ? t('v7.radar.today') : item.dday) + '</span>';
    else h += '<span class="v7-dday is-none">' + esc(t('v7.radar.notSet')) + '</span>';
    h += '</div>';
    if (key === 'nhis') {
      var paid = r.nhisDone === nhisThisMonth();
      if (item) h += '<div class="v7-rd-status">' + iconSvg('calendar', 13) + '<span>' + esc(item.sub) + '</span></div>';
      if (paid) h += '<div class="v7-rd-status is-paid">' + iconSvg('check', 13) + '<span>' + esc(t('v7.radar.nhis.done')) + '</span></div>';
      h += '<div class="v7-rd-btns">';
      if (paid) h += '<button type="button" class="btn btn-out btn-sm" data-act="v7-radar-done" data-k="nhis">' + iconSvg('reset', 14) + '<span>' + esc(t('v7.radar.undo')) + '</span></button>';
      else h += '<button type="button" class="btn btn-soft btn-sm" data-act="v7-radar-done" data-k="nhis">' + iconSvg('check', 14) + '<span>' + esc(t('v7.radar.markDone')) + '</span></button>';
      h += '<button type="button" class="btn btn-out btn-sm" data-act="v7-radar-guide" data-k="nhis">' + iconSvg('arrowUpRight', 14) + '<span>' + esc(t('v7.radar.openGuide')) + '</span></button></div>';
    } else {
      if (item) h += '<div class="v7-rd-status">' + iconSvg('calendar', 13) + '<span>' + esc(item.sub) + '</span></div>';
      if (V7UI.radarEdit === key) {
        h += '<div class="v7-rd-edit"><label class="sheet-label" for="v7RadarInput">' + esc(cfg.field) + '</label>'
          + '<input id="v7RadarInput" class="field" type="date" value="' + esc(cfg.val || '') + '">'
          + '<div class="v7-rd-edit-btns"><button type="button" class="btn btn-out btn-sm" data-act="v7-radar-cancel">' + esc(t('common.cancel')) + '</button>'
          + '<button type="button" class="btn btn-red btn-sm" data-act="v7-radar-clear" data-k="' + key + '">' + esc(t('v7.radar.clear')) + '</button>'
          + '<button type="button" class="btn btn-pri btn-sm" data-act="v7-radar-save" data-k="' + key + '">' + esc(t('common.save')) + '</button></div>'
          + '<div class="v7-hint">' + esc(t('v7.radar.editHint')) + '</div></div>';
      } else {
        h += '<div class="v7-rd-btns"><button type="button" class="btn btn-soft btn-sm" data-act="v7-radar-edit" data-k="' + key + '">' + iconSvg('calendar', 14) + '<span>' + esc(t('v7.radar.editDates')) + '</span></button>';
        if (key === 'address' && r.moveIn && !r.addressDone) h += '<button type="button" class="btn btn-out btn-sm" data-act="v7-radar-done" data-k="address">' + iconSvg('check', 14) + '<span>' + esc(t('v7.radar.markDone')) + '</span></button>';
        if (key === 'address' && r.addressDone) h += '<button type="button" class="btn btn-out btn-sm" data-act="v7-radar-done" data-k="address">' + iconSvg('reset', 14) + '<span>' + esc(t('v7.radar.undo')) + '</span></button>';
        h += '<button type="button" class="btn btn-out btn-sm" data-act="v7-radar-guide" data-k="' + key + '">' + iconSvg('arrowUpRight', 14) + '<span>' + esc(t('v7.radar.openGuide')) + '</span></button></div>';
      }
    }
    h += '</div>';
    return h;
  }
  function radarSheetBodyHtml() {
    var h = '<p class="v7-pd-sub">' + esc(t('v7.radar.sub')) + '</p><div class="v7-rd-list">';
    var keys = radarKeys();
    for (var i = 0; i < keys.length; i++) h += radarSheetCard(keys[i]);
    h += '</div><div class="v7-hint v7-rd-note">' + iconSvg('lock', 13) + '<span>' + esc(t('v7.radar.privateNote')) + '</span></div>';
    return h;
  }
  function openRadarSheet(editKey) {
    V7UI.radarEdit = (editKey === 'arc' || editKey === 'address' || editKey === 'travel') ? editKey : '';
    showSheet('v7radar', t('v7.radar.title'), radarSheetBodyHtml());
  }
  function refreshRadarUI() {
    v7SheetRefresh(radarSheetBodyHtml());
    var rs = el('v7HomeRadar'); if (rs) rs.innerHTML = radarHomeHtml();
    if (S.tab === 'pocket') renderPocket();
  }
  function saveRadarDate(k) {
    var inp = el('v7RadarInput'), v = inp ? inp.value : '';
    if (!isISO(v)) { toast(t('v7.radar.editHint')); return; }
    var r = v7State().radar;
    if (k === 'arc') r.arcExpiry = v;
    else if (k === 'address') { r.moveIn = v; r.addressDone = false; }
    else if (k === 'travel') r.travel = v;
    save(); V7UI.radarEdit = '';
    refreshRadarUI();
    toast(t('toast.saved'));
  }
  function clearRadarDate(k) {
    var r = v7State().radar;
    if (k === 'arc') r.arcExpiry = '';
    else if (k === 'address') { r.moveIn = ''; r.addressDone = false; }
    else if (k === 'travel') r.travel = '';
    save(); V7UI.radarEdit = '';
    refreshRadarUI();
    toast(t('v7.radar.cleared'));
  }
  function toggleRadarDone(k) {
    var r = v7State().radar;
    if (k === 'address') r.addressDone = !r.addressDone;
    else if (k === 'nhis') r.nhisDone = (r.nhisDone === nhisThisMonth()) ? '' : nhisThisMonth();
    save();
    refreshRadarUI();
    toast(t('v7.radar.doneMsg'));
  }
  function openRadarGuide(k) {
    if (k === 'nhis') { openGenItem('nhis'); return; }
    if (k === 'travel') { openPaperDecoder('reentry'); return; }
    openPaperDecoder(k === 'arc' ? 'arc' : 'address');
  }
  function pocketRadarCard(key, item) {
    var defs = {
      arc: { icon: 'idCard', title: t('v7.radar.arc.title'), sub: t('v7.radar.arc.field') },
      address: { icon: 'house', title: t('v7.radar.move.title'), sub: t('v7.radar.move.field') },
      travel: { icon: 'plane', title: t('v7.radar.travel.title'), sub: t('v7.radar.travel.field') },
      nhis: { icon: 'stethoscope', title: t('v7.radar.nhis.title'), sub: t('v7.radar.nhis.rule') }
    }[key];
    var tone = item ? item.tone : 'none';
    var badge = item ? (item.done ? t('v7.radar.move.done') : (item.dday === 'D-day' ? t('v7.radar.today') : item.dday)) : t('v7.radar.notSet');
    return '<button type="button" class="v7-prd t-' + tone + '" data-act="v7-radar-open" data-k="' + key + '">'
      + '<span class="v7-prd-ic">' + iconSvg(defs.icon, 18) + '</span>'
      + '<span class="v7-prd-main"><span class="v7-prd-t">' + esc(item ? item.title : defs.title) + '</span><span class="v7-prd-s">' + esc(item ? item.sub : defs.sub) + '</span></span>'
      + '<span class="v7-dday' + (item ? '' : ' is-none') + '">' + esc(badge) + '</span>' + iconSvg('chev', 14) + '</button>';
  }
  function pocketRadarHtml() {
    var h = '', byKey = {}, i;
    var items = radarItems();
    for (i = 0; i < items.length; i++) byKey[items[i].key] = items[i];
    h += '<div class="sec-head"><h2 class="sec-title">' + esc(t('v7.radar.title')) + '</h2><button type="button" class="sec-link" data-act="v7-radar-open">' + esc(t('v7.radar.editDates')) + chev + '</button></div>';
    h += '<div class="v7-prd-list">';
    var keys = radarKeys();
    for (i = 0; i < keys.length; i++) h += pocketRadarCard(keys[i], byKey[keys[i]] || null);
    h += '</div>';
    return h;
  }
  function pocketDecoderHtml() {
    var h = '', i;
    /* Paper Decoder */
    h += '<div class="sec-head"><h2 class="sec-title">' + esc(t('v7.pd.title')) + '</h2><span class="v7-newpill">' + esc(t('v7.pd.badge')) + '</span></div><div class="v7-pd-list">';
    var forms = V7.forms || [];
    for (i = 0; i < forms.length; i++) {
      var f = forms[i];
      h += '<button type="button" class="v7-pd-row" data-act="v7-pd-open" data-id="' + esc(f.id) + '">' + iconDisc(f.icon, toneOf(f.icon), 40, 'v7-pd-row-ic')
        + '<span class="v7-pd-row-main"><span class="v7-pd-row-t">' + esc(L(f.title)) + '</span><span class="v7-pd-row-s">' + esc(L(f.oneline)) + '</span></span>' + chev + '</button>';
    }
    h += '</div>';
    return h;
  }
  function pocketEaHtml() {
    /* e-Arrival Card */
    var h = '<div class="sec-head"><h2 class="sec-title">' + esc(t('v7.ea.title')) + '</h2><span class="v7-newpill">' + esc(t('v7.ea.pack')) + '</span></div>';
    h += '<button type="button" class="v7-pd-row v7-ea-row" data-act="v7-ea-open">' + iconDisc('planeLanding', 'teal', 40, 'v7-pd-row-ic')
      + '<span class="v7-pd-row-main"><span class="v7-pd-row-t">' + esc(t('v7.ea.homeTitle')) + '</span><span class="v7-pd-row-s">' + esc(t('v7.ea.homeSub')) + '</span></span>' + chev + '</button>';
    return h;
  }

  /* ---- Guides tab tiles ---- */
  function v7GuidesHtml(part) {
    function tile(act, id, icon, tone, title, sub) {
      return '<button type="button" class="v7-tile" data-act="' + act + '"' + (id ? ' data-id="' + id + '"' : '') + '>'
        + '<span class="v7-tile-ic ic-disc tone-' + tone + '">' + iconSvg(icon, 24) + '</span>'
        + '<span class="v7-tile-main"><span class="v7-tile-t">' + esc(title) + '</span><span class="v7-tile-s">' + esc(sub) + '</span></span>'
        + '<span class="chev">' + iconSvg('chev', 15) + '</span></button>';
    }
    var h = '';
    if (part === 'ea') {
      h += '<div class="sec-head"><h2 class="sec-title">' + esc(t('v7.ea.title')) + '</h2><span class="v7-newpill">' + esc(t('v7.ea.pack')) + '</span></div><div class="v7-tiles">';
      h += tile('v7-ea-open', '', 'planeLanding', 'teal', t('v7.ea.title') + ' · ' + t('v7.ea.pack'), t('v7.guides.eaSub'));
      h += '</div>';
      return h;
    }
    h += '<div class="sec-head"><h2 class="sec-title">' + esc(t('v7.guides.title')) + '</h2><span class="v7-newpill">' + esc(t('v7.badge.new')) + '</span></div><div class="v7-tiles">';
    h += tile('v7-pd-open', 'arc', 'clipboard', 'violet', t('v7.pd.title') + ' · ' + t('v7.pd.badge'), t('v7.guides.pdSub'));
    h += tile('v7-radar-open', '', 'calendar', 'amber', t('v7.radar.label'), t('v7.guides.rdSub'));
    h += '</div>';
    return h;
  }

  /* ---- Unified search: v7 tools group ---- */
  function searchV7(q) {
    var qn = gNorm(q); if (!qn) return [];
    var list = V7.search || [], out = [];
    for (var i = 0; i < list.length; i++) {
      var s = list[i], ttl = gL(s.title);
      var hay = [s.id, s.title && s.title.en, s.title && s.title[S.lang], s.sub && s.sub.en, s.sub && s.sub[S.lang], (s.kw || []).join(' ')].join(' ');
      var hn = gNorm(hay), nn = gNorm(ttl), sc = 0;
      if (gPhrase(nn, qn)) sc = 110;
      else if (gPhrase(hn, qn)) sc = 70;
      else { var ss = gTokScore(qn, nn); if (ss >= 60) sc = ss; }
      if (sc) out.push({ s: s, sc: sc });
    }
    out.sort(function (a, b) { return b.sc - a.sc; });
    return out;
  }
  function v7SearchGroupHtml(hits) {
    var h = '<section class="v6-sr-group" data-group="v7"><div class="v6-sr-head"><span class="v6-sr-dot g-v7"></span><h3>' + esc(t('v7.search.group')) + '</h3><span class="v6-sr-n">' + hits.length + '</span></div><div class="v6-sr-list">';
    for (var i = 0; i < hits.length; i++) {
      var s = hits[i].s;
      h += '<button type="button" class="v6-sr-row" data-act="v7-search-open" data-id="' + esc(s.id) + '">' + iconDisc(s.icon, toneOf(s.icon), 36, 'v6-sr-ic')
        + '<span class="v6-sr-main"><span class="v6-sr-t">' + esc(gL(s.title)) + '</span><span class="v6-sr-s">' + esc(gL(s.sub)) + '</span></span>'
        + '<span class="v6-sr-tag is-v7">' + esc(t('v7.search.tag')) + '</span><span class="chev">' + iconSvg('chev', 14) + '</span></button>';
    }
    h += '</div></section>';
    return h;
  }
  function openV7FromSearch(id) {
    if (id === 'ea') openEArrivalSheet();
    else if (id === 'radar') openRadarSheet('');
    else if (String(id).indexOf('pd:') === 0) openPaperDecoder(String(id).slice(3));
  }

  /* ---------------- events ---------------- */
  document.addEventListener('click', function (e) {
    if (!e.target.closest('.lang-wrap')) closeLangMenu();
    var lt = e.target.closest('[data-act]');
    if (!lt) return;
    var act = lt.getAttribute('data-act');
    switch (act) {
      case 'go-tab': switchTab(lt.getAttribute('data-tab')); break;
      case 'go-sos': switchTab('sos'); break;
      case 'go-guide': S.guideCat = lt.getAttribute('data-cat'); S.guideCatUser = true; S.guideQuery = ''; save(); switchTab('guides'); break;
      case 'lang-toggle': toggleLangMenu(); break;
      case 'lang-set': setLang(lt.getAttribute('data-lang')); break;
      case 'dd-add': openDateSheet('add'); break;
      case 'dd-edit': openDateSheet('edit', lt.getAttribute('data-id')); break;
      case 'dd-save': saveDate(lt.getAttribute('data-id')); break;
      case 'dd-del-ask': openDeleteAsk(lt.getAttribute('data-id')); break;
      case 'dd-del': doDeleteDate(lt.getAttribute('data-id')); break;
      case 'open-drawer': openDrawer(); break;
      case 'drawer-add': addMemo(); break;
      case 'drawer-del': delMemo(+lt.getAttribute('data-i')); break;
      case 'addr-quick': { var ty = lt.getAttribute('data-type'); if (S.addresses[ty] && S.addresses[ty].ko) openAddressShow(ty); else openAddressSheet(ty); break; }
      case 'addr-edit': openAddressSheet(lt.getAttribute('data-type')); break;
      case 'addr-show': openAddressShow(lt.getAttribute('data-type')); break;
      case 'addr-save': saveAddress(lt.getAttribute('data-type')); break;
      case 'open-kcards': openKCardGallery('all'); break;
      case 'open-subway': openSubwaySheet('seoul'); break;
      case 'open-fx': openFxSheet(); break;
      case 'open-notices': openNoticesSheet(); break;
      case 'open-notice': openNoticeSheet(lt.getAttribute('data-id')); break;
      case 'open-holidays': openHolidaySheet(); break;
      case 'open-meds': openMedSheet(); break;
      case 'open-sizes': openSizeSheet(); break;
      case 'open-wage': openWageSheet(); break;
      case 'close-sheet': closeSheet(); break;
      case 'open-qa': openQASheet(); break;
      case 'qa-ask': openAskSheet(); break;
      case 'qa-cat': {
        QA.cat = lt.getAttribute('data-cat') || 'all'; QA.tempCat = null; QA.userCat = true; QA.open = null;
        var qc = document.querySelectorAll('#sheetRoot .qa-chips .gchip');
        for (var qi = 0; qi < qc.length; qi++) qc[qi].classList.toggle('on', qc[qi].getAttribute('data-cat') === QA.cat);
        refreshQAList(); break;
      }
      case 'qa-toggle': { var qk = lt.getAttribute('data-key'); QA.open = (QA.open === qk ? null : qk); refreshQAList(); break; }
      case 'qa-submit': submitAsk(); break;
      case 'fx-swap': { var tmp = fxFrom; fxFrom = fxTo; fxTo = tmp; if (el('fxFrom')) { el('fxFrom').value = fxFrom; el('fxTo').value = fxTo; updateFx(); } break; }
      case 'fx-quick': { fxAmt = lt.getAttribute('data-v'); if (el('fxAmt')) { el('fxAmt').value = fxAmt; updateFx(); } break; }
      case 'subway-city': subwayCity = lt.getAttribute('data-city'); renderSubwaySheet(); break;
      case 'kc-cat': kcCat = lt.getAttribute('data-cat'); kcQuery = ''; renderKCardSheet(); break;
      case 'kc-open': { var sc = showById(lt.getAttribute('data-id')); if (sc) openCardFromShow(sc); break; }
      case 'kc-custom': submitCustom(); break;
      case 'med-open': { var md = medById(lt.getAttribute('data-id')); if (md) openCard({ icon: md.icon, ko: md.ko, tr: S.lang === 'ko' ? '' : (md.tr[S.lang] || md.tr.en || ''), tip: t('med.note') }); break; }
      case 'size-tab': sizeTab = lt.getAttribute('data-k'); renderSizeSheet(); break;
      case 'size-gender': sizeGender = lt.getAttribute('data-g'); renderSizeSheet(); break;
      case 'guide-cat': S.guideCat = lt.getAttribute('data-cat'); S.guideCatUser = true; S.guideQuery = ''; save(); renderGuides(); break;
      case 'guide-open': openGuideDetail(lt.getAttribute('data-id')); break;
      case 'guide-show': { var s2 = showById(lt.getAttribute('data-sc')); if (s2) openCardFromShow(s2); break; }
      case 'kcard-hospital': openCardPreset('hospital'); break;
      case 'kcard-pharmacy': openCardPreset('pharmacy'); break;
      case 'kcard-taxi': openCardPreset('taxi'); break;
      case 'kcard-food': openKCardGallery('food'); break;
      case 'sos-view': sosView = lt.getAttribute('data-v'); renderSos(); break;
      case 'call-ask': openCallSheet(lt.getAttribute('data-key')); break;
      case 'chk-toggle': toggleCheck(lt.getAttribute('data-id')); break;
      case 'mode-set': setModeOverride(lt.getAttribute('data-m')); break;
      case 'card-close': closeCard(); break;
      case 'card-billboard': el('cardRoot').classList.toggle('billboard'); break;
      case 'card-listen': if (curCard) speak(curCard.ko, 'ko'); break;
      case 'open-genui': openGenUISheet(lt.getAttribute('data-back')); break;
      case 'genui-back': openGenUISheet(genuiBack); break;
      /* ---- v8.2 solution card ---- */
      case 'sol-go': solGo(); break;
      case 'sol-plan': solOpenPlan(lt.getAttribute('data-sec')); break;
      case 'sol-todo': solGoToPocket(''); break;
      case 'sol-tool': {
        var stk = lt.getAttribute('data-k');
        if (stk === 'fx') openFxSheet();
        else if (stk === 'subway') openSubwaySheet('seoul');
        else if (stk === 'meds') openMedSheet();
        else if (stk === 'kcards') openKCardGallery('all');
        break;
      }
      case 'g-set': { var gk = lt.getAttribute('data-k'); var gval = lt.getAttribute('data-v'); if (gk === 'v' && G_VISAS.indexOf(gval) >= 0) G.v = gval; if (gk === 'd') G.d = (+gval) || 0; G.touched = true; statusChanged(true); break; }
      case 'g-toggle': { var tk = lt.getAttribute('data-k'); if (tk === 'p' || tk === 'a' || tk === 'b') G[tk] = G[tk] ? 0 : 1; G.touched = true; statusChanged(true); break; }
      case 'g-quick': { var qi = +lt.getAttribute('data-i'); var ql = (GENUI.ui.quick && (GENUI.ui.quick[S.lang] || GENUI.ui.quick.en)) || []; if (ql[qi]) { G.q = gNorm(G.q) === gNorm(ql[qi]) ? '' : ql[qi]; G.touched = true; queryAfterChange(true); } break; }
      case 'g-more': { var mk = lt.getAttribute('data-k'); if (mk === 'works' || mk === 'blocked') G_MORE[mk] = !G_MORE[mk]; var sb1 = el('sgResults'); if (sb1) sb1.innerHTML = genuiBoardHtml(true); break; }
      case 'g-clear': G.q = ''; G.touched = true; queryAfterChange(true); break;
      case 'g-reset': G.v = 'd4'; G.d = 0; G.p = 0; G.a = 0; G.b = 0; G.q = ''; S.status.modeOverride = null; G.touched = true; statusChanged(false); break;
      case 'g-share': genuiShare(lt); break;
      case 'g-detail': openGenItem(lt.getAttribute('data-id'), sheetType === 'genui' ? 'genui-back' : null); break;
      case 'g-card': openGenCard(lt.getAttribute('data-id')); break;
      case 'g-report': reportOutdated(lt.getAttribute('data-id')); break;
      case 'open-status': openStatusSheet(); break;
      case 'status-mode': setModeOverride(lt.getAttribute('data-m')); break;
      case 'search-open': openSearchOverlay(G.q); break;
      case 'search-close': closeSearchOverlay(); break;
      case 'search-clear': setSearchQuery(''); var si = el('v6SearchInput'); if (si) si.focus(); break;
      case 'sr-quick': setSearchQuery(lt.getAttribute('data-q')); break;
      case 'sr-card': openGenItem(lt.getAttribute('data-id')); break;
      case 'sr-guide': openGuideDetail(lt.getAttribute('data-id')); break;
      case 'sr-qa': openQASheet({ open: lt.getAttribute('data-key'), tempCat: 'all', query: '' }); break;
      case 'home-works-toggle': homeWorksAll = !homeWorksAll; var hw = el('homeWorks'); if (hw) hw.innerHTML = homeWorksHtml(); break;
      case 'qa-open-one': openQASheet({ open: lt.getAttribute('data-key'), tempCat: 'all', query: '' }); break;
      case 'go-pocket-chk': switchTab('pocket'); setTimeout(function () { var c = el('v6Checklist'); if (c) { try { c.scrollIntoView({ block: 'start' }); } catch (e) {} } }, 60); break;
      case 'pwa-add': pwaAddClick(); break;
      /* ---- v7 actions ---- */
      case 'v7-ea-open': openEArrivalSheet(); break;
      case 'v7-ea-exempt': V7UI.eaExempt = lt.getAttribute('data-v'); v7State().eaExempt = V7UI.eaExempt; save(); v7SheetRefresh(earrivalBodyHtml()); break;
      case 'v7-ea-save': saveEaDate(); break;
      case 'v7-ea-chk': toggleEaCheck(+lt.getAttribute('data-i')); break;
      case 'v7-pd-open': openPaperDecoder(lt.getAttribute('data-id') || 'arc'); break;
      case 'v7-pd-tab': V7UI.pdForm = lt.getAttribute('data-id'); v7SheetRefresh(paperDecoderBodyHtml()); break;
      case 'v7-pd-chk': togglePdCheck(lt.getAttribute('data-id'), +lt.getAttribute('data-i')); break;
      case 'v7-pd-tts': { var pf = pdForm(lt.getAttribute('data-id')); if (pf) speak(pf.counter.ko, 'ko'); break; }
      case 'v7-pd-big': { var pf2 = pdForm(lt.getAttribute('data-id')); if (pf2) openCard({ icon: pf2.icon, ko: pf2.counter.ko, tr: S.lang === 'ko' ? '' : L(pf2.counter.tr), tip: t('v7.pd.counterTip') }); break; }
      case 'v7-radar-open': openRadarSheet(lt.getAttribute('data-k') || ''); break;
      case 'v7-radar-edit': V7UI.radarEdit = lt.getAttribute('data-k'); v7SheetRefresh(radarSheetBodyHtml()); break;
      case 'v7-radar-cancel': V7UI.radarEdit = ''; v7SheetRefresh(radarSheetBodyHtml()); break;
      case 'v7-radar-save': saveRadarDate(lt.getAttribute('data-k')); break;
      case 'v7-radar-clear': clearRadarDate(lt.getAttribute('data-k')); break;
      case 'v7-radar-done': toggleRadarDone(lt.getAttribute('data-k')); break;
      case 'v7-radar-guide': openRadarGuide(lt.getAttribute('data-k')); break;
      case 'v7-search-open': openV7FromSearch(lt.getAttribute('data-id')); break;
    }
  });

  function onField(e) {
    var id = e.target && e.target.id;
    if (!id) return;
    if (id === 'v6SearchInput') {
      if (e.type !== 'input') return;
      onSearchInput(e.target.value);
      return;
    }
    if ((id === 'guideSearch' || id === 'kcSearch' || id === 'qaSearch' || id === 'qaQuestion') && e.type !== 'input') return;
    if (id === 'qaSearch') {
      QA.query = e.target.value || ''; QA.open = null;
      var ql = el('qaList'); if (ql) ql.innerHTML = qaListHtml();
    } else if (id === 'qaQuestion') {
      var qcnt = el('qaCount'); if (qcnt) qcnt.textContent = (e.target.value || '').length + ' / 500';
    }
    if (id === 'guideSearch') {
      S.guideQuery = e.target.value; save();
      var g = el('guideResults'); if (g) g.innerHTML = guideResultsHtml();
      var chips = document.querySelectorAll('#tab-guides .gchip');
      for (var i = 0; i < chips.length; i++) chips[i].classList.toggle('on', !S.guideQuery && chips[i].getAttribute('data-cat') === S.guideCat);
    } else if (id === 'kcSearch') {
      kcQuery = e.target.value;
      var kl = el('kcList'); if (kl) kl.innerHTML = kcListHtml();
    } else if (id === 'fxAmt' || id === 'fxFrom' || id === 'fxTo') {
      updateFx();
    } else if (id === 'sizeMm') {
      sizeMm = +e.target.value; renderSizeSheet();
    } else if (id === 'tempC') {
      var c = parseFloat(e.target.value);
      if (isFinite(c)) { tempC = c; var f = el('tempF'); if (f) f.value = Math.round((c * 9 / 5 + 32) * 10) / 10; }
    } else if (id === 'tempF') {
      var fv = parseFloat(e.target.value);
      if (isFinite(fv)) { var cv = (fv - 32) * 5 / 9; tempC = Math.round(cv * 10) / 10; var ci = el('tempC'); if (ci) ci.value = tempC; }
    } else if (id === 'wageHourly' || id === 'wageHours' || id === 'wageCourse' || id === 'wageMet') {
      updateWage();
    } else if (id === 'v7EaDate') {
      V7UI.eaDate = e.target.value || '';
      var w = el('v7EaWindow'); if (w) w.innerHTML = eaWindowHtml(V7UI.eaDate);
    }
  }
  document.addEventListener('input', onField);
  document.addEventListener('change', onField);
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      if (el('cardRoot').classList.contains('open')) closeCard();
      else if (el('sheetRoot').classList.contains('open')) closeSheet();
      else if (SEARCH.open) closeSearchOverlay();
      else closeLangMenu();
    }
  });

  /* ---------------- boot ---------------- */
  function boot() {
    var genuiShared = genuiReadUrl();
    if (genuiShared.shared) save();
    applyStatic();
    QA.cat = statusQaCat(); /* Q&A default chip follows My Status */
    lastStatusKey = effectiveVisa();
    var hash = (location.hash || '').replace('#', '');
    /* v8.1 — an explicit tab hash (#pocket …) always wins, even after state is in the URL */
    switchTab(TABS.indexOf(hash) >= 0 ? hash : 'home');
    if (genuiShared.shared && (G.q || '').trim()) setTimeout(function () { if (S.tab === 'home') openSearchOverlay(G.q, true); }, 160);
    if (!S.fxCache || (Date.now() - S.fxCache.ts) > 6 * 3600 * 1000) loadFx();
    if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
      navigator.serviceWorker.register('./sw.js').catch(function () {});
    }
  }
  boot();
})();
