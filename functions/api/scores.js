// Cloudflare Pages Function: globale Highscore-Liste für Axolotl Defense
// GET    /api/scores        -> Top-10-Liste (JSON)
// POST   /api/scores        -> {"name":"...","level":42} speichern/verbessern
// DELETE /api/scores?name=X -> Eintrag X entfernen (nur mit Admin-Key)
// DELETE /api/scores        -> komplette Liste leeren (nur mit Admin-Key)
// Gespeichert im Cloudflare KV-Namespace "SCORES" (Binding im Dashboard setzen).
// Admin-Key: Umgebungsvariable SCORES_ADMIN_KEY (Dashboard), Header "Authorization: Bearer <key>".

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET,POST,DELETE,OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization',
};
const JSONH = { ...CORS, 'Content-Type': 'application/json', 'Cache-Control': 'no-cache' };

async function loadScores(kv) {
  try {
    const data = await kv.get('scores', 'json');
    return Array.isArray(data) ? data : [];
  } catch (e) {
    return []; // Store noch leer
  }
}

function topOf(scores) {
  return scores.slice().sort((a, b) => b.level - a.level).slice(0, 10);
}

export async function onRequest(context) {
  const { request, env } = context;
  const kv = env.SCORES;
  const method = request.method;

  if (method === 'OPTIONS') return new Response(null, { status: 204, headers: CORS });

  if (method === 'GET') {
    const all = await loadScores(kv);
    // Single-entry lookup (GET /api/scores?name=X): reads are free
    // against the 1000-writes/day quota, so the client can compare its
    // local record with the cloud and only POST when the cloud value
    // is actually lower.
    const want = (new URL(request.url).searchParams.get('name') || '').trim().toLowerCase();
    if (want) {
      const entry = all.find((s) => String(s.name).toLowerCase() === want) || null;
      return Response.json({ ok: true, entry }, { headers: JSONH });
    }
    return Response.json(topOf(all), { headers: JSONH });
  }

  if (method === 'POST') {
    let body = {};
    try { body = await request.json(); } catch (e) {}
    const name = String(body.name || '').replace(/\s+/g, ' ').trim().slice(0, 24);
    const level = Math.max(1, Math.min(999, Math.round(Number(body.level) || 0)));
    if (!name || !level) {
      return Response.json({ error: 'name und level werden benoetigt' }, { status: 400, headers: JSONH });
    }
    let scores = await loadScores(kv);
    const key = name.toLowerCase();
    const existing = scores.find((s) => String(s.name).toLowerCase() === key);
    if (existing) {
      // Nur verbessern, nicht verschlechtern
      if (level > existing.level) {
        existing.level = level;
        existing.date = new Date().toISOString();
      }
    } else {
      scores.push({ name, level, date: new Date().toISOString() });
    }
    scores.sort((a, b) => b.level - a.level);
    scores = scores.slice(0, 100); // Liste nicht unbegrenzt wachsen lassen
    // KV-Schreiblimit (Free Tier: 1000 Writes/Tag) abfangen —
    // sauberer 503 statt Worker-Exception ("error code: 1101").
    try {
      await kv.put('scores', JSON.stringify(scores));
    } catch (e) {
      return Response.json({ error: 'kv_write_failed' }, { status: 503, headers: JSONH });
    }
    return Response.json(topOf(scores), { headers: JSONH });
  }

  if (method === 'DELETE') {
    const auth = request.headers.get('Authorization') || '';
    const secret = env.SCORES_ADMIN_KEY || '';
    const token = auth.replace(/^Bearer\s+/i, '');
    if (!secret || token !== secret) {
      return Response.json({ error: 'unauthorized' }, { status: 401, headers: JSONH });
    }
    const url = new URL(request.url);
    const want = (url.searchParams.get('name') || '').trim().toLowerCase();
    let scores = await loadScores(kv);
    let removed = 0;
    if (want) {
      const before = scores.length;
      scores = scores.filter((s) => String(s.name).toLowerCase() !== want);
      removed = before - scores.length;
    } else {
      removed = scores.length;
      scores = [];
    }
    try {
      await kv.put('scores', JSON.stringify(scores));
    } catch (e) {
      return Response.json({ error: 'kv_write_failed' }, { status: 503, headers: JSONH });
    }
    return Response.json({ removed, cleared: !want, top: topOf(scores) }, { headers: JSONH });
  }

  return new Response(null, { status: 405, headers: JSONH });
}
