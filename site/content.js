// Contenido editable de Copa a Copa: guías (ES/EN) y tier list manual.
// Las guías son texto propio. Para añadir una, copia un bloque y cambia id, título y cuerpo.
// Iconos propios de las guías (mismo estilo que el logo: ficha amarilla, trazo azul noche y acento rosa).
const ICON = inner => `<svg class="gicon" viewBox="0 0 48 48" aria-hidden="true"><rect x="2" y="2" width="44" height="44" rx="12" fill="#ffc21a"/><g fill="none" stroke="#141b3a" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round">${inner}</g></svg>`;
const ICONS = {
  prestigio: ICON('<path d="M16 13h16v7c0 6.5-3.6 10-8 10.8-4.4-.8-8-4.3-8-10.8z"/><path d="M16 16h-3c0 4 1.8 6.3 4.6 6.8M32 16h3c0 4-1.8 6.3-4.6 6.8M24 30.8V35M19 37.5h10"/><path d="M24 6.8l1.3 2.7 3 .4-2.2 2 .5 3-2.6-1.4-2.6 1.4.5-3-2.2-2 3-.4z" fill="#ff3d7f" stroke="#ff3d7f" stroke-width="1.2"/>'),
  supervivencia: ICON('<circle cx="24" cy="24" r="14" stroke="#ff3d7f" stroke-dasharray="3 4.5"/><circle cx="24" cy="24" r="7.5"/><path d="M24 20.5v7M20.5 24h7"/><path d="M8.5 24h3.5M36 24h3.5M24 8.5V12M24 36v3.5" stroke="#ff3d7f"/>'),
  modos: ICON('<circle cx="24" cy="24" r="12.5"/><path d="M24 7.5v7M24 33.5v7M7.5 24h7M33.5 24h7"/><circle cx="24" cy="24" r="3.2" fill="#ff3d7f" stroke="#ff3d7f"/>'),
  nuevos: ICON('<path d="M24 39V22"/><path d="M24 25c-1-6.5-6-9.5-12.5-9.2.2 6.7 5 10 12.5 9.2z"/><path d="M24 22c1-6.5 6-9.5 12.5-9.2-.2 6.7-5 10-12.5 9.2z" stroke="#ff3d7f"/><path d="M17 39h14"/>'),
  ligas: ICON('<path d="M24 6l14 6v10c0 9-6 16-14 20-8-4-14-11-14-20V12z"/><path d="M24 15l2.6 5.3 5.8.8-4.2 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8-4.2-4.1 5.8-.8z" stroke="#ff3d7f"/>'),
  mejoras: ICON('<path d="M24 40V14"/><path d="M15 23l9-9 9 9"/><path d="M14 40h20" stroke="#ff3d7f"/>'),
  glosario: ICON('<path d="M12 9h18a6 6 0 0 1 6 6v24H18a6 6 0 0 1-6-6z"/><path d="M18 17h12M18 24h12M18 31h7" stroke="#ff3d7f"/>'),
  pros: ICON('<path d="M10 31l-2-15 8.5 6.5L24 11l7.5 11.5L40 16l-2 15z"/><path d="M11 36.5h26"/><circle cx="24" cy="25" r="3.2" fill="#ff3d7f" stroke="#ff3d7f"/>'),
  app: ICON('<rect x="15" y="7" width="18" height="34" rx="4"/><path d="M21.5 36.5h5"/><path d="M19.5 19.5l3.2 3.2 6-6.2" stroke="#ff3d7f"/>')
};

window.CONTENT = {
  // Tier list manual (opcional). Déjala vacía para usar solo la calculada con datos de los pros.
  // Ejemplo: tiers: { S: ["MELODIE", "KENJI"], A: ["LOU"], B: [], C: [] }
  guides: {
    es: [
      {
        id: "prestigio", icon: ICONS.prestigio, title: "Copas y prestigios: cómo funcionan",
        body: `
<p>Cada brawler tiene sus propias copas. Desde febrero de 2026 ya no hay reinicio de temporada: en su lugar existen los <b>prestigios</b>.</p>
<ul>
<li><b>Prestigio 1</b> al llegar a <b>1000 copas</b> con un brawler; después, un nivel más cada 1000 (2000 = Prestigio 2, 3000 = Prestigio 3…). No hay tope.</li>
<li>Un nivel de prestigio <b>no se pierde</b> aunque luego bajes de copas.</li>
<li>Los hitos intermedios de cada brawler (como 500 y 750) siguen dando recompensas, así que conviene pasar por ellos con todos.</li>
</ul>
<p><b>Estrategia:</b> en vez de subir uno solo muy alto, lleva a varios brawlers cerca de 1000 y remátalos de uno en uno. En <b>Brawlers → Metas</b>, «Meta para todos» con 1000 te dice cuántas partidas te faltan para cada uno.</p>`
      },
      {
        id: "supervivencia", icon: ICONS.supervivencia, title: "Subir copas en supervivencia",
        body: `
<ul>
<li><b>Empieza por los bordes.</b> Las cajas de los extremos suelen estar menos disputadas. Coge cubos de poder sin meterte en peleas al principio.</li>
<li><b>No seas el tercero en llegar… salvo para rematar.</b> Si dos jugadores pelean, espera a que uno quede débil y entra a terminar el combate.</li>
<li><b>Controla el gas.</b> Muévete hacia el centro antes de que el gas te obligue; llegar tarde te deja sin arbustos ni salida.</li>
<li><b>Guarda una huida.</b> Si tu brawler tiene un gadget o súper de movimiento, no lo gastes atacando cuando estés a poca vida.</li>
<li><b>No solo el 1.º suma copas</b> en individual: los primeros puestos también dan, y los últimos restan. Si vas mal de vida, sobrevivir unos segundos más puede valer más que arriesgarlo todo por ganar. En <b>Análisis → Puestos en supervivencia</b> ves cómo te va.</li>
<li><b>Elige brawlers que te funcionan.</b> En <b>Análisis → Por brawler</b> ves con cuáles ganas copas de verdad y con cuáles las pierdes.</li>
</ul>`
      },
      {
        id: "modos", icon: ICONS.modos, title: "Consejos rápidos por modo",
        body: `
<ul>
<li><b>Atrapagemas:</b> quien lleva las gemas no debe ir delante. Si tu equipo tiene ventaja, retroceded juntos y cuidad la cuenta atrás.</li>
<li><b>Balón Brawl:</b> pasa el balón antes de que te eliminen. Romper paredes cerca de la portería rival abre goles fáciles; cuidado con abrir la vuestra.</li>
<li><b>Atraco:</b> alterna entre atacar la caja fuerte y defender. Brawlers de mucho daño a estructuras deciden partidas.</li>
<li><b>Noqueo:</b> cada vida cuenta. Juega con tus compañeros, no te adelantes solo y aprovecha cuando el rival tenga a alguien caído.</li>
<li><b>Zona restringida:</b> no basta con matar; hay que estar dentro de la zona. Controla los arbustos cercanos.</li>
<li><b>Caza estelar:</b> no regales estrellas. Si vas ganando, juega a distancia y protege al que más estrellas tiene.</li>
</ul>
<p>Mira en <b>Meta</b> qué brawlers usan los mejores jugadores en cada modo y en el mapa de hoy.</p>`
      },
      {
        id: "ligas", icon: ICONS.ligas, title: "Clasificatoria: ligas y cómo subir",
        body: `
<p>La <b>clasificatoria</b> (Ranked) es el modo competitivo: partidas 3 contra 3 con <b>fase de selección y vetos</b>, mapas fijos de la temporada y puntos de clasificación (<b>elo</b>) en lugar de copas. Las temporadas duran un mes.</p>
<table class="gtab"><thead><tr><th>Liga</th><th>Escalones</th><th>Elo aprox. para entrar</th></tr></thead><tbody>
<tr><td><img src="https://cdn.brawlify.com/ranked/regular/Bronze.png" alt="" width="28" height="28" loading="lazy" style="vertical-align:middle"> Bronce</td><td>I · II · III</td><td>0 · 250 · 500</td></tr>
<tr><td><img src="https://cdn.brawlify.com/ranked/regular/Silver.png" alt="" width="28" height="28" loading="lazy" style="vertical-align:middle"> Plata</td><td>I · II · III</td><td>750 · 1000 · 1250</td></tr>
<tr><td><img src="https://cdn.brawlify.com/ranked/regular/Gold.png" alt="" width="28" height="28" loading="lazy" style="vertical-align:middle"> Oro</td><td>I · II · III</td><td>1500 · 1750 · 2000</td></tr>
<tr><td><img src="https://cdn.brawlify.com/ranked/regular/Diamond.png" alt="" width="28" height="28" loading="lazy" style="vertical-align:middle"> Diamante</td><td>I · II · III</td><td>2500 · 3000 · 3500</td></tr>
<tr><td><img src="https://cdn.brawlify.com/ranked/regular/Mythic.png" alt="" width="28" height="28" loading="lazy" style="vertical-align:middle"> Mítico</td><td>I · II · III</td><td>4000 · 4500 · 5000</td></tr>
<tr><td><img src="https://cdn.brawlify.com/ranked/regular/Legendary.png" alt="" width="28" height="28" loading="lazy" style="vertical-align:middle"> Legendario</td><td>I · II · III</td><td>5500 · 6250 · 7000</td></tr>
<tr><td><img src="https://cdn.brawlify.com/ranked/regular/Masters.png" alt="" width="28" height="28" loading="lazy" style="vertical-align:middle"> Maestros</td><td>I · II · III</td><td>9000 · 10 000 · 11 000</td></tr>
<tr><td><img src="https://cdn.brawlify.com/ranked/regular/Pro.png" alt="" width="28" height="28" loading="lazy" style="vertical-align:middle"> Pro</td><td>único</td><td>≈ 11 250</td></tr>
</tbody></table>
<p class="muted small">Supercell no publica una tabla oficial de elo: son las cifras que recogen varias guías de la comunidad y pueden variar un poco.</p>
<ul>
<li><b>8 ligas y 22 escalones.</b> Cuanto más arriba, más elo hace falta por escalón (250 hasta Oro, 500 en Diamante y Mítico, 750 en Legendario y 1000 en Maestros).</li>
<li><b>Requisitos (desde la actualización de noviembre de 2026):</b> todos los brawlers que uses en clasificatoria tienen que estar a <b>nivel 11</b>, y desde Diamante necesitas tener <b>12 brawlers a nivel 11</b>. Además, la clasificatoria se desbloquea más tarde que antes.</li>
<li><b>Reinicio mensual:</b> desde Diamante bajas <b>2 escalones</b> al empezar la temporada (antes eran 6); Oro y Plata vuelven a Plata I y Bronce a Bronce I.</li>
<li><b>Cómo subir:</b> juega con amigos o tu club, prepara 2 o 3 brawlers por modo de la temporada, aprende qué se suele vetar y elige en función de lo que ya ha cogido el rival.</li>
</ul>
<p>Tu liga actual y la mejor que has tenido aparecen en <b>Perfil</b> con su icono.</p>`
      },
      {
        id: "mejoras", icon: ICONS.mejoras, title: "Mejoras: gadgets, estelares, hipercargas, equipamiento y buffies",
        body: `
<ul>
<li><b>Niveles de poder (1–11):</b> cada nivel sube la vida y el daño un 10 % del valor base, así que a nivel 11 un brawler tiene el doble que a nivel 1. En la ficha de cada brawler verás sus números a nivel 1 y a nivel 11.</li>
<li><b>Gadgets</b> (desde nivel 7): habilidad activa con usos limitados o recarga. Solo puedes llevar uno.</li>
<li><b>Habilidades estelares</b> (desde nivel 9): efecto pasivo. Solo puedes llevar una.</li>
<li><b>Hipercarga</b> (desde nivel 11): se carga atacando; al activarla tu súper se vuelve mucho más fuerte durante unos segundos y ganas velocidad, daño y escudo.</li>
<li><b>Equipamiento (gears):</b> pequeñas mejoras como más velocidad en arbustos o curación más rápida. Se llevan hasta dos.</li>
<li><b>Buffies</b> (desde diciembre de 2025): mejoran un gadget, una habilidad estelar o la hipercarga de un brawler concreto. Los de gadget y estelar añaden un efecto o refuerzan el que hay; el de hipercarga alarga 2 segundos su duración y mejora también el ataque principal. Se consiguen en la máquina de garra con monedas y puntos de fuerza, con gemas o con llaves de buffie.</li>
</ul>
<p><b>Qué mejorar primero:</b> el gadget y la estelar que se usan en el meta suelen cambiar más la partida que un nivel extra. En la ficha de cada brawler ves qué hace cada habilidad, qué añade su buffie y cuáles tienes.</p>`
      },
      {
        id: "glosario", icon: ICONS.glosario, title: "Glosario rápido",
        body: `
<ul>
<li><b>Meta:</b> los brawlers y estrategias que mejor funcionan ahora mismo.</li>
<li><b>Counter:</b> brawler que gana con facilidad a otro concreto.</li>
<li><b>Bot:</b> cuenta sin perfil real: no existe, o tiene nivel 1, 0 copas y ningún historial. La mayoría se llaman «Brawler», pero en copas bajas (menos de ~800) también los hay con otros nombres, como anuncios de canales de Telegram. Copa a Copa comprueba el perfil de cada «Brawler» y de todos los jugadores de tus partidas en lobbies de menos de 1000 copas; no juzga a nadie por cómo juega. Los bots no entran en las medias de nivel ni en los counters.</li>
<li><b>Tanque, asesino, francotirador, lanzador, apoyo, controlador:</b> las clases de brawler según su papel.</li>
<li><b>Peel:</b> proteger a un compañero apartando o frenando al enemigo que va a por él.</li>
<li><b>Ciclar el súper:</b> cargar y usar el súper una y otra vez, por ejemplo atacando a objetivos fáciles.</li>
<li><b>Control de arbustos:</b> revisar los arbustos para que no haya nadie escondido.</li>
<li><b>Racha:</b> victorias seguidas con un brawler; da copas extra.</li>
<li><b>Elo:</b> puntos de la clasificatoria (no son copas).</li>
<li><b>Prestigio:</b> nivel que gana un brawler cada 1000 copas.</li>
</ul>`
      },
      {
        id: "nuevos", icon: ICONS.nuevos, title: "Primeros pasos para jugadores nuevos",
        body: `
<ul>
<li><b>Céntrate en pocos brawlers.</b> Repartir recursos entre todos te deja con muchos brawlers flojos. Elige 3 o 4 que te gusten y súbelos primero.</li>
<li><b>Prioriza mejoras que cambian la partida.</b> Gadgets, habilidades estelares e hipercargas aportan más que unos pocos puntos de vida; revisa en el juego a qué nivel se desbloquean.</li>
<li><b>Haz las misiones diarias.</b> Son la fuente más constante de recompensas. En <b>Hoy</b> verás además retos que se marcan solos cuando juegas.</li>
<li><b>Aprende un brawler de cada tipo:</b> uno de largo alcance, uno de cerca y uno de apoyo. Así tendrás respuesta para casi cualquier mapa.</li>
<li><b>Juega con amigos o con tu club.</b> Hablar y coordinarse gana más partidas que jugar con desconocidos.</li>
</ul>`
      },
      {
        id: "pros", icon: ICONS.pros, title: "Pros, rankings y directos",
        body: `
<ul>
<li><b>Ranking de copas:</b> el oficial del juego, mundial o de tu país. Al lado de cada jugador ves su última partida; púlsala para abrirla entera.</li>
<li><b>Top elo:</b> la API oficial no publica el ranking de la clasificatoria, así que Copa a Copa lo <b>construye por su cuenta</b> revisando a cientos de jugadores de nivel alto cada pocas horas (rankings, rivales de partidas en rangos altos y pros conocidos). Es <b>orientativo</b>: puede faltar alguien que juegue mucho y aparezca poco.</li>
<li><b>Por brawler:</b> los mejores de cada brawler, en el mundo o en tu país.</li>
<li><b>Pros conocidos:</b> jugadores de equipos competitivos con su tag verificado. Llevan su equipo al lado del nombre.</li>
<li><b>Perfil de jugador:</b> pulsa cualquier nombre para ver su rango, sus brawlers, lo que juega en cada modo, sus últimas partidas y cómo te comparas con él. Con ★ lo sigues.</li>
<li><b>Directos:</b> canales de Brawl Stars en directo ahora mismo en Twitch y YouTube, con los pros conocidos destacados. Puedes filtrar por idioma y plataforma.</li>
<li><b>Lo que juegan los pros:</b> los brawlers que más eligen los mejores jugadores en sus partidas recientes.</li>
</ul>`
      },
      {
        id: "app", icon: ICONS.app, title: "Cómo sacarle partido a Copa a Copa",
        body: `
<ul>
<li><b>Hoy:</b> victorias del día, retos automáticos, rachas y qué jugar en los eventos de ahora.</li>
<li><b>Perfil:</b> tus mejores brawlers, prestigios, récords, rachas y más datos. Con «Compartir» creas una tarjeta con tu perfil para enviarla.</li>
<li><b>Historial:</b> tus copas día a día y tus últimas partidas; pulsa una para verla entera. Activa «Guarda tu historial» en Ajustes si quieres que se guarde más allá de las últimas 25 partidas que da el juego.</li>
<li><b>Brawlers:</b> la ficha de cada brawler, el meta, los counters y <b>Cara a cara</b> para enfrentar a dos brawlers. En <b>Metas</b> pones un objetivo de copas («Meta para todos» o en cada brawler) y la app te dice cuántas partidas te faltan.</li>
<li><b>Análisis:</b> descubre tu mejor modo, tu mejor franja horaria y los brawlers con los que pierdes copas.</li>
<li><b>Colección:</b> lo que te falta por conseguir y cuánto oro y puntos de fuerza cuesta mejorarlo todo.</li>
<li><b>Club y Pros:</b> pulsa el nombre de cualquier jugador para ver su perfil completo; con ★ lo sigues y te comparas con él.</li>
<li><b><svg class="ilupa" viewBox="0 0 24 24" aria-hidden="true"><rect x="1" y="1" width="22" height="22" rx="6" fill="#141b3a"/><circle cx="10.5" cy="10.5" r="5" fill="none" stroke="#ffc21a" stroke-width="2.4"/><path d="M14.3 14.3 18.5 18.5" stroke="#ff3d7f" stroke-width="2.6" stroke-linecap="round"/></svg> Lupa:</b> escribe cualquier tag para ver a ese jugador. «Usar como mi perfil» lo deja como tuyo en este dispositivo.</li>
<li><b>¿Por qué hay textos en inglés?</b> Algunos datos vienen de la Brawl Stars Wiki y su versión en español va por detrás: las notas del último parche (hasta que la wiki española las publique), parte de «cómo se consigue» de algunos aspectos y los nombres de gadgets y habilidades estelares dentro de los consejos traducidos. Preferimos enseñarlos tal cual a inventar traducciones; en cuanto la wiki española los tiene, la app los cambia sola.</li>
<li><b>Instálala:</b> en Android, menú ⋮ → «Instalar app»; en iPhone, Compartir → «Añadir a pantalla de inicio».</li>
</ul>`
      }
    ],
    en: [
      {
        id: "prestigio", icon: ICONS.prestigio, title: "Trophies and prestige: how they work",
        body: `
<p>Every brawler has its own trophies. Since February 2026 there are no more season resets: <b>prestige</b> replaced them.</p>
<ul>
<li><b>Prestige 1</b> when a brawler reaches <b>1000 trophies</b>, then one more level every 1000 (2000 = Prestige 2, 3000 = Prestige 3…). There's no cap.</li>
<li>A prestige level <b>is never lost</b>, even if you drop trophies afterwards.</li>
<li>Each brawler's in-between milestones (like 500 and 750) still give rewards, so it's worth passing them with everyone.</li>
</ul>
<p><b>Strategy:</b> instead of pushing one brawler very high, get several close to 1000 and finish them one by one. In <b>Brawlers → Goals</b>, “Goal for everyone” set to 1000 shows how many games each one needs.</p>`
      },
      {
        id: "supervivencia", icon: ICONS.supervivencia, title: "Pushing trophies in Showdown",
        body: `
<ul>
<li><b>Start on the edges.</b> Boxes at the sides are usually less contested. Grab power cubes without early fights.</li>
<li><b>Don't be third to arrive… unless it's to finish.</b> When two players fight, wait for one to get low and step in to close it out.</li>
<li><b>Watch the gas.</b> Move toward the middle before the gas forces you; arriving late leaves you with no bushes and no escape.</li>
<li><b>Keep an escape.</b> If your brawler has a movement gadget or super, don't spend it attacking while low on health.</li>
<li><b>It's not only 1st place that earns trophies</b> in Solo: the top places pay too, and the bottom ones cost you. When low, surviving a few seconds longer can be worth more than risking everything for the win. <b>Analysis → Showdown placements</b> shows how you do.</li>
<li><b>Pick brawlers that work for you.</b> <b>Analysis → By brawler</b> shows which ones actually win you trophies and which lose them.</li>
</ul>`
      },
      {
        id: "modos", icon: ICONS.modos, title: "Quick tips by mode",
        body: `
<ul>
<li><b>Gem Grab:</b> the gem carrier shouldn't lead. When your team is ahead, fall back together and protect the countdown.</li>
<li><b>Brawl Ball:</b> pass before you get knocked out. Breaking walls near the enemy goal opens easy shots; be careful about opening your own.</li>
<li><b>Heist:</b> switch between attacking the safe and defending. High structure-damage brawlers decide games.</li>
<li><b>Knockout:</b> every life matters. Stay with your team, don't push alone, and strike when an enemy is down.</li>
<li><b>Hot Zone:</b> kills aren't enough; you need to stand in the zone. Control the nearby bushes.</li>
<li><b>Bounty:</b> don't feed stars. When ahead, play at range and protect whoever carries the most stars.</li>
</ul>
<p>Check <b>Meta</b> to see what the top players pick in each mode and on today's maps.</p>`
      },
      {
        id: "ligas", icon: ICONS.ligas, title: "Ranked: leagues and how to climb",
        body: `
<p><b>Ranked</b> is the competitive mode: 3v3 matches with a <b>pick and ban phase</b>, fixed seasonal maps and ranked points (<b>Elo</b>) instead of trophies. Seasons last one month.</p>
<table class="gtab"><thead><tr><th>League</th><th>Steps</th><th>Approx. Elo to enter</th></tr></thead><tbody>
<tr><td><img src="https://cdn.brawlify.com/ranked/regular/Bronze.png" alt="" width="28" height="28" loading="lazy" style="vertical-align:middle"> Bronze</td><td>I · II · III</td><td>0 · 250 · 500</td></tr>
<tr><td><img src="https://cdn.brawlify.com/ranked/regular/Silver.png" alt="" width="28" height="28" loading="lazy" style="vertical-align:middle"> Silver</td><td>I · II · III</td><td>750 · 1,000 · 1,250</td></tr>
<tr><td><img src="https://cdn.brawlify.com/ranked/regular/Gold.png" alt="" width="28" height="28" loading="lazy" style="vertical-align:middle"> Gold</td><td>I · II · III</td><td>1,500 · 1,750 · 2,000</td></tr>
<tr><td><img src="https://cdn.brawlify.com/ranked/regular/Diamond.png" alt="" width="28" height="28" loading="lazy" style="vertical-align:middle"> Diamond</td><td>I · II · III</td><td>2,500 · 3,000 · 3,500</td></tr>
<tr><td><img src="https://cdn.brawlify.com/ranked/regular/Mythic.png" alt="" width="28" height="28" loading="lazy" style="vertical-align:middle"> Mythic</td><td>I · II · III</td><td>4,000 · 4,500 · 5,000</td></tr>
<tr><td><img src="https://cdn.brawlify.com/ranked/regular/Legendary.png" alt="" width="28" height="28" loading="lazy" style="vertical-align:middle"> Legendary</td><td>I · II · III</td><td>5,500 · 6,250 · 7,000</td></tr>
<tr><td><img src="https://cdn.brawlify.com/ranked/regular/Masters.png" alt="" width="28" height="28" loading="lazy" style="vertical-align:middle"> Masters</td><td>I · II · III</td><td>9,000 · 10,000 · 11,000</td></tr>
<tr><td><img src="https://cdn.brawlify.com/ranked/regular/Pro.png" alt="" width="28" height="28" loading="lazy" style="vertical-align:middle"> Pro</td><td>single</td><td>≈ 11,250</td></tr>
</tbody></table>
<p class="muted small">Supercell doesn't publish an official Elo table: these are the figures several community guides report and may differ slightly.</p>
<ul>
<li><b>8 leagues, 22 steps.</b> The higher you go, the more Elo each step needs (250 up to Gold, 500 in Diamond and Mythic, 750 in Legendary and 1,000 in Masters).</li>
<li><b>Requirements (since the November 2026 update):</b> every brawler you use in Ranked must be <b>Power 11</b>, and from Diamond you need <b>12 brawlers at Power 11</b>. Ranked also unlocks later than before.</li>
<li><b>Monthly reset:</b> from Diamond up you drop <b>2 steps</b> at the start of the season (it used to be 6); Gold and Silver go back to Silver I, Bronze to Bronze I.</li>
<li><b>How to climb:</b> play with friends or your club, prepare 2 or 3 brawlers per seasonal mode, learn what usually gets banned and pick based on what the enemy already took.</li>
</ul>
<p>Your current league and your best ever show in <b>Profile</b> with their icon.</p>`
      },
      {
        id: "mejoras", icon: ICONS.mejoras, title: "Upgrades: gadgets, Star Powers, Hypercharges, gears and buffies",
        body: `
<ul>
<li><b>Power levels (1–11):</b> each level adds 10% of the base health and damage, so at Power 11 a brawler has double its Power 1 values. Each brawler page shows its numbers at Power 1 and 11.</li>
<li><b>Gadgets</b> (from Power 7): active ability with limited uses or a cooldown. You equip one.</li>
<li><b>Star Powers</b> (from Power 9): passive effect. You equip one.</li>
<li><b>Hypercharge</b> (from Power 11): charges as you attack; when activated your Super gets much stronger for a few seconds and you gain speed, damage and shield.</li>
<li><b>Gears:</b> small boosts such as speed in bushes or faster healing. Up to two.</li>
<li><b>Buffies</b> (since December 2025): upgrade a specific brawler's gadget, Star Power or Hypercharge. Gadget and Star buffies add an effect or strengthen the existing one; the Hyper buffie makes the Hypercharge last 2 seconds longer and also boosts the main attack. You get them from the claw machine with coins and power points, with gems or with Buffie keys.</li>
</ul>
<p><b>What to upgrade first:</b> the meta gadget and Star Power usually change games more than an extra level. Each brawler page shows what every ability does, what its buffie adds and which ones you own.</p>`
      },
      {
        id: "glosario", icon: ICONS.glosario, title: "Quick glossary",
        body: `
<ul>
<li><b>Meta:</b> the brawlers and strategies that work best right now.</li>
<li><b>Bot:</b> an account with no real profile: it doesn't exist, or it's level 1 with 0 trophies and no battle log. Most are named “Brawler”, but in low trophies (under ~800) some have other names, like Telegram channel ads. Copa a Copa checks every “Brawler” profile and every player in your games in lobbies under 1,000 trophies; nobody is judged by how they play. Bots are left out of level averages and counters.</li>
<li><b>Counter:</b> a brawler that easily beats a specific other one.</li>
<li><b>Tank, assassin, marksman, artillery, support, controller:</b> brawler classes by role.</li>
<li><b>Peel:</b> protecting a teammate by pushing back or slowing the enemy chasing them.</li>
<li><b>Cycling your Super:</b> charging and using your Super again and again, e.g. by hitting easy targets.</li>
<li><b>Bush control:</b> checking bushes so nobody hides in them.</li>
<li><b>Streak:</b> consecutive wins with a brawler; gives extra trophies.</li>
<li><b>Elo:</b> Ranked points (not trophies).</li>
<li><b>Prestige:</b> level a brawler gains every 1,000 trophies.</li>
</ul>`
      },
      {
        id: "nuevos", icon: ICONS.nuevos, title: "First steps for new players",
        body: `
<ul>
<li><b>Focus on a few brawlers.</b> Spreading resources across everyone leaves you with many weak brawlers. Pick 3 or 4 you enjoy and level them first.</li>
<li><b>Prioritise game-changing upgrades.</b> Gadgets, Star Powers and Hypercharges matter more than a bit of extra health; check in game which level unlocks each one.</li>
<li><b>Do your daily quests.</b> They're the steadiest source of rewards. <b>Today</b> also shows challenges that tick themselves off as you play.</li>
<li><b>Learn one brawler of each type:</b> long range, close range and support. That covers almost any map.</li>
<li><b>Play with friends or your club.</b> Talking and coordinating wins more games than random teammates.</li>
</ul>`
      },
      {
        id: "pros", icon: ICONS.pros, title: "Pros, rankings and live streams",
        body: `
<ul>
<li><b>Trophy ranking:</b> the game's official one, global or for your country. Each player's last game is shown next to them; tap it to open the full game.</li>
<li><b>Top elo:</b> the official API doesn't publish the Ranked leaderboard, so Cup by Cup <b>builds its own</b> by checking hundreds of high-level players every few hours (rankings, opponents from high-rank games and known pros). It's <b>approximate</b>: someone who plays a lot but rarely shows up may be missing.</li>
<li><b>By brawler:</b> the best players with each brawler, worldwide or in your country.</li>
<li><b>Known pros:</b> players from competitive teams with a verified tag. Their team is shown next to their name.</li>
<li><b>Player profile:</b> tap any name to see their rank, brawlers, what they play in each mode, their last games and how you compare. Tap ★ to follow them.</li>
<li><b>Live:</b> Brawl Stars channels live right now on Twitch and YouTube, with known pros highlighted. Filter by language and platform.</li>
<li><b>What the pros play:</b> the brawlers top players pick most in their recent games.</li>
</ul>`
      },
      {
        id: "app", icon: ICONS.app, title: "Getting the most out of Cup by Cup",
        body: `
<ul>
<li><b>Today:</b> wins of the day, automatic challenges, streaks and what to play in current events.</li>
<li><b>Profile:</b> your best brawlers, prestige, records, streaks and more. “Share” makes a card of your profile to send.</li>
<li><b>History:</b> your trophies day by day and your latest games; tap one to see it in full. Turn on “Save your history” in Settings to keep more than the last 25 games the game provides.</li>
<li><b>Brawlers:</b> each brawler's page, the meta, counters and <b>Head to head</b> to match two brawlers. In <b>Goals</b> you set a trophy target (“Goal for everyone” or per brawler) and the app tells you how many games are left.</li>
<li><b>Analysis:</b> find your best mode, best time of day and the brawlers that lose you trophies.</li>
<li><b>Collection:</b> what you're still missing and how much gold and power points it costs to max everything.</li>
<li><b>Club and Pros:</b> tap any player's name to see their full profile; tap ★ to follow them and compare.</li>
<li><b><svg class="ilupa" viewBox="0 0 24 24" aria-hidden="true"><rect x="1" y="1" width="22" height="22" rx="6" fill="#141b3a"/><circle cx="10.5" cy="10.5" r="5" fill="none" stroke="#ffc21a" stroke-width="2.4"/><path d="M14.3 14.3 18.5 18.5" stroke="#ff3d7f" stroke-width="2.6" stroke-linecap="round"/></svg> Search:</b> type any tag to view that player. “Use as my profile” keeps it as yours on this device.</li>
<li><b>Why is some text in another language?</b> Some data comes from the Brawl Stars Wiki. In Spanish, a few parts lag behind the English wiki and are shown as published until they are translated.</li>
<li><b>Install it:</b> on Android, menu ⋮ → “Install app”; on iPhone, Share → “Add to Home Screen”.</li>
</ul>`
      }
    ]
  }
};

// Último parche de equilibrio (curado a mano). Fuentes públicas de notas del parche.
window.CONTENT.streams = [
  { ch: "brawlstars", name: "Brawl Stars (oficial)", lang: "en" },
  { ch: "trebor", name: "Trebor (Team Heretics)", lang: "es", tag: "#P0PULRC" },
  { ch: "ivanoz7_", name: "Ivanoz7", lang: "es", tag: "#PUL8UC02C" },
  { ch: "naruxforall", name: "NaruxForAll", lang: "es" }
];

// Pros conocidos: plantillas de equipos de Corestats (con su tag) y sus canales si los tienen.
// Sirve para reconocerlos en los directos y marcarlos en el Top elo.
window.CONTENT.knownPros = [
  { tag: "#2R0JLJJ9PP", name: "Guesti", team: "FUT Esports", tw: "neguesti", yt: "guesti2111" },
  { tag: "#9PCV9L982", name: "Angelboy", team: "FUT Esports", tw: "angelboybs" },
  { tag: "#P2808PRC", name: "Nob", team: "FUT Esports" },
  { tag: "#8Y98Q8U", name: "Sitetampo", team: "ZETA DIVISION" },
  { tag: "#P0Y8JGL0U", name: "Batman", team: "ZETA DIVISION" },
  { tag: "#P90RJQ8C", name: "Sizuku", team: "ZETA DIVISION" },
  { tag: "#8V92UYCJ", name: "Lukii", team: "HMBLE", tw: "lukii_bs", yt: "LukiiBrawlStars" },
  { tag: "#V89Y2GP0", name: "BosS", team: "HMBLE", tw: "boss__bs", yt: "BosS__BS" },
  { tag: "#YQUCCJ2", name: "Symantec", team: "HMBLE", tw: "symantecbs" },
  { tag: "#82RCQCVG", name: "Lxffy", team: "Tribe Gaming" },
  { tag: "#QLCJGQUP", name: "Diegogamer", team: "Tribe Gaming" },
  { tag: "#U9GC8G02", name: "R B M", team: "Tribe Gaming" },
  { tag: "#GYCYCLRJL", name: "Prozy", team: "Bounty Hunters" },
  { tag: "#YGQYGCR", name: "Portox", team: "Bounty Hunters" },
  { tag: "#PLLRJC2V", name: "Wesley", team: "Bounty Hunters" },
  { tag: "#8CRU0PQRQ", name: "Doin", team: "Team Elektros" },
  { tag: "#PJPPY9LRC", name: "Memxn", team: "Team Elektros" },
  { tag: "#YUJ8PJ0LR", name: "Snoiy", team: "Team Elektros" },
  { tag: "#9ULYPV8", name: "Tensai", team: "Crazy Raccoon", tw: "tensaibs", yt: "tensaibs" },
  { tag: "#UR2UL8YR", name: "Moya", team: "Crazy Raccoon" },
  { tag: "#20C0LL00", name: "Milkreo", team: "Crazy Raccoon" },
  { tag: "#GVYLVUGR", name: "Jubileubr", team: "RED Canids" },
  { tag: "#JQ8L0YYL", name: "Cauebr", team: "RED Canids" },
  { tag: "#R2LR2QLG", name: "Mohtep", team: "RED Canids" },
  { tag: "#GGUQCG0G", name: "KaioDog", team: "LOUD" },
  { tag: "#JQ8LLLY", name: "FireCrow", team: "LOUD" },
  { tag: "#QJULVGU", name: "Edinho", team: "LOUD" },
  { tag: "#2Q892QVU", name: "Maru", team: "Reply Totem" },
  { tag: "#82RGU8PR", name: "Maury", team: "Reply Totem" },
  { tag: "#9JCG0VY8U", name: "Joker", team: "Reply Totem" },
  { tag: "#22JR2JLYC", name: "duckii", team: "Vatic" },
  { tag: "#Q2VCLG9Y9", name: "belal", team: "Vatic" },
  { tag: "#QURVLPG", name: "Ezlivi", team: "Vatic" },
  { tag: "#90JCYPQU", name: "MeOw", team: "NOVO" },
  { tag: "#9PQQ8GQQ", name: "Filippo", team: "NOVO" },
  { tag: "#JJ92RGPL", name: "Jus", team: "NOVO" },
  { tag: "#89PVJG9R0", name: "Rhz", team: "SKCalalas" },
  { tag: "#PR9U2JL", name: "JuanCarlos", team: "SKCalalas" },
  { tag: "#PR0P8QVQ", name: "Kr", team: "SKCalalas" },
  { tag: "#202GJJR28", name: "Doritos", team: "OCX Division" },
  { tag: "#2QG9LQQC8Y", name: "Derrp", team: "OCX Division" },
  { tag: "#JVRCVJ9Q", name: "Pekka", team: "OCX Division" },
  { tag: "#20P2GP99", name: "Ducky", team: "F/A Homeless" },
  { tag: "#VPVLG2", name: "Tyrant", team: "F/A Homeless" },
  { tag: "#2282LR0YG", name: "Ken-G", team: "FENNEL" },
  { tag: "#28PU0P9L0", name: "Achapi", team: "FENNEL" },
  { tag: "#8Y2Y0GYYG", name: "I see", team: "FENNEL" },
  { tag: "#2Q028GQQP", name: "Zeus", team: "Legacy Esports" },
  { tag: "#LYR0Q9C", name: "Zoulan", team: "Legacy Esports" },
  { tag: "#2P9CJVGJ8", name: "Xemp", team: "Legacy Esports" },
  { tag: "#92YGVR8C", name: "Yuffy", team: "F/A KEBAP" },
  { tag: "#92YR22QPL", name: "Ray", team: "F/A KEBAP" },
  { tag: "#2YYJYPCL", name: "Tomzy", team: "F/A KEBAP" },
  { tag: "#2Y20JR8CQ", name: "REVEthan", team: "Reverso Hive" },
  { tag: "#CJ9YRGGC", name: "REVNatrix", team: "Reverso Hive" },
  { tag: "#LLV82LQPU", name: "REVFayelo", team: "Reverso Hive" },
  { tag: "#2V9P9Q82YJ", name: "David", team: "Ace Xero" },
  { tag: "#2Q8JQC9V0", name: "Coldrink", team: "Ace Xero" },
  { tag: "#2V9P982088", name: "Galaxy", team: "Ace Xero" },
  { tag: "#2GV90L8YP", name: "DeMaster", team: "FUT Academy" },
  { tag: "#2LLRJGPVV8", name: "Ferissa", team: "FUT Academy" },
  { tag: "#82GG2RLQG", name: "ZeyroX", team: "FUT Academy" },
  { tag: "#29VRJU08C", name: "Yoko", team: "SK Gaming" },
  { tag: "#9LVUC2PY", name: "OPE", team: "SK Gaming" },
  { tag: "#CJV2PJ0R", name: "Yoshi825", team: "SK Gaming", tw: "yoshi825" },
  { tag: "#28VP0G808", name: "Koga", team: "INSOMNIA" },
  { tag: "#80YVJGRY", name: "Wahochi", team: "INSOMNIA" },
  { tag: "#8GUPLYY", name: "Jene", team: "INSOMNIA" },
  { tag: "#99GGUPY2U", name: "Danshari", team: "FRENZY" },
  { tag: "#89UUQLJCC", name: "Toridesu", team: "FRENZY" },
  { tag: "#CV9Y9VPP", name: "Ferkel", team: "FRENZY" },
  { tag: "#29UGLJV2G", name: "Levi", team: "REJECT" },
  { tag: "#2G0RRLU2R", name: "Shu", team: "REJECT" },
  { tag: "#2PV9R9Q28", name: "Melty", team: "REJECT" },
  { tag: "#PJ80QPVL2", name: "Yume", team: "AXIS e-sports" },
  { tag: "#QCLV9CL", name: "Menmi", team: "AXIS e-sports" },
  { tag: "#LJ0288PRG", name: "Terry", team: "AXIS e-sports" },
  { tag: "#2L9R8U0CR", name: "Anton", team: "DeSienzá" },
  { tag: "#VCQ9GPCC", name: "Luigi", team: "DeSienzá" },
  { tag: "#9GVY9VUV", name: "Paapi", team: "DeSienzá" },
  { tag: "#8RVLRVYYP", name: "Yei Yei", team: "TalentsLab", yt: "YeiYei" },
  { tag: "#2VQCL0LLCC", name: "Agachi", team: "TalentsLab" },
  { tag: "#8UR02QQL2", name: "SanFireGOTY", team: "TalentsLab" },
  { tag: "#820JCJJG", name: "Jxcr", team: "F/A Zurita Gang" },
  { tag: "#RCYQUJU0", name: "Exic", team: "F/A Zurita Gang" },
  { tag: "#22PGQU98R", name: "Todd", team: "F/A Zurita Gang" },
  { tag: "#LCU88PUU9", name: "Owlcat", team: "Frenzy Academy" },
  { tag: "#YUQYRGUGC", name: "RinRin", team: "Frenzy Academy" },
  { tag: "#2L9Y0GVPP", name: "Shabani", team: "Frenzy Academy" },
  { tag: "#R0VQ82GU", name: "Amos", team: "The Lethal Force" },
  { tag: "#88Y8UGPG", name: "Rup", team: "The Lethal Force" },
  { tag: "#V888YPGU", name: "Mine", team: "The Lethal Force" },
  { tag: "#29J2GYQ2", name: "Alekzz", team: "WW" },
  { tag: "#889YRY208", name: "Cu6ickk", team: "WW" },
  { tag: "#GQCJV0P8C", name: "Mr_ArthuR", team: "WW" },
  { tag: "#R80QRP0G", name: "squeezy", team: "NOVA Esports" },
  { tag: "#GVLRUG9Q", name: "PaiN", team: "NOVA Esports" },
  { tag: "#LU8C9YJU", name: "Kiritom", team: "NOVA Esports" },
  { tag: "#YPUJU0RC8", name: "Sank1dd", team: "Zenith Esports" },
  { tag: "#2RUJQ98U8", name: "Nickabii", team: "Zenith Esports" },
  { tag: "#2PPRVY89J", name: "Alexone", team: "Zenith Esports" },
  { tag: "#2G82CGU", name: "Zee", team: "Nameless" },
  { tag: "#2PUVRURC", name: "square", team: "Nameless" },
  { tag: "#YVQCUGV9", name: "KayJayOh", team: "Nameless" },
  { tag: "#PCPRPJV", name: "iKaoss", team: "Team Heretics", yt: "iKaoss" },
  { tag: "#Q22ULY9JY", name: "Marco", team: "Team Heretics" },
  { tag: "#89VC2CGCJ", name: "Subeme", team: "Team Heretics" },
  { tag: "#PGUPVR0J", name: "Ash King", team: "0 Ping Merchants" },
  { tag: "#9GGU9C9Y", name: "Trashant", team: "0 Ping Merchants" },
  { tag: "#2CYGJL9G2U", name: "Raw", team: "0 Ping Merchants" },
  { tag: "#28JYQY02C", name: "Jason", team: "AQL" },
  { tag: "#L00CCJGGV", name: "Cracky", team: "AQL" },
  { tag: "#YU8C0C2PV", name: "Cyclone", team: "AQL" },
  { tag: "#2Y822YJYJC", name: "Decaii", team: "BIG" },
  { tag: "#9RVPL0Q0P", name: "Arthur", team: "BIG", yt: "ArthurBS" },
  { tag: "#UVU8P8VQ", name: "Unlucky", team: "BIG" },
  { tag: "#2208QGGGL", name: "Dompe", team: "CGN" },
  { tag: "#Q808R2CV", name: "Nes", team: "CGN" },
  { tag: "#20L88L2J", name: "LeNain", team: "CGN" },
  { tag: "#80VLPJCCC", name: "Tilo", team: "Creche Brawl" },
  { tag: "#9Q22C88V8", name: "Bielz", team: "Creche Brawl" },
  { tag: "#LCJP2GURP", name: "Yichy", team: "Creche Brawl" },
  { tag: "#PQ8QQVG22", name: "zevii", team: "F/A 2012" },
  { tag: "#2J2GCPUV8C", name: "Email", team: "F/A 2012" },
  { tag: "#P29UCL2RP", name: "Sansis", team: "F/A 2012" },
  { tag: "#Y8PLP8VY", name: "Remica", team: "F/A BIZZA" },
  { tag: "#8Y9CPCCJ8", name: "Genesis", team: "F/A BIZZA" },
  { tag: "#U22JJ2LJY", name: "Zen", team: "F/A BIZZA" },
  { tag: "#2RCR2GJCL2", name: "Fade", team: "F/A Borowi" },
  { tag: "#P90GVUV80", name: "Jyro", team: "F/A Borowi" },
  { tag: "#Y28PL2Q0V", name: "Xenoxz", team: "F/A Borowi" },
  { tag: "#92VJ9V29V", name: "Yannic", team: "F/A CGO" },
  { tag: "#RYG88YJG9", name: "Cosmo", team: "F/A CGO" },
  { tag: "#2YJGG8YU9C", name: "Under Armour", team: "F/A CGO" },
  { tag: "#2RJUVUPR", name: "WiND", team: "F/A Idi Nahui" },
  { tag: "#28U20RCJCJ", name: "Foxy", team: "F/A Idi Nahui" },
  { tag: "#2Q08C9LVRQ", name: "AleX", team: "F/A Idi Nahui" },
  { tag: "#9VV8PQRU", name: "Jake", team: "F/A Terry" },
  { tag: "#8G982C80L", name: "GonGon", team: "F/A Terry" },
  { tag: "#RRVVPG2Y", name: "Brosta", team: "F/A Togrubi" },
  { tag: "#809R8JV8Q", name: "Tizzou", team: "F/A Togrubi" },
  { tag: "#UQRVJLU", name: "Biluux", team: "F/A Togrubi" },
  { tag: "#2G9LL90GG", name: "Arka", team: "K13" },
  { tag: "#2YLYPR28J0", name: "Gonaaal", team: "K13" },
  { tag: "#80V0GRGUY", name: "Erc", team: "K13" },
  { tag: "#2VQLPL0P8J", name: "YeaZzer", team: "K13" },
  { tag: "#2RR2RU8UL", name: "Ciro", team: "Metizport" },
  { tag: "#2CGRU0JLGR", name: "Coverz", team: "Metizport" },
  { tag: "#2VJCCCQGP", name: "GeRo", team: "NAVI", tw: "gero" },
  { tag: "#80PVPCC29", name: "Enraged", team: "NAVI", tw: "enraged" },
  { tag: "#22CL00PG0", name: "Nowy297", team: "NAVI", tw: "nowy297" },
  { tag: "#8CQURRJJY", name: "Sergeant", team: "Revenant XSpark" },
  { tag: "#2U9P2YJRYP", name: "Super Walk", team: "Revenant XSpark" },
  { tag: "#RGC282C9", name: "X9Jay", team: "Revenant XSpark" },
  { tag: "#2CJJJGUJ20", name: "Ghost T", team: "SKCalalas EA" },
  { tag: "#J99YU9QY", name: "Kuru", team: "SKCalalas EA" },
  { tag: "#9GR89JGRQ", name: "Movess", team: "TalentsLab Academy" },
  { tag: "#8VY8U9QG", name: "Flow", team: "TalentsLab Academy" },
  { tag: "#22V2URV9V", name: "Matchless", team: "TLF Academy" },
  { tag: "#9P9JCQCLG", name: "Cronuxx", team: "TLF Academy" },
  { tag: "#2V9PP2YQ2P", name: "DiuQiang", team: "Trick Of China" },
  { tag: "#2V9PP02U98", name: "XPR", team: "Trick Of China" },
  { tag: "#2V2LUU99QY", name: "DynaMike", team: "Trick Of China" },
  { tag: "#RCRJQG2C", name: "GreenTea", team: "Tygoon Esports" },
  { tag: "#9PG8CYY9P", name: "FatBearCat", team: "Tygoon Esports" },
  { tag: "#L0PQLCLY", name: "Giryun", team: "WWL" },
  { tag: "#2VP8PRVU02", name: "MMA", team: "NAVI" },
  { tag: "#CPJ9C20GV", name: "SusiGuy", tw: "susiguybs" },
  { tag: "#P0PULRC", name: "Trebor", tw: "trebor" },
  { tag: "#PUL8UC02C", name: "Ivanoz7", tw: "ivanoz7_" }
];
// Jugadores del top de clasificatoria (top 200 de Brawlytix y otros, el elo se comprueba con la API oficial): entran siempre en el seguimiento del Top elo
window.CONTENT.eloSeeds = ["#2VJ8JLPQ9Y", "#29UGLJV2G", "#80V0GRGUY", "#9PCQPQCRP", "#2LCYG0C0G", "#8Q990Q8CQ", "#LJYQLGVJP", "#YLU8LUU2Y", "#220QRRLVV", "#2QP8U809C8", "#9L9UR8GCV", "#2R0JLJJ9PP", "#2LLJ8RJRR", "#YCY2PVGUU", "#28RYLL9GQ", "#UVQRUVR0", "#2QG9LQQC8Y", "#RY9YL99JV", "#RP88GPGYG", "#9U0R9UJV8", "#80PVPCC29", "#QUYCVC2", "#2VLYL0JU8P", "#2CUGQR0JU", "#QJRPPYPC", "#8PVGLPULG", "#8UCGYJJ8U", "#2QJ8V09CJV", "#P0CVVQJGQ", "#2LLRJGPVV8", "#8JGCCUCVY", "#CUGVUYPG", "#90UGV009J", "#9RVPL0Q0P", "#99LPQ9JPV", "#PG2R9VYRR", "#L9YLVUGG9", "#2Q08C9LVRQ", "#9QVV9YRP8", "#82GG2RLQG", "#JRQGC8VVQ", "#2QJU2V8CP", "#P09CLUVUR", "#LGQRJ2JQJ", "#2VJ0JQGG00", "#VU89Y8G0", "#9JCG0VY8U", "#2022YP0UR", "#P0LV2PG28", "#2RPV2QQRCY", "#28PU0P9L0", "#9YQGRLC0", "#2CQU9V929C", "#2VCUQC9C9R", "#9J0R0GQL", "#2P9PJC0PL", "#CPJ9C20GV", "#YGVJ9Q20Y", "#2VCPJYRY9J", "#9QVJPYCPY", "#UUJY28UJ", "#GJGVPJ0PY", "#98VJCL2PQ", "#28PLCUPG8", "#LPRJPVQ2J", "#QURVLPG", "#8YUG009PY", "#2J9P2QUVU8", "#9C0GR8C8Q", "#2VGYCR8G20", "#9VYGURLG9", "#9GRLL929J", "#89JRJ0Q99", "#JJ92RGPL", "#RQY8VGLLR", "#PCV0VVG2P", "#2JU2L2R8U", "#Y89P8CL9Q", "#2QQRV2GP2", "#LCP0GCLJ0", "#2Q2JRCJU28", "#2YJCV282C8", "#9PQQ8GQQ", "#9JVULRUP8", "#Q02UPQ2YR", "#R90GJ2YLC", "#2GU80UCP8", "#9UY2UPYQC", "#2LVGCJ2UQR", "#2QVJYJLG0", "#G92JP9CV2", "#2G80L80UG", "#JQPPL9C2R", "#PC0R2CPUJ", "#2VQ8CQUUP8", "#Q0LYU0LY", "#2QCCC29QV", "#8V920P00U", "#RQY99YR08", "#VJ8YGJJ0", "#YPLP20298", "#Q000VYV", "#2CQ82VJYLV", "#8V92UYCJ", "#PVY0PC2G", "#2VLQ29VLLY", "#2Y822YJYJC", "#8G28J88R8", "#9G2JUYCPR", "#Y9QVQJ8J", "#Y8YQU2RY8", "#8LGLCU0C", "#8LQR0UU2", "#2PC0J82GQ", "#LGP2VJRG", "#GU9C99PP", "#29C9UJP8Y", "#9LCCUPV", "#P0Q8YQYQ8", "#2PU0GJPULQ", "#RPL8CVYL", "#90V9VYJ8C", "#PLVC02GYY", "#P00Q9JVU", "#L2U9CCVU", "#RPCVGYJPP", "#2Q0L8JQYL9", "#GGP0Y9CY", "#PJ2QC000G", "#Y8CYVQQ2", "#PCG2Q8202", "#800R0GUCYR", "#2VP8PRVU02", "#GP2J22YGQ", "#YP8P2PJGC", "#2YP8YJQP", "#2QRGQY8UR", "#288QR929", "#C2Q9C8QVQ", "#2UG2C2008Q", "#VYVR9U08", "#8RVLRVYYP", "#20YCY2JGG", "#98VLCPLQ", "#2CYYLLLJU2", "#2VPQQYQ22J", "#GRPLLPLR0", "#GYLLVCV2J", "#YUJ8PJ0LR", "#2L2PJGJPQ", "#8UQ8PJV8Q", "#2VP29CCVUQ", "#JJ09PC0P", "#VRCLJYPY", "#P99RG9VYP", "#8R29PY9RJ", "#GGQ20R29Y", "#2VQCJCVCCP", "#90VQGVL9G", "#R0C9GVCQY", "#88YLVCQRL", "#2LPLPL0PV", "#YC08J29", "#2RCQ82G0PY", "#2VQUCQ28P9", "#GQJ89G88", "#YGJQQ0R2Y", "#2V92J09GYL", "#9RVUUYRJ2", "#YJLJP2228", "#2LP2UULP9Q", "#20L88L2J", "#2CQRVRQPR", "#202GJJR28", "#PRQGUG0PV", "#2QLJJUL0VL", "#VYPQQ0JLL", "#LV2YCGJ9", "#2VQCL0LLCC", "#9QQYYVL99", "#YRP92UYLC", "#CQ00V99", "#22VCPY9UJU", "#8280Y2Y92", "#92CU2LLY9", "#8PVVQ8PGG", "#GGQJ0RYYG", "#Y2VGLR9Y", "#GQR0R8LUU", "#PQPR2GQGJ", "#P8J090U8C", "#9RYLPYVPL", "#2Y99CU22U", "#2V88CCV28R", "#2QQJCYLJ8U", "#VRJLJ9VP", "#R0QVU9CC", "#P0L9Y2P8", "#PJ9VPY8RR", "#PJG8QP2PY", "#P800LV", "#VJ9UQRQJ9", "#2P29UUL9Y", "#J9Q8CV8R", "#80G9LGU299"];

window.CONTENT.patch = {
  date: "2026-11-11",
  name: { es: "Parche de equilibrio · 11 nov 2026", en: "Balance patch · Nov 11, 2026" },
  note: { es: "Resumen propio de las notas publicadas. Los números pueden cambiar con parches rápidos.", en: "Own summary of the published notes. Numbers may change with hotfixes." },
  changes: [
    { br: "VINCE", k: "nerf", es: "Hipercarga: invocaciones 6 → 4 y las mascotas pierden vida un 30 % más rápido.", en: "Hypercharge: spawns 6 → 4 and pets decay 30% faster." },
    { br: "CHESTER", k: "nerf", es: "Sorpresa del Bromista: vida 2250 → 1800; la hipercarga carga el súper un 35 % menos.", en: "Prankster's Surprise health 2250 → 1800; hypercharge super charge −35%." },
    { br: "LOU", k: "nerf", es: "Avalancha: congelación 50 % → 40 %.", en: "Avalanche freeze 50% → 40%." },
    { br: "GALE", k: "nerf", es: "Muro de Viento del Norte: recarga 22 → 26 s y redirección 30 % → 20 %.", en: "North Wind Wall cooldown 22 → 26 s, redirection 30% → 20%." },
    { br: "MR. P", k: "nerf", es: "Refuerzos del Portero: recarga 22 → 26 s y ahora gasta munición.", en: "Porter Reinforcements cooldown 22 → 26 s and now uses ammo." },
    { br: "WENDY", k: "mix", es: "Ataque principal 1000 → 800, pero el escudo sube del 30 % al 38 %.", en: "Main attack 1000 → 800, shield 30% → 38%." },
    { br: "AMBER", k: "nerf", es: "Daño 2100 → 1800 y carga menos súper.", en: "Damage 2100 → 1800 and less Super charge." },
    { br: "MANDY", k: "nerf", es: "Migas de Galleta: devolución del buffie 50 % → 30 %; Caramelizar rediseñado.", en: "Cookie Crumbs buffie refund 50% → 30%; Caramelize reworked." }
  ],
  older: { es: "Parche anterior", en: "Previous patch" },
  olderChanges: [
    { br: "DRACO", k: "buff", es: "Súper 1120 → 1620 de daño.", en: "Super 1120 → 1620 damage." },
    { br: "HANK", k: "buff", es: "Vida 5500 → 6000.", en: "Health 5500 → 6000." },
    { br: "SHELLY", k: "buff", es: "Ataque 300 → 340 y súper 320 → 360 por perdigón.", en: "Main 300 → 340, Super 320 → 360 per pellet." },
    { br: "CHUCK", k: "buff", es: "Recarga 2000 → 1800 ms.", en: "Reload 2000 → 1800 ms." },
    { br: "SHADE", k: "nerf", es: "Vida 3700 → 3400 y súper 6 → 4 s.", en: "Health 3700 → 3400, Super 6 → 4 s." },
    { br: "GUS", k: "nerf", es: "Máximo de espíritus 10 → 3.", en: "Max spirits 10 → 3." }
  ]
};
