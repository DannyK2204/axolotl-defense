// Cloudflare Pages Function: dauerhafter Spielstand (Save) für Axolotl Defense
// GET    /api/save?name=X                          -> {ok:true, empty:true}
//                                                 oder {ok:true, state:{...}, ts}
// POST   /api/save {"name":"X","state":{...},"ts":123} -> speichern
//          (last-write-wins per ts; aeltere Writes werden verworfen)
// POST   /api/save {"name":"X","state":null}       -> Spielstand loeschen
// Gespeichert im Cloudflare KV-Namespace "SCORES" (Binding im Dashboard setzen),
// Schluessel Praefix "save:" + kleingeschriebener Name.

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET,POST,OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization',
};
const JSONH = { ...CORS, 'Content-Type': 'application/json', 'Cache-Control': 'no-cache' };

function keyOf(name) {
  return 'save:' + String(name || '').replace(/\s+/g, ' ').trim().toLowerCase().slice(0, 24);
}

export async function onRequest(context) {
  const { request, env } = context;
  const kv = env.SCORES;
  const method = request.method;

  if (method === 'OPTIONS') return new Response(null, { status: 204, headers: CORS });

  if (method === 'GET') {
    const raw = (new URL(request.url).searchParams.get('name') || '').trim();
    if (!raw) return Response.json({ ok: true, empty: true }, { headers: JSONH });
    let rec = null;
    try { rec = await kv.get(keyOf(raw), 'json'); } catch (e) {}
    if (!rec || !rec.state) return Response.json({ ok: true, empty: true }, { headers: JSONH });
    return Response.json({ ok: true, state: rec.state, ts: rec.ts || 0 }, { headers: JSONH });
  }

  if (method === 'POST') {
    let body = {};
    try { body = await request.json(); } catch (e) {}
    const name = String(body.name || '').replace(/\s+/g, ' ').trim().slice(0, 24);
    if (!name) {
      return Response.json({ error: 'name wird benoetigt' }, { status: 400, headers: JSONH });
    }
    const key = keyOf(name);
    if (body.state == null) {
      // KV-Schreiblimit (Free Tier: 1000 Writes/Tag) kann erreicht
      // sein — sauberer 503 statt unangefangener Worker-Exception
      // (die kommt als undurchsichtiges "error code: 1101" heraus).
      try { await kv.delete(key); } catch (e) {
        return Response.json({ ok: false, error: 'kv_write_failed' }, { status: 503, headers: JSONH });
      }
      return Response.json({ ok: true, deleted: true }, { headers: JSONH });
    }
    const json = JSON.stringify(body.state);
    if (json.length > 128 * 1024) {
      return Response.json({ error: 'state zu gross' }, { status: 400, headers: JSONH });
    }
    const ts = Number(body.ts) || Date.now();
    let existing = null;
    try { existing = await kv.get(key, 'json'); } catch (e) {}
    if (existing && (existing.ts || 0) > ts) {
      // Aelterer Write: neueren Stand behalten
      return Response.json({ ok: true, stale: true, state: existing.state, ts: existing.ts }, { headers: JSONH });
    }
    try {
      await kv.put(key, JSON.stringify({ v: 1, state: body.state, ts }));
    } catch (e) {
      return Response.json({ ok: false, error: 'kv_write_failed' }, { status: 503, headers: JSONH });
    }
    return Response.json({ ok: true, ts }, { headers: JSONH });
  }

  return new Response(null, { status: 405, headers: JSONH });
}