/* KoreaPal v2 — 5-tab pocket app (vanilla JS, no build step) */
(function () {
  'use strict';

  var I18N = window.KP_I18N, D = window.KP_DATA, C = window.KP_CARDS;
  var QASEED = window.KP_QA_SEED || { items: [], verified: '' };
  var LANGS = ['en', 'zh', 'vi', 'ko'];
  var STORE = 'kp3.v1';
  var LOCALE = { en: 'en-US', zh: 'zh-CN', vi: 'vi-VN', ko: 'ko-KR' };
  var LANGCODE = { en: 'EN', zh: '中文', vi: 'VI', ko: '한국어' };
  var TABS = ['home', 'tools', 'guides', 'pocket', 'sos'];

  /* ---------------- state ---------------- */
  function detectLang() {
    var n = (navigator.language || 'en').toLowerCase();
    if (n.indexOf('ko') === 0) return 'ko';
    if (n.indexOf('zh') === 0) return 'zh';
    if (n.indexOf('vi') === 0) return 'vi';
    return 'en';
  }
  function defaults() {
    return {
      lang: detectLang(), mode: 'living', tab: 'home', guideCat: 'first', guideQuery: '',
      ddays: [{ id: 'seed-arc', k: 'seed.arc', noteK: 'seed.arcNote', date: '2027-01-05' }],
      addresses: { home: null, work: null }, memos: [], checks: {}, custom: null, fxCache: null
    };
  }
  function load() {
    try {
      var raw = localStorage.getItem(STORE);
      if (raw) {
        var o = JSON.parse(raw), d = defaults();
        for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) d[k] = o[k];
        return d;
      }
    } catch (e) {}
    return defaults();
  }
  var S = load();
  function save() { try { localStorage.setItem(STORE, JSON.stringify(S)); } catch (e) {} }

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
  wifi: '<path d="M3.5 9.2a12.5 12.5 0 0 1 17 0M6.6 12.6a8 8 0 0 1 10.8 0M9.6 16a3.6 3.6 0 0 1 4.8 0"/><circle cx="12" cy="19.2" r="1" fill="currentColor" stroke="none"/>'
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
  expand: 'slate', share: 'teal', reset: 'slate', store: 'green', wifi: 'sky'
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
    document.documentElement.lang = ({ en: 'en', zh: 'zh-CN', vi: 'vi', ko: 'ko' })[S.lang];
    document.title = 'KoreaPal — ' + t('app.tagline');
    var nodes = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < nodes.length; i++) nodes[i].textContent = t(nodes[i].getAttribute('data-i18n'));
    el('langCode').textContent = LANGCODE[S.lang];
    var mb = document.querySelectorAll('#langMenu [data-lang]');
    for (var j = 0; j < mb.length; j++) mb[j].classList.toggle('is-on', mb[j].getAttribute('data-lang') === S.lang);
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
function renderHome() {
  var s = el('tab-home');
  var dds = S.ddays.slice().sort(function (a, b) { return a.date < b.date ? -1 : a.date > b.date ? 1 : 0; });
  var up = dds.filter(function (x) { return daysTo(x.date) >= 0; });
  var primary = up.length ? up[0] : (dds.length ? dds[dds.length - 1] : null);
  var h = '';
  h += genuiHomeHtml();
  h += '<div class="sec-head"><h2 class="sec-title">' + esc(t('home.pocket')) + '</h2>'
    + '<div class="pocket-head-r"><div class="mode-mini" role="group" aria-label="' + esc(t('pocket.mode')) + '">'
    + '<button type="button" class="' + (S.mode === 'living' ? 'on' : '') + '" data-act="mode-set" data-m="living">' + esc(t('pocket.livingShort')) + '</button>'
    + '<button type="button" class="' + (S.mode === 'visit' ? 'on' : '') + '" data-act="mode-set" data-m="visit">' + esc(t('pocket.visitShort')) + '</button>'
    + '</div><button type="button" class="sec-link manage-link" data-act="go-tab" data-tab="pocket">' + esc(t('common.manage')) + chev + '</button></div></div>';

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
  h += '<div class="pocket-chips">'
    + '<button type="button" class="pchip" data-act="addr-quick" data-type="home">' + iconSvg('house', 14) + '<span>' + esc(t('home.chip.home')) + '</span></button>'
    + '<button type="button" class="pchip" data-act="addr-quick" data-type="work">' + iconSvg('school', 14) + '<span>' + esc(t('home.chip.work')) + '</span></button>'
    + '<button type="button" class="pchip" data-act="open-drawer">' + iconSvg('drawer', 14) + '<span>' + esc(t('home.chip.drawer')) + '</span></button>'
    + '<button type="button" class="pchip add" data-act="dd-add">' + iconSvg('plus', 14) + '<span>' + esc(t('home.chip.add')).replace(/^\+\s*/, '') + '</span></button>'
    + '</div></div>';

  h += '<div class="card quick-card">'
    + quickBtn('chat', t('home.quick.kcards'), 'open-kcards', { text: t('home.quick.essential'), kind: 'pink' }, 'teal')
    + quickBtn('subway', t('home.quick.subway'), 'open-subway', { text: t('home.quick.new'), kind: 'amber' }, 'blue')
    + quickBtn('exchange', t('home.quick.fx'), 'open-fx', null, 'green')
    + quickBtn('siren', t('home.quick.sos'), 'go-sos', null, 'rose')
    + '</div>';

  h += '<div class="sec-head"><h2 class="sec-title">' + esc(t('home.news')) + '</h2><button type="button" class="sec-link" data-act="open-notices">' + esc(t('common.more')) + chev + '</button></div>';
  h += '<div class="card news-card">' + D.notices.slice(0, 3).map(noticeRow).join('') + '</div>';
  h += '<button type="button" class="qa-home-link" data-act="open-qa">' + iconDisc('chat', 'teal', 38, 'qa-home-ic')
    + '<span class="qa-home-main"><span class="qa-home-t">' + esc(t('qa.entryHome')) + '</span><span class="qa-home-s">' + esc(t('qa.entryHomeSub')) + '</span></span>'
    + '<span class="chev">' + chev + '</span></button>';

  h += '<div class="sec-head"><h2 class="sec-title">' + esc(t('home.guide')) + '</h2><button type="button" class="sec-link" data-act="go-tab" data-tab="guides">' + esc(t('common.more')) + chev + '</button></div>';
  var rows = D.homeGuides.slice();
  if (S.mode === 'visit') {
    var ord = { first: 0, health: 1, visa: 2, jobs: 3 };
    rows.sort(function (a, b) { return ord[a.cat] - ord[b.cat]; });
  }
  h += '<div class="card guide-card">' + rows.map(function (g) {
    return '<button type="button" class="guide-row" data-act="go-guide" data-cat="' + g.cat + '">' + iconDisc(g.icon, toneOf(g.icon), 42, 'gr-ic')
      + '<span class="gr-main"><span class="gr-t" style="display:block">' + esc(t(g.k + '.t')) + '</span><span class="gr-s" style="display:block">' + esc(t(g.k + '.s')) + '</span></span>'
      + '<span class="chev">' + chev + '</span></button>';
  }).join('') + '</div>';

  s.innerHTML = h;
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

  h += genuiToolCardHtml();

  h += '<button type="button" class="subway-card" data-act="open-subway">'
    + '<span class="subway-top"><span style="min-width:0"><span class="subway-title" style="display:block">' + esc(t('tools.subwayTitle')) + '</span><span class="subway-sub" style="display:block">' + esc(t('tools.subwaySub')) + '</span></span><span class="sec-link">' + esc(t('common.more')) + chev + '</span></span>'
    + '<span class="city-row">' + D.cities.map(function (c) { return '<span class="city-chip">' + esc(t('city.' + c.id)) + '</span>'; }).join('') + '</span>'
    + '<span class="subway-map">' + subwaySvg() + '</span>'
    + '</button>';

  h += '<div class="sec-head"><h2 class="sec-title">' + esc(t('tools.life')) + '</h2></div>';
  h += '<div class="tool-grid">'
    + toolTile('exchange', t('tool.fx'), 'open-fx', 'teal')
    + toolTile('big', t('tool.big'), 'open-kcards', 'amber')
    + toolTile('holiday', t('tool.holiday'), 'open-holidays', 'blue')
    + toolTile('pill', t('tool.med'), 'open-meds', 'rose')
    + toolTile('ruler', t('tool.size'), 'open-sizes', 'green')
    + toolTile('receipt', t('tool.wage'), 'open-wage', 'violet')
    + '</div>';

  h += '<div class="sec-head"><h2 class="sec-title">' + esc(t('tools.kcards')) + '</h2></div>';
  h += '<button type="button" class="searchbar" data-act="open-kcards">' + searchSvg + '<span>' + esc(t('tools.kcardsPh')) + '</span></button>';
  h += '<div class="kcard-grid">'
    + kcardTile('hospital', t('kcard.hospital'), 'kcard-hospital', 'rose')
    + kcardTile('pill', t('kcard.pharmacy'), 'kcard-pharmacy', 'teal')
    + kcardTile('taxi', t('kcard.taxi'), 'kcard-taxi', 'amber')
    + kcardTile('dining', t('kcard.restaurant'), 'kcard-food', 'green')
    + '</div>';

  s.innerHTML = h;
}

/* ---------------- GUIDES ---------------- */
  function cardById(id) { for (var i = 0; i < C.cards.length; i++) if (C.cards[i].id === id) return C.cards[i]; return null; }
  function showById(id) { for (var i = 0; i < C.showcards.length; i++) if (C.showcards[i].id === id) return C.showcards[i]; return null; }
  function medById(id) { for (var i = 0; i < D.meds.length; i++) if (D.meds[i].id === id) return D.meds[i]; return null; }
  function findCat(id) { for (var i = 0; i < D.guideCats.length; i++) if (D.guideCats[i].id === id) return D.guideCats[i]; return D.guideCats[0]; }
  function guideCatOrder() {
    var ids = D.guideCats.map(function (c) { return c.id; });
    if (S.mode === 'visit') {
      var pref = { first: 0, transport: 1, health: 2, money: 3, visa: 4, jobs: 5 };
      ids.sort(function (a, b) { return pref[a] - pref[b]; });
    }
    return ids;
  }
  function guideBadges(c, compact) {
    var b = [];
    b.push('<span class="b ' + (c.phoneBadge === 'none' ? 'b-ok' : c.phoneBadge === 'helpful' ? 'b-help' : 'b-warn') + '">' + esc(t('phone.' + c.phoneBadge)) + '</span>');
    b.push('<span class="b ' + (c.cardBadge === 'ok' ? 'b-ok' : c.cardBadge === 'kr_only' ? 'b-warn' : 'b-mut') + '">' + esc(t('card.' + c.cardBadge)) + '</span>');
    var ls = (c.langs || []).filter(function (l) { return l !== 'ko'; }).map(function (l) { return l === 'en' ? 'EN' : l === 'zh' ? '中文' : l === 'vi' ? 'VI' : l; });
    if (ls.length) b.push('<span class="b b-mut">' + iconSvg('globe', 11) + esc(ls.join(' · ')) + (c.langs.indexOf('ko') >= 0 ? ' · KO' : '') + '</span>');
    else b.push('<span class="b b-mut">' + esc(t('guide.koOnly')) + '</span>');
    b.push('<span class="b b-mut">' + iconSvg('check', 11) + esc(compact ? '2026-12-24' : t('common.verified')) + '</span>');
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
    h += '<div class="qa-banner">' + iconDisc('chat', 'teal', 40, 'qa-b-ic')
      + '<button type="button" class="qa-b-main" data-act="open-qa"><span class="qa-b-title">' + esc(t('qa.title')) + '</span><span class="qa-b-sub">' + esc(t('qa.bannerSub')) + '</span></button>'
      + '<button type="button" class="qa-b-ask" data-act="qa-ask">' + esc(t('qa.askShort')) + '</button></div>';
    h += '<div id="guideResults">' + guideResultsHtml() + '</div>';
    s.innerHTML = h;
  }

  /* ---------------- POCKET ---------------- */
  function renderPocket() {
    var s = el('tab-pocket');
    var h = '';
    h += '<div class="sec-head first"><h2 class="sec-title" style="font-size:18px;font-weight:800;letter-spacing:-.02em">' + esc(t('pocket.title')) + '</h2></div>';
    h += '<span class="privacy-pill">' + iconSvg('lock', 13) + '<span>' + esc(t('pocket.private')) + '</span></span>';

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

    // Checklist
    var done = 0, items = '';
    for (var i = 1; i <= 8; i++) {
      var on = !!S.checks[i];
      if (on) done++;
      items += '<button type="button" class="chk-item' + (on ? ' on' : '') + '" data-act="chk-toggle" data-id="' + i + '" aria-pressed="' + (on ? 'true' : 'false') + '"><span class="chk-box">' + checkSvg + '</span><span class="chk-txt">' + esc(t('chk.' + i)) + '</span></button>';
    }
    h += '<div class="sec-head"><h2 class="sec-title">' + esc(t('pocket.check')) + '</h2></div>';
    h += '<div class="card chk-card"><div class="chk-top"><div class="chk-count">' + esc(t('pocket.progress', { done: done, total: 8 })) + '</div><div class="pbar"><i style="width:' + Math.round(done / 8 * 100) + '%"></i></div></div>' + items + '</div>';

    // Mode
    h += '<div class="sec-head"><h2 class="sec-title">' + esc(t('pocket.mode')) + '</h2></div>';
    h += '<div class="card mode-card"><div class="seg">'
      + '<button type="button" class="' + (S.mode === 'living' ? 'on' : '') + '" data-act="mode-set" data-m="living">' + esc(t('pocket.modeLiving')) + '</button>'
      + '<button type="button" class="' + (S.mode === 'visit' ? 'on' : '') + '" data-act="mode-set" data-m="visit">' + esc(t('pocket.modeVisit')) + '</button>'
      + '</div><div class="mode-note">' + esc(t('pocket.modeNote')) + '</div></div>';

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
      h += '<div class="sos-tiles">' + keys.map(function (k) {
        var m = meta[k];
        return '<button type="button" class="sos-tile" data-act="call-ask" data-key="' + k + '"><span class="st-top"><span class="st-ic">' + iconSvg(m.icon, 21) + '</span><span class="st-tag">' + esc(m.tag) + '</span></span><span class="st-num">' + k + '</span><span class="st-lb">' + esc(t('sos.' + k + '.name')) + '</span><span class="st-short">' + esc(t('sos.' + k + '.short')) + '</span></button>';
      }).join('') + '</div>';
      h += '<div class="sos-tip">' + iconSvg('bulb', 16) + '<span>' + esc(t('sos.note')) + '</span></div>';
      h += '<div class="sec-head"><h2 class="sec-title">' + esc(t('sos.medical')) + '</h2></div>';
      h += '<div class="card link-card">'
        + '<a class="link-row" href="https://www.e-gen.or.kr/english/main.do" target="_blank" rel="noopener">' + iconDisc('ambulance', 'rose', 40, 'lr-ic') + '<span class="lr-main"><span class="lr-t" style="display:block">' + esc(t('sos.link.egen.t')) + '</span><span class="lr-d" style="display:block">' + esc(t('sos.link.egen.d')) + '</span></span><span class="chev">' + chev + '</span></a>'
        + '<a class="link-row" href="https://www.medicalkorea.or.kr" target="_blank" rel="noopener">' + iconDisc('hospital', 'teal', 40, 'lr-ic') + '<span class="lr-main"><span class="lr-t" style="display:block">' + esc(t('sos.link.medical.t')) + '</span><span class="lr-d" style="display:block">' + esc(t('sos.link.medical.d')) + '</span></span><span class="chev">' + chev + '</span></a>'
        + '<a class="link-row" href="https://www.nhis.or.kr/english/wbheaa02000m01.do" target="_blank" rel="noopener">' + iconDisc('stethoscope', 'blue', 40, 'lr-ic') + '<span class="lr-main"><span class="lr-t" style="display:block">' + esc(t('sos.link.nhis.t')) + '</span><span class="lr-d" style="display:block">' + esc(t('sos.link.nhis.d')) + '</span></span><span class="chev">' + chev + '</span></a>'
        + '</div>';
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
  function showSheet(type, title, bodyHtml) {
    sheetType = type;
    var sr = el('sheetRoot');
    sr.innerHTML = '<div class="sheet-backdrop" data-act="close-sheet"></div>'
      + '<div class="sheet-panel" role="dialog" aria-modal="true">'
      + '<div class="sheet-head"><button type="button" class="sheet-close" data-act="close-sheet" aria-label="' + esc(t('common.close')) + '">' + xsvg + '</button><div class="sheet-title">' + esc(title) + '</div></div>'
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
      + '<div class="sheet-sub" style="margin-bottom:10px">' + esc(t('notice.source')) + ': ' + esc(L(D.src[n.srcKey])) + ' · ' + esc(t('notice.checked')) + ' 2026-12-24</div>'
      + '<a class="btn btn-pri btn-block" href="' + esc(n.srcUrl) + '" target="_blank" rel="noopener"><span>' + esc(t('notice.open')) + '</span>' + arrowSvg + '</a>';
    showSheet('notice', t('home.news'), body);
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
      + ['all', 'daily', 'food', 'health'].map(function (g) { return '<button type="button" class="gchip' + (kcCat === g ? ' on' : '') + '" data-act="kc-cat" data-cat="' + g + '">' + esc(t('big.cat.' + g)) + '</button>'; }).join('') + '</div>'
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
        + '<div class="hol-name">' + esc(t(hh.k)) + (/Sub$/.test(hh.k) ? ' <span class="b b-mut">' + esc(t('hol.substitute')) + '</span>' : '') + '</div></div>';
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
    var langsTxt = (c.langs || []).map(function (l) { return l === 'en' ? 'English' : l === 'zh' ? '中文' : l === 'vi' ? 'Tiếng Việt' : l === 'ko' ? '한국어' : l; }).join(' · ');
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
  var QA = { cat: 'all', query: '', open: null, items: null, live: false, loading: false, failed: false };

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
    return qaRows().filter(function (r) {
      if (QA.cat !== 'all' && r.cat !== QA.cat) return false;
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
      return '<button type="button" class="gchip' + (QA.cat === c ? ' on' : '') + '" data-act="qa-cat" data-cat="' + c + '">' + esc(t('qa.cat.' + c)) + '</button>';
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
  function openQASheet() {
    QA.open = null; QA.query = '';
    showSheet('qa', t('qa.title'), qaSheetHtml());
    loadQA();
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
    var open = el('sheetRoot').classList.contains('open') || el('cardRoot').classList.contains('open');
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
  function speak(text) {
    if (!('speechSynthesis' in window) || typeof window.SpeechSynthesisUtterance === 'undefined') { toast(t('toast.tts')); return; }
    try {
      window.speechSynthesis.cancel();
      var u = new window.SpeechSynthesisUtterance(text);
      u.lang = 'ko-KR'; u.rate = 0.9;
      window.speechSynthesis.speak(u);
    } catch (e) { toast(t('toast.tts')); }
  }

  /* ---------------- toast ---------------- */
  var toastTimer = null;
  function toast(msg) {
    var te = el('toast'); te.textContent = msg; te.classList.add('on');
    clearTimeout(toastTimer); toastTimer = setTimeout(function () { te.classList.remove('on'); }, 2200);
  }

  /* ---------------- checklist ---------------- */
  function toggleCheck(id) {
    if (S.checks[id]) delete S.checks[id]; else S.checks[id] = true;
    save(); renderPocket();
  }

  /* ---------------- Generative UI — live situation assembler (v5) ---------------- */
  var GENUI = window.KP_GENUI || { ui: {}, plan: {}, items: [] };
  var G_VISAS = ['d4', 'e9', 'tour', 'other'];
  var G = { v: 'd4', d: 0, p: 0, a: 0, b: 0, q: '', touched: false };
  if (S.g && typeof S.g === 'object') {
    if (G_VISAS.indexOf(S.g.v) >= 0) G.v = S.g.v;
    if (S.g.d === 0 || S.g.d === 1 || S.g.d === 2 || S.g.d === 3) G.d = S.g.d;
    if (S.g.p === 0 || S.g.p === 1) G.p = S.g.p;
    if (S.g.a === 0 || S.g.a === 1) G.a = S.g.a;
    if (S.g.b === 0 || S.g.b === 1) G.b = S.g.b;
  }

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

  /* --- text normalisation + fuzzy match (typo tolerant, 4 languages) --- */
  function gNorm(s) {
    s = String(s == null ? '' : s).toLowerCase();
    try { s = s.normalize('NFD').replace(/[\u0300-\u036f]/g, ''); } catch (e) {}
    s = s.replace(/\u0111/g, 'd');
    s = s.replace(/[^a-z0-9\u00c0-\u1ef9\uac00-\ud7a3\u3400-\u9fff\u3040-\u30ff]+/g, ' ');
    return s.replace(/\s+/g, ' ').replace(/^ | $/g, '');
  }
  function gIsCjk(t) { return /^[\uac00-\ud7a3\u3400-\u9fff\u3040-\u30ff]+$/.test(t || ''); }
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
  function gEval(it, g) {
    var miss = [];
    if (it.visa && it.visa.indexOf(g.v) < 0) {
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
    if (ev.blocked) {
      if (g.v === 'tour') {
        if (it.id === 'bank-account' || it.id === 'debit-card' || it.id === 'hikorea-booking' || it.id === 'nhis' || it.id === 'address-change' || it.id === 'pass-identity') s -= 45;
      }
      if (g.v !== 'tour' && g.a === 0 && (it.id === 'bank-account' || it.id === 'nhis' || it.id === 'address-change')) s += 6;
      if (g.v !== 'tour' && g.a === 1 && it.id === 'pass-identity') s += 30;
      if (g.v !== 'tour' && g.a === 1 && g.p === 1 && g.b === 0 && it.id === 'bank-account') s += 40;
      if (g.v === 'd2d4' && g.a === 1 && g.d >= 1 && (it.id === 'time-work-permit' || it.id === 'part-time')) s += 25;
      if (g.v === 'd2d4' && g.a === 1 && g.d >= 1 && it.id === 'activity-permit') s += 15;
      return s;
    }
    if (it.id === 'arc') { if (g.a === 0) s += 60; else s -= 25; }
    if (g.a === 0 && g.d <= 1 && (it.id === 'tmoney' || it.id === 'wowpass')) s += 20;
    if (g.a === 1 && (it.id === 'wowpass' || it.id === 'tmoney')) s -= 25;
    if (g.v !== 'tour' && g.a === 1 && g.p === 0 && it.id === 'phone-number') s += 40;
    if (g.a === 1 && g.p === 1 && g.b === 1 && it.id === 'debit-card') s += 40;
    if (g.v === 'd2d4' && g.d >= 2 && it.id === 'part-time') s += 20;
    if (g.v !== 'tour' && g.a === 1 && it.id === 'time-work-permit') s += 30;
    if (g.v === 'e9e7' && g.d >= 1 && it.id === 'labor-counsel') s += 25;
    if (g.b === 1 && it.id === 'unmanned-cafe') s += 10;
    return s;
  }
  function genuiModel() {
    var q = (G.q || '').replace(/\s+/g, ' ').trim();
    var works = [], blocked = [], i, it, ev, entry;
    if (q) {
      var hits = gMatch(q);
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
    var total = works.length + blocked.length;
    var full = arguments.length > 0 ? !!arguments[0] : false;
    var capW = q ? 6 : (full ? 7 : 3);
    var capB = q ? 6 : (full ? 5 : 2);
    return {
      q: q, total: total,
      works: works.slice(0, capW), blocked: blocked.slice(0, capB),
      allBlocked: blocked, allWorks: works
    };
  }
  function genuiPlan(m) {
    var g = G, hits = [];
    function R(id, cond, pri, item) { if (cond) hits.push({ id: id, pri: pri, item: item || null }); }
    if (m.q && m.allWorks.length) hits.push({ id: 'q-works', pri: 130, item: m.allWorks[0].it.id, vars: { title: gL(m.allWorks[0].it.title) } });
    if (m.q && m.allBlocked.length) hits.push({ id: 'q-blocked', pri: 125, item: m.allBlocked[0].it.id, vars: { title: gL(m.allBlocked[0].it.title) } });
    R('arc-late', g.v !== 'tour' && g.a === 0 && g.d === 3, 120, 'arc');
    R('arc-urgent', g.v !== 'tour' && g.a === 0 && g.d === 2, 110, 'arc');
    R('arc-book', g.v !== 'tour' && g.a === 0 && g.d <= 1, 105, 'hikorea-booking');
    R('phone-open', g.v !== 'tour' && g.a === 1 && g.p === 0, 100, 'phone-number');
    R('bank-open', g.v !== 'tour' && g.a === 1 && g.p === 1 && g.b === 0, 95, 'bank-account');
    R('debit', g.v !== 'tour' && g.a === 1 && g.b === 1, 85, 'debit-card');
    R('work-d2', g.v === 'd2d4' && g.d >= 2, 88, 'time-work-permit');
    R('work-e9', g.v === 'e9e7' && g.d >= 1, 88, 'labor-counsel');
    R('work-tour', g.v === 'tour' && g.d >= 1, 86, 'call-1330');
    R('work-other', g.v === 'other' && g.d >= 1, 80, 'activity-permit');
    R('wowpass', g.b === 0 && g.d <= 1, 78, 'wowpass');
    R('tmoney', g.d === 0, 76, 'tmoney');
    R('save-numbers', g.d === 0, 75, 'call-119');
    R('arc-gap', g.v !== 'tour' && g.a === 0 && (g.d === 1 || g.d === 2), 70, 'arc');
    R('nhis-check', g.v !== 'tour' && g.a === 1, 69, 'nhis');
    R('address-change', g.v !== 'tour' && g.a === 1 && g.d >= 1, 60, 'address-change');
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
    h += '<span class="genui-tag">' + esc(gt('d.' + G.d)) + '</span>';
    h += '<span class="genui-tag ' + (G.p ? 'is-on' : '') + '">' + esc(gt('hs.phone')) + ' ' + esc(gt(G.p ? 'on' : 'off')) + '</span>';
    h += '<span class="genui-tag ' + (G.a ? 'is-on' : '') + '">ARC ' + esc(gt(G.a ? 'on' : 'off')) + '</span>';
    h += '<span class="genui-tag ' + (G.b ? 'is-on' : '') + '">' + esc(gt('hs.bank')) + ' ' + esc(gt(G.b ? 'on' : 'off')) + '</span>';
    h += '</div>';
    var changed = G.q || G.v !== 'd4' || G.d !== 0 || G.p || G.a || G.b;
    if (changed) h += '<button type="button" class="genui-reset" data-act="g-reset">' + iconSvg('reset', 12) + '<span>' + esc(gt('reset')) + '</span></button>';
    h += '</div>';
    h += '<div class="genui-headline">';
    if (m.q) h += '<span class="genui-for">' + esc(gt('forQuery', { q: m.q })) + '</span><span class="genui-cnt">' + esc(gt('matched', { n: m.total })) + '</span>';
    else h += '<span class="genui-for">' + esc(gt('overview')) + '</span><span class="genui-cnt">' + esc(gt('itemsN', { n: m.allWorks.length + m.allBlocked.length })) + '</span>';
    h += '</div>';
    return h;
  }
  function genuiCardHtml(entry, mode) {
    var it = entry.it, ev = entry.ev;
    var h = '<article class="genui-item" data-id="' + esc(it.id) + '">';
    h += '<div class="genui-item-top">' + iconDisc(it.icon, toneOf(it.icon), 40, 'genui-ic')
      + '<div class="genui-item-main"><div class="genui-item-t">' + esc(gL(it.title)) + '</div>'
      + '<div class="genui-item-d">' + esc(gL(it.desc)) + '</div></div></div>';
    if (mode === 'needs') {
      h += '<div class="genui-why"><span class="genui-k">' + esc(gt('why')) + '</span><span class="genui-v">' + esc(ev.why) + '</span></div>';
      h += '<div class="genui-when"><span class="genui-k">' + esc(gt('when')) + '</span><span class="genui-v">' + esc(ev.when) + '</span></div>';
    }
    h += '<div class="genui-note">' + iconSvg('check', 11) + '<span>' + esc(gL(it.verify)) + '</span></div>';
    h += '<div class="genui-acts">';
    var links = it.links || [];
    if (links.length && links[0][0]) h += gLinkOpen(links[0][0], gt('open') + ' · ' + gLinkLabel(links[0][1]), 'genui-act genui-act-pri', 'data-g-link="' + esc(it.id) + '"');
    if (it.card) h += '<button type="button" class="genui-act genui-act-card" data-act="g-card" data-id="' + esc(it.id) + '">' + iconSvg('speaker', 14) + '<span>' + esc(gt('cardBtn')) + '</span></button>';
    h += '<button type="button" class="genui-act genui-act-more" data-act="g-detail" data-id="' + esc(it.id) + '"><span>' + esc(gt('details')) + '</span>' + iconSvg('chev', 13) + '</button>';
    h += '</div></article>';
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
      h += '<section class="genui-sec genui-sec-works"><div class="genui-sec-head"><span class="genui-sec-ic">' + iconSvg('check', 14) + '</span><h3>' + esc(gt('sec.works')) + '</h3><span class="genui-sec-n">' + esc(gt('count', { n: m.works.length })) + '</span></div><div class="genui-list">';
      for (var i = 0; i < m.works.length; i++) h += genuiCardHtml(m.works[i], 'works');
      h += '</div></section>';
    }
    if (m.blocked.length) {
      h += '<section class="genui-sec genui-sec-needs"><div class="genui-sec-head"><span class="genui-sec-ic">' + iconSvg('lock', 14) + '</span><h3>' + esc(gt('sec.needs')) + '</h3><span class="genui-sec-n">' + esc(gt('count', { n: m.blocked.length })) + '</span></div><div class="genui-list">';
      for (var j = 0; j < m.blocked.length; j++) h += genuiCardHtml(m.blocked[j], 'needs');
      h += '</div></section>';
    }
    if (m.works.length || m.blocked.length) {
      h += '<section class="genui-sec genui-sec-work"><div class="genui-sec-head"><span class="genui-sec-ic">' + iconSvg('swap', 14) + '</span><h3>' + esc(gt('sec.work')) + '</h3>' + (m.blocked.length ? '<span class="genui-sec-n">' + esc(gt('count', { n: m.blocked.length })) + '</span>' : '') + '</div>';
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
  function genuiHomeHtml() {
    var h = '<section class="genui-card" id="genuiHome" data-genui aria-label="' + esc(gt('title')) + '">';
    h += '<div class="genui-head"><span class="genui-orb" aria-hidden="true">' + iconSvg('sparkle', 21) + '</span>'
      + '<div class="genui-head-t"><div class="genui-eyebrow"><i class="genui-live" aria-hidden="true"></i><span>' + esc(gt('eyebrow')) + '</span></div>'
      + '<h2 class="genui-title">' + esc(gt('title')) + '</h2></div>'
      + '<button type="button" class="genui-expand" data-act="open-genui" aria-label="' + esc(gt('openSheet')) + '" title="' + esc(gt('openSheet')) + '">' + iconSvg('expand', 17) + '</button></div>';
    h += '<p class="genui-sub">' + esc(gt('sub')) + '</p>';
    h += '<div class="genui-deck" data-g-deck>' + genuiDeckRowsHtml() + '</div>';
    h += '<div class="genui-search">' + iconSvg('search', 18)
      + '<input id="genuiSearch" type="search" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="' + esc(gt('searchPh')) + '" aria-label="' + esc(gt('searchLabel')) + '" value="' + esc(G.q) + '">'
      + '<button type="button" class="genui-clear" data-act="g-clear" aria-label="' + esc(gt('clear')) + '"' + (G.q ? '' : ' hidden') + '>' + iconSvg('x', 14) + '</button></div>';
    h += '<div class="genui-quick" data-g-quick>' + genuiQuickHtml() + '</div>';
    h += '<div class="genui-board" id="genuiResults" data-g-board role="region" aria-label="' + esc(gt('aria.live')) + '">' + genuiBoardHtml() + '</div>';
    h += '</section>';
    return h;
  }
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
    h += '<div class="genui-search">' + iconSvg('search', 18)
      + '<input id="sgSearch" type="search" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="' + esc(gt('searchPh')) + '" aria-label="' + esc(gt('searchLabel')) + '" value="' + esc(G.q) + '">'
      + '<button type="button" class="genui-clear" data-act="g-clear" aria-label="' + esc(gt('clear')) + '"' + (G.q ? '' : ' hidden') + '>' + iconSvg('x', 14) + '</button></div>';
    h += '<div class="genui-quick" data-g-quick>' + genuiQuickHtml() + '</div>';
    h += '<div class="genui-board genui-board-sheet" id="sgResults" data-g-board role="region" aria-label="' + esc(gt('aria.live')) + '">' + genuiBoardHtml(true) + '</div>';
    h += '</div>';
    return h;
  }

  /* --- GenUI actions / state --- */
  function genuiQueryString() {
    var q = (G.q || '').trim();
    return 'v=' + G.v + '&d=' + G.d + '&p=' + G.p + '&a=' + G.a + '&b=' + G.b + (q ? '&q=' + encodeURIComponent(q) : '') + '&lang=' + S.lang;
  }
  function genuiShareUrl() {
    var base = location.origin && location.origin !== 'null' ? location.origin + location.pathname : location.href.split('?')[0].split('#')[0];
    return base + '?' + genuiQueryString();
  }
  function genuiSyncUrl() {
    if (!G.touched) return;
    try { history.replaceState(null, '', location.pathname + '?' + genuiQueryString() + (location.hash || '')); } catch (e) {}
  }
  function saveGenui() {
    S.g = { v: G.v, d: G.d, p: G.p, a: G.a, b: G.b };
    save();
  }
  function genuiAfterChange(vt) { saveGenui(); genuiSyncUrl(); genuiPaint(vt); }
  function genuiReadUrl() {
    var out = { shared: false };
    var p = null;
    try { p = new URLSearchParams(location.search || ''); } catch (e) {}
    if (!p) return out;
    if (p.has('lang')) { var lg = p.get('lang'); if (LANGS.indexOf(lg) >= 0) { S.lang = lg; out.shared = true; } }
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
    if (out.shared) G.touched = true;
    return out;
  }
  function genuiPaint(vt) {
    var roots = [];
    var home = el('genuiHome'), sg = el('sgHome');
    if (home) roots.push({ root: home, input: 'genuiSearch', board: 'genuiResults' });
    if (sg) roots.push({ root: sg, input: 'sgSearch', board: 'sgResults' });
    for (var i = 0; i < roots.length; i++) {
      var r = roots[i];
      var deck = r.root.querySelector('[data-g-deck]'); if (deck) deck.innerHTML = genuiDeckRowsHtml();
      var quick = r.root.querySelector('[data-g-quick]'); if (quick) quick.innerHTML = genuiQuickHtml();
      var cl = r.root.querySelector('[data-act="g-clear"]'); if (cl) cl.hidden = !(G.q || '').trim();
      var inp = el(r.input);
      if (inp && inp.value !== G.q) inp.value = G.q;
      var other = el(r.input === 'genuiSearch' ? 'sgSearch' : 'genuiSearch');
      if (other && other.value !== G.q) other.value = G.q;
    }
    function updateBoard() {
      for (var j = 0; j < roots.length; j++) {
        var b = el(roots[j].board);
        if (b) b.innerHTML = genuiBoardHtml(roots[j].board === 'sgResults');
      }
    }
    var reduce = false;
    try { reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e2) {}
    if (vt && !reduce && typeof document.startViewTransition === 'function') {
      try {
        var tr = document.startViewTransition(updateBoard);
        if (tr && tr.finished && tr.finished.catch) tr.finished.catch(function () {});
      } catch (e3) { updateBoard(); }
    } else {
      updateBoard();
      if (vt) {
        for (var n = 0; n < roots.length; n++) {
          var bb = el(roots[n].board);
          if (bb) { bb.classList.remove('genui-pop'); void bb.offsetWidth; bb.classList.add('genui-pop'); }
        }
      }
    }
  }
  var genuiTypeTimer = null;
  function genuiOnSearchInput(val, srcId) {
    G.q = String(val == null ? '' : val).replace(/[\u0000-\u001f]/g, ' ').slice(0, 60);
    G.touched = true;
    var ids = ['genuiSearch', 'sgSearch'];
    for (var i = 0; i < ids.length; i++) {
      var inp = el(ids[i]);
      if (inp && ids[i] !== srcId && inp.value !== G.q) inp.value = G.q;
      var cl = inp && inp.parentNode ? inp.parentNode.querySelector('[data-act="g-clear"]') : null;
      if (cl) cl.hidden = !G.q.trim();
    }
    clearTimeout(genuiTypeTimer);
    genuiTypeTimer = setTimeout(function () { saveGenui(); genuiSyncUrl(); genuiPaint(true); genuiRevealResults(); }, 90);
  }
  function genuiRevealResults(force) {
    if (S.tab !== 'home' || !el('genuiHome')) return;
    var b = el('genuiResults'); if (!b) return;
    var r = b.getBoundingClientRect();
    if (force || r.top > window.innerHeight - 420) {
      try { b.scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (e) { window.scrollTo(0, b.offsetTop); }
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
  function openGenUISheet() {
    showSheet('genui', gt('sheetTitle'), genuiSheetBody());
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
  function openGenItem(id) {
    var it = gItem(id); if (!it) return;
    var ev = gEval(it, G);
    var body = '<div class="genui-dt-top">' + iconDisc(it.icon, toneOf(it.icon), 48, '')
      + '<span class="genui-dt-badge st-' + esc(it.status) + '">' + esc(gt('st.' + it.status)) + '</span></div>'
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
    if (it.card) body += '<button type="button" class="btn btn-soft btn-block" data-act="g-card" data-id="' + esc(it.id) + '">' + iconSvg('speaker', 15) + '<span>' + esc(gt('cardBtn')) + '</span></button>';
    body += '</div>';
    showSheet('genitem', gL(it.title), body);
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
      case 'go-guide': S.guideCat = lt.getAttribute('data-cat'); S.guideQuery = ''; save(); switchTab('guides'); break;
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
        QA.cat = lt.getAttribute('data-cat') || 'all'; QA.open = null;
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
      case 'guide-cat': S.guideCat = lt.getAttribute('data-cat'); S.guideQuery = ''; save(); renderGuides(); break;
      case 'guide-open': openGuideDetail(lt.getAttribute('data-id')); break;
      case 'guide-show': { var s2 = showById(lt.getAttribute('data-sc')); if (s2) openCardFromShow(s2); break; }
      case 'kcard-hospital': openCardPreset('hospital'); break;
      case 'kcard-pharmacy': openCardPreset('pharmacy'); break;
      case 'kcard-taxi': openCardPreset('taxi'); break;
      case 'kcard-food': openKCardGallery('food'); break;
      case 'sos-view': sosView = lt.getAttribute('data-v'); renderSos(); break;
      case 'call-ask': openCallSheet(lt.getAttribute('data-key')); break;
      case 'chk-toggle': toggleCheck(lt.getAttribute('data-id')); break;
      case 'mode-set': S.mode = lt.getAttribute('data-m'); save(); rerender(); break;
      case 'card-close': closeCard(); break;
      case 'card-billboard': el('cardRoot').classList.toggle('billboard'); break;
      case 'card-listen': if (curCard) speak(curCard.ko); break;
      case 'open-genui': openGenUISheet(); break;
      case 'g-set': { var gk = lt.getAttribute('data-k'); var gv = lt.getAttribute('data-v'); if (gk === 'v' && G_VISAS.indexOf(gv) >= 0) G.v = gv; if (gk === 'd') G.d = (+gv) || 0; G.touched = true; genuiAfterChange(true); break; }
      case 'g-toggle': { var tk = lt.getAttribute('data-k'); if (tk === 'p' || tk === 'a' || tk === 'b') G[tk] = G[tk] ? 0 : 1; G.touched = true; genuiAfterChange(true); break; }
      case 'g-quick': { var qi = +lt.getAttribute('data-i'); var ql = (GENUI.ui.quick && (GENUI.ui.quick[S.lang] || GENUI.ui.quick.en)) || []; if (ql[qi]) { G.q = gNorm(G.q) === gNorm(ql[qi]) ? '' : ql[qi]; G.touched = true; genuiAfterChange(true); genuiRevealResults(); } break; }
      case 'g-clear': G.q = ''; G.touched = true; genuiAfterChange(true); break;
      case 'g-reset': G.v = 'd4'; G.d = 0; G.p = 0; G.a = 0; G.b = 0; G.q = ''; G.touched = true; genuiAfterChange(false); break;
      case 'g-share': genuiShare(lt); break;
      case 'g-detail': openGenItem(lt.getAttribute('data-id')); break;
      case 'g-card': openGenCard(lt.getAttribute('data-id')); break;
    }
  });

  function onField(e) {
    var id = e.target && e.target.id;
    if (!id) return;
    if (id === 'genuiSearch' || id === 'sgSearch') {
      if (e.type !== 'input') return;
      genuiOnSearchInput(e.target.value, id);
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
    }
  }
  document.addEventListener('input', onField);
  document.addEventListener('change', onField);
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      if (el('cardRoot').classList.contains('open')) closeCard();
      else if (el('sheetRoot').classList.contains('open')) closeSheet();
      else closeLangMenu();
    }
  });

  /* ---------------- boot ---------------- */
  function boot() {
    var genuiShared = genuiReadUrl();
    applyStatic();
    var hash = (location.hash || '').replace('#', '');
    switchTab(genuiShared.shared ? 'home' : (TABS.indexOf(hash) >= 0 ? hash : 'home'));
    if (genuiShared.shared && (G.q || '').trim()) setTimeout(function () { try { genuiRevealResults(true); } catch (e) {} }, 180);
    if (!S.fxCache || (Date.now() - S.fxCache.ts) > 6 * 3600 * 1000) loadFx();
    if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
      navigator.serviceWorker.register('./sw.js').catch(function () {});
    }
  }
  boot();
})();
