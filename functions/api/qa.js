/* KoreaPal v4 — public Q&A API (Cloudflare Pages Functions + D1)
   GET  /api/qa?category=&q=&limit=50   approved items only (seeds included), newest first
   POST /api/qa                         anonymous question -> always stored as 'pending'
   Nothing here reveals or accepts an admin token; see /api/admin/qa. */

const CATS = ['nophone', 'arrival', 'visa', 'hospital', 'work', 'other'];
const LANGS = ['en', 'zh', 'vi', 'ko', 'th'];
const LIMIT_DEFAULT = 50;
const LIMIT_MAX = 100;
const RATE_WINDOW_SEC = 600;   // 10 minutes
const RATE_MAX = 5;            // posts per IP hash per window

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'Content-Type, Accept',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS'
};

function json(data, status) {
  return new Response(JSON.stringify(data), {
    status: status || 200,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      ...CORS
    }
  });
}

function cleanLine(v, max) {
  return String(v == null ? '' : v)
    .replace(/[\u0000-\u001f\u007f]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, max);
}

/* Reject obvious personal data before it can reach the database. */
const PII_PATTERNS = [
  /(?:\+?82[-\s.]?)?0?1[016789][-\s.]?\d{3,4}[-\s.]?\d{4}/,     // Korean mobile
  /\+\d{1,3}[-\s.]?\d{2,4}[-\s.]?\d{3,4}[-\s.]?\d{3,4}/,          // international phone
  /\b\d{2,3}[-\s.]\d{3,4}[-\s.]\d{4}\b/,                           // generic phone
  /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/,                // e-mail
  /\b[A-Z]{1,2}[-\s]?\d{7,8}\b/,                                   // passport number
  /\b\d{6}[-\s]?[1-8]\d{6}\b/                                      // ARC / resident number
];

function hasPersonalInfo(text) {
  for (let i = 0; i < PII_PATTERNS.length; i++) {
    if (PII_PATTERNS[i].test(text)) return true;
  }
  return false;
}

async function hashIp(request, env) {
  const ip = request.headers.get('CF-Connecting-IP')
    || (request.headers.get('X-Forwarded-For') || '').split(',')[0].trim()
    || 'unknown';
  const salt = 'koreapal-qa-rate|' + (env.ADMIN_TOKEN || 'local');
  const data = new TextEncoder().encode(salt + '|' + ip);
  const digest = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(digest)).map(b => b.toString(16).padStart(2, '0')).join('');
}

function likeEscape(s) {
  return s.replace(/[\\%_]/g, m => '\\' + m);
}

export async function onRequestOptions() {
  return new Response(null, { status: 204, headers: CORS });
}

/* ---------- GET: approved items only ---------- */
export async function onRequestGet(context) {
  const { request, env } = context;
  if (!env.DB) return json({ ok: false, error: 'db_unavailable', items: [] }, 503);

  const url = new URL(request.url);
  const category = (url.searchParams.get('category') || '').trim();
  const q = cleanLine(url.searchParams.get('q') || '', 80);
  let limit = parseInt(url.searchParams.get('limit') || String(LIMIT_DEFAULT), 10);
  if (!isFinite(limit) || limit < 1) limit = LIMIT_DEFAULT;
  if (limit > LIMIT_MAX) limit = LIMIT_MAX;

  let sql = "SELECT id, lang, category, nickname, question, answer, status, is_seed, verified_date, created_at, answered_at FROM qa_items WHERE status = 'approved'";
  const binds = [];
  if (category && category !== 'all') {
    sql += ' AND category = ?';
    binds.push(category);
  }
  if (q) {
    sql += " AND (question LIKE ? ESCAPE '\\' OR answer LIKE ? ESCAPE '\\')";
    const like = '%' + likeEscape(q) + '%';
    binds.push(like, like);
  }
  sql += ' ORDER BY datetime(created_at) DESC, id DESC LIMIT ?';
  binds.push(limit);

  try {
    const { results } = await env.DB.prepare(sql).bind(...binds).all();
    return json({ ok: true, count: (results || []).length, items: results || [] });
  } catch (e) {
    return json({ ok: false, error: 'db_error', items: [] }, 500);
  }
}

/* ---------- POST: anonymous question -> pending ---------- */
export async function onRequestPost(context) {
  const { request, env } = context;
  if (!env.DB) return json({ ok: false, error: 'db_unavailable' }, 503);

  let body;
  try {
    body = await request.json();
  } catch (e) {
    return json({ ok: false, error: 'bad_json' }, 400);
  }
  if (!body || typeof body !== 'object') return json({ ok: false, error: 'bad_json' }, 400);

  // Honeypot: bots fill the hidden "website" field — pretend success, store nothing.
  if (body.website != null && String(body.website).trim() !== '') {
    return json({ ok: true, pending: true });
  }

  const question = cleanLine(body.question, 2000);
  if (question.length < 8 || question.length > 500) {
    return json({ ok: false, error: 'question_length' }, 400);
  }

  let nickname = cleanLine(body.nickname, 40);
  if (!nickname) nickname = 'Anonymous';
  if (nickname.length > 24) nickname = nickname.slice(0, 24);

  const category = CATS.indexOf(body.category) >= 0 ? body.category : 'other';
  const lang = LANGS.indexOf(body.lang) >= 0 ? body.lang : 'en';

  if (hasPersonalInfo(question) || hasPersonalInfo(nickname)) {
    return json({ ok: false, error: 'personal_info' }, 400);
  }

  try {
    const now = Math.floor(Date.now() / 1000);
    const ipHash = await hashIp(request, env);

    const rl = await env.DB.prepare('SELECT COUNT(*) AS n FROM qa_rate_limit WHERE ip_hash = ? AND ts > ?')
      .bind(ipHash, now - RATE_WINDOW_SEC).first();
    if (rl && rl.n >= RATE_MAX) {
      return json({ ok: false, error: 'rate_limited' }, 429);
    }

    await env.DB.prepare('INSERT INTO qa_rate_limit (ip_hash, ts) VALUES (?, ?)').bind(ipHash, now).run();
    await env.DB.prepare('DELETE FROM qa_rate_limit WHERE ts < ?').bind(now - 86400).run();

    // Always pending: nothing appears in public GET until an admin approves it.
    const res = await env.DB.prepare(
      "INSERT INTO qa_items (lang, category, nickname, question, answer, status, is_seed, verified_date) VALUES (?, ?, ?, ?, NULL, 'pending', 0, NULL)"
    ).bind(lang, category, nickname, question).run();

    return json({ ok: true, pending: true, id: res && res.meta ? res.meta.last_row_id : undefined }, 201);
  } catch (e) {
    return json({ ok: false, error: 'db_error' }, 500);
  }
}
