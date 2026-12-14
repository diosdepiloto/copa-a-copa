// Copa a Copa · servidor en directo (Cloudflare Worker, plan gratuito)
// Guarda tu clave de la API en el secreto BS_API_KEY y deja que la web pida
// perfiles, partidas y clubes de cualquier jugador al momento.
//
// Opcional (recomendado): "Guardar mi historial". Crea un espacio KV y vincúlalo
// a este worker con el nombre FOLLOW (Workers > tu worker > Settings > Bindings > KV).
// Así la web puede apuntar a los jugadores que lo pidan y la actualización
// automática les guarda las partidas cada 20 minutos (se borran a los 30 días sin entrar).
const ALLOWED = ["https://diosdepiloto.github.io", "https://youniversesvideo.github.io"]; // dominios que pueden usarlo
const UPSTREAM = "https://bsproxy.royaleapi.dev/v1";    // proxy con IP fija (45.79.218.79)
const TTL = 60_000;                                     // 1 min de caché para no gastar peticiones
const FOLLOW_DAYS = 30;                                 // se deja de seguir tras 30 días sin entrar
const FOLLOW_MAX = 500;                                 // tope de jugadores seguidos (igual que followMax en config.json)
const TAG = "[0289PYLQGRJCUV]{3,14}";
const cache = new Map();
let followCount = { n: 0, at: 0 };                     // recuento de seguidos, se refresca como mucho cada 30 min
async function countFollow(env) {
  if (Date.now() - followCount.at < 30 * 60e3) return followCount.n;
  let n = 0, cursor;
  do { const r = await env.FOLLOW.list({ prefix: "t:", cursor }); n += r.keys.length; cursor = r.list_complete ? null : r.cursor; } while (cursor && n < FOLLOW_MAX + 1000);
  followCount = { n, at: Date.now() };
  return n;
}
// Pide una ruta a la API oficial con 1 min de caché en memoria
async function upstream(env, path) {
  const hit = cache.get(path);
  if (hit && Date.now() - hit.at < TTL) return hit;
  const r = await fetch(UPSTREAM + path, { headers: { Authorization: "Bearer " + env.BS_API_KEY, Accept: "application/json" } });
  const out = { at: Date.now(), body: await r.text(), status: r.status };
  if (r.ok || r.status === 404) { cache.set(path, out); if (cache.size > 500) cache.delete(cache.keys().next().value); }
  return out;
}

async function sha256(s) {
  const d = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s));
  return [...new Uint8Array(d)].map(b => b.toString(16).padStart(2, "0")).join("");
}

// ── Directos de Brawl Stars (opcional): Twitch (secretos TWITCH_ID y TWITCH_SECRET) y YouTube (secreto YT_KEY)
const LIVE_MEM = {};
async function kvGet(env, k) { try { return env.FOLLOW ? JSON.parse(await env.FOLLOW.get(k) || "null") : null; } catch { return null; } }
async function kvPut(env, k, v, ttl) { try { if (env.FOLLOW) await env.FOLLOW.put(k, JSON.stringify(v), ttl ? { expirationTtl: ttl } : undefined); } catch {} }
async function twitchToken(env, force) {
  let tk = !force && (LIVE_MEM.tok || await kvGet(env, "c:twtok"));
  if (tk && tk.exp > Date.now() + 3600e3) return (LIVE_MEM.tok = tk).t;
  const r = await fetch(`https://id.twitch.tv/oauth2/token?client_id=${encodeURIComponent(env.TWITCH_ID)}&client_secret=${encodeURIComponent(env.TWITCH_SECRET)}&grant_type=client_credentials`, { method: "POST" });
  if (!r.ok) throw new Error("twitch token " + r.status);
  const j = await r.json(); tk = { t: j.access_token, exp: Date.now() + j.expires_in * 1000 };
  LIVE_MEM.tok = tk; await kvPut(env, "c:twtok", tk, Math.max(60, j.expires_in - 3600));
  return tk.t;
}
async function twitchLive(env) {
  if (!env.TWITCH_ID || !env.TWITCH_SECRET) return null;
  if (LIVE_MEM.tw && Date.now() - LIVE_MEM.tw.at < 120e3) return LIVE_MEM.tw.items;
  const call = async (url, force) => fetch(url, { headers: { "Client-Id": env.TWITCH_ID, Authorization: "Bearer " + await twitchToken(env, force) } });
  const get = async url => { let r = await call(url); if (r.status === 401) r = await call(url, true); if (!r.ok) throw new Error("twitch " + r.status); return r.json(); };
  let gid = LIVE_MEM.gid || (await kvGet(env, "c:twgid"));
  if (!gid) { gid = (await get("https://api.twitch.tv/helix/games?name=" + encodeURIComponent("Brawl Stars"))).data?.[0]?.id; if (gid) { LIVE_MEM.gid = gid; await kvPut(env, "c:twgid", gid); } }
  if (!gid) return [];
  const j = await get(`https://api.twitch.tv/helix/streams?game_id=${gid}&first=100`);
  const items = (j.data || []).map(x => ({ p: "tw", ch: x.user_login, name: x.user_name, title: x.title, v: x.viewer_count, lang: x.language, th: String(x.thumbnail_url || "").replace("{width}", "320").replace("{height}", "180"), since: x.started_at }));
  LIVE_MEM.tw = { at: Date.now(), items };
  return items;
}
async function youtubeLive(env) {
  if (!env.YT_KEY) return null;
  // La búsqueda de YouTube gasta mucha cuota (100 de 10.000 al día): como mucho cada 20 min, guardada en KV
  const c = LIVE_MEM.yt || await kvGet(env, "c:yt");
  if (c && Date.now() - c.at < 20 * 60e3) return (LIVE_MEM.yt = c).items;
  try {
    const s = await (await fetch(`https://www.googleapis.com/youtube/v3/search?part=snippet&eventType=live&type=video&maxResults=50&order=viewCount&q=${encodeURIComponent("Brawl Stars")}&key=${env.YT_KEY}`)).json();
    const ids = (s.items || []).map(x => x.id?.videoId).filter(Boolean);
    let items = [];
    if (ids.length) {
      const v = await (await fetch(`https://www.googleapis.com/youtube/v3/videos?part=snippet,liveStreamingDetails&id=${ids.join(",")}&key=${env.YT_KEY}`)).json();
      items = (v.items || []).filter(x => x.liveStreamingDetails?.actualStartTime && !x.liveStreamingDetails?.actualEndTime && /brawl/i.test((x.snippet?.title || "") + " " + (x.snippet?.tags || []).join(" ") + " " + (x.snippet?.description || "").slice(0, 300)))
        .map(x => ({ p: "yt", id: x.id, ch: x.snippet.channelId, name: x.snippet.channelTitle, title: x.snippet.title, v: +(x.liveStreamingDetails.concurrentViewers || 0), lang: (x.snippet.defaultAudioLanguage || x.snippet.defaultLanguage || "").slice(0, 2), th: x.snippet.thumbnails?.medium?.url || "", since: x.liveStreamingDetails.actualStartTime }));
    }
    const out = { at: Date.now(), items };
    LIVE_MEM.yt = out; await kvPut(env, "c:yt", out, 3600);
    return items;
  } catch { return c?.items || []; }
}

export default {
  async fetch(req, env) {
    const origin = req.headers.get("Origin") || "";
    const okOrigin = ALLOWED.includes(origin) || origin.startsWith("http://localhost");
    const cors = {
      "Access-Control-Allow-Origin": okOrigin ? origin : ALLOWED[0],
      "Access-Control-Allow-Methods": "GET, POST, DELETE, OPTIONS",
      "Vary": "Origin"
    };
    if (req.method === "OPTIONS") return new Response(null, { headers: cors });
    const json = (body, status = 200, cacheable = true) => new Response(typeof body === "string" ? body : JSON.stringify(body), { status, headers: { ...cors, "Content-Type": "application/json", "Cache-Control": cacheable ? "public, max-age=60" : "no-store" } });
    const path0 = new URL(req.url).pathname;

    // ── Qué sabe hacer este worker (la web lo consulta para mostrar o no "Guardar mi historial")
    if (path0 === "/features") return json({ follow: !!env.FOLLOW, days: FOLLOW_DAYS, live: !!((env.TWITCH_ID && env.TWITCH_SECRET) || env.YT_KEY) }, 200, false);

    // ── Directos de Brawl Stars ahora mismo
    if (path0 === "/live") {
      const out = { at: Date.now(), has: { twitch: !!(env.TWITCH_ID && env.TWITCH_SECRET), youtube: !!env.YT_KEY } };
      const [tw, yt] = await Promise.allSettled([twitchLive(env), youtubeLive(env)]);
      out.twitch = tw.status === "fulfilled" ? tw.value : { error: String(tw.reason?.message || tw.reason) };
      out.youtube = yt.status === "fulfilled" ? yt.value : { error: String(yt.reason?.message || yt.reason) };
      return json(out, 200);
    }

    // ── Lista de seguidos: solo para la actualización automática (firma = sha256 de la clave de la API)
    if (path0 === "/follow" && req.method === "GET") {
      if (!env.FOLLOW || !env.BS_API_KEY) return json({ error: "sin KV" }, 501, false);
      if (req.headers.get("X-Key") !== await sha256(env.BS_API_KEY)) return json({ error: "no autorizado" }, 403, false);
      const tags = []; let cursor;
      do { const r = await env.FOLLOW.list({ prefix: "t:", cursor }); tags.push(...r.keys.map(k => k.name.slice(2))); cursor = r.list_complete ? null : r.cursor; } while (cursor && tags.length < FOLLOW_MAX);
      return json({ tags }, 200, false);
    }

    // ── Apuntarse / darse de baja (solo desde la web)
    const f = path0.match(new RegExp(`^/follow/(${TAG})/?$`, "i"));
    if (f) {
      if (!env.FOLLOW) return json({ error: "sin KV" }, 501, false);
      if (!okOrigin) return json({ error: "origen no permitido" }, 403, false);
      const key = "t:" + f[1].toUpperCase();
      if (req.method === "DELETE") { await env.FOLLOW.delete(key); return json({ ok: true, following: false }, 200, false); }
      if (req.method === "POST") {
        // Solo se escribe una vez al día por jugador (el plan gratuito da 1.000 escrituras diarias)
        const today = new Date().toISOString().slice(0, 10), prev = await env.FOLLOW.get(key);
        if (!prev && await countFollow(env).catch(() => 0) >= FOLLOW_MAX) return json({ ok: false, full: true }, 409, false);
        if (prev !== today) {
          try { await env.FOLLOW.put(key, today, { expirationTtl: FOLLOW_DAYS * 86400 }); if (!prev) followCount.n++; }
          catch { return json({ ok: false, busy: true }, 503, false); }
        }
        return json({ ok: true, following: true, days: FOLLOW_DAYS }, 200, false);
      }
      if (req.method === "GET") return json({ following: !!(await env.FOLLOW.get(key)) }, 200, false);
    }

    // ── Datos de la API: players/TAG, players/TAG/battlelog, players/TAG/full (perfil + partidas en una sola petición), clubs/TAG
    const m = path0.match(new RegExp(`^/(players|clubs)/(${TAG})(/battlelog|/full)?/?$`, "i"));
    if (!m || (m[1] === "clubs" && m[3])) return json({ error: "ruta no válida" }, 404);
    if (!env.BS_API_KEY) return json({ error: "falta el secreto BS_API_KEY" }, 500);
    const base = `/${m[1].toLowerCase()}/%23${m[2].toUpperCase()}`;
    if (m[3] === "/full") {
      const [pl, log] = await Promise.all([upstream(env, base), upstream(env, base + "/battlelog")]);
      if (pl.status !== 200) return json(pl.body, pl.status);
      return json(`{"player":${pl.body},"battlelog":${log.status === 200 ? log.body : '{"items":[]}'}}`, 200);
    }
    const r = await upstream(env, base + (m[3] || ""));
    return json(r.body, r.status);
  }
};
