// Copa a Copa · pages.js: fichas de brawler, mapas, gráficas, compartir, legal e instalación
// Los archivos se cargan en orden (ver index.html) y comparten el ámbito global.
// ───────── fichas, modos y mapas ─────────
const ES = () => L() === "es" ? D.es : null;
async function loadEs() { if (L() !== "es" || D.es !== undefined) return; try { D.es = await getJSON("brawlers-es.json"); } catch { D.es = null; } }
const trT = (id, en) => ES()?.t?.[String(id)] || en || "";
const trCls = c => ES()?.cls?.[c] || c;
const trRar = r => ES()?.rarity?.[r] || r;
const GEAR_ES = { "DAMAGE": "Daño", "SPEED": "Velocidad", "SHIELD": "Escudo", "HEALTH": "Vida", "VISION": "Visión", "RELOAD SPEED": "Velocidad de recarga", "SUPER CHARGE": "Carga de súper", "GADGET CHARGE": "Carga de gadget", "PET POWER": "Poder de mascota", "GADGET COOLDOWN": "Enfriamiento de gadget", "TALK TO THE HAND": "Habla con la mano", "STICKY SPIKES": "Púas pegajosas", "ENDURING TOXIN": "Toxina duradera", "SUPER TURRET": "Súper torreta", "LINGERING SMOKE": "Humo persistente", "STICKY OIL": "Aceite pegajoso", "BADGE OF HONOR": "Insignia de honor", "QUADRUPLETS": "Cuatrillizos", "EXHAUSTING STORM": "Tormenta agotadora", "THICC HEAD": "Cabezón", "BAT STORM": "Tormenta de murciélagos" };
const gearName = g => L() === "es" ? (GEAR_ES[String(g).toUpperCase()] || pretty(g)) : pretty(g);
// Brawlers con dos formas: la wiki pone sus ataques y súper en apartados distintos, así que se completan aquí
const FORMS = {
  BONNIE: { attack: "Loose Tooth / Bomber Jacket", super: "Star Launcher / Clyde", es: { attack: "Diente de leche / As en la manga", super: "Mujer bala / Clyde" } },
  KAZE: { attack: "Kaze's Delivery Service / Silent Shuriken", super: "Fan Storm / Fist of the Brawl Star", es: { attack: "Entregas a domicilio / Shuriken silencioso", super: "Tormenta de abanicos / El puño de la Estrella de Brawl" } },
  CHESTER: { super: "Jack in the Box: Candy Popper → Jawbreaker → Salmiakki → Pop Rocks → Strong Mint", es: { super: "Caja Sorpresa: Caramelo Explosivo → Rompedientes → Regaliz → Picapica → Caramelo de Menta" } },
  MEG: { attack: "Target Acquired / Crowd Control (mecha)", super: "Mecha Machina / Feel the Steel (mecha)", es: { attack: "Objetivo Localizado / Control de Multitudes (meca)", super: "Megamáquina / Golpe de Acero (meca)", hyper: "Reforzado de Tungsteno" } },
  POCO: { es: { super: "Popurrí sanador" } },
  BARLEY: { es: { super: "Cortesía de la casa" } },
  "JAE-YONG": { es: { hyper: "Ídolo de masas" } },
  VINCE: { es: { hyper: "Plaga de Insectos" } },
  "R-T": { attack: "Tap Target / Eat Static (split)", super: "Hide And Seek / Radar Waves (split)", es: { attack: "Rifle de Marcas / Energía Estática (dividido)", super: "El escondite inglés / Ondas de Radar (dividido)" } },
  KIT: { attack: "Claws / Yarn Balls (attached)", es: { attack: "Garras / Ovillos de lana (montado)" } },
  MOE: { attack: "Shovel Slinger / Giga Drill Break (driller)", super: "Moe's Machine / Bail Out (driller)", es: { attack: "Lanzarocas / Gigaperforadora (Dora)", super: "Dora la excavadora / Extracción (Dora)" } },
  "BUZZ LIGHTYEAR": { attack: "Set to Stun / Saber Slash / Galactic Blast", super: "Laser Frenzy / To the Rescue! / Flying with Style", es: { attack: "Rayo Abrasivo / Corte Estelar / Tiro Galáctico", super: "Tormenta Láser / ¡Al Rescate! / Volar con Estilo" } }
};
const withForms = (w, n) => { const f = FORMS[String(n || "").toUpperCase()]; if (!w || !f) return w; return { ...w, attack: f.attack || w.attack, super: f.super || w.super, es: { ...(w.es || {}), attack: f.es.attack || w.es?.attack, super: f.es.super || w.es?.super, hyper: f.es.hyper || w.es?.hyper } }; };
const infoOf = id => (D.info || []).find(x => String(x.id) === String(id));
const modeMeta = m => D.modes?.[String(m || "").toLowerCase()] || null;
const MODE_ALIAS = { tagteam: 48000024, airhockey: 48000045, deathmatch5v5: 48000031 };
const modeIcon = (m, size = 24) => { const x = modeMeta(m), id = x?.id || MODE_ALIAS[String(m || "").toLowerCase()]; return id ? img(`game-modes/regular/${id}.png`, size, "mi") : ""; };
const mapImg = (id, cls = "mapimg") => id && imgs() ? `<img class="${cls}" src="${CDN}/maps/regular/${id}.png" loading="lazy" decoding="async" alt="" onerror="this.remove()">` : "";
const brLink = (b, inner) => { const id = b?.id ?? brId(b); return id != null ? `<a class="blink" href="#brawler-${esc(id)}">${inner}</a>` : inner; };

// ───────── gráficas de línea genéricas ─────────
const CHARTS = {};
function lineChart(key, labels, values, color = "#ffc21a") {
  CHARTS[key] = { labels, values, color };
  return `<div class="fig" data-chart="${key}"><svg></svg></div>`;
}
function drawCharts() {
  for (const f of document.querySelectorAll(".fig[data-chart]")) {
    const c = CHARTS[f.dataset.chart], s = f.querySelector("svg"); if (!c || !s) continue;
    const W = s.clientWidth, H = s.clientHeight, pad = { l: 56, r: 14, t: 14, b: 28 }, v = c.values;
    if (!W || !H) continue;
    if (v.length < 2) { s.innerHTML = `<text x="${W / 2}" y="${H / 2}" text-anchor="middle" fill="currentColor" opacity=".6">${esc(t("comeBack"))}</text>`; continue; }
    const min = Math.min(...v), max = Math.max(...v), span = Math.max(1, max - min);
    const x = i => pad.l + i * (W - pad.l - pad.r) / (v.length - 1), y = n => pad.t + (1 - (n - min) / span) * (H - pad.t - pad.b);
    const path = v.map((n, i) => (i ? "L" : "M") + x(i).toFixed(1) + " " + y(n).toFixed(1)).join(" ");
    const ticks = [min, min + span / 2, max].map(n => `<text x="${pad.l - 8}" y="${y(n) + 4}" text-anchor="end" font-size="12" fill="currentColor" opacity=".6">${fmt(Math.round(n))}</text><line x1="${pad.l}" x2="${W - pad.r}" y1="${y(n)}" y2="${y(n)}" stroke="currentColor" opacity=".1"/>`).join("");
    const lbl = W > 420 ? [0, v.length - 1].map(i => `<text x="${x(i)}" y="${H - 8}" text-anchor="${i ? "end" : "start"}" font-size="12" fill="currentColor" opacity=".6">${esc(c.labels[i])}</text>`).join("") : "";
    s.innerHTML = `${ticks}${lbl}<path d="${path} L${x(v.length - 1)} ${H - pad.b} L${x(0)} ${H - pad.b}Z" fill="${c.color}" opacity=".22"/><path d="${path}" fill="none" stroke="${c.color}" stroke-width="3" stroke-linejoin="round"/><circle cx="${x(v.length - 1)}" cy="${y(v[v.length - 1])}" r="5" fill="#ff3d7f"/>`;
  }
}
const dayLbl = d => new Date(d + "T12:00").toLocaleDateString(loc(), { day: "numeric", month: "short" });

// ───────── tier list compartida (datos de los pros) ─────────
function autoTiers(sum) {
  const all = sum?.picks || [], games = all.reduce((a, x) => a + x.n, 0) || 1, mu = all.reduce((a, x) => a + x.w, 0) / games;
  const minN = Math.max(4, Math.round(games * 0.006));
  const scored = all.filter(x => x.n >= minN).map(x => ({ ...x, s: (x.w + 10 * mu) / (x.n + 10) })).sort((a, b) => b.s - a.s);
  const cut = [0.08, 0.28, 0.6].map(f => Math.max(1, Math.round(scored.length * f)));
  const out = {}; scored.forEach((x, i) => out[x.name] = i < cut[0] ? "S" : i < cut[1] ? "A" : i < cut[2] ? "B" : "C");
  return out;
}
// Tier del brawler según la comunidad (se recalcula solo con cada pasada del rastreo).
let TIERC = null;
const curatedTier = name => {
  const st = D.stats; if (!st?.brawlers?.length) return null;
  if (!TIERC || TIERC.k !== st.updatedAt + ptype()) {
    const base = st.brawlers, games = base.reduce((a, x) => a + x.n, 0) || 1, mu = base.reduce((a, x) => a + x.w, 0) / games, minN = Math.max(30, Math.round(games * 0.002));
    const sc = base.filter(x => x.n >= minN).map(x => ({ name: String(x.name).toUpperCase(), s: (x.w + 10 * mu) / (x.n + 10) })).sort((a, b) => b.s - a.s);
    const cut = [0.08, 0.28, 0.6].map(f => Math.max(1, Math.round(sc.length * f))), map = {};
    sc.forEach((x, i) => { map[x.name] = i < cut[0] ? "S" : i < cut[1] ? "A" : i < cut[2] ? "B" : "C"; });
    TIERC = { k: st.updatedAt + ptype(), map };
  }
  return TIERC.map[String(name).toUpperCase()] || null;
};

// ───────── ¿qué juego ahora? ─────────
function suggestions(limit = 3) {
  const sum = D.proSum, now = Date.now();
  const act = rotation.filter(r => parseBT(r.start).getTime() <= now && parseBT(r.end).getTime() > now);
  if (!act.length || !P) return [];
  const cand = [];
  for (const e of act) {
    const proList = (sum?.byMap?.[e.ev.map]?.top || []).concat(sum?.byMode?.[e.ev.mode] || []);
    for (const b of brawlers()) {
      const mine = battles.filter(x => x.br?.id === b.id), mineM = mine.filter(x => modeOf(x) === e.ev.mode);
      const wM = mineM.filter(isWin).length, wA = mine.filter(isWin).length;
      const my = mineM.length >= 2 ? (wM + 2.5) / (mineM.length + 5) : ((wA + 2.5) / (mine.length + 5)) * 0.7 + 0.15;
      const px = proList.find(x => String(x.name).toUpperCase() === String(b.name).toUpperCase());
      const pro = px ? ((px.w + 2) / (px.n + 4)) * Math.min(1, px.n / 6) + 0.1 : 0.35;
      const rem = target(b) - b.trophies, inQ = my_queue_has(b.id);
      const goalS = rem <= 30 ? 1 : rem <= 80 ? 0.75 : rem <= 150 ? 0.45 : 0.15;
      const pow = b.power >= 11 ? 1 : b.power >= 9 ? 0.8 : b.power >= 7 ? 0.5 : 0.2;
      const score = 0.46 * my + 0.16 * pro + 0.22 * (goalS + (inQ ? 0.3 : 0)) + 0.12 * pow + ((b.streak || 0) >= 3 ? 0.04 : 0);
      const why = [];
      if (mineM.length >= 3) why.push(t("whyMode", { p: Math.round(wM / mineM.length * 100), m: modeName(e.ev.mode) }));
      if (px && px.n >= 3) why.push(t("whyPro", { p: Math.round(px.w / px.n * 100) }));
      if (rem <= 150) why.push(t("whyGoal", { n: rem, m: goalOf(b) ? fmt(target(b)) : msName(target(b)) }));
      if (inQ) why.push(t("whyQueue"));
      if ((b.streak || 0) >= 3) why.push(t("whyStreak", { n: b.streak }));
      if (!why.length && b.power >= 9) why.push(t("whyPower", { n: b.power }));
      cand.push({ e, b, score, why });
    }
  }
  cand.sort((a, b) => b.score - a.score);
  const out = [], usedB = new Set(), usedE = new Map();
  for (const c of cand) {
    const mk = c.e.ev.mode;
    if (usedB.has(c.b.id) || (usedE.get(mk) || 0) >= 1) continue;
    out.push(c); usedB.add(c.b.id); usedE.set(mk, (usedE.get(mk) || 0) + 1);
    if (out.length >= limit) break;
  }
  return out;
}
const my_queue_has = id => (my?.queue || []).includes(String(id));
function playCard() {
  if (!("proSum" in D)) need("proSum", "data/pros/summary.json", null);
  const s = suggestions(3);
  if (!s.length) return "";
  return `<div class="box play"><div class="row"><h3 style="margin:0">${t("whatNow")}</h3><span class="muted small">${t("whatNowSub")}</span></div>
    <div class="playg">${s.map((c, i) => `<div class="pcard2">
      <a class="pmap" href="#map-${esc(c.e.ev.id)}" title="${esc(t("openMap"))}">${mapImg(c.e.ev.id)}<span class="pmode">${modeIcon(c.e.ev.mode, 22)}${esc(modeName(c.e.ev.mode))}</span></a>
      <div class="pbody"><a href="#brawler-${c.b.id}" title="${esc(t("openBrawler"))}">${brImg(c.b, 52)}</a><div><a class="pn" href="#brawler-${c.b.id}"><b>${i + 1}. ${esc(c.b.nice)}</b></a><a class="small blink" href="#map-${esc(c.e.ev.id)}">${esc(mapNm(c.e.ev.map || ""))}</a></div></div>
      <ul class="why">${c.why.slice(0, 3).map(w => `<li>${esc(w)}</li>`).join("")}</ul></div>`).join("")}</div></div>`;
}

const inkOn = hex => { const m = /^#?([0-9a-f]{6})$/i.exec(String(hex || "")); if (!m) return "#141b3a"; const n = parseInt(m[1], 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255; return (0.299 * r + 0.587 * g + 0.114 * b) > 150 ? "#141b3a" : "#ffffff"; };
// ───────── vista: ficha de brawler ─────────
let selBr = null;
const STAT_ES = { "Health": "Vida", "Damage": "Daño", "Damage per shell": "Daño por perdigón", "Damage per bullet": "Daño por bala", "Damage per explosion": "Daño por explosión", "Damage per rocket": "Daño por cohete", "Damage per second": "Daño por segundo", "Damage per projectile": "Daño por proyectil", "Damage per hit": "Daño por golpe", "Damage per tick": "Daño por tic", "Damage on hit": "Daño al impactar", "Heal": "Curación", "Healing": "Curación", "Heal per second": "Curación por segundo", "Shield": "Escudo", "Pet Health": "Vida de la mascota", "Turret Health": "Vida de la torreta", "Base Health": "Vida de la base", "Lawrie Health": "Vida de Lawrie", "Fire damage": "Daño de fuego", "Area damage": "Daño en área", "Explosion damage": "Daño de la explosión", "Contact damage": "Daño por contacto", "Damage per wave": "Daño por onda", "Damage per pellet": "Daño por perdigón", "Damage per spike": "Daño por púa", "Damage per tile": "Daño por casilla", "Damage per bounce": "Daño por rebote", "Damage per slash": "Daño por tajo", "Damage per punch": "Daño por puñetazo", "Damage per orb": "Daño por orbe", "Damage per arrow": "Daño por flecha", "Damage per bomb": "Daño por bomba", "Damage per missile": "Daño por misil", "Damage per laser": "Daño por láser", "Damage per kunai": "Daño por kunai", "Damage per card": "Daño por carta", "Damage per bubble": "Daño por burbuja", "Damage per ball": "Daño por bola", "Damage per blade": "Daño por hoja", "Damage per swing": "Daño por golpe", "Damage per frog": "Daño por rana", "Damage (max)": "Daño (máx.)", "Damage (min)": "Daño (mín.)" };
Object.assign(STAT_ES, {"1st Explosion": "1.ª explosión", "1st Fire per second": "1.er fuego por segundo", "Base Health": "Vida base", "Bear Health": "Vida del oso", "Big Egg Health": "Vida del huevo grande", "Bomb Damage": "Daño de la bomba", "Bonus Heal": "Curación extra", "Candy Popper damage": "Daño de Caramelo Explosivo", "Center Damage": "Daño en el centro", "Clone Health": "Vida del clon", "Clyde Health": "Vida de Clyde", "Cocoon Health": "Vida del capullo", "Counterattack damage": "Daño del contraataque", "Damage": "Daño", "Damage (Clyde)": "Daño (Clyde)", "Damage / Heal": "Daño / curación", "Damage / Heal per second": "Daño / curación por segundo", "Damage Bonus": "Daño extra", "Damage Increase": "Aumento de daño", "Damage and Healing": "Daño y curación", "Damage at Stage 1": "Daño en la fase 1", "Damage at min. range": "Daño a alcance mínimo", "Damage on hit": "Daño al impactar", "Damage on landing": "Daño al aterrizar", "Damage per ant": "Daño por hormiga", "Damage per arrow": "Daño por flecha", "Damage per balloon": "Daño por globo", "Damage per banknote at min. range": "Daño por billete a alcance mínimo", "Damage per beam": "Daño por rayo", "Damage per bell": "Daño por cascabel", "Damage per blade at min. range": "Daño por cuchilla a alcance mínimo", "Damage per blob": "Daño por pegote", "Damage per bolt": "Daño por proyectil", "Damage per bullet": "Daño por bala", "Damage per card": "Daño por carta", "Damage per coin": "Daño por moneda", "Damage per dagger": "Daño por daga", "Damage per drone": "Daño por dron", "Damage per dynamite": "Daño por dinamita", "Damage per explosion": "Daño por explosión", "Damage per firework": "Daño por petardo", "Damage per flame": "Daño por llama", "Damage per grenade": "Daño por granada", "Damage per jewel": "Daño por joya", "Damage per laser": "Daño por láser", "Damage per mine": "Daño por mina", "Damage per mushroom": "Daño por seta", "Damage per orb": "Daño por orbe", "Damage per paint blob": "Daño por mancha de pintura", "Damage per projectile": "Daño por proyectil", "Damage per punch": "Daño por puñetazo", "Damage per punch with Knuckle Busters": "Daño por puñetazo con los nudilleros", "Damage per rocket": "Daño por cohete", "Damage per second": "Daño por segundo", "Damage per shell": "Daño por perdigón", "Damage per slice": "Daño por corte", "Damage per snow cone": "Daño por granizado", "Damage per snowball": "Daño por bola de nieve", "Damage per sound wave": "Daño por onda sonora", "Damage per spike": "Daño por púa", "Damage per stone": "Daño por piedra", "Damage per swing": "Daño por golpe", "Damage per tick": "Daño por impulso", "Damage per torpedo": "Daño por torpedo", "Damage while throwing Knuckle Busters": "Daño al lanzar los nudilleros", "Damage while throwing maces": "Daño al lanzar las mazas", "Dash Damage": "Daño de la embestida", "Dmg in work mode": "Daño en modo trabajo", "Dmg/Heal": "Daño / curación", "Frog Damage": "Daño de la rana", "Hatchling Health": "Vida de la cría", "Head Health": "Vida de la cabeza", "Heal": "Curación", "Heal per hit": "Curación por golpe", "Heal per projectile": "Curación por proyectil", "Heal per second": "Curación por segundo", "Healing": "Curación", "Healing (Edge)": "Curación (borde)", "Health": "Vida", "Health Increase": "Aumento de vida", "Health per rat": "Vida por rata", "Initial damage": "Daño inicial", "Jar Damage": "Daño del tarro", "Kick Damage": "Daño de la patada", "Landing Damage": "Daño al aterrizar", "Laser Frenzy damage per laser": "Daño de Tormenta Láser por láser", "Lawrie Health": "Vida de Lawrie", "Main Damage": "Daño principal", "Max Bonus Damage": "Daño extra máximo", "Max. damage at Stage 1/2": "Daño máximo en la fase 1/2", "Maximum Damage Reduction": "Reducción máxima de daño", "Mecha Health": "Vida del meca", "Melee Damage": "Daño cuerpo a cuerpo", "Min. Damage": "Daño mínimo", "Min. bonus dmg": "Daño extra mínimo", "Min. damage": "Daño mínimo", "Minimum damage": "Daño mínimo", "Minimum damage per cookie": "Daño mínimo por galleta", "Nita heal per Bear hit": "Curación de Nita por golpe del oso", "Outer Edge Damage per second": "Daño en el borde por segundo", "Returning damage": "Daño a la vuelta", "Sandal Damage": "Daño de la sandalia", "Shield Health": "Vida del escudo", "Small Egg": "Huevo pequeño", "Snake Health": "Vida de la serpiente", "Stage 1 damage": "Daño en la fase 1", "Total damage": "Daño total", "Underground/Destination damage": "Daño bajo tierra / en el destino", "post damage": "Daño posterior"});
const statLbl = l => { if (!l) return ""; if (L() !== "es") return l; return STAT_ES[l] || ES()?.tx?.[l] || l.replace(/^Damage per /, "Daño por ").replace(/^Damage/, "Daño").replace(/Health$/, "vida").replace(/^Heal/, "Curación"); };
const statVal = v => { if (!v) return ""; let x = String(v); if (L() === "es") x = x.replace(/seconds?/g, "s").replace(/\(Very Long\)/g, "(muy largo)").replace(/\(Long\)/g, "(largo)").replace(/\(Normal\)/g, "(normal)").replace(/\(Short\)/g, "(corto)").replace(/\(Very Short\)/g, "(muy corto)").replace(/\(Very Fast\)/g, "(muy rápido)").replace(/\(Fast\)/g, "(rápido)").replace(/\(Slow\)/g, "(lento)").replace(/\(Very Slow\)/g, "(muy lento)").replace(/\(with ([^)]+)\)/g, (m, a) => "(con " + trA(a) + ")").replace(/ · /g, " · "); return esc(x); };
const lv11 = v => { const n = parseFloat(String(v || "").replace(/[^0-9.]/g, "")); return isFinite(n) && n > 0 ? fmt(Math.round(n * 2)) : null; };
function wikiBox(w, name, power) {
  if (!w) return "";
  const S = w.stats || {};
  const num = v => { const m = String(v || "").replace(/,/g, "").match(/[0-9]+(\.[0-9]+)?/); return m ? parseFloat(m[0]) : null; };
  const lv = power && power >= 1 && power <= 11 ? power : 11;
  const at = (base, l) => Math.round(base * (1 + 0.1 * (l - 1)));
  const parts = v => String(v || "").split(" · ").map(x => x.trim()).filter(Boolean);
  const bullets = v => { const n = num(parts(v)[0]); return n && n > 1 ? n : null; };
  const big = (ico, cls, title, sub, base, nB) => base == null ? "" : `<div class="sbig ${cls}${String(title).length > 42 ? " wide" : ""}">
      <div class="sbig-h"><span class="sico">${ico}</span><div><b>${esc(title)}</b>${sub ? `<small>${esc(sub)}</small>` : ""}</div></div>
      <div class="sbig-v"><b data-base="${base}">${fmt(at(base, lv))}</b>${nB ? `<span class="sx">× ${nB}</span>` : ""}</div>
      <div class="sbar"><i data-basew="${base}" style="width:${Math.round(at(base, lv) / at(base, 11) * 100)}%"></i></div>
      <small class="muted">${t("lvl1")}: ${fmt(base)} · ${t("lvl11")}: ${fmt(at(base, 11))}</small></div>`;
  const hp = num(S.Health), atk = num(S.Attack), sup = num(S.Super);
  const supIsHp = /health/i.test(S.SuperLabel || "");
  const mini = (ico, lbl, v) => { if (!v) return ""; const [main, ...rest] = parts(v); return `<div class="smini"><span class="sico s">${ico}</span><div><small>${esc(lbl)}</small><b>${statVal(main)}</b>${rest.map(r => `<span class="sr">${statVal(r)}</span>`).join("")}</div></div>`; };
  return `<div class="box statbox" style="margin-top:20px" data-statbox>
    <div class="row"><h3 style="margin:0">${t("statsTitle")}</h3>
      <div class="lvlpick" role="group" aria-label="${t("power")}"><span class="muted small">${t("power")}</span>${Array.from({ length: 11 }, (_, k) => `<button class="lv" data-lvl="${k + 1}" aria-pressed="${k + 1 === lv}">${k + 1}</button>`).join("")}</div></div>
    <div class="sbigs">
      ${big(ui("heart", 36), "hp", statLbl(S.HealthLabel || "Health"), "", hp)}
      ${big(ui("sword", 36), "atk", `${t("mainAttack")}${w.attack ? " · " + esN(w, "attack") : ""}`, statLbl(S.AttackLabel || "Damage"), atk, bullets(S.AttackBullets))}
      ${big(ui("star", 36), supIsHp ? "hp2" : "sup", `${t("superL")}${w.super ? " · " + esN(w, "super") : ""}`, statLbl(S.SuperLabel || "Damage"), sup, bullets(S.SuperBullets))}
    </div>
    <div class="sminis">
      ${mini(ui("target", 28), t("rangeL"), S.AttackRange)}${mini(ui("target", 28), t("superRangeL"), S.SuperRange)}${mini(ui("clock", 28), t("reloadL"), S.Reload)}${mini(ui("speed", 28), t("speedL"), S.MovementSpeed)}
      ${mini(ui("supercharge", 28), t("superChargeL"), S.AttackSuperCharge)}${mini(ui("hyper", 28), t("hyperMultL"), S.HyperchargeMultiplier)}
      ${S.Gadget1Name ? mini(ui("wrench", 28), `${t("cooldownL")}: ${trA(S.Gadget1Name)}`, S.Gadget1Cooldown) : ""}${S.Gadget2Name ? mini(ui("wrench", 28), `${t("cooldownL")}: ${trA(S.Gadget2Name)}`, S.Gadget2Cooldown) : ""}
    </div>
    <p class="muted small" style="margin:12px 0 0">${t("statsNote2")} <a href="https://brawlstars.fandom.com/wiki/${encodeURIComponent(w.page || name)}" target="_blank" rel="noopener">Brawl Stars Wiki ↗</a> (CC BY-SA).</p></div>`;
}
// Equipamiento: los 6 que puede llevar cualquier brawler (desde nivel de poder 8), con su efecto y si lo tienes.
const GEARS_ALL = [
  ["SPEED", 62000000, "Te mueves un 15 % más rápido dentro de los arbustos.", "Move 15% faster inside bushes."],
  ["HEALTH", 62000001, "Te curas un 50 % más rápido cuando no recibes daño.", "Heal 50% faster when out of combat."],
  ["DAMAGE", 62000002, "Haces un 15 % más de daño cuando tienes menos de la mitad de vida.", "Deal 15% more damage below half health."],
  ["VISION", 62000003, "Los enemigos a los que dañas se ven 2 segundos aunque estén en un arbusto.", "Enemies you damage are revealed for 2 seconds, even in bushes."],
  ["SHIELD", 62000004, "Escudo extra de 900 que se recarga cuando estás con la vida llena.", "Extra 900 shield that recharges while at full health."],
  ["GADGET COOLDOWN", 62000005, "El gadget tarda un 15 % menos en volver a estar listo.", "Gadget cooldown 15% shorter."]
];
function gearsBox(b) {
  const es = L() === "es", own = new Set((b?.gears || []).map(g => String(g).toUpperCase().replace(/_/g, " ")));
  const extra = (b?.gears || []).filter(g => !GEARS_ALL.some(x => x[0] === String(g).toUpperCase().replace(/_/g, " ")));
  return `<h3 style="margin-top:16px">${t("cGears")}</h3>
  <p class="muted small" style="margin:0 0 8px">${es ? "Se compran con 1000 monedas. Primer hueco desde el nivel de poder 8 y segundo desde el 10." : "Bought with 1000 coins. First slot from power level 8, second from 10."}</p>
  <ul class="abil">${GEARS_ALL.map(([k, id, tEs, tEn]) => { const o = own.has(k); return `<li class="${o ? "own" : ""}">${img(`gears/regular/${id}.png`, 44, "ab")}<div><b>${esc(gearName(k))} ${b ? `<span class="ck ${o ? "" : "no"}">${o ? "✓ " + t("owned") : t("notOwned")}</span>` : ""}</b><p>${es ? tEs : tEn}</p></div></li>`; }).join("")}
  ${extra.map(g => `<li class="own"><span class="abph"></span><div><b>${esc(gearName(g))} <span class="ck">✓ ${t("owned")}</span></b></div></li>`).join("")}</ul>`;
}
// Aspectos del brawler (Brawl Stars Wiki). El juego no dice qué aspectos tienes: solo se marca el que llevas puesto.
const costEs = c => L() !== "es" ? c : String(c)
  .replace(/(\d[\d,]*) Gems/g, "$1 gemas").replace(/(\d[\d,]*) Bling/gi, "$1 bling").replace(/(\d[\d,]*) Coins/g, "$1 monedas")
  .replace(/Free after reaching (\d+) Trophies/g, "Gratis al llegar a $1 copas").replace(/Free after unlocking ([^,]+)/g, "Gratis al desbloquear a $1")
  .replace(/Brawl Pass Plus/g, "Brawl Pass Plus").replace(/Brawl Pass Exclusive/g, "Exclusivo del Brawl Pass").replace(/Free from/g, "Gratis en").replace(/Free for/g, "Gratis por")
  .replace(/\bFree\b/g, "Gratis").replace(/\bor\b/g, "o").replace(/\band\b/g, "y").replace(/Starr Drops/g, "Starr Drops");
function skinsBox(name, b) {
  const S = got("skins", "data/skins.json", null); if (!S) return "";
  const list = S.b?.[String(name || "").toUpperCase()]; if (!list?.length) return "";
  const es = L() === "es", on = String(b?.skin || "").toLowerCase();
  const rar = r => r ? (es ? ({ "Rare": "Especial", "Super Rare": "Superespecial", "Epic": "Épico", "Mythic": "Mítico", "Legendary": "Legendario", "Hypercharge": "Hipercarga", "Ultra Legendary": "Ultralegendario" }[r] || r) : r) : "";
  const tag = f => f === "E" ? `<span class="ck no">${es ? "Limitado" : "Limited"}</span>` : f === "S" ? `<span class="ck no">${es ? "De temporada" : "Seasonal"}</span>` : "";
  return `<div class="box skins" style="margin-top:20px"><h3>${es ? "Aspectos" : "Skins"} <span class="muted small">(${list.length})</span></h3>
    <p class="muted small" style="margin-top:-4px">${es ? "El juego no dice qué aspectos tienes, así que aquí salen todos con cómo se consiguen; el que llevas puesto aparece marcado." : "The game doesn't say which skins you own, so all of them are listed with how to get them; the one you're wearing is marked."}</p>
    <ul class="skl">${list.map(([n, c, r, f, pass]) => { const mine = on && (on === n.toLowerCase() || on.includes(n.toLowerCase())); return `<li class="${mine ? "own" : ""}"><div><b>${esc(n)}</b> ${r ? `<span class="rar">${esc(rar(r))}</span>` : ""} ${mine ? `<span class="ck">✓ ${es ? "Puesto" : "Equipped"}</span>` : ""}${tag(f)}${pass ? ` <span class="ck no">Brawl Pass</span>` : ""}</div><small>${esc(costEs(c)) || "—"}</small></li>`; }).join("")}</ul>
    <p class="muted small" style="margin:10px 0 0">${es ? "Datos de la" : "Data from the"} <a href="https://brawlstars.fandom.com/wiki/${encodeURIComponent(pretty(name))}" target="_blank" rel="noopener">Brawl Stars Wiki ↗</a> (CC BY-SA)${es ? ". Los nombres de los aspectos y parte de «cómo se consigue» salen en inglés porque solo la wiki inglesa tiene la lista completa y al día; traducimos lo que se puede (precios, gratis, Brawl Pass…). <a href=\"#guia-app\">Más info</a>" : "."}</p></div>`;
}
// Consejos de la comunidad (sección «Consejos»/«Tips» de la Brawl Stars Wiki)
function tipsBox(w, name) {
  if (!w) return "";
  const es = L() === "es", esT = w.es?.tips || [], enT = w.tips || [];
  // Si la wiki española aún no tiene consejos, se usan traducciones propias (tips-es.json) de los originales en inglés
  const TR = es && !esT.length ? (got("tipsEs", "tips-es.json", {})?.[String(name || "").toUpperCase()] || []) : [];
  const trd = enT.map(x => (TR.find(([pre]) => x.startsWith(pre)) || [])[1] || null), allTr = TR.length && trd.every(Boolean);
  const list = es && esT.length ? esT : es && TR.length ? enT.map((x, i) => trd[i] || x) : enT;
  if (!list.length) return "";
  const all = window.tipsAll, shown = all ? list : list.slice(0, 3);
  return `<div class="box wtips" style="margin-top:20px"><h3>${es ? "Consejos de la comunidad" : "Community tips"}</h3>
    ${es && !esT.length && !allTr ? `<p class="muted small" style="margin-top:-4px">${TR.length ? "La wiki en español aún no tiene consejos de este brawler: los hemos traducido de la versión en inglés (los que salen en inglés son nuevos y aún no están traducidos)." : "La wiki en español aún no tiene consejos de este brawler: estos son los de la versión en inglés."}</p>` : es && allTr ? `<p class="muted small" style="margin-top:-4px">Traducidos de la versión en inglés de la wiki, que aún no los tiene en español. Los nombres de gadgets y habilidades estelares se dejan como en la wiki.</p>` : ""}
    <ul>${shown.map(x => `<li>${esc(x)}</li>`).join("")}</ul>
    ${list.length > 3 ? `<button class="chip" data-tipsall>${all ? (es ? "Ver menos" : "Show less") : (es ? `Ver los ${list.length}` : `Show all ${list.length}`)}</button>` : ""}
    <p class="muted small" style="margin:10px 0 0">${es ? "Escritos por la comunidad en la" : "Written by the community on the"} <a href="https://brawlstars.fandom.com/${es && esT.length ? "es/" : ""}wiki/${encodeURIComponent(w.page || pretty(name))}" target="_blank" rel="noopener">Brawl Stars Wiki ↗</a> (CC BY-SA).</p></div>`;
}
// Duelos a igual nivel: cuántos ataques completos necesita cada uno para derrotar al otro (datos de la wiki).
// Vida y daño suben un 10 % por nivel en todos los brawlers, así que a igual nivel el resultado no depende del nivel.
function combatBox(w, name, WK) {
  if (!w?.stats) return "";
  const es = L() === "es", all = WK?.b || {}, NAME = String(name || "").toUpperCase();
  const num = v => { const m = String(v || "").replace(/,/g, "").match(/[0-9]+(\.[0-9]+)?/); return m ? parseFloat(m[0]) : null; };
  const first = v => String(v || "").split(" · ")[0];
  const shot = S => { const a = num(first(S.Attack)); if (!a || /per second|por segundo/i.test(S.AttackLabel || "")) return null; return a * (num(first(S.AttackBullets)) || 1); };
  const me = w.stats, myD = shot(me), myH = num(first(me.Health));
  if (!myD || !myH) return "";
  const rows = Object.entries(all).filter(([n]) => n !== NAME && brId(n) != null).map(([n, x]) => {
    const S = x.stats || {}, h = num(first(S.Health)), d = shot(S);
    return h && d ? { n, k: Math.ceil(h / myD), d: Math.ceil(myH / d) } : null;
  }).filter(Boolean);
  if (rows.length < 10) return "";
  const pct = num(first(me.AttackSuperCharge)), nb = num(first(me.AttackBullets)) || 1;
  const toSuper = pct ? Math.ceil(100 / (pct * nb)) : null;
  const rel = num(first(me.Reload));
  const chip = r => `<a class="duel" href="#brawler-${brId(r.n)}" title="${esc(pretty(r.n))}: ${r.k} vs ${r.d}">${brImg(r.n, 30)}<small>${r.k}·${r.d}</small></a>`;
  const grp = (cls, title, sub, list) => list.length ? `<div class="dgrp ${cls}"><h4>${title} <span class="muted small">(${list.length})</span><span class="muted small dsub">${sub}</span></h4><div class="duels">${(window.duelAll ? list : list.slice(0, 6)).map(chip).join("")}</div></div>` : "";
  const sortBy = (a, b) => (a.k - a.d) - (b.k - b.d) || a.k - b.k;
  const win = rows.filter(r => r.k < r.d).sort(sortBy), tie = rows.filter(r => r.k === r.d).sort((a, b) => a.k - b.k), lose = rows.filter(r => r.k > r.d).sort((a, b) => sortBy(b, a));
  const one = rows.filter(r => r.k <= 2).length, oneMe = rows.filter(r => r.d <= 2).length;
  const fact = (big, txt) => `<div class="dfact"><b>${big}</b><small>${txt}</small></div>`;
  const tot = win.length + tie.length + lose.length || 1, seg = (n, cls) => n ? `<i class="${cls}" style="flex:${n}"><span>${n}</span></i>` : "";
  return `<div class="box combat" style="margin-top:20px">
    <div class="row"><h3 style="margin:0">${es ? "Duelos a igual nivel" : "Duels at equal level"}</h3></div>
    <p class="muted small" style="margin:4px 0 10px">${es ? "Ataques completos que necesita cada uno para derrotar al otro (sin súper, gadgets, estelares ni equipamiento). Vale para cualquier nivel si ambos lo tenéis igual." : "Full attacks each needs to defeat the other (no super, gadgets, star powers or gears). Holds at any level when both are equal."}</p>
    <div class="pchips dchips"><span class="pchip"><b>${fmt(myD)}</b> ${es ? "daño por ataque" : "damage per attack"}</span>${toSuper ? `<span class="pchip"><b>${toSuper}</b> ${es ? "aciertos → súper" : "hits → super"}</span>` : ""}${rel ? `<span class="pchip"><b>${fmt(Math.round(myD / rel))}</b> ${es ? "daño/s seguido" : "sustained dmg/s"}</span>` : ""}<span class="pchip"><b>${one}</b> ${es ? "caen en 1–2 ataques" : "fall in 1–2 attacks"}</span><span class="pchip"><b>${oneMe}</b> ${es ? "te tumban en 1–2" : "drop you in 1–2"}</span></div>
    <div class="dsplit" role="img" aria-label="${win.length} / ${tie.length} / ${lose.length}">${seg(win.length, "w")}${seg(tie.length, "t")}${seg(lose.length, "l")}</div>
    <div class="dleg muted small"><span><i class="w"></i>${es ? "Ganas" : "Win"}</span><span><i class="t"></i>${es ? "Igualados" : "Even"}</span><span><i class="l"></i>${es ? "Pierdes" : "Lose"}</span><span>${es ? "· en cada uno: tus ataques·los suyos" : "· each: yours·theirs"}</span></div>
    ${grp("win", es ? "Ganas el intercambio" : "You win the trade", es ? "Lo derrotas con menos ataques." : "You need fewer attacks.", win)}
    ${grp("tie", es ? "Igualados" : "Even", es ? "Decide quién acierta primero." : "Whoever hits first wins.", tie)}
    ${grp("lose", es ? "Pierdes el intercambio" : "You lose the trade", es ? "Evita el cara a cara o usa el súper." : "Avoid straight duels or use your super.", lose)}
    ${[win, tie, lose].some(l => l.length > 6) ? `<button class="chip" data-duelall style="margin-top:12px">${window.duelAll ? (es ? "Ver menos" : "Show less") : (es ? `Ver los ${rows.length} brawlers` : `Show all ${rows.length} brawlers`)}</button>` : ""}
  </div>`;
}
function topWithBrawler(id, name) {
  const rk = got("rkB", "data/rankings/brawlers.json", { b: {} }), sum = D.proSum;
  const loc = (settings.rkScope || "global") === "local" && rk?.c, cc = rk?.cc || meta?.country || "ES";
  const world = (loc ? rk?.c?.[id] : rk?.b?.[id]) || [], pros = sum?.byBrawler?.[String(name).toUpperCase()] || [];
  if (rk === undefined) return "";
  return `<div class="cols" style="margin-top:20px">
    <div class="box"><div class="row"><h3 style="margin:0">${loc ? (L() === "es" ? `Mejores de ${esc(cc)} con él` : `Top in ${esc(cc)} with it`) : t("topWorldBr")}</h3>${rk?.c ? `<div class="seg"><button class="chip" data-scope="global" aria-pressed="${!loc}">${t("global")}</button><button class="chip" data-scope="local" aria-pressed="${!!loc}">${esc(t("country", { c: cc }))}</button></div>` : ""}</div>${world.length ? `<table class="tbl"><tbody>${world.slice(0, 10).map(p => `<tr><td>${p.rank}</td><td><span class="cell-i">${pIcon(p.icon, 28)}<span><a class="blink" href="#pro-${esc(p.tag.replace("#", ""))}"><b>${esc(clean(p.name))}</b></a><br><small class="muted">${p.club ? clubOfLink({ tag: p.tag, club: p.club }, esc(clean(p.club))) : ""}</small></span></span></td><td class="n"><b>${fmt(p.trophies)}</b></td></tr>`).join("")}</tbody></table>` : `<p class="muted">${t("rkSoon")}</p>`}</div>
    <div class="box"><h3>${t("topProsBr")}</h3>${pros.length ? `<table class="tbl"><tbody>${pros.map(p => `<tr><td><a class="blink" href="#pro-${esc(p.tag.replace("#", ""))}"><b>${esc(clean(p.name))}</b></a></td><td class="n">${p.n} ${t("gamesN")}</td><td class="n"><b>${Math.round(p.w / p.n * 100)} %</b></td></tr>`).join("")}</tbody></table><p class="muted small">${t("topProsBrNote")}</p>` : `<p class="muted">${t("topProsNone")}</p>`}</div>
  </div>`;
}
function vBrawler() {
  if (!("info" in D)) need("info", "data/brawlers-info.json", []);
  if (!("stats" in D)) need("stats", "data/stats.json", null);
  const WK = got("wiki", "data/wiki.json", { b: {} });
  if (!("proSum" in D)) need("proSum", "data/pros/summary.json", null);
  const b = brawlers().find(x => String(x.id) === String(selBr));
  const inf = infoOf(selBr), cat = (D.cat || []).find(x => String(x.id) === String(selBr));
  const name = b?.nice || pretty(inf?.name || cat?.name || "");
  if (!b && !inf && !cat) return `<a class="back" href="#brawlers">← ${t("tabs.brawlers")}</a><div class="empty">${D.info === undefined ? t("loading") : t("noBrawler")}</div>`;
  const has = (list, n) => (list || []).some(x => String(x).toUpperCase() === String(n).toUpperCase());
  const sum = D.proSum, px = (sum?.picks || []).find(x => String(x.name).toUpperCase() === String(inf?.name || b?.name).toUpperCase());
  const tier = curatedTier(inf?.name || b?.name) || (sum ? autoTiers(sum)[String(inf?.name || b?.name).toUpperCase()] : null);
  const maps = sum ? Object.entries(sum.byMap || {}).map(([m, v]) => ({ m, mode: v.mode, x: v.top.find(y => String(y.name).toUpperCase() === String(inf?.name || b?.name).toUpperCase()) })).filter(z => z.x && z.x.n >= 2).sort((a, c) => c.x.n - a.x.n).slice(0, 5) : [];
  const mine = b ? battles.filter(x => x.br?.id === b.id) : [];
  const byM = [...group(mine, modeOf)].map(([m, a]) => ({ m, a, wr: winPct(a) })).sort((x, y) => y.a.length - x.a.length);
  const days = Object.keys(hist.days || {}).sort().filter(d => hist.days[d].b?.[b?.id] != null);
  const wkB = withForms(WK?.b?.[String(inf?.name || b?.name || cat?.name || "").toUpperCase()], inf?.name || b?.name || cat?.name);
  const offi = n => L() === "es" ? wkB?.es?.abil?.[String(n).toLowerCase()] : null;
  const abil = (title, list, owned, folder, bk) => list?.length ? `<h3 style="margin-top:16px">${title}</h3><ul class="abil">${list.map(a => { const o = has(owned, a.name), of = offi(a.name), bf = of?.buff || (wkB?.abil?.[a.name.toLowerCase()]?.buff ? trX(wkB.abil[a.name.toLowerCase()].buff) : null), bo = b?.buffies?.[bk]; return `<li class="${o ? "own" : ""}">${a.id ? img(`${folder}/regular/${a.id}.png`, 44, "ab") : ui(folder === "gadgets" ? "wrench" : "starpow", 44)}<div><b>${esc(of?.name || trA(a.name))}${(of?.name || trA(a.name)) !== a.name ? ` <small class="muted">(${esc(a.name === a.name.toUpperCase() ? pretty(a.name) : a.name)})</small>` : ""} <span class="ck ${o ? "" : "no"}">${o ? "✓ " + t("owned") : t("notOwned")}</span></b>${of?.desc ? `<p>${esc(of.desc)}</p>` : a.desc ? `<p>${esc(trT(a.id, a.desc))}</p>` : ""}${bf ? `<p class="bufl"><span class="buft ${bk}">${t("withBuffie")}</span> ${esc(bf)}${b?.buffies ? ` <span class="ck ${bo ? "" : "no"}">${bo ? "✓" : t("notOwned")}</span>` : ""}</p>` : ""}</div></li>`; }).join("")}</ul>` : "";
  const ICO = { h: '<svg viewBox="0 0 24 24" class="abico"><rect x="1" y="1" width="22" height="22" rx="6" fill="#7a3cff"/><path d="M13.5 3.5 6.5 13h5l-1 7.5 7-9.5h-5z" fill="#ffc21a" stroke="#141b3a" stroke-width="1.2" stroke-linejoin="round"/></svg>', buf: k => `<svg viewBox="0 0 24 24" class="abico"><rect x="1" y="1" width="22" height="22" rx="6" fill="${k === "g" ? "#1fbf75" : k === "s" ? "#ffc21a" : "#7a3cff"}"/><path d="M12 4.5l2.2 4.6 5 .7-3.6 3.5.9 5-4.5-2.4-4.5 2.4.9-5-3.6-3.5 5-.7z" fill="#fff" stroke="#141b3a" stroke-width="1.2" stroke-linejoin="round"/></svg>` };
  const rarity = inf?.rarity;
  const wk = withForms(WK?.b?.[String(inf?.name || b?.name || cat?.name || "").toUpperCase()], inf?.name || b?.name || cat?.name);
  const ab = wk?.abil || {}, bufOf = n => ab[String(n || "").toLowerCase()]?.buff;
  const BN = inf?.name || b?.name || cat?.name || "", es2 = L() === "es";
  const BTABS = [["resumen", es2 ? "Resumen" : "Overview"], ["pros", "Pros"], ["kit", "Kit"], ["jugar", es2 ? "Cómo jugarlo" : "How to play"], ["aspectos", es2 ? "Aspectos" : "Skins"]];
  const btab = BTABS.some(x => x[0] === window.brTab) ? window.brTab : "resumen";
  const secKit = () => `<div class="cols">
    <div class="box"><h3>${t("abilities")}</h3>
      ${wk?.attack || wk?.super ? `<ul class="abil">${wk.attack ? `<li class="own"><span class="abph atk">${ui("sword", 40)}</span><div><b>${t("mainAttack")}: ${esc(esN(wk, "attack"))}${esN(wk, "attack") !== wk.attack ? ` <small class="muted">(${esc(wk.attack)})</small>` : ""}</b></div></li>` : ""}${wk.super ? `<li class="own"><span class="abph sup">${ui("star", 40)}</span><div><b>${t("superL")}: ${esc(esN(wk, "super"))}${esN(wk, "super") !== wk.super ? ` <small class="muted">(${esc(wk.super)})</small>` : ""}</b></div></li>` : ""}</ul>` : ""}
      ${abil(t("cGadgets"), inf?.g?.length ? inf.g : (cat?.gadgets || []).map((n, i) => ({ id: cat.gIds?.[i], name: n })), b?.gadgets, "gadgets", "g")}${abil(t("cStar"), inf?.sp?.length ? inf.sp : (cat?.starPowers || []).map((n, i) => ({ id: cat.spIds?.[i], name: n })), b?.starPowers, "star-powers", "s")}
      ${wk?.hyper ? `<h3 style="margin-top:16px">${t("cHyper")}</h3><ul class="abil"><li class="${b?.hyperCharges?.length ? "own" : ""}">${ui("hyper", 44)}<div><b>${esc(esN(wk, "hyper"))}${esN(wk, "hyper") !== wk.hyper ? ` <small class="muted">(${esc(wk.hyper)})</small>` : ""} ${b ? `<span class="ck ${b.hyperCharges?.length ? "" : "no"}">${b.hyperCharges?.length ? "✓ " + t("owned") : t("notOwned")}</span>` : ""}</b>${(L() === "es" && wk.es?.hyperDesc) || wk.hyperDesc ? `<p>${esc(L() === "es" && wk.es?.hyperDesc ? wk.es.hyperDesc : trX(wk.hyperDesc))}</p>` : ""}${(L() === "es" && wk.es?.hyperBuff) || wk.hyperBuff ? `<p class="bufl"><span class="buft h">${t("withBuffie")}</span> ${esc(L() === "es" && wk.es?.hyperBuff ? wk.es.hyperBuff : trX(wk.hyperBuff))}${b?.buffies ? ` <span class="ck ${b.buffies.h ? "" : "no"}">${b.buffies.h ? "✓" : t("notOwned")}</span>` : ""}</p>` : ""}</div></li></ul>` : ""}
      ${!wk?.hyper && b?.hyperCharges?.length ? `<h3 style="margin-top:16px">${t("cHyper")}</h3><ul class="abil">${b.hyperCharges.map(h => `<li class="own">${ICO.h}<div><b>${esc(pretty(h))} <span class="ck">✓ ${t("owned")}</span></b></div></li>`).join("")}</ul>` : ""}
      ${gearsBox(b)}
      ${b?.buffies && !Object.values(ab).some(x => x.buff) && !wk?.hyperBuff ? `<h3 style="margin-top:16px">${t("buffiesS")}</h3><ul class="abil">${[["g", "cBufG", "bufGd"], ["s", "cBufS", "bufSd"], ["h", "cBufH", "bufHd"]].map(([k, l, dsc]) => `<li class="${b.buffies[k] ? "own" : ""}">${ICO.buf(k)}<div><b>${t(l)} <span class="ck ${b.buffies[k] ? "" : "no"}">${b.buffies[k] ? "✓ " + t("owned") : t("notOwned")}</span></b><p>${t(dsc)}</p></div></li>`).join("")}</ul>` : ""}
      ${!inf && !cat?.gadgets?.length ? `<p class="muted small">${t("infoSoon")}</p>` : `<p class="muted small" style="margin-top:12px">${t("xNote")}</p>`}
      ${inf?.link ? `<p class="small" style="margin-top:14px"><a href="${esc(inf.link)}" target="_blank" rel="noopener">${t("moreInfo")} ↗</a></p>` : ""}
    </div>
  <div>${wikiBox(wk, inf?.name || name, b?.power)}</div></div>`;
  const secRes = () => `    <div class="box"><div class="row"><h3 style="margin:0">${t("proUse")}</h3>${ptypeSeg()}</div>
      ${px ? `<div class="league"><b class="big2">${Math.round(px.w / px.n * 100)} %</b><span>${t("proUseLine", { n: px.n })}</span></div>` : `<p class="muted">${t("proNone")}</p>`}
      ${(() => { const cb = (D.stats?.brawlers || []).find(x => String(x.name).toUpperCase() === String(inf?.name || b?.name || cat?.name).toUpperCase()); const tot = (D.stats?.brawlers || []).reduce((a, x) => a + x.n, 0) || 1; return cb && D.stats?.source === "crawl" ? `<div class="league" style="margin-top:8px"><b class="big2">${Math.round(cb.w / cb.n * 100)} %</b><span>${t("comUseLine", { n: fmt(cb.n), p: (cb.n / tot * 600).toFixed(1) })}</span></div>` : ""; })()}
      ${maps.length ? `<h3 style="margin-top:12px">${t("bestMaps")}</h3>` + maps.map(z => hbar(z.m, Math.round(z.x.w / z.x.n * 100), Math.round(z.x.w / z.x.n * 100) + " %", z.x.n, modeIcon(z.mode, 20))).join("") : ""}
      ${b ? `<h3 style="margin-top:16px">${t("yourGames")}</h3>${mine.length ? `<p class="muted small">${t("yourGamesLine", { n: mine.length, p: winPct(mine) })}</p>` + byM.map(z => hbar(modeName(z.m), z.wr, z.wr + " %", z.a.length, modeIcon(z.m, 20))).join("") : `<p class="muted">${t("noGamesBr")}</p>`}` : ""}
    </div>
${b ? `<div class="box" style="margin-top:20px"><h3>${t("brHistory")}</h3>${lineChart("br" + b.id, days.map(dayLbl), days.map(d => hist.days[d].b[b.id]))}</div>` : ""}`;
  const secPlay = () => `${countersBox(inf?.name || b?.name || cat?.name || "")}${combatBox(wk, inf?.name || name, WK)}${tipsBox(wk, inf?.name || name)}`;
  const secPros = () => `${topWithBrawler(selBr, inf?.name || b?.name || cat?.name)}`;
  const secSkins = () => `${skinsBox(inf?.name || b?.name || cat?.name, b)}`;
  const btabRaw = { resumen: secRes, kit: secKit, jugar: secPlay, pros: secPros, aspectos: secSkins }[btab](), btabBody = btabRaw.replace(/<[^>]+>/g, "").trim() ? btabRaw : `<div class="empty">${es2 ? "Todavía no hay datos de esta parte para este brawler." : "No data for this section yet."}</div>`;
  return `<a class="back" href="#brawlers">← ${t("tabs.brawlers")}</a>
  <div class="bhead">${brImg(b || inf || cat, 120)}<div>
    <h2>${esc(name)}</h2>
    <div class="chips">${inf?.cls ? `<span class="tag">${esc(trCls(inf.cls))}</span>` : ""}${rarity ? `<span class="tag" style="background:${esc(rarity.color || "")};color:${inkOn(rarity.color)}">${esc(trRar(rarity.name))}</span>` : ""}${tier ? `<span class="tl t${tier} small-t">${tier}</span>` : ""}${b && prest(b.trophies) ? `<span class="tag p">P${prest(b.trophies)}</span>` : ""}${b ? `<span class="tag">${t("power")} ${b.power}</span>` : `<span class="tag">${t("notUnlocked")}</span>`}</div>
    ${inf?.desc ? `<p class="bdesc">${esc(trT(inf.id, inf.desc))}${L() === "es" && !ES()?.t?.[String(inf.id)] ? ` <small class="muted">${t("descEn")}</small>` : ""}</p>` : ""}
  </div></div>
  ${b ? `<div class="stats">
    <div class="st hl"><b>${fmt(b.trophies)}</b><span>${t("trophies")}</span></div>
    <div class="st"><b>${fmt(b.highestTrophies)}</b><span>${t("bestTrophies")}</span></div>
    <div class="st"><b>${fmt(target(b) - b.trophies)}</b><span>${esc(t("toMilestone", { m: goalOf(b) ? fmt(target(b)) : msName(target(b)) }))} · ${games(target(b) - b.trophies)} ${t("games")}</span></div>
    <div class="st"><b class="ihead">${ui("fire", 26)} ${b.streak ?? 0}</b><span>${t("streakNow")}${b.maxStreak ? ` · ${t("maxStreak")} ${b.maxStreak}` : ""}</span></div>
  </div>
  <div class="box goalrow" style="margin-bottom:20px"><div class="bar"><i style="width:${pct(b)}%"></i></div>
    <div class="r4"><label for="g-${b.id}">${t("myGoal")}</label><input id="g-${b.id}" type="number" min="0" step="25" placeholder="${t("auto")}" value="${my.goals[b.id] ?? ""}" data-g="${b.id}"><button class="${my_queue_has(b.id) ? "in" : ""}" data-q="${b.id}">${my_queue_has(b.id) ? t("inQueue") : t("goal")}</button></div>
    ${b.skin ? `<span class="muted small gskin">${SKIN_ICO(15)} ${esc(pretty(b.skin))}</span>` : ""}</div>` : ""}
  <nav class="subnav btabs" aria-label="${es2 ? "Secciones del brawler" : "Brawler sections"}">${BTABS.map(([k, l]) => `<button class="chip" data-btab="${k}" aria-pressed="${k === btab}">${l}</button>`).join("")}</nav>
  <div class="btabbody">${btabBody}</div>`;
}

// ───────── mapas ─────────
const mapLink = (r, inner) => `<a class="blink" href="#map-${esc(r.ev.id)}">${inner}</a>`;
const timeLeft = r => { const m = Math.max(0, Math.round((parseBT(r.end).getTime() - Date.now()) / 60000)); return m >= 60 ? t("hLeft", { h: Math.floor(m / 60), m: m % 60 }) : t("mLeft", { m }); };
function mapPicks(r) {
  const sum = D.proSum, mp = sum?.byMap?.[r.ev.map], mpN = mp ? mp.top.reduce((a, x) => a + x.n, 0) : 0;
  const useMap = mp && mpN >= 6;
  return { useMap, list: (useMap ? mp.top : sum?.byMode?.[r.ev.mode] || []).filter(x => x.n >= 2) };
}
function vMapas() {
  if (!("proSum" in D)) need("proSum", "data/pros/summary.json", null);
  const now = Date.now(), act = rotation.filter(r => parseBT(r.start).getTime() <= now && parseBT(r.end).getTime() > now).sort((a, b) => parseBT(a.end) - parseBT(b.end));
  const played = new Set(todayBattles().map(b => String(b.ev?.id)));
  return `<h2>${t("tabs.mapas")}</h2><p class="sub">${t("mapsIntro", { n: act.length })}</p>
  ${act.length ? `<div class="mapg">${act.map(r => { const pk = mapPicks(r); return `<a class="mapc" href="#map-${esc(r.ev.id)}" style="--mc:${esc(modeMeta(r.ev.mode)?.color || "#ffc21a")}">
    <div class="mapc-img">${mapImg(r.ev.id)}<span class="pill mov ${played.has(String(r.ev.id)) ? "si" : "no"}">${played.has(String(r.ev.id)) ? t("playedToday") : t("notPlayed")}</span><span class="mtime">${esc(timeLeft(r))}</span></div>
    <div class="mapc-b"><div class="bn mhead">${modeIcon(r.ev.mode, 42)}<div><b>${esc(mapNm(r.ev.map || ""))}</b><small class="muted">${esc(modeName(r.ev.mode))}</small></div></div>
    ${pk.list.length ? `<div class="mapc-top">${pk.list.slice(0, 5).map(x => `<span data-brgo="${esc(brId(x) ?? "")}" title="${esc(pretty(x.name))}">${brImg(x, 34)}</span>`).join("")}</div>` : ""}</div></a>`; }).join("")}</div>` : `<div class="empty">${t("noRotation")}</div>`}`;
}
let selMap = null;
function tagTeamInfo(st) {
  const f = (D.statsRaw || st)?.formats?.tagTeam, fm = f ? Object.entries(f).sort((a, b) => b[1] - a[1])[0] : null;
  const fmt2 = fm ? (fm[0] === "solo2" || fm[0] === "1v1" ? t("fmt1v1") : fm[0].startsWith("solo") ? t("fmtSolo", { n: fm[0].slice(4) }) : t("fmtTeams", { x: fm[0].split("v").length, y: fm[0].split("v")[0] })) : null;
  return `<div class="note"><b>${t("ttTitle")}</b><p class="small" style="margin:4px 0 0">${t("tagTeamNote")}${fmt2 ? " " + t("ttFormat", { f: fmt2, n: fm[1] }) : " " + t("ttNoData")}</p></div>`;
}
function vMap() {
  if (!("proSum" in D)) need("proSum", "data/pros/summary.json", null);
  const stats = got("stats", "data/stats.json", null), mapsInfo = got("maps", "data/maps.json", {}) || {};
  let r = rotation.find(x => String(x.ev.id) === String(selMap));
  const inRot = !!r;
  if (!r) {
    const all = got("mapsAll", "data/maps-all.json", { list: [] }), rh = got("rotHist", "data/rotation-history.json", {});
    if (all === undefined || rh === undefined) return `<a class="back" href="#mapasall">← ${t("allMapsT")}</a>` + loadingBox();
    const m = all.list.find(x => String(x.id) === String(selMap)), h = rh[selMap];
    if (!m && !h) return `<a class="back" href="#mapasall">← ${t("allMapsT")}</a><div class="empty">${t("mapGone")}</div>`;
    r = { ev: { id: +selMap, mode: h?.mode || MODE_EN2KEY[m?.mode] || m?.mode, map: h?.name || m?.name }, gm: m?.gm, env: m?.env, off: m?.off, last: h?.last || m?.last, color: m?.color };
  }
  const pk = mapPicks(r), mm = modeMeta(r.ev.mode), info = { env: r.env, ...(mapsInfo[r.ev.id] || {}) };
  const mine = battles.filter(b => String(b.ev?.id) === String(r.ev.id) || b.ev?.map === r.ev.map);
  const byB = [...group(mine, b => b.br?.name)].map(([n, a]) => ({ n, a, wr: winPct(a), id: a[0]?.br?.id, tc: a.reduce((x, b) => x + (b.tc || 0), 0) })).sort((x, y) => y.a.length - x.a.length);
  const sug = !inRot ? [] : suggestions(40).filter(c => String(c.e.ev.id) === String(r.ev.id)).slice(0, 3);
  const owned = new Set(brawlers().map(b => String(b.name).toUpperCase()));
  const com = stats?.maps?.[r.ev.map], comMode = stats?.modes?.[r.ev.mode];
  const src = settings.mapSrc || "pros", n = settings.mapN || 8;
  const list = src === "com" ? (com?.n >= 20 ? com.top : comMode?.top || []).filter(x => x.n >= 3) : pk.list;
  const sumTc = mine.reduce((x, b) => x + (b.tc || 0), 0);
  const zsrc = `${CDN}/maps/regular/${r.ev.id}.png`;
  return `<a class="back" href="#${inRot ? "mapas" : "mapasall"}">← ${inRot ? t("tabs.mapas") : t("allMapsT")}</a>
  <div class="maphead" style="--mc:${esc(mm?.color || "#ffc21a")}">
    <button class="maphead-img zoomable" data-zoom="${esc(zsrc)}" data-alt="${esc(r.ev.map || "")}" title="${esc(t("seeFullMap"))}">${mapImg(r.ev.id, "mapbig")}<span class="zhint" aria-hidden="true"><svg viewBox="0 0 24 24" width="40" height="40"><rect x="1" y="1" width="22" height="22" rx="6" fill="#141b3a"/><circle cx="10.5" cy="10.5" r="5" fill="none" stroke="#ffc21a" stroke-width="2.4"/><path d="M14.3 14.3 18.5 18.5" stroke="#ff3d7f" stroke-width="2.6" stroke-linecap="round"/><path d="M10.5 8.4v4.2M8.4 10.5h4.2" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/></svg></span></button>
    <div class="maphead-txt">
      <span class="bn">${r.gm && !modeMeta(r.ev.mode) ? img(`game-modes/regular/${r.gm}.png`, 40, "mi") : modeIcon(r.ev.mode, 40)}<span class="muted">${esc(modeName(r.ev.mode))}</span></span>
      <h2>${mapNm2(r.ev.map || "")}</h2>
      ${String(r.ev.mode).toLowerCase() === "tagteam" ? tagTeamInfo(stats) : ""}
      <div class="chips">${info.env ? `<span class="tag">${t("envL")}: ${esc(envName(info.env))}</span>` : ""}${inRot ? `<span class="tag hot">${esc(timeLeft(r))}</span><span class="tag">${t("ends")} ${whenTxt(parseBT(r.end))}</span>` : `<span class="tag">${r.off ? t("mapOff") : t("notInRotation")}</span>${r.last ? `<span class="tag">${t("lastSeen", { d: fmtDate(r.last) })}</span>` : ""}`}</div>
      ${inRot ? `<h3 style="margin-top:16px">${t("forYou")}</h3>` : ""}
      ${!inRot ? "" : sug.length ? sug.map(c => `<a class="sugrow" href="#brawler-${c.b.id}">${brImg(c.b, 40)}<div><b>${esc(c.b.nice)}</b><small class="muted">${c.why.slice(0, 2).map(esc).join(" · ")}</small></div></a>`).join("") : `<p class="muted">—</p>`}
      <h3 style="margin-top:16px">${t("yourMapGames")}</h3>
      ${mine.length ? `<div class="chips"><span class="tag">${mine.length} ${t("gamesN")}</span><span class="tag">${winPct(mine)} % ${t("winRate")}</span><span class="tag ${sumTc > 0 ? "p" : ""}">${sign(sumTc)} ${t("trophies")}</span></div>
        <div style="margin-top:8px">${byB.slice(0, 5).map(z => hbar(pretty(z.n), z.wr, z.wr + " %", z.a.length, brLink({ id: z.id || brId({ name: z.n }) }, brImg({ name: z.n, id: z.id }, 22)))).join("")}</div>` : `<p class="muted">${t("noMapGames")}</p>`}
    </div>
  </div>
  <div class="cols">
    <div class="box"><div class="row"><h3 style="margin:0">${t("mapBest2")}</h3>${ptypeSeg()}</div><div class="row" style="margin-top:8px">
      <div class="seg"><button class="chip" data-msrc="pros" aria-pressed="${src !== "com"}">${t("srcPros")}</button><button class="chip" data-msrc="com" aria-pressed="${src === "com"}">${t("srcCom")}</button></div></div>
      <p class="muted small">${src === "com" ? (com?.n >= 20 ? t("comMapNote", { n: fmt(com.n) }) : t("comModeNote", { n: fmt(comMode?.n || 0) })) : pk.useMap ? t("onMapNote") : t("onModeNote")}</p>
      ${list.length ? list.slice(0, n).map(x => { const id = brId(x); return `<div class="hbw">${hbar(pretty(x.name), Math.round(x.w / x.n * 100), Math.round(x.w / x.n * 100) + " %", x.n, id ? brLink({ id }, brImg(x, 24)) : brImg(x, 24))}${owned.has(String(x.name).toUpperCase()) ? "" : `<span class="nl">${t("notUnlocked")}</span>`}</div>`; }).join("") : `<p class="muted">${t("noPicks")}</p>`}
      <div class="morebar">${list.length > n ? `<button data-mapn="${n + 8}">${t("seeMore", { n: Math.min(8, list.length - n) })}</button>` : ""}${n > 8 ? `<button data-mapn="8">${t("seeLess")}</button>` : ""}</div>
    </div>
    <div class="box"><h3>${t("mapData")}</h3>
      <div class="kv"><span>${t("modeL")}</span><b class="cell-i">${modeIcon(r.ev.mode, 20)}${esc(modeName(r.ev.mode))}</b></div>
      ${info.env ? `<div class="kv"><span>${t("envL")}</span><b>${esc(envName(info.env))}</b></div>` : ""}
      <div class="kv"><span>${t("proGamesMap")}</span><b>${fmt((D.proSum?.byMap?.[r.ev.map]?.top || []).reduce((a, x) => a + x.n, 0))}</b></div>
      <div class="kv"><span>${t("comGamesMap")}</span><b>${fmt(com?.n || 0)}</b></div>
      <div class="kv"><span>${t("pickTop")}</span><b>${list[0] ? `${brN(list[0], `<span class="cell-i">${brImg(list[0], 22)}${esc(pretty(list[0].name))}</span>`)}` : "—"}</b></div>
      ${info.link ? `<p class="small" style="margin-top:12px"><a href="${esc(info.link)}" target="_blank" rel="noopener">${t("mapOnBrawlify")} ↗</a></p>` : ""}
      <p class="muted small">${t("mapDataNote")}</p>
    </div>
  </div>`;
}

// ───────── vista: historial (más clara) ─────────
function vHistorial2() {
  const days = Object.keys(hist.days || {}).sort();
  const intro = `<div class="box hintro"><p>${t("histIntro")}</p></div>`;
  const es = L() === "es", gN = window.histN || 6;
  const games = battles.length ? `<div class="box"><div class="row"><h3 style="margin:0">${es ? "Tus partidas" : "Your games"}</h3><span class="muted small">${es ? "Toca una para ver el detalle" : "Tap one for details"}</span></div>
    <ul class="ev glist" style="margin-top:10px">${battles.slice(0, gN).map(gameRow).join("")}</ul>
    <div class="morebar">${battles.length > gN ? `<button id="histMore">${t("seeMore", { n: Math.min(20, battles.length - gN) })}</button>` : ""}${gN > 6 ? `<button id="histLess">${t("seeLess")}</button>` : ""}</div></div>` : "";
  if (!days.length) return `<h2>${t("history")}</h2>${games}${intro}<div class="empty">${t("histEmpty")}</div>`;
  const tot = days.map(d => hist.days[d].total);
  const deltas = days.map((d, i) => i ? tot[i] - tot[i - 1] : null);
  const at = n => tot[Math.max(0, tot.length - 1 - n)];
  const last = tot[tot.length - 1];
  const bestI = deltas.reduce((bi, v, i) => v != null && (bi < 0 || v > deltas[bi]) ? i : bi, -1);
  const d30 = days.slice(-30), mx = Math.max(1, ...d30.map(d => Math.abs(deltas[days.indexOf(d)] || 0)));
  const selB = settings.histBr && brawlers().some(b => String(b.id) === String(settings.histBr)) ? String(settings.histBr) : "";
  const bdays = selB ? days.filter(d => hist.days[d].b?.[selB] != null) : [];
  const ref = days[Math.max(0, days.length - 8)];
  const topAll = brawlers().map(b => ({ b, d: b.trophies - (hist.days[ref]?.b?.[b.id] ?? b.trophies) })).filter(x => x.d).sort((a, b) => b.d - a.d), top = topAll.slice(0, window.hMore ? 15 : 5);
  const hN = window.hMore ? 14 : 5, hMoreBtn = (len, cap) => len > 5 ? `<div class="morebar"><button id="hMore">${window.hMore ? t("seeLess") : (es ? "Ver más" : "Show more")}</button></div>` : "";
  const st = (v, l) => `<div class="st"><b class="${v > 0 ? "up" : v < 0 ? "down" : ""}">${v == null ? "—" : sign(v)}</b><span>${l}</span></div>`;
  return `<h2>${t("history")}</h2>
  <div class="hgrid">${games}
  <div class="stats hside">
    ${st(days.length > 1 ? last - at(1) : null, t("hToday"))}${st(days.length > 1 ? last - at(7) : null, t("h7"))}${st(days.length > 1 ? last - at(30) : null, t("h30"))}
    <div class="st"><b>${bestI > 0 ? sign(deltas[bestI]) : "—"}</b><span>${bestI > 0 ? t("hBest", { d: dayLbl(days[bestI]) }) : t("hBestNone")}</span></div>
  </div></div>
  <div class="box"><h3>${t("hPerDay")}</h3>
    ${d30.length > 1 ? dayBarsHtml(d30.slice(-14).map(d => { const v = deltas[days.indexOf(d)]; return { d: new Date(d + "T12:00"), n: v == null ? 0 : 1, v: v || 0 }; })) : `<p class="muted">${t("comeBack")}</p>`}
  </div>
  <div class="box" style="margin-top:20px"><h3>${t("perDayTotal")}</h3>${lineChart("total", days.map(dayLbl), tot)}</div>
  <div class="box" style="margin-top:20px"><div class="row"><h3 style="margin:0">${t("hBrawler")}</h3>
    <select id="histBr" aria-label="${t("brawler")}"><option value="">${t("pickBrawler")}</option>${[...brawlers()].sort((a, b) => a.nice.localeCompare(b.nice)).map(b => `<option value="${b.id}" ${String(b.id) === selB ? "selected" : ""}>${esc(b.nice)}</option>`).join("")}</select>${selB ? ` <a class="blink small" href="#brawler-${esc(selB)}">${t("openBrawler")} →</a>` : ""}</div>
    ${selB ? lineChart("hb" + selB, bdays.map(dayLbl), bdays.map(d => hist.days[d].b[selB]), "#ff3d7f") : `<p class="muted">${t("hBrawlerHelp")}</p>`}</div>
  <div class="cols hcols" style="margin-top:20px">
    <div class="box"><h3>${t("lastDays")}</h3><table class="tbl"><thead><tr><th>${t("day")}</th><th class="n">${t("totalTrophies")}</th><th class="n">${t("change")}</th></tr></thead><tbody>${days.slice(-hN).reverse().map(d => { const i = days.indexOf(d), dt = deltas[i]; return `<tr><td>${new Date(d + "T12:00").toLocaleDateString(loc(), { weekday: "short", day: "numeric", month: "short" })}</td><td class="n">${fmt(tot[i])}</td><td class="n ${dt > 0 ? "up" : dt < 0 ? "down" : ""}">${dt == null ? "—" : sign(dt)}</td></tr>`; }).join("")}</tbody></table>${hMoreBtn(days.length)}</div>
    <div class="box"><h3>${t("weekTop")}</h3>${top.length ? `<table class="tbl"><tbody>${top.map(x => `<tr><td>${brLink(x.b, `<span class="cell-i">${brImg(x.b, 26)}${esc(x.b.nice)}</span>`)}</td><td class="n ${x.d > 0 ? "up" : "down"}">${sign(x.d)}</td></tr>`).join("")}</tbody></table>` : `<p class="muted">${t("notEnough")}</p>`}${hMoreBtn(topAll.length)}</div>
  </div>`;
}

// ───────── club: semana ─────────
function clubWeek(c, id) {
  const w = got("clubW:" + id, "data/clubs/" + encodeURIComponent(id) + "-week.json", null);
  if (w === undefined) return "";
  if (!w) return `<div class="box" style="margin-bottom:20px"><h3>${t("clubWeek")}</h3><p class="muted">${t("clubWeekSoon")}</p></div>`;
  const rows = c.members.map(m => ({ m, s: w.members?.[m.tag] })).filter(x => x.s);
  if (!rows.length) return "";
  const byTc = [...rows].sort((a, b) => (b.s.tc7 - a.s.tc7) || (b.s.w7 - a.s.w7));
  const mvp = byTc[0], active = [...rows].sort((a, b) => b.s.g7 - a.s.g7)[0], wr = rows.filter(x => x.s.g7 >= 10).sort((a, b) => b.s.w7 / b.s.g7 - a.s.w7 / a.s.g7)[0];
  const card = (lbl, x, val) => x ? `<div class="mvp">${pIcon(x.m.icon, 40)}<div class="mvpt"><span class="muted small">${lbl}</span><b>${nameBtn(x.m.tag, x.m.name)}</b></div><span class="mvpv">${val}</span></div>` : "";
  return `<div class="box" style="margin-bottom:20px"><h3>${t("clubWeek")}</h3>
    <div class="mvpg">${card(ui("trophy", 18) + " " + t("mvp"), mvp, sign(mvp.s.tc7))}${card(ui("sword", 18) + " " + t("mostActive"), active, active.s.g7 + " " + t("gamesN"))}${wr ? card(ui("record", 18) + " " + t("bestWr"), wr, Math.round(wr.s.w7 / wr.s.g7 * 100) + " %") : ""}</div>
    <div class="scroll" style="margin-top:12px"><table class="tbl cwk"><thead><tr><th>#</th><th>${t("player")}</th><th class="n">${L() === "es" ? "Copas 7 d" : "Trophies 7 d"}</th><th class="n">${t("gamesN")}</th><th class="n">${t("winRate")}</th><th class="n">${t("today")}</th><th>${t("plays")}</th></tr></thead><tbody>
    ${byTc.map((x, i) => `<tr class="${x.m.tag === P.tag ? "me" : ""}"><td>${i + 1}</td><td><span class="cell-i">${pIcon(x.m.icon, 26)}${nameBtn(x.m.tag, x.m.name)}</span></td><td class="n ${x.s.tc7 > 0 ? "up" : x.s.tc7 < 0 ? "down" : ""}">${sign(x.s.tc7)}</td><td class="n">${x.s.g7}</td><td class="n">${x.s.g7 ? Math.round(x.s.w7 / x.s.g7 * 100) + " %" : "—"}</td><td class="n">${x.s.g1 ? sign(x.s.tc1) : "—"}</td><td>${x.s.fav ? brN(x.s.fav, `<span class="cell-i">${brImg({ name: x.s.fav }, 22)}${esc(pretty(x.s.fav))}</span>`) : "—"}</td></tr>`).join("")}
    </tbody></table></div><p class="muted small">${t("clubWeekNote")}</p></div>`;
}

// ───────── tarjeta para compartir ─────────
async function shareCard() {
  const W = 1080, H = 1350, cv = document.createElement("canvas"); cv.width = W; cv.height = H;
  const load = (src, cors) => new Promise(res => { const im = new Image(); if (cors) im.crossOrigin = "anonymous"; im.onload = () => res(im); im.onerror = () => res(null); im.src = src; });
  const loadL = async path => (await load("data/img/" + path)) || (await load(`${CDN}/${path}`, true));
  try { await Promise.all([document.fonts.load('80px "Lilita One"'), document.fonts.load('800 30px Nunito')]); } catch {}
  const list = brawlers(), top3 = [...list].sort((a, b) => b.trophies - a.trophies).slice(0, 3), rk = P.ranked;
  // marco según la liga de clasificatoria (como los marcos del juego)
  const TIERS = [["#8a4b2a", "#e0965f"], ["#7d8aa3", "#e3ebf5"], ["#c98a00", "#ffe066"], ["#1679c9", "#7fe3ff"], ["#6b2bc9", "#d69bff"], ["#b3122e", "#ff6b6b"], ["#d99a00", "#fff1a8"], ["#ff3d7f", "#ffc21a"]];
  const tier = rk?.rank ? Math.min(7, Math.floor((rk.rank - 1) / 3)) : -1, [c1, c2] = tier >= 0 ? TIERS[tier] : ["#2a3577", "#4a5aa8"];
  const totP = P.totalPrestige ?? list.reduce((s, b) => s + prest(b.trophies), 0);
  const logo = await load("icon.svg");
  const pics = imgs() ? await Promise.all([P.icon ? load(`${CDN}/profile-icons/regular/${P.icon}.png`, true) : null, ...top3.map(b => loadL(`brawlers/borderless/${b.id}.png`)), rk?.rank ? loadL(`ranked/tiered/${58000000 + rk.rank - 1}.png`) : null, load("data/img/ui/trophy.png")]) : [];
  const draw = withPics => {
    const x = cv.getContext("2d"), F = 'Nunito, system-ui, sans-serif', T = '"Lilita One", Impact, sans-serif';
    x.clearRect(0, 0, W, H); x.textAlign = "left";
    const rr = (px, py, w, h, r, fill) => { x.beginPath(); x.roundRect(px, py, w, h, r); x.fillStyle = fill; x.fill(); };
    const fit = (s, px, py, size, col, maxW, fam = T) => { let z = size; x.font = `${z}px ${fam}`; while (x.measureText(String(s)).width > maxW && z > 22) { z -= 2; x.font = `${z}px ${fam}`; } x.fillStyle = col; x.fillText(String(s), px, py); };
    const bg = x.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, "#1a2257"); bg.addColorStop(1, "#11173a"); x.fillStyle = bg; x.fillRect(0, 0, W, H);
    const glow = x.createRadialGradient(290, 430, 40, 290, 430, 560); glow.addColorStop(0, c2 + "55"); glow.addColorStop(1, c2 + "00"); x.fillStyle = glow; x.fillRect(0, 0, W, 900);
    if (logo) x.drawImage(logo, 70, 56, 80, 80);
    x.fillStyle = "#ffc21a"; x.font = `56px ${T}`; x.fillText(t("appName"), 168, 116);
    // retrato con marco de la liga
    const ax = 70, ay = 180, as = 440, fg = x.createLinearGradient(ax, ay, ax + as, ay + as); fg.addColorStop(0, c2); fg.addColorStop(.5, c1); fg.addColorStop(1, c2);
    x.save(); x.shadowColor = c2 + "aa"; x.shadowBlur = 40; rr(ax, ay, as, as, 56, fg); x.restore();
    rr(ax + 16, ay + 16, as - 32, as - 32, 44, "#141b3a");
    if (withPics && pics[0]) { x.save(); x.beginPath(); x.roundRect(ax + 22, ay + 22, as - 44, as - 44, 40); x.clip(); x.drawImage(pics[0], ax + 22, ay + 22, as - 44, as - 44); x.restore(); }
    else { x.textAlign = "center"; fit(clean(P.name).slice(0, 1).toUpperCase(), ax + as / 2, ay + as / 2 + 70, 200, "#fff", 300); x.textAlign = "left"; }
    // escudo de prestigio total (como en el perfil del juego)
    if (totP) { const sx = ax - 6, sy = ay - 14; x.save(); x.shadowColor = "#0008"; x.shadowBlur = 12; x.beginPath(); x.moveTo(sx, sy); x.lineTo(sx + 120, sy); x.lineTo(sx + 120, sy + 92); x.lineTo(sx + 60, sy + 126); x.lineTo(sx, sy + 92); x.closePath(); x.fillStyle = "#2f6bff"; x.fill(); x.restore(); x.strokeStyle = "#fff"; x.lineWidth = 5; x.stroke(); x.textAlign = "center"; fit(fmt(totP), sx + 60, sy + 78, 58, "#fff", 100); x.textAlign = "left"; }
    if (withPics && pics[4]) { x.save(); x.shadowColor = "#000a"; x.shadowBlur = 18; x.drawImage(pics[4], ax + as - 150, ay + as - 150, 180, 180); x.restore(); }
    // datos a la derecha
    const rx = 560, rw = W - 70 - rx;
    fit(clean(P.name), rx, 270, 76, "#fff", rw);
    x.font = `700 32px ${F}`; x.fillStyle = "#c9cbe6"; x.fillText(P.tag, rx, 320);
    if (P.club) { x.fillStyle = "#8f93b8"; let c = clean(P.club.name); while (x.measureText(c).width > rw && c.length > 3) c = c.slice(0, -2) + "…"; x.fillText(c, rx, 364); }
    if (rk) { rr(rx, 400, rw, 4, 2, c2); x.font = `800 24px ${F}`; x.fillStyle = "#8f93b8"; x.fillText(t("rankedNow").toUpperCase(), rx, 452); fit(league(rk.name), rx, 510, 60, c2, rw); if (rk.elo != null) { x.font = `800 28px ${F}`; x.fillStyle = "#fff"; x.fillText(fmt(rk.elo) + " elo", rx, 556); } }
    rr(rx, 586, rw, 34, 0, "rgba(0,0,0,0)");
    // fichas
    const tiles = [[fmt(P.trophies), t("totalTrophies"), true], [fmt(totP), t("totalPrestige")], [fmt((P.soloWins || 0) + (P.duoWins || 0) + (P.wins3v3 || 0)), t("winsTotal")]];
    tiles.forEach(([v, l, hl], i) => { const tx = 70 + i * 320, ty = 680, tw = 300; rr(tx, ty + 8, tw, 160, 30, hl ? "#c99400" : "#0d1230"); rr(tx, ty, tw, 160, 30, hl ? "#ffc21a" : "#232e6e"); let vx = tx + 28; if (hl && withPics && pics[5]) { x.drawImage(pics[5], tx + 22, ty + 28, 52, 52); vx = tx + 82; } fit(v, vx, ty + 78, 58, hl ? "#141b3a" : "#fff", tx + tw - 24 - vx); x.font = `800 26px ${F}`; x.fillStyle = hl ? "#141b3a" : "#c9cbe6"; x.fillText(l, tx + 28, ty + 128); });
    x.fillStyle = "#fff"; x.font = `48px ${T}`; x.fillText(t("topBrawlers"), 70, 920);
    const medal = ["#ffc21a", "#c9d3e6", "#e39b5b"];
    top3.forEach((b, i) => {
      const ty = 944 + i * 100; rr(70, ty, 940, 88, 24, "#232e6e"); x.save(); x.beginPath(); x.roundRect(70, ty, 940, 88, 24); x.clip(); x.fillStyle = medal[i]; x.fillRect(70, ty, 10, 88); x.restore();
      let tx = 104; if (withPics && pics[i + 1]) { x.drawImage(pics[i + 1], 98, ty + 8, 72, 72); tx = 190; }
      const s = fmt(b.trophies); x.font = `50px ${T}`; const sw = x.measureText(s).width, p = prest(b.trophies), pw = p ? 76 : 0;
      x.fillStyle = "#fff"; x.font = `800 38px ${F}`; let nm = `${i + 1}. ${b.nice}`; while (x.measureText(nm).width > 980 - sw - pw - 30 - tx && nm.length > 4) nm = nm.slice(0, -2) + "…"; x.fillText(nm, tx, ty + 57);
      x.fillStyle = "#ffc21a"; x.font = `50px ${T}`; x.fillText(s, 980 - sw, ty + 62);
      if (p) { const px = 980 - sw - pw - 6; rr(px, ty + 24, pw - 8, 40, 20, "#ff3d7f"); x.fillStyle = "#fff"; x.font = `800 25px ${F}`; x.textAlign = "center"; x.fillText("P" + p, px + (pw - 8) / 2, ty + 53); x.textAlign = "left"; }
    });
    x.fillStyle = "#8f93b8"; x.font = `600 22px ${F}`; x.fillText(t("unofficial"), 70, H - 88);
    x.fillStyle = "#ff3d7f"; x.fillRect(0, H - 70, W, 70); x.fillStyle = "#fff"; x.font = `800 28px ${F}`; x.fillText(location.host + location.pathname, 70, H - 26);
  };
  draw(true);
  let blob = await new Promise(r => { try { cv.toBlob(r, "image/png"); } catch { r(null); } });
  if (!blob) { draw(false); blob = await new Promise(r => cv.toBlob(r, "image/png")); }
  const url = URL.createObjectURL(blob), file = new File([blob], "copa-a-copa.png", { type: "image/png" });
  const box = $("sharebox");
  box.hidden = false;
  box.innerHTML = `<div class="sharein"><img src="${url}" alt="${esc(t("shareCard"))}"><div class="row" style="justify-content:center;margin-top:12px">
    ${navigator.canShare?.({ files: [file] }) ? `<button class="hot" id="doShare">${t("share")}</button>` : ""}<a class="btnl pri" href="${url}" download="copa-a-copa-${esc(P.tag.replace("#", ""))}.png">${t("download")}</a><button id="closeShare">${t("close")}</button></div></div>`;
  shareCard.file = file;
}

// ───────── legal, privacidad y fuentes ─────────
const LEGAL = {
  es: `<h2>Legal, privacidad y fuentes</h2>
  <div class="box legal"><h3>Aviso</h3><p>Copa a Copa es una web hecha por un fan, gratuita y sin ánimo de lucro. <b>No está afiliada, respaldada, patrocinada ni aprobada por Supercell</b>, y Supercell no es responsable de ella. Brawl Stars, sus nombres, personajes, imágenes y demás material son propiedad de Supercell y se usan según su <a href="https://www.supercell.com/fan-content-policy" target="_blank" rel="noopener">Política de contenido de fans</a>, sin modificarlos.</p></div>
  <div class="box legal"><h3>Servicios de terceros</h3><p class="muted small">Copa a Copa funciona gracias a estos servicios. Si alguno falla o cambia, la parte que depende de él puede dejar de verse o ir con retraso.</p><ul>
    <li><b><a href="https://developer.brawlstars.com" target="_blank" rel="noopener">API oficial de Brawl Stars</a></b> (Supercell): perfiles, brawlers, partidas, clubes, rankings de copas y rotación de eventos. Datos públicos del juego.</li>
    <li><b><a href="https://docs.royaleapi.com/proxy.html" target="_blank" rel="noopener">Proxy de RoyaleAPI</a></b>: intermediario con IP fija que permite usar la API oficial.</li>
    <li><b><a href="https://brawlify.com" target="_blank" rel="noopener">Brawlify</a></b> (BrawlAPI y su CDN): descripciones de brawlers, gadgets y habilidades, mapas, modos e imágenes del juego. Gran parte de las imágenes tiene copia propia; algunas se cargan directamente desde su servidor.</li>
    <li><b><a href="https://brawlstars.fandom.com/wiki/Brawl_Stars_Wiki" target="_blank" rel="noopener">Brawl Stars Wiki</a></b> y <a href="https://brawlstars.fandom.com/es/wiki/Brawl_Stars_Wiki" target="_blank" rel="noopener">su versión en español</a> (Fandom): estadísticas de brawlers, nombres y textos oficiales en español, aspectos, notas de parche e iconos. Su texto tiene licencia <a href="https://creativecommons.org/licenses/by-sa/3.0/deed.es" target="_blank" rel="noopener">CC BY-SA</a>; lo que se reutiliza se atribuye a la wiki y a sus autores.</li>
    <li><b><a href="https://dev.twitch.tv" target="_blank" rel="noopener">Twitch</a></b> y <b><a href="https://developers.google.com/youtube" target="_blank" rel="noopener">YouTube</a></b>: directos de Brawl Stars que están emitiendo ahora (título, canal, espectadores y miniatura), leídos con sus APIs oficiales. <b><a href="https://decapi.me" target="_blank" rel="noopener">decapi.me</a></b> comprueba si los canales que añades tú están en directo.</li>
    <li><b><a href="https://corestats.pro" target="_blank" rel="noopener">Corestats</a></b> y <b><a href="https://brawlytix.com" target="_blank" rel="noopener">Brawlytix</a></b>: listas públicas de jugadores competitivos que se usaron para identificar los tags de los pros conocidos y sus equipos, y como punto de partida del Top elo. No se les envía nada tuyo.</li>
    <li><b><a href="https://pages.github.com" target="_blank" rel="noopener">GitHub</a></b>: aloja la web y el código, y ejecuta la actualización automática de datos cada 20 minutos.</li>
    <li><b><a href="https://workers.cloudflare.com" target="_blank" rel="noopener">Cloudflare Workers</a></b>: el pequeño servidor de la app que pide los datos a las APIs (las claves nunca llegan a tu navegador).</li>
    <li>Tipografías Lilita One y Nunito (licencia SIL OFL), alojadas en la propia web: no se pide nada a Google Fonts.</li></ul></div>
  <div class="box legal"><h3>Cálculos propios</h3><ul>
    <li><b>Tier list, meta, counters y porcentajes:</b> se calculan con las partidas que recoge la web (mejores jugadores del ranking, pros, miembros de clubes seguidos, jugadores de la web y el rastreo de partidas de la comunidad). Se descartan los bots.</li>
    <li><b>Top elo:</b> la API oficial no publica el ranking de la clasificatoria, así que se construye revisando cada pocas horas a cientos de jugadores de nivel alto. Es orientativo y puede no incluir a todos.</li>
    <li><b>Último parche:</b> el texto viene de la wiki (en español si ya está; si no, el original en inglés). La clasificación en mejora, debilitación o cambio y el efecto medido son propios.</li>
    <li>Nada de esto son cifras oficiales de Supercell.</li></ul></div>
  <div class="box legal"><h3>Privacidad</h3><ul>
    <li>No hay registro, cuentas, cookies, publicidad ni analítica.</li>
    <li>Tu tag, metas, favoritos, coleccionables, canales añadidos, idioma y ajustes se guardan <b>solo en tu dispositivo</b> (almacenamiento local del navegador). Los borras limpiando los datos del sitio.</li>
    <li>Al ver un tag, la web pide sus datos públicos a través del servidor de la app (Cloudflare), que guarda la respuesta 1 minuto para ahorrar peticiones. No guarda quién la pidió.</li>
    <li><b>Guarda tu historial (opcional, desactivado por defecto):</b> si lo activas, el servidor guarda tu tag en una lista y la actualización automática guarda tus partidas públicas y tus copas, publicadas en esta web. Lo desactivas cuando quieras en Ajustes y se borra todo en la siguiente actualización; si pasas 30 días sin entrar, se borra solo.</li>
    <li><b>Pros y rankings:</b> los datos de jugadores de los rankings y de los pros conocidos son públicos en el juego. Se guardan sus partidas de los últimos 14 días para mostrar lo que juegan.</li>
    <li><b>Rastreo de partidas:</b> para las estadísticas de la comunidad se consultan historiales públicos de jugadores que aparecen en otras partidas. Solo se guardan <b>totales anónimos</b> (brawlers, modo, mapa y resultado). Sus tags solo quedan en una lista interna para no repetir consultas y no se muestran. Esas partidas se borran a los 8 días.</li>
    <li>Las partidas guardadas incluyen los brawlers, copas y nivel de compañeros y rivales, sin sus tags ni nombres (salvo que sean pros o jugadores de los rankings).</li>
    <li>Al abrir la web, tu navegador se conecta a GitHub (la propia web), a Cloudflare (servidor de la app), a Brawlify (algunas imágenes) y, en <b>Pros → Directos</b>, a Twitch y YouTube (miniaturas) y a decapi.me. Cada uno puede registrar datos técnicos como tu IP según su política de privacidad.</li>
    <li>Si eres jugador y quieres que tu tag no se rastree o no aparezca como pro conocido, pídelo en el repositorio de GitHub y se excluirá.</li></ul></div>
  <div class="box legal"><h3>Condiciones de uso</h3><ul>
    <li>La web se ofrece tal cual, gratis y sin garantías: los datos pueden tener retrasos o errores, y las estimaciones (partidas que faltan, sugerencias, tier list, Top elo) son orientativas.</li>
    <li>No se cobra nada, no hay publicidad y no se venden ventajas.</li>
    <li>Úsala para consultar y mejorar tu juego, no para acosar, señalar o suplantar a otros jugadores.</li>
    <li>El código es abierto en GitHub. Si eres titular de algún contenido y quieres que se retire, abre un aviso en el repositorio y se retirará.</li></ul>
    <p class="muted small">Contacto: <a href="https://github.com/youniversesvideo/copa-a-copa/issues" target="_blank" rel="noopener">github.com/youniversesvideo/copa-a-copa/issues</a> · Última actualización: 13 de diciembre de 2026.</p></div>`,
  en: `<h2>Legal, privacy and sources</h2>
  <div class="box legal"><h3>Notice</h3><p>Cup by Cup is a free, non-commercial fan-made site. <b>It is not affiliated with, endorsed, sponsored or approved by Supercell</b>, and Supercell is not responsible for it. Brawl Stars and its names, characters, images and other material belong to Supercell and are used, unmodified, under its <a href="https://www.supercell.com/fan-content-policy" target="_blank" rel="noopener">Fan Content Policy</a>.</p></div>
  <div class="box legal"><h3>Third-party services</h3><p class="muted small">Cup by Cup relies on these services. If one fails or changes, the part that depends on it may disappear or lag behind.</p><ul>
    <li><b><a href="https://developer.brawlstars.com" target="_blank" rel="noopener">Official Brawl Stars API</a></b> (Supercell): profiles, brawlers, battles, clubs, trophy rankings and event rotation. Public game data.</li>
    <li><b><a href="https://docs.royaleapi.com/proxy.html" target="_blank" rel="noopener">RoyaleAPI proxy</a></b>: fixed-IP relay that makes the official API usable.</li>
    <li><b><a href="https://brawlify.com" target="_blank" rel="noopener">Brawlify</a></b> (BrawlAPI and its CDN): brawler, gadget and Star Power descriptions, maps, modes and game images. Most images are mirrored here; some load straight from their server.</li>
    <li><b><a href="https://brawlstars.fandom.com/wiki/Brawl_Stars_Wiki" target="_blank" rel="noopener">Brawl Stars Wiki</a></b> and <a href="https://brawlstars.fandom.com/es/wiki/Brawl_Stars_Wiki" target="_blank" rel="noopener">its Spanish edition</a> (Fandom): brawler stats, official Spanish names and texts, skins, patch notes and icons. Its text is licensed <a href="https://creativecommons.org/licenses/by-sa/3.0/" target="_blank" rel="noopener">CC BY-SA</a>; anything reused is credited to the wiki and its authors.</li>
    <li><b><a href="https://dev.twitch.tv" target="_blank" rel="noopener">Twitch</a></b> and <b><a href="https://developers.google.com/youtube" target="_blank" rel="noopener">YouTube</a></b>: Brawl Stars streams live right now (title, channel, viewers and thumbnail), read through their official APIs. <b><a href="https://decapi.me" target="_blank" rel="noopener">decapi.me</a></b> checks whether channels you add are live.</li>
    <li><b><a href="https://corestats.pro" target="_blank" rel="noopener">Corestats</a></b> and <b><a href="https://brawlytix.com" target="_blank" rel="noopener">Brawlytix</a></b>: public lists of competitive players used to identify known pros' tags and teams, and as a starting point for Top elo. Nothing of yours is sent to them.</li>
    <li><b><a href="https://pages.github.com" target="_blank" rel="noopener">GitHub</a></b>: hosts the site and code, and runs the automatic data update every 20 minutes.</li>
    <li><b><a href="https://workers.cloudflare.com" target="_blank" rel="noopener">Cloudflare Workers</a></b>: the app's small server that requests data from the APIs (keys never reach your browser).</li>
    <li>Lilita One and Nunito fonts (SIL OFL licence), hosted on this site: nothing is requested from Google Fonts.</li></ul></div>
  <div class="box legal"><h3>Our own calculations</h3><ul>
    <li><b>Tier list, meta, counters and percentages:</b> calculated from the battles this site collects (top-ranked players, pros, members of followed clubs, the site's players and the community match crawl). Bots are excluded.</li>
    <li><b>Top elo:</b> the official API doesn't publish the Ranked leaderboard, so it's built by checking hundreds of high-level players every few hours. It's approximate and may not include everyone.</li>
    <li><b>Latest patch:</b> the text comes from the wiki. The buff/nerf/change labels and the measured effect are our own.</li>
    <li>None of these are official Supercell figures.</li></ul></div>
  <div class="box legal"><h3>Privacy</h3><ul>
    <li>No sign-up, accounts, cookies, ads or analytics.</li>
    <li>Your tag, goals, favourites, collectibles, added channels, language and settings are stored <b>only on your device</b> (browser local storage). Clearing the site's data removes them.</li>
    <li>When you view a tag, the site requests its public data through the app's server (Cloudflare), which keeps the response for 1 minute. It doesn't store who asked.</li>
    <li><b>Save your history (optional, off by default):</b> if you turn it on, the server keeps your tag in a list and the automatic update saves your public battles and trophies, published on this site. Turn it off any time in Settings and everything is deleted at the next update; if you don't visit for 30 days, it's deleted automatically.</li>
    <li><b>Pros and rankings:</b> data of ranked players and known pros is public in the game. Their battles from the last 14 days are kept to show what they play.</li>
    <li><b>Match crawl:</b> for community stats, public battle logs of players who appear in other matches are read. Only <b>anonymous totals</b> are kept (brawlers, mode, map and result). Their tags stay only in an internal queue to avoid repeat requests and are never shown. Those matches are deleted after 8 days.</li>
    <li>Saved battles include teammates' and opponents' brawlers, trophies and power level, without their tags or names (unless they are pros or ranked players).</li>
    <li>When you open the site, your browser connects to GitHub (the site itself), Cloudflare (the app's server), Brawlify (some images) and, in <b>Pros → Live</b>, Twitch and YouTube (thumbnails) and decapi.me. Each may log technical data such as your IP under its own privacy policy.</li>
    <li>If you're a player and don't want your tag crawled or listed as a known pro, ask in the GitHub repository and it will be excluded.</li></ul></div>
  <div class="box legal"><h3>Terms of use</h3><ul>
    <li>The site is provided as is, for free and without warranty: data can be delayed or wrong, and estimates (games left, suggestions, tier list, Top elo) are guidance only.</li>
    <li>Nothing is charged, there are no ads and no advantages are sold.</li>
    <li>Use it to check and improve your play, not to harass, call out or impersonate other players.</li>
    <li>The code is open on GitHub. If you own any content and want it removed, open an issue in the repository and it will be taken down.</li></ul>
    <p class="muted small">Contact: <a href="https://github.com/youniversesvideo/copa-a-copa/issues" target="_blank" rel="noopener">github.com/youniversesvideo/copa-a-copa/issues</a> · Last updated: 13 December 2026.</p></div>`
};
const vLegal = () => LEGAL[L()] || LEGAL.es;

// ───────── instalar como app ─────────
let installEvt = null;
const isStandalone = () => matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
const isIOS = () => /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
window.addEventListener("beforeinstallprompt", e => { e.preventDefault(); installEvt = e; paintChrome(); });
window.addEventListener("appinstalled", () => { installEvt = null; toast("✓ " + t("installed"), "ok"); paintChrome(); });
async function doInstall() {
  if (installEvt) { installEvt.prompt(); try { await installEvt.userChoice; } catch {} installEvt = null; paintChrome(); return; }
  const box = $("sharebox"); box.hidden = false;
  box.innerHTML = `<div class="sharein"><h3>${t("installTitle")}</h3><p>${isIOS() ? t("installIOS") : t("installOther")}</p><div class="row" style="justify-content:flex-end"><button id="closeShare">${t("close")}</button></div></div>`;
}

// ───────── vista: Cara a cara (#versus-A-B) ─────────
function vVersus() {
  const es = L() === "es", cat = (D.cat || []).filter(b => b.name).sort((a, b) => pretty(a.name).localeCompare(pretty(b.name)));
  if (!cat.length) return loadingBox();
  MU(); const W = got("wiki", "data/wiki.json", { b: {} }) || { b: {} };
  const mineTop = [...brawlers()].sort((a, b) => b.trophies - a.trophies);
  const idOk = id => cat.some(b => String(b.id) === String(id));
  const A = cat.find(b => String(b.id) === String(idOk(settings.vsA) ? settings.vsA : mineTop[0]?.id || cat[0].id));
  const B = cat.find(b => String(b.id) === String(idOk(settings.vsB) ? settings.vsB : mineTop[1]?.id || cat[1].id));
  const ty = settings.vsTy || "all";
  const sel = (id, cur) => `<select id="${id}" aria-label="Brawler">${cat.map(b => `<option value="${b.id}" ${b.id === cur.id ? "selected" : ""}>${esc(pretty(b.name))}</option>`).join("")}</select>`;
  const m = muWr(A.name, B.name, ty), m2 = muWr(B.name, A.name, ty);
  const n = m?.n || 0, wa = m ? m.wr : null;
  const head = br => `<a class="vshead" href="#brawler-${br.id}">${brImg(br, 72)}<b>${esc(pretty(br.name))}</b></a>`;
  const bar = wa != null ? `<div class="vsbar"><i style="width:${wa}%"></i><span class="l">${fmt1(wa)} %</span><span class="r">${fmt1(100 - wa)} %</span></div>
    <p class="muted small" style="text-align:center">${es ? `${fmt(n)} partidas de la comunidad entre los dos (últimos días)` : `${fmt(n)} community games between them (recent days)`}${n < 60 ? (es ? " · pocas partidas, tómalo con cautela" : " · few games, take with care") : ""}</p>` : `<p class="muted" style="text-align:center">${es ? "Todavía no hay partidas suficientes entre estos dos." : "Not enough games between these two yet."}</p>`;
  const verdict = wa == null ? "" : Math.abs(wa - 50) < 2 ? (es ? "Duelo igualado" : "Even matchup") : `${es ? "Gana" : "Favours"} <b>${esc(pretty((wa > 50 ? A : B).name))}</b>`;
  // ficha lado a lado (valores a nivel 1 de la wiki)
  const SA = W.b?.[UP(A.name)]?.stats || {}, SB = W.b?.[UP(B.name)]?.stats || {};
  const fN = x => Number.isInteger(x) ? fmt(x) : fmt1(x);
  const num = v => { const x = String(v || "").split(" · ")[0].replace(/,/g, "").match(/[0-9]+(\.[0-9]+)?/); return x ? parseFloat(x[0]) : null; };
  const rows = [["Health", es ? "Vida" : "Health", 1], ["Attack", es ? "Daño del ataque" : "Attack damage", 1], ["AttackRange", es ? "Alcance" : "Range", 1], ["Reload", es ? "Recarga (s)" : "Reload (s)", -1], ["MovementSpeed", es ? "Velocidad" : "Speed", 1], ["Super", es ? "Daño del súper" : "Super damage", 1]]
    .map(([k, l, dir]) => { const a = num(SA[k]), b = num(SB[k]); if (a == null && b == null) return ""; const best = a != null && b != null && a !== b ? ((a > b) === (dir > 0) ? "a" : "b") : ""; const bl = k === "Attack" ? x => x.AttackBullets ? ` ×${num(x.AttackBullets)}` : "" : () => ""; return `<tr><td class="n ${best === "a" ? "up" : ""}">${a != null ? fN(a) + bl(SA) : "—"}</td><th>${l}</th><td class="${best === "b" ? "up" : ""}">${b != null ? fN(b) + bl(SB) : "—"}</td></tr>`; }).join("");
  const du = duelOf(A.name, B.name);
  const duel = du ? `<p class="vsduel">${es ? `${esc(pretty(A.name))} necesita <b>${du.k}</b> ataques para eliminar a ${esc(pretty(B.name))}; ${esc(pretty(B.name))} necesita <b>${du.d}</b>.` : `${esc(pretty(A.name))} needs <b>${du.k}</b> attacks to take out ${esc(pretty(B.name))}; ${esc(pretty(B.name))} needs <b>${du.d}</b>.`}</p>` : "";
  // tu récord
  const rec = (x, y) => { const l = battles.filter(b => b.br?.name === x.name && (b.op || []).some(o => o[0] === y.name) && (ty === "all" || (ty === "ranked" ? b.type === "soloRanked" : b.type !== "soloRanked"))); return { n: l.length, w: l.filter(isWin).length }; };
  const r1 = rec(A, B), r2 = rec(B, A);
  const recTxt = (r, x, y) => r.n ? `${es ? "Con" : "With"} <b>${esc(pretty(x.name))}</b> ${es ? "contra" : "vs"} ${esc(pretty(y.name))}: <b>${r.w}–${r.n - r.w}</b> (${Math.round(r.w / r.n * 100)} %)` : `${es ? "Aún no has jugado con" : "You haven't played"} ${esc(pretty(x.name))} ${es ? "contra" : "vs"} ${esc(pretty(y.name))}.`;
  const seg = `<div class="seg">${[["all", es ? "Todas" : "All"], ["trophy", es ? "Copas" : "Trophies"], ["ranked", es ? "Clasificatoria" : "Ranked"]].map(([k, l]) => `<button class="chip" data-vsty="${k}" aria-pressed="${ty === k}">${l}</button>`).join("")}</div>`;
  return `<h2>${es ? "Cara a cara" : "Head to head"}</h2>
  <div class="box vsbox">
    <div class="vsrow">${brLink(A, brImg(A, 56))}${sel("vsA", A)}<button class="chip" data-vsswap="1" aria-label="${es ? "Intercambiar" : "Swap"}" title="${es ? "Intercambiar" : "Swap"}">⇄</button>${sel("vsB", B)}${brLink(B, brImg(B, 56))}</div>
    <div class="vsmidw">${verdict ? `<p class="vsver">${verdict}</p>` : ""}${bar}</div>
    <div class="vsfoot">${seg}</div>
  </div>
  <div class="cols" style="margin-top:20px">
    <div class="box"><h3>${es ? "Ficha lado a lado" : "Side by side"}</h3>${rows ? `<table class="tbl vstbl"><tbody>${rows}</tbody></table>` : `<p class="muted">—</p>`}${duel}<p class="muted small">${es ? "Valores a nivel 1 según la Brawl Stars Wiki; en verde, el que sale mejor." : "Level 1 values from the Brawl Stars Wiki; better value in green."}</p></div>
    <div class="box"><h3>${es ? "Tu récord" : "Your record"}</h3><p>${recTxt(r1, A, B)}</p><p>${recTxt(r2, B, A)}</p><p class="muted small">${es ? "Con tus partidas guardadas (hasta 60 días)." : "From your saved games (up to 60 days)."}</p>
      <p class="small"><a href="#brawler-${A.id}">${es ? "Counters de" : "Counters of"} ${esc(pretty(A.name))} →</a><br><a href="#brawler-${B.id}">${es ? "Counters de" : "Counters of"} ${esc(pretty(B.name))} →</a></p></div>
  </div>
  <p class="muted small" style="margin-top:12px">${es ? `El % sale de partidas reales de la comunidad en las que se enfrentaron los dos (de ${m2 ? "ambos lados" : "un lado"}), ajustado hacia el 50 % cuando hay pocas.` : "The % comes from real community games where they faced each other, adjusted toward 50% when there are few."}</p>`;
}
