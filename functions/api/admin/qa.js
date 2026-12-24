/* KoreaPal v4 — Q&A admin API (Cloudflare Pages Functions + D1)
   Requires: Authorization: Bearer <ADMIN_TOKEN>  (Pages secret ADMIN_TOKEN)
   401 when the secret is unset or the header does not match.

   GET    /api/admin/qa?status=pending|approved|rejected   list items (default: all, pending first)
   PATCH  /api/admin/qa   { id, status?, answer?, verified_date? }   approve / reject / edit answer
   DELETE /api/admin/qa?id=123   (or JSON body { id })   delete an item
   Admin access never appears in the public UI. */

const STATUSES = ['pending', 'approved', 'rejected'];

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization',
  'Access-Control-Allow-Methods': 'GET, PATCH, DELETE, OPTIONS'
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

function timingSafeEqual(a, b) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

function authorized(request, env) {
  const want = env.ADMIN_TOKEN;
  if (typeof want !== 'string' || want.length < 16) return false;
  const header = request.headers.get('Authorization') || '';
  const m = /^Bearer\s+(.+)$/i.exec(header);
  if (!m) return false;
  return timingSafeEqual(m[1].trim(), want);
}

function cleanText(v, max) {
  return String(v == null ? '' : v)
    .replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, ' ')
    .replace(/\r\n/g, '\n')
    .trim()
    .slice(0, max);
}

export async function onRequestOptions() {
  return new Response(null, { status: 204, headers: CORS });
}

export async function onRequestGet(context) {
  const { request, env } = context;
  if (!authorized(request, env)) return json({ ok: false, error: 'unauthorized' }, 401);
  if (!env.DB) return json({ ok: false, error: 'db_unavailable' }, 503);

  const url = new URL(request.url);
  const status = (url.searchParams.get('status') || '').trim();
  let sql = 'SELECT id, lang, category, nickname, question, answer, status, is_seed, verified_date, created_at, answered_at FROM qa_items';
  const binds = [];
  if (STATUSES.indexOf(status) >= 0) {
    sql += ' WHERE status = ?';
    binds.push(status);
  }
  sql += " ORDER BY CASE status WHEN 'pending' THEN 0 WHEN 'approved' THEN 1 ELSE 2 END, datetime(created_at) DESC, id DESC LIMIT 500";

  try {
    const { results } = await env.DB.prepare(sql).bind(...binds).all();
    return json({ ok: true, count: (results || []).length, items: results || [] });
  } catch (e) {
    return json({ ok: false, error: 'db_error' }, 500);
  }
}

export async function onRequestPatch(context) {
  const { request, env } = context;
  if (!authorized(request, env)) return json({ ok: false, error: 'unauthorized' }, 401);
  if (!env.DB) return json({ ok: false, error: 'db_unavailable' }, 503);

  let body;
  try { body = await request.json(); } catch (e) { return json({ ok: false, error: 'bad_json' }, 400); }
  const id = parseInt(body && body.id, 10);
  if (!isFinite(id) || id < 1) return json({ ok: false, error: 'bad_id' }, 400);

  const sets = [];
  const vals = [];

  if (body.status !== undefined) {
    if (STATUSES.indexOf(body.status) < 0) return json({ ok: false, error: 'bad_status' }, 400);
    sets.push('status = ?');
    vals.push(body.status);
  }
  if (body.answer !== undefined) {
    const answer = body.answer == null || body.answer === '' ? null : cleanText(body.answer, 2000);
    sets.push('answer = ?');
    vals.push(answer);
    if (answer && answer.length < 2) return json({ ok: false, error: 'bad_answer' }, 400);
  }
  if (body.verified_date !== undefined) {
    const vd = body.verified_date == null || body.verified_date === '' ? null : String(body.verified_date).slice(0, 10);
    if (vd !== null && !/^\d{4}-\d{2}-\d{2}$/.test(vd)) return json({ ok: false, error: 'bad_date' }, 400);
    sets.push('verified_date = ?');
    vals.push(vd);
  }
  if (!sets.length) return json({ ok: false, error: 'nothing_to_update' }, 400);

  // Stamp answered_at when an answer is written (or when an answered item is approved again).
  if (body.answer !== undefined && body.answer) {
    sets.push("answered_at = datetime('now')");
  } else if (body.status === 'approved') {
    sets.push("answered_at = COALESCE(answered_at, datetime('now'))");
  }

  try {
    const res = await env.DB.prepare('UPDATE qa_items SET ' + sets.join(', ') + ' WHERE id = ?').bind(...vals, id).run();
    if (res && res.meta && res.meta.changes === 0) return json({ ok: false, error: 'not_found' }, 404);
    const row = await env.DB.prepare('SELECT id, lang, category, nickname, question, answer, status, is_seed, verified_date, created_at, answered_at FROM qa_items WHERE id = ?').bind(id).first();
    return json({ ok: true, item: row || null });
  } catch (e) {
    return json({ ok: false, error: 'db_error' }, 500);
  }
}

export async function onRequestDelete(context) {
  const { request, env } = context;
  if (!authorized(request, env)) return json({ ok: false, error: 'unauthorized' }, 401);
  if (!env.DB) return json({ ok: false, error: 'db_unavailable' }, 503);

  const url = new URL(request.url);
  let id = parseInt(url.searchParams.get('id') || '', 10);
  if (!isFinite(id) || id < 1) {
    try {
      const body = await request.json();
      id = parseInt(body && body.id, 10);
    } catch (e) {}
  }
  if (!isFinite(id) || id < 1) return json({ ok: false, error: 'bad_id' }, 400);

  try {
    const res = await env.DB.prepare('DELETE FROM qa_items WHERE id = ?').bind(id).run();
    if (res && res.meta && res.meta.changes === 0) return json({ ok: false, error: 'not_found' }, 404);
    return json({ ok: true, deleted: id });
  } catch (e) {
    return json({ ok: false, error: 'db_error' }, 500);
  }
}
