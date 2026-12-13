// Copa a Copa · extras.js: directos, páginas de pro, wiki de mapas, versión nueva, estado de fuentes y ayuda
// Los archivos se cargan en orden (ver index.html) y comparten el ámbito global.
// ───────── traducciones extra (habilidades, textos de la wiki, mapas) ─────────
const esN = (wk, k) => (L() === "es" && wk?.es?.[k]) || trA(wk?.[k]);
const trA = s => (s && L() === "es" && (D.namesEs?.ab?.[s] || ES()?.ab?.[s])) || s || "";
const trX = s => (s && ES()?.tx?.[s]) || s || "";
const mapNm = n => (n && L() === "es" && (D.namesEs?.maps?.[n] || ES()?.maps?.[n])) || n || "";
const mapNm2 = n => { const e = mapNm(n); return e && e !== n ? `${esc(e)} <small class="muted">(${esc(n)})</small>` : esc(n || ""); };

// ───────── ampliar imagen ─────────
function zoomImg(src, alt) {
  let z = $("zoombox");
  if (!z) { z = document.createElement("div"); z.id = "zoombox"; z.setAttribute("role", "dialog"); z.setAttribute("aria-modal", "true"); document.body.appendChild(z); }
  z.innerHTML = `<button class="zclose" aria-label="${t("close")}">✕</button><img src="${esc(src)}" alt="${esc(alt || "")}">`;
  z.hidden = false; document.documentElement.classList.add("zopen"); z.querySelector(".zclose").focus();
  // El botón atrás del móvil cierra la imagen en vez de salir de la página
  try { history.pushState({ zoom: 1 }, ""); } catch {}
}
function closeZoom() { const z = $("zoombox"); if (!z || z.hidden) return; z.hidden = true; document.documentElement.classList.remove("zopen"); if (history.state?.zoom) history.back(); }
window.addEventListener("popstate", () => { const z = $("zoombox"); if (z && !z.hidden) { z.hidden = true; document.documentElement.classList.remove("zopen"); } });
document.addEventListener("click", e => {
  const bg = e.target.closest("[data-brgo]");
  if (bg && bg.dataset.brgo) { e.preventDefault(); e.stopPropagation(); location.hash = "#brawler-" + bg.dataset.brgo; return; }
  const lvb = e.target.closest("[data-lvl]");
  if (lvb) { const box = lvb.closest("[data-statbox]"), l = +lvb.dataset.lvl; box.querySelectorAll("[data-lvl]").forEach(x => x.setAttribute("aria-pressed", x === lvb)); box.querySelectorAll("[data-base]").forEach(x => { x.textContent = fmt(Math.round(+x.dataset.base * (1 + 0.1 * (l - 1)))); }); box.querySelectorAll("[data-basew]").forEach(x => { x.style.width = Math.round((1 + 0.1 * (l - 1)) / 2 * 100) + "%"; }); return; }
  const zb = e.target.closest("[data-zoom]");
  if (zb) { e.preventDefault(); zoomImg(zb.dataset.zoom, zb.dataset.alt); return; }
  if (e.target.closest("#zoombox")) closeZoom();
}, true);
document.addEventListener("keydown", e => { if (e.key === "Escape") closeZoom(); });

// ───────── directos (Twitch, vía decapi.me, sin clave) ─────────
const LIVE = {};
const streamList = () => { const seen = new Set(), out = []; for (const s of [...(window.CONTENT?.streams || []), ...(settings.streams || [])]) { const ch = String(s.ch || "").toLowerCase().replace(/^.*twitch\.tv\//, "").replace(/[^a-z0-9_]/g, ""); if (!ch || seen.has(ch)) continue; seen.add(ch); out.push({ ...s, ch }); } return out; };
async function checkLive(ch) {
  const c = LIVE[ch]; if (c && Date.now() - c.at < 180e3) return c;
  LIVE[ch] = { at: Date.now(), busy: true };
  try {
    const bad = x => !x || x.length > 140 || /SQLSTATE|exception|error|connection|deadlock|not found|no user|<\w/i.test(x);
    const clean2 = x => bad(x = String(x || "").trim()) ? "" : x;
    const up = await fetch("https://decapi.me/twitch/uptime/" + ch).then(r => r.text());
    if (bad(up) && !/offline/i.test(up)) throw new Error("decapi");
    const live = !/offline/i.test(up);
    let title = "", game = "";
    if (live) { [title, game] = (await Promise.all([fetch("https://decapi.me/twitch/title/" + ch).then(r => r.text()).catch(() => ""), fetch("https://decapi.me/twitch/game/" + ch).then(r => r.text()).catch(() => "")])).map(clean2); }
    LIVE[ch] = { at: Date.now(), live, up: live ? up : "", title, game };
  } catch { LIVE[ch] = { at: Date.now(), live: false, err: true }; }
  const r = route(); if (r === "pros" || r === "pro") render();
  return LIVE[ch];
}
const streamOf = tag => streamList().find(s => s.tag && s.tag === tag);
// Directos de Brawl Stars (Twitch + YouTube) vía el servidor; se refresca cada 2 min mientras se mira Pros
// icono propio de espectadores: ojo amarillo con pupila rosa, en la línea de la app
const VIEW_ICO = `<svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true"><path d="M12 5C6.5 5 2.6 9.6 1.5 12c1.1 2.4 5 7 10.5 7s9.4-4.6 10.5-7C21.4 9.6 17.5 5 12 5z" fill="#ffc21a" stroke="#141b3a" stroke-width="1.6"/><circle cx="12" cy="12" r="4.2" fill="#ff3d7f" stroke="#141b3a" stroke-width="1.4"/><circle cx="13.4" cy="10.6" r="1.3" fill="#fff"/></svg>`;
let LIVEALL = null, liveAllBusy = false;
async function loadLiveAll() {
  if (!API() || liveAllBusy || (LIVEALL && Date.now() - LIVEALL.at < 120e3)) return;
  liveAllBusy = true;
  try { LIVEALL = await apiGet("live"); LIVEALL.at = Date.now(); } catch { LIVEALL = { at: Date.now(), err: 1 }; }
  liveAllBusy = false;
  if (route() === "pros") render();
}
setInterval(() => { if (!document.hidden && route() === "pros") loadLiveAll(); }, 30e3);
function streamsBox() {
  const es = L() === "es", list = streamList(), mine = new Map(list.map(s => [s.ch, s]));
  loadLiveAll();
  const tw = Array.isArray(LIVEALL?.twitch) ? LIVEALL.twitch : null, yt = Array.isArray(LIVEALL?.youtube) ? LIVEALL.youtube : [];
  if (!tw) list.forEach(s => { if (!LIVE[s.ch] || Date.now() - LIVE[s.ch].at > 180e3) checkLive(s.ch); });
  const isLive = ch => tw ? tw.some(x => x.ch === ch) : LIVE[ch]?.live;
  const off = list.filter(s => !isLive(s.ch));
  const lang = settings.liveLang || (es ? "es" : "all"), pf = settings.livePf || "all", n = window.liveN || 4;
  // Pros reconocidos: canal enlazado a mano, o nombre del canal igual al nombre del jugador (sin el prefijo del equipo)
  got("rkE", "data/rankings/elo.json", null);
  const nk = x => String(x || "").split("|").pop().toLowerCase().normalize("NFKD").replace(/[^a-z0-9]/g, "");
  const known = new Map();
  for (const p of [...(D.rkE?.top || []), ...(D.proSum?.pros || []), ...(D.rkG || [])]) { const k = nk(p.name); if (k.length >= 4 && !known.has(k)) known.set(k, { tag: p.tag, name: p.name, rk: p.rn ? { name: p.rn, rank: p.rk, elo: p.elo } : p.rk || null }); }
  const KP = window.CONTENT?.knownPros || [];
  const proOf = x => { const m = mine.get(x.ch); if (m?.tag) return { tag: m.tag, name: m.name }; const kp = KP.find(k => (x.p === "tw" && k.tw && k.tw.toLowerCase() === String(x.ch).toLowerCase()) || (x.p === "yt" && k.yt && nk(k.yt) === nk(x.name))); if (kp) return { tag: kp.tag, name: kp.name, team: kp.team }; return known.get(nk(x.ch)) || known.get(nk(x.name)) || null; };
  const official = x => /^brawl\s*stars/i.test(x.name || "") || /^brawlstars/i.test(x.ch || "");
  let all = [...(tw || []), ...yt];
  const pri = x => (proOf(x) ? 4e9 : 0) + (mine.has(x.ch) ? 2e9 : 0) + (official(x) ? 1e9 : 0) + (x.v || 0);
  const shown = all.filter(x => (pf === "all" || x.p === pf) && (lang === "all" || x.lang === lang || mine.has(x.ch) || official(x) || proOf(x))).sort((a, b) => pri(b) - pri(a));
  // un pro reconocido ocupa dos huecos (sale completo); el resto, uno (tarjeta compacta). 4 columnas × 2 filas
  const vis = []; { let slots = n * 2; for (const x of shown) { const c = proOf(x) ? 2 : 1; if (c > slots) break; vis.push(x); slots -= c; } }
  freshPros(vis.map(proOf).filter(Boolean).map(p => p.tag));
  const since = d => { const m = Math.round((Date.now() - new Date(d)) / 60000); return (es ? "desde hace " : "for ") + (m < 60 ? `${m} min` : `${Math.floor(m / 60)} h ${String(m % 60).padStart(2, "0")}`); };
  const card = x => { const url = x.p === "tw" ? `https://www.twitch.tv/${encodeURIComponent(x.ch)}` : `https://www.youtube.com/watch?v=${encodeURIComponent(x.id)}`, m = mine.get(x.ch), pro = proOf(x);
    const lv = pro && PRO_LIVE[pro.tag], rk = lv?.ranked || pro?.rk;
    return `<div class="lcard${pro ? " pro" : ""}"><a class="lth" href="${esc(url)}" target="_blank" rel="noopener">${x.th ? `<img src="${esc(x.th)}" alt="" loading="lazy">` : ""}<span class="lbadge">LIVE</span><span class="lview" title="${es ? "espectadores" : "viewers"}">${VIEW_ICO}${fmt(x.v || 0)}</span></a>
      <span class="lmeta"><a class="blink" href="${esc(url)}" target="_blank" rel="noopener"><b>${esc(x.name || x.ch)}</b></a><span class="lp ${x.p}">${x.p === "tw" ? "Twitch" : "YouTube"}</span>${official(x) ? `<span class="lp off">${es ? "Oficial" : "Official"}</span>` : ""}${m && !pro ? `<span class="lp fav">${es ? "Tu lista" : "Your list"}</span>` : ""}</span>
      ${pro ? `<small class="lpro"><a class="blink" href="#pro-${esc(String(pro.tag).replace("#", ""))}"><b>Pro${pro.team ? " · " + esc(pro.team) : ""}</b></a>${rk?.name ? `<span class="prk">${leagueImg(rk, 18)}<b>${esc(league(rk.name))}</b>${rk.elo != null ? ` · ${fmt(rk.elo)}` : ""}</span>` : ""}${lv?.last ? proLastHtml(lv.last) : ""}</small>` : ""}
      <small class="ltit" title="${esc(x.title || "")}">${esc(x.title || "")}</small><small class="muted lsince">${x.lang ? esc(x.lang.toUpperCase()) + " · " : ""}${since(x.since)}</small></div>`; };
  const chipSet = (key, cur, opts) => `<div class="seg">${opts.map(([v, l]) => `<button class="chip" data-${key}="${v}" aria-pressed="${cur === v}">${l}</button>`).join("")}</div>`;
  const row = s => { const l = LIVE[s.ch], on = isLive(s.ch); return `<li class="${on ? "live" : ""}"><a href="https://www.twitch.tv/${esc(s.ch)}" target="_blank" rel="noopener"><span class="dot ${on ? "on" : ""}"></span><b>${esc(s.name || s.ch)}</b>${s.lang ? ` <span class="tag">${esc(s.lang.toUpperCase())}</span>` : ""}</a>
    <small class="muted">${on ? t("liveNow") : !tw && l?.busy ? t("checking") : t("offline")}</small>
    ${(settings.streams || []).some(x => x.ch === s.ch) ? `<button class="mini" data-sdel="${esc(s.ch)}" aria-label="${t("remove")}">✕</button>` : ""}</li>`; };
  const body = !API() ? "" : !LIVEALL ? `<p class="muted small">${t("checking")}</p>` : LIVEALL.err ? `<p class="muted small">${es ? "No se han podido cargar los directos ahora mismo." : "Couldn't load live streams right now."}</p>`
    : `<div class="row lfil">${chipSet("livelang", lang, [["es", es ? "Español" : "Spanish"], ["all", es ? "Todos los idiomas" : "All languages"]])}${chipSet("livepf", pf, [["all", es ? "Todo" : "All"], ["tw", "Twitch"], ["yt", "YouTube"]])}</div>
      ${shown.length ? `<div class="lgrid">${vis.map(card).join("")}</div><div class="morebar">${shown.length > vis.length ? `<button data-liven="${n + 4}">${es ? "Ver más" : "Show more"}</button>` : ""}${n > 4 ? `<button data-liven="4">${t("seeLess")}</button>` : ""}</div>` : `<p class="muted">${es ? "Ahora mismo no hay directos con este filtro." : "No live streams with this filter right now."}</p>`}
      <p class="muted small">${es ? `Directos de Brawl Stars en Twitch y YouTube: primero los pros reconocidos (con su liga y elo), después tus canales y los oficiales, y el resto por espectadores. Se actualiza solo cada 2 minutos${yt.length || LIVEALL.has?.youtube ? "; YouTube, cada 20" : ""}.` : "Brawl Stars streams on Twitch and YouTube, sorted by viewers (your channels and official ones first). Refreshes every 2 minutes; YouTube every 20."}</p>`;
  return `<div class="box" style="margin-bottom:20px"><div class="row"><h3 style="margin:0" class="ihead">${ui("live", 22)} ${t("streamsTitle")}${all.length ? ` <span class="tag">${all.length}</span>` : ""}</h3><button class="chip" id="strMng" aria-expanded="${!!window.strOpen}">${window.strOpen ? (es ? "Cerrar" : "Close") : (es ? "Mis canales" : "My channels")}</button></div>
    ${body}
    ${window.strOpen ? `<ul class="strl">${list.filter(s => isLive(s.ch)).concat(off).map(row).join("")}</ul>
    <form class="addrow" id="addstream"><input id="streamch" placeholder="${esc(t("addChannel"))}" aria-label="${esc(t("addChannel"))}" autocomplete="off"><button class="pri">${t("add")}</button></form>
    <p class="muted small">${t("streamsNote")}</p>` : ""}</div>`;
}

// ───────── club de cualquier jugador (#clubof-TAG) ─────────
let selClubOf = null;
async function resolveClubOf(tag) {
  try {
    const pros = await getJSON("data/pros/" + tag + ".json").catch(() => null);
    let ct = pros?.profile?.clubTag || pros?.clubTag;
    if (!ct && API()) { const p = await apiGet("players/" + tag); ct = p.club?.tag; }
    if (ct) { location.replace("#club-" + ct.replace("#", "")); return; }
    D["clubof:" + tag] = "none";
  } catch { D["clubof:" + tag] = "none"; }
  render();
}
const clubOfLink = (p, inner) => p.clubTag ? `<a class="blink" href="#club-${esc(p.clubTag.replace("#", ""))}">${inner}</a>` : p.club ? `<a class="blink" href="#clubof-${esc(String(p.tag).replace("#", ""))}">${inner}</a>` : inner;

// ───────── vista: página de un pro (#pro-TAG) ─────────
let selPro = null;
let selGuide = null;
let selGame = null;
const proData = id => { const tag = "#" + id; return got("pro:" + id, null, null, async () => { try { return await getJSON("data/pros/" + id + ".json"); } catch { if (!API()) return null; const L2 = await fetchLive(id); return { tag, name: L2.P.name, trophies: L2.P.trophies, club: L2.P.club?.name || null, clubTag: L2.P.club?.tag || null, battles: L2.battles, profile: { icon: L2.P.icon, top: [...(L2.P.brawlers || [])].sort((a, b) => b.trophies - a.trophies).slice(0, 12).map(b => ({ id: b.id, name: b.name, trophies: b.trophies, power: b.power })) }, live: true }; } }) };
function vPro() {
  const id = selPro, tag = "#" + id, es = L() === "es";
  const f = proData(id);
  // perfil completo al momento (la API da los datos de cualquier jugador; partidas: solo las 25 últimas)
  const full = API() ? got("pfull:" + id, null, null, async () => { try { return await fetchLive(id); } catch { return null; } }) : null;
  const back = `<a class="back" href="javascript:history.back()">← ${es ? "Volver" : "Back"}</a>`;
  if (f === undefined && full === undefined) return back + loadingBox();
  if (!f && !full) return back + `<div class="empty">${t("proNotFound")}</div>`;
  const Q = full?.P || null;
  const saved = (f?.battles || []).filter(b => b.br && Date.now() - parseBT(b.t) < 14 * 864e5);
  const seen = new Set(saved.map(b => b.t)), allB = [...saved, ...((full?.battles || []).filter(b => b.br && !seen.has(b.t)))].sort((x, y) => parseBT(y.t) - parseBT(x.t));
  const bs = allB, longHist = saved.length > 25;
  const bsLbl = longHist ? (es ? `últimos 14 días · ${bs.length} partidas` : `last 14 days · ${bs.length} games`) : (es ? `últimas ${bs.length} partidas` : `last ${bs.length} games`);
  const brs = [...group(bs, b => b.br.name)].map(([n, a]) => ({ n, id: a[0].br.id, a, wr: winPct(a) })).sort((x, y) => y.a.length - x.a.length);
  const modes = [...group(bs, modeOf)].map(([m, a]) => ({ m, a, wr: winPct(a) })).sort((x, y) => y.a.length - x.a.length);
  const st = streamOf(tag), lv = st ? (LIVE[st.ch] || (checkLive(st.ch), null)) : null;
  const kp = (window.CONTENT?.knownPros || []).find(k => k.tag === tag);
  const name = Q?.name || f?.name || id, icon = Q?.icon ?? f?.profile?.icon ?? (D.rkG || []).find(p => p.tag === tag)?.icon;
  const club = Q?.club || (f?.club ? { name: f.club, tag: f.profile?.clubTag || f.clubTag } : null);
  const rk = Q?.ranked || (f?.profile?.ranked ? { name: f.profile.ranked, rank: f.profile.rankedRank, elo: f.profile.elo } : null);
  const myBr = (Q?.brawlers || []).map(b => ({ ...b, nice: pretty(b.name) }));
  const topB = myBr.length ? [...myBr].sort((a, b) => b.trophies - a.trophies).slice(0, 12) : (f?.profile?.top || []);
  const totP = Q?.totalPrestige ?? (myBr.length ? myBr.reduce((s, b) => s + prest(b.trophies), 0) : null);
  const wins = Q ? (Q.wins3v3 || 0) + (Q.soloWins || 0) + (Q.duoWins || 0) : null;
  const tiles = [[Q?.trophies ?? f?.trophies, es ? "Copas" : "Trophies", true], [Q?.highestTrophies, es ? "Récord de copas" : "Best trophies"], [totP, es ? "Prestigios totales" : "Total prestige"], [wins, es ? "Victorias totales" : "Total wins"], [myBr.length ? `${myBr.length}` : null, es ? "Brawlers" : "Brawlers"]].filter(x => x[0] != null);
  // comparación conmigo
  const me = P && cur() && cur() !== tag ? P : null, myList = me ? brawlers() : [];
  const cmpRows = me && Q ? [[es ? "Copas" : "Trophies", me.trophies, Q.trophies], [es ? "Elo" : "Elo", me.ranked?.elo, Q.ranked?.elo], [es ? "Prestigios" : "Prestige", me.totalPrestige ?? myList.reduce((s, b) => s + prest(b.trophies), 0), totP], [es ? "Brawlers al 11" : "Brawlers at 11", myList.filter(b => b.power >= 11).length, myBr.filter(b => b.power >= 11).length], [es ? "Victorias" : "Wins", (me.wins3v3 || 0) + (me.soloWins || 0) + (me.duoWins || 0), wins], [es ? "Nivel" : "Level", me.expLevel, Q.expLevel]].filter(r => r[1] != null && r[2] != null) : [];
  return `${back}
  <div class="bhead">${pIcon(icon, 96)}<div>
    <h2>${esc(clean(name))}${kp ? ` <span class="tag p tteam">${esc(kp.team || "Pro")}</span>` : ""}</h2>
    <div class="chips">${f?.rank ? `<span class="tag hot">#${f.rank} ${t("global")}</span>` : ""}<span class="tag">${esc(tag)}</span>${rk?.name ? `<span class="prk">${leagueImg(rk, 22)}<b>${esc(league(rk.name))}</b>${rk.elo != null ? ` · ${fmt(rk.elo)} elo` : ""}</span>` : ""}${club ? `<span class="tag">${clubOfLink({ tag, club: club.name, clubTag: club.tag }, esc(clean(club.name)))}</span>` : ""}${Q?.expLevel ? `<span class="tag">${es ? "Nivel" : "Level"} ${fmt(Q.expLevel)}</span>` : ""}${lv?.live ? `<span class="tag hot">● ${t("liveNow")}</span>` : ""}</div>
    ${rk?.bestName ? `<p class="muted small" style="margin:6px 0 0">${es ? "Mejor de la temporada" : "Season best"}: <b>${esc(league(rk.seasonBest || rk.bestName))}</b> · ${es ? "Mejor de siempre" : "All-time best"}: <b>${esc(league(rk.bestName))}</b>${rk.bestElo ? ` (${fmt(rk.bestElo)} elo)` : ""}</p>` : ""}
    <div class="row" style="justify-content:flex-start;margin-top:10px">${favBtn(tag, name, true)}<a class="btn" href="${esc(profileUrl(tag))}" target="_blank" rel="noopener">${t("fullProfile")} ↗</a>${st ? `<a class="btn" href="https://www.twitch.tv/${esc(st.ch)}" target="_blank" rel="noopener">Twitch ↗</a>` : ""}</div>
  </div></div>
  ${tiles.length ? `<div class="stats ptiles">${tiles.map(([v, l, hl]) => `<div class="st${hl ? " hl" : ""}"><b>${typeof v === "number" ? fmt(v) : esc(v)}</b><span>${l}</span></div>`).join("")}</div>` : ""}
  <div class="cols" style="margin-top:20px">
    <div class="box"><h3>${t("proPlays", { n: bsLbl })}</h3>
      ${brs.length ? brs.slice(0, 10).map(x => hbar(pretty(x.n), x.wr, x.wr + " %", x.a.length, brLink({ id: x.id }, brImg({ id: x.id, name: x.n }, 24)))).join("") : `<p class="muted">${t("noProBattles")}</p>`}
      ${modes.length ? `<h3 style="margin-top:16px">${t("byMode")}</h3>` + modes.slice(0, 6).map(x => hbar(modeName(x.m), x.wr, x.wr + " %", x.a.length, modeIcon(x.m, 20))).join("") : ""}
      ${!longHist ? `<p class="muted small">${es ? "El juego solo da las 25 últimas partidas de cada jugador; de los pros y de quien guarda su historial, la app tiene más." : "The game only gives each player's last 25 games; for pros and people who save their history the app has more."}</p>` : ""}
    </div>
    <div class="box"><h3>${t("proTopBrawlers")}</h3>
      ${topB.length ? `<div class="chips">${topB.map(b => brLink(b, `<span class="bchip">${brImg(b, 34)}<span><b>${esc(pretty(b.name))}</b><small>${fmt(b.trophies)}${b.power ? ` · ${es ? "nv." : "lvl"} ${b.power}` : ""}${prest(b.trophies) ? ` · P${prest(b.trophies)}` : ""}</small></span></span>`)).join("")}</div>` : `<p class="muted">—</p>`}
      <h3 style="margin-top:16px">${t("lastGames")}</h3>
      ${bs.length ? `<ul class="ev">${bs.slice(0, 8).map(b => gameRow(b, id)).join("")}</ul>` : `<p class="muted">—</p>`}
    </div>
  </div>
  ${cmpRows.length ? `<div class="box" style="margin-top:20px"><h3>${es ? "Tú frente a" : "You vs"} ${esc(clean(name))}</h3><table class="tbl vstbl"><thead><tr><th>${es ? "Tú" : "You"}</th><th></th><th>${esc(clean(name))}</th></tr></thead><tbody>${cmpRows.map(([l, a, b]) => `<tr><td class="${a > b ? "up" : ""}">${fmt(a)}</td><th>${l}</th><td class="${b > a ? "up" : ""}">${fmt(b)}</td></tr>`).join("")}</tbody></table></div>` : ""}
  <div class="box" style="margin-top:20px"><h3>${t("linkStream")}</h3>
    <form class="addrow" id="linkstream" data-tag="${esc(tag)}" data-name="${esc(clean(name))}"><input id="linkch" placeholder="${esc(t("twitchUser"))}" value="${esc(st?.ch || "")}" aria-label="${esc(t("twitchUser"))}" autocomplete="off"><button class="pri">${t("save")}</button></form>
    <p class="muted small">${t("linkStreamNote")}</p></div>`;
}

// ───────── vista: todos los mapas (wiki) ─────────
function vMapasAll() {
  const all = got("mapsAll", "data/maps-all.json", { list: [] }), hist2 = got("rotHist", "data/rotation-history.json", {});
  if (all === undefined || hist2 === undefined) return `<h2>${t("allMapsT")}</h2>` + loadingBox();
  const q = (settings.mapQ || "").toLowerCase(), fm = settings.mapMode || "", act = settings.mapAct !== false;
  const modes = [...new Set(all.list.map(m => m.mode).filter(Boolean))].sort();
  const seenById = Object.fromEntries(Object.entries(hist2).map(([k, v]) => [k, v]));
  let list = all.list.filter(m => (!act || !m.off) && (!fm || m.mode === fm) && (!q || m.name.toLowerCase().includes(q) || mapNm(m.name).toLowerCase().includes(q)));
  list.sort((a, b) => (seenById[b.id]?.last || b.last || "").localeCompare(seenById[a.id]?.last || a.last || "") || a.name.localeCompare(b.name));
  const n = settings.mapAllN || 48;
  const nowIds = new Set(rotation.map(r => String(r.ev.id)));
  return `<h2>${t("allMapsT")}</h2><p class="sub">${t("allMapsIntro", { n: fmt(all.list.length), a: fmt(all.list.filter(m => !m.off).length) })}</p>
  <div class="tools"><input type="search" id="mapq" placeholder="${esc(t("searchMap"))}" value="${esc(settings.mapQ || "")}">
    <select id="mapMode" aria-label="${t("modeL")}"><option value="">${t("allModes")}</option>${modes.map(m => `<option value="${esc(m)}" ${m === fm ? "selected" : ""}>${esc(modeNameEn(m))}</option>`).join("")}</select>
    <button class="chip" id="mapAct" aria-pressed="${act}">${t("onlyActive")}</button></div>
  <p class="muted small">${t("nMaps", { n: list.length })}</p>
  <div class="mapg">${list.slice(0, n).map(m => `<a class="mapc" href="#map-${m.id}" style="--mc:${esc(m.color || "#ffc21a")}"><div class="mapc-img">${mapImg(m.id)}</div>
    <div class="mapc-b"><div class="bn">${m.gm ? img(`game-modes/regular/${m.gm}.png`, 28, "mi") : ""}<div><b>${esc(mapNm(m.name))}</b><small class="muted">${esc(modeNameEn(m.mode))}${m.env ? " · " + esc(envName(m.env)) : ""}</small></div></div>
    <small class="muted">${nowIds.has(String(m.id)) ? `<span class="pill si">${t("inRotation")}</span>` : m.off ? t("mapOff") : (seenById[m.id]?.last || m.last) ? t("lastSeen", { d: fmtDate(seenById[m.id]?.last || m.last) }) : ""}</small></div></a>`).join("")}</div>
  <div class="morebar">${list.length > n ? `<button data-mapalln="${n + 48}">${t("seeMore", { n: Math.min(48, list.length - n) })}</button>` : ""}</div>
  <p class="muted small">${t("mapsSrc")}</p>`;
}
const fmtDate = d => { try { return new Date(d + "T12:00").toLocaleDateString(loc(), { day: "numeric", month: "short", year: "numeric" }); } catch { return d; } };
const MODE_EN2KEY = { "Gem Grab": "gemGrab", "Brawl Ball": "brawlBall", "Heist": "heist", "Bounty": "bounty", "Hot Zone": "hotZone", "Knockout": "knockout", "Solo Showdown": "soloShowdown", "Duo Showdown": "duoShowdown", "Trio Showdown": "trioShowdown", "Duels": "duels", "Wipeout": "wipeout", "Basket Brawl": "basketBrawl", "Volley Brawl": "volleyBrawl", "Brawl Hockey": "airHockey", "Wipeout 5v5": "deathmatch5v5", "Brawl Arena": "brawlArena", "Big Game": "bigGame", "Robo Rumble": "roboRumble", "Boss Fight": "bossFight", "Siege": "siege", "Payload": "payload", "Present Plunder": "presentPlunder", "Brawl Ball 5v5": "brawlBall5V5", "Knockout 5v5": "knockout5V5", "Gem Grab 5v5": "gemGrab5V5" };
const modeNameEn = en => MODE_EN2KEY[en] && t("modes")[MODE_EN2KEY[en]] ? t("modes")[MODE_EN2KEY[en]] : en || "";


// ───────── aviso de versión nueva ─────────
const MY_V = (document.querySelector('script[src*="main.js"]')?.src.match(/v=([^&]+)/) || [])[1] || "";
let newVer = false;
async function checkVersion() {
  if (!MY_V || MY_V.includes("__V__") || newVer) return;
  try {
    const html = await fetch(location.pathname + "?nv=" + Date.now(), { cache: "no-store" }).then(r => r.text());
    const v = (html.match(/app\.js\?v=([^"&]+)/) || [])[1];
    if (v && v !== MY_V && !v.includes("__V__")) {
      newVer = true;
      const bar = document.createElement("div"); bar.id = "newver"; bar.setAttribute("role", "status");
      bar.innerHTML = `<span>${t("newVersion")}</span><button class="hot" id="reloadNow">${t("updateNow")}</button>`;
      document.body.appendChild(bar);
    }
  } catch {}
}
document.addEventListener("click", e => { if (e.target.closest("#reloadNow")) location.reload(); });
document.addEventListener("visibilitychange", () => { if (!document.hidden) checkVersion(); });
setInterval(checkVersion, 5 * 60e3);
setTimeout(checkVersion, 20e3);


// cabecera compacta al bajar (móvil)
// Cabecera fija: el hueco que deja arriba se mide con la cabecera grande, así que al compactarla nada se mueve
// (antes, al encogerse, el contenido subía, la página volvía a cruzar el límite y la cabecera daba saltos).
{
  const top = document.querySelector(".top"); let mini = false;
  const setH = () => { if (top && !mini) document.documentElement.style.setProperty("--toph", top.offsetHeight + "px"); };
  if (top && "ResizeObserver" in window) new ResizeObserver(setH).observe(top); setH();
  const onSc = () => { const y = window.scrollY, m = mini ? y > 24 : y > 96; if (m !== mini) { if (m) setH(); mini = m; top?.classList.toggle("mini", m); } };
  window.addEventListener("scroll", onSc, { passive: true });
}


// ───────── estado de las fuentes ─────────
const SRC = { api: "API oficial de Brawl Stars (vía RoyaleAPI)", pros: "Rankings y partidas de pros", crawl: "Rastreo de partidas (comunidad)", brawlapi: "BrawlAPI (mapas y modos)", wiki: "Brawl Stars Wiki (estadísticas y textos)", cdn: "Imágenes (Brawlify, con copia local)", patch: "Parche (Brawl Stars Wiki)", follow: "Historial guardado de jugadores" };
const SRC_EN = { api: "Official Brawl Stars API (via RoyaleAPI)", pros: "Pro rankings and matches", crawl: "Match crawl (community)", brawlapi: "BrawlAPI (maps and modes)", wiki: "Brawl Stars Wiki (stats and texts)", cdn: "Images (Brawlify, with local copy)", patch: "Patch notes (Brawl Stars Wiki)", follow: "Saved player history" };
function statusBox() {
  const st = got("status", "data/status.json", {});
  if (st === undefined) return "";
  const ago = d => { const m = Math.round((Date.now() - new Date(d)) / 60000); return m < 60 ? t("agoM", { n: m }) : m < 2880 ? t("agoH", { n: Math.round(m / 60) }) : t("daysAgo", { n: Math.round(m / 1440) }); };
  const rows = Object.keys(SRC).filter(k => st[k]).map(k => { const x = st[k], bad = x.err && (!x.ok || new Date(x.errAt) > new Date(x.ok)), old = x.ok && Date.now() - new Date(x.ok) > (k === "wiki" || k === "brawlapi" ? 3 : 0.5) * 864e5; return `<li><span class="dot ${bad ? "bad" : old ? "warn" : "on2"}"></span><b>${(L() === "es" ? SRC : SRC_EN)[k]}</b><small class="muted">${x.ok ? t("lastOk", { a: ago(x.ok) }) : ""}${bad ? " · " + t("lastErr", { a: ago(x.errAt) }) : ""}${k === "crawl" && x.info ? " · " + t("crawlInfo", { p: fmt(x.info.pool), m: fmt(x.info.matches) }) : ""}</small></li>`; }).join("");
  return rows ? `<div class="box"><h3>${t("srcStatus")}</h3><ul class="srcl">${rows}</ul><p class="muted small">${t("srcStatusNote")}</p></div>` : "";
}

// ───────── cómo funciona (aviso discreto) ─────────
function howTo() {
  const box = $("sharebox"); box.hidden = false;
  box.innerHTML = `<div class="sharein howto"><h3>${t("howT")}</h3><ol class="steps">${[1, 2, 3, 4].map(i => `<li><b>${t("how" + i + "t")}</b><span>${t("how" + i)}</span></li>`).join("")}</ol><div class="row" style="justify-content:flex-end"><button id="closeShare" class="pri">${t("gotIt")}</button></div></div>`;
  if (!settings.howSeen) { settings.howSeen = true; saveSettings(); render(); }
}
