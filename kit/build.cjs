// Arma kit/index.html: vitrina del kit de marca e Instagram de Sisinoir Dev.
// Uso: node kit/build.cjs  (antes: render.cjs, reels.cjs y la conversión a webp)
const fs = require('fs');
const path = require('path');
const ROOT = path.resolve(__dirname, '..');
const cfg = JSON.parse(fs.readFileSync(path.join(ROOT, 'instagram/src/config.json'), 'utf8'));
const md = fs.readFileSync(path.join(ROOT, 'ESTRATEGIA.md'), 'utf8');
const imgs = fs.readdirSync(path.join(__dirname, 'img')).sort();
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const clp = (n) => '$' + n.toLocaleString('es-CL');
const SV = Object.fromEntries(cfg.servicios.map((s) => [s.id, s]));

const caps = {};
for (const m of md.matchAll(/\*\*(P\d\d) · ([^*]+)\*\*\n((?:> .*\n?)+)/g)) caps[m[1]] = { t: m[2].trim(), c: m[3].replace(/^> ?/gm, '').trim() };
const ids = ['p01-lanzamiento', 'p02-apps', 'p03-nativa-o-webapp', 'p04-cuanto-cuesta-app', 'p05-web', 'p06-cinco-senales', 'p07-caso-milodon', 'p08-software', 'p09-ia', 'p10-proceso', 'p11-integraciones', 'p12-mito-pymes'];
const posts = ids.map((id, i) => { const k = 'P' + String(i + 1).padStart(2, '0'); return { id, k, slides: imgs.filter((f) => f.startsWith(id)), ...caps[k] }; });
const byK = Object.fromEntries(posts.map((p) => [p.k, p]));
const cover = (p) => 'img/' + p.slides[0];
const week = [['P01', 'P02', 'P03'], ['P06', 'P05', 'P07'], ['P04', 'P08', 'P10'], ['P12', 'P09', 'P11']];
const stories = imgs.filter((f) => /^s0/.test(f));
const hls = [['apps', 'Apps'], ['web', 'Web'], ['software', 'Software'], ['ia', 'IA'], ['casos', 'Casos'], ['contacto', 'Contacto']];
const reels = [
  ['reel-1-apps-venta', 'Reel 1 · Venta', 'Tu competencia ya está en el celular de tus clientes.', '18 s', 'Gancho de miedo a quedarse atrás → funciones → Android + iPhone → precio desde → CTA "escribe APP".', 'Tu competencia ya está ahí. ¿Y tú? 📱 Apps Android + iPhone desde $459.990 + IVA. Escribe APP por DM.'],
  ['reel-2-necesitas-app', 'Reel 2 · Informativo', 'No siempre necesitas una app.', '21 s', 'Un estudio de apps diciendo que no siempre hace falta una: rompe la expectativa. Tres preguntas → web app como alternativa → CTA guardar.', 'Un estudio de apps diciéndote que no siempre necesitas una app 🙃 Hazte estas 3 preguntas antes de gastar. Guárdalo 🔖'],
  ['reel-3-error-millones', 'Reel 3 · Informativo + venta', 'El error que hace perder millones en una app.', '20 s', 'Querer todo desde el día 1 contra la versión mínima. Vende el MVP sin decir "MVP".', 'El error más caro al hacer una app: querer todo desde el día 1 💸 Parte con lo mínimo, aprende de tus usuarios y crece con ellos. Escribe APP.'],
  ['reel-4-costos-ocultos', 'Reel 4 · Informativo', 'Lo que nadie te dice antes de hacer una app.', '21 s', 'Cuatro costos que casi nadie cotiza. Posiciona a Sisinoir como el estudio transparente.', '4 costos que casi nadie te cotiza cuando haces una app 👀 Guárdalo antes de pedir presupuesto. Y si quieres uno sin letra chica, escribe APP.'],
];
const comp = [
  ['2x3.cl / ANSWERWEB', 'https://www.2x3.cl/p/precios-desarrollo-aplicacion-movil', 'Apps, web, software, SEO, ciberseguridad', 'Publica rangos de precio: $2 a $10 millones por app'],
  ['Kadev Studio', 'https://clutch.co/profile/kadev', 'Fábrica de software, Biobío', 'Apps web y móviles, consultoría técnica'],
  ['Cox Digital', 'https://clutch.co/profile/cox-digital', 'Estudio en Valparaíso', 'Diseño web y software a medida'],
  ['develoPro', 'https://cl.linkedin.com/company/developroweb', 'Santiago', 'Webs informativas, e-commerce y apps'],
];

const html = `<!DOCTYPE html>
<html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Sisinoir Dev kit Instagram</title>
<meta name="claude:search" content="Kit de lanzamiento de marca e Instagram para un estudio de desarrollo de apps móviles, páginas web y software: vista previa del perfil en un teléfono, paleta blanca minimalista con acento rosa, 12 carruseles con sus textos, dos reels en video, historias, destacados, calendario de cuatro semanas y competencia. Marca con dos gatos, uno blanco y uno negro.">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@600;700;800&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@500;700&display=swap" rel="stylesheet">
<style>
:root{color-scheme:light;--ink:#0B0B0C;--paper:#F5F5F3;--line:#E4E4E0;--mute:#6B6B70;--pink:#FC4185;--pinkd:#D81B65;--blue:#2992C9;--amber:#F6A22A}
*{box-sizing:border-box;min-width:0}
html{scroll-padding-top:72px;scroll-behavior:smooth}
body{margin:0;background:#fff;color:var(--ink);font:16px/1.6 Inter,system-ui,sans-serif;overflow-x:clip}
img,video{max-width:100%;display:block}
a{color:var(--pinkd)}
h1,h2,h3{font-family:Montserrat,sans-serif;font-weight:700;letter-spacing:-.035em;line-height:1.05;margin:0;text-wrap:balance}
h1{font-size:clamp(38px,5.6vw,68px)}h2{font-size:clamp(30px,3.8vw,48px)}h3{font-size:20px}
h1 em,h2 em{font-style:normal;color:var(--pink)}
p{margin:0}
.mono{font-family:'JetBrains Mono',monospace;font-weight:500}
.band{padding:clamp(48px,7vw,104px) max(5vw,16px)}
.in{max-width:1200px;margin:0 auto}
.paper{background:var(--paper)}.ink{background:var(--ink);color:#fff}.ink .muted{color:#A0A0A8}
.lede{font-size:18px;max-width:60ch;margin-top:18px;color:#3A3A3F}.ink .lede{color:#C9C9CE}
.tag{font:500 14px 'JetBrains Mono',monospace;display:inline-flex;gap:8px;align-items:center}
.tag i{font-style:normal;color:var(--pink);font-weight:700}
.tag .e{display:inline-flex;gap:6px;margin-left:6px}.tag .e b{width:8px;height:8px;border-radius:50%;background:var(--blue)}.tag .e b+b{background:var(--amber)}
nav{position:sticky;top:0;z-index:9;background:rgba(255,255,255,.9);backdrop-filter:blur(10px);border-bottom:1px solid var(--line)}
nav .in{display:flex;gap:4px;align-items:center;overflow-x:auto;padding:12px max(5vw,16px);max-width:none}
nav .logo{flex:none;margin-right:16px;height:22px}
nav a{flex:none;color:var(--ink);text-decoration:none;font-weight:600;font-size:14px;padding:8px 12px;border-radius:99px}
nav a:hover,nav a:focus-visible{background:var(--paper);outline:none}
.hero{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,.9fr);gap:56px;align-items:center}
.stats{display:flex;flex-wrap:wrap;gap:36px;margin-top:36px}
.stats div{font:700 38px Montserrat;letter-spacing:-.04em}.stats span{display:block;font:500 14px Inter;color:var(--mute);letter-spacing:0}
.phone{width:min(370px,100%);margin:0 auto;background:#fff;border:7px solid var(--ink);border-radius:52px;padding:10px;box-shadow:16px 20px 0 rgba(11,11,12,.07)}
.screen{border-radius:40px;overflow:hidden;padding:20px 14px 0;background:#fff}
.ph{display:flex;gap:14px;align-items:center}.ph img{width:76px;height:76px;border-radius:50%;border:1px solid var(--line)}
.ph .n{display:flex;gap:14px;text-align:center;font-size:12px}.ph .n b{display:block;font-size:15px}
.bio{font-size:13px;line-height:1.45;margin:10px 0 0;white-space:pre-line}
.hlr{display:flex;gap:10px;margin:14px 0;overflow:hidden}
.hlr figure{margin:0;text-align:center;font-size:11px;flex:none;width:56px}.hlr img{width:56px;height:56px;border-radius:50%;border:1px solid var(--line);margin-bottom:4px;object-fit:cover}
.grid3{display:grid;grid-template-columns:repeat(3,1fr);gap:2px;margin:0 -14px}
.grid3 img{aspect-ratio:3/4;object-fit:cover;width:100%}
.cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:18px;margin-top:40px}
.card{background:#fff;border:1.5px solid var(--line);border-radius:26px;padding:28px}
.ink .card{background:#151517;border-color:#2A2A2E}
.card h3{margin-bottom:10px}
.cats{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:40px;align-items:center;margin-top:40px}
.sw{display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:12px;margin-top:32px}
.sw div{border-radius:20px;padding:72px 16px 14px;font-weight:600;font-size:14px;border:1.5px solid var(--line)}
.sw code{display:block;font-size:13px;opacity:.7}
.svc{display:grid;gap:0;margin-top:36px;border-top:1.5px solid var(--line)}
.svc div{display:grid;grid-template-columns:60px minmax(0,1.2fr) minmax(0,1.4fr) auto;gap:20px;align-items:baseline;padding:22px 0;border-bottom:1.5px solid var(--line)}
.svc .n{font:500 15px 'JetBrains Mono';color:var(--mute)}.svc div:first-child .n{color:var(--pink)}
.svc h3{font-size:26px}.svc div:first-child h3{font-size:32px}
.svc .p{font:700 20px Montserrat;white-space:nowrap}
@media(max-width:760px){.svc div{grid-template-columns:40px 1fr}.svc div>p,.svc .p{grid-column:2}}
.post{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,1fr);gap:40px;padding:44px 0;border-top:1.5px solid var(--line);align-items:start}
.track{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;gap:10px;border-radius:22px;scrollbar-width:none}
.track::-webkit-scrollbar{display:none}
.track img{flex:0 0 100%;scroll-snap-align:start;border-radius:22px;aspect-ratio:4/5;object-fit:cover;width:100%;border:1.5px solid var(--line)}
.ctl{display:flex;justify-content:space-between;align-items:center;margin-top:12px}
.ctl button{width:44px;height:44px;border-radius:50%;border:1.5px solid var(--ink);background:#fff;color:var(--ink);font-size:18px;cursor:pointer}
.ctl button:hover{background:var(--ink);color:#fff}
.ctl button:focus-visible,.cbtn:focus-visible{outline:3px solid var(--pink);outline-offset:2px}
.ctl span{font:500 14px 'JetBrains Mono';color:var(--mute)}
.cap{background:var(--paper);border-radius:22px;padding:24px;white-space:pre-line;font-size:15px;line-height:1.6}
.cbtn{margin-top:14px;min-height:44px;padding:0 22px;border:0;border-radius:99px;background:var(--ink);color:#fff;font:700 15px Inter;cursor:pointer}
.k{display:inline-block;font:700 13px 'JetBrains Mono';padding:5px 12px;border-radius:99px;background:var(--pink);color:#fff}
.reels{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:36px;margin-top:40px}
.reel{display:grid;grid-template-columns:minmax(0,220px) minmax(0,1fr);gap:24px;align-items:start}
.reel video{width:100%;aspect-ratio:9/16;border-radius:22px;background:#000;border:1.5px solid #2A2A2E}
.reel .cap{background:#151517;color:#fff;margin-top:14px;font-size:14px}
@media(max-width:560px){.reel{grid-template-columns:1fr}.reel video{max-width:280px}}
.cal{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px;margin-top:32px}
.cal .h{font:500 14px 'JetBrains Mono';color:var(--mute)}
.cal .w{grid-column:1/-1;font:700 18px Montserrat;margin-top:18px}
.cal a{display:flex;gap:12px;align-items:center;background:#fff;color:var(--ink);text-decoration:none;border-radius:18px;padding:10px;font-weight:600;font-size:14px;border:1.5px solid var(--line)}
.cal a:hover{border-color:var(--ink)}
.cal a img{width:52px;border-radius:10px;aspect-ratio:4/5;object-fit:cover;flex:none}
.row{display:flex;gap:14px;overflow-x:auto;padding-bottom:8px;scroll-snap-type:x mandatory}
.row img{flex:none;width:210px;border-radius:18px;scroll-snap-align:start;border:1.5px solid var(--line)}
.hl{display:flex;flex-wrap:wrap;gap:24px;margin-top:26px}
.hl figure{margin:0;text-align:center;font-weight:600;font-size:14px}.hl img{width:96px;height:96px;border-radius:50%;margin-bottom:8px;border:1.5px solid var(--line);object-fit:cover}
.tw{overflow-x:auto;margin-top:30px}
table{border-collapse:collapse;width:100%;font-size:15px}
th,td{text-align:left;padding:14px 12px;border-bottom:1.5px solid var(--line);vertical-align:top}
th{font:500 13px 'JetBrains Mono';color:var(--mute)}
.todo{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:14px;margin-top:30px}
.todo div{background:#fff;color:var(--ink);border-radius:20px;padding:22px;font-weight:500}
footer{padding:36px max(5vw,16px);font-size:13px;color:var(--mute);display:flex;gap:16px;align-items:center;flex-wrap:wrap}
@media(max-width:860px){.hero,.post,.cats{grid-template-columns:1fr}.cal{grid-template-columns:1fr}.cal .h{display:none}}
@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}}
@media(max-width:600px){table{font-size:13px}.stack thead{display:none}.stack tr{display:grid;padding-block:10px}.stack td{display:flow-root;border:0;padding:3px 0;padding-inline-start:8em;text-align:start}.stack td::before{content:attr(data-l);float:inline-start;width:7.5em;margin-inline-start:-8em;white-space:normal;opacity:.6}.stack td:empty{display:none}}
</style><script>new MutationObserver(()=>{for(const c of document.querySelectorAll('.stack td:not([data-l])')){let i=0,p=c;while(p=p.previousElementSibling)i+=p.colSpan;c.dataset.l=c.closest('table').rows[0].cells[i]?.textContent||''}}).observe(document,{childList:true,subtree:true})</script></head>
<body>
<nav><div class="in"><img class="logo" src="img/wordmark.webp" alt="Sisinoir Dev">${[['marca', 'Marca'], ['servicios', 'Servicios'], ['reels', 'Reels'], ['feed', 'Publicaciones'], ['calendario', 'Calendario'], ['historias', 'Historias'], ['competencia', 'Competencia'], ['pendientes', 'Pendientes']].map(([h, t]) => `<a href="#${h}">${t}</a>`).join('')}</div></nav>

<section class="band"><div class="in hero">
  <div>
    <span class="tag"><i>{</i>kit de lanzamiento · instagram<i>}</i><span class="e"><b></b><b></b></span></span>
    <h1 style="margin-top:22px">Diseñamos y programamos <em>apps</em>, webs y software.</h1>
    <p class="lede">La marca que reemplaza a Vantta Code: más blanca, más seria, más simple. Incluye 12 publicaciones con sus textos, ${reels.length} reels, historias, destacados, foto de perfil y el calendario del primer mes. Las apps móviles van primero.</p>
    <div class="stats"><div>12<span>publicaciones</span></div><div>${imgs.filter((f) => /^p\d/.test(f)).length}<span>láminas</span></div><div>${reels.length}<span>reels</span></div><div>${stories.length}<span>historias</span></div></div>
  </div>
  <div class="phone"><div class="screen">
    <div class="ph"><img src="img/foto-perfil.webp" alt="Foto de perfil: los dos gatos"><div class="n"><div><b>12</b>posts</div><div><b>0</b>seguidores</div><div><b>0</b>seguidos</div></div></div>
    <div class="bio"><strong>Sisinoir Dev · Apps y Web</strong>
Apps móviles, webs y software a medida 🐈🐈‍⬛
Sisi diseña · Noir programa
Apps Android + iPhone desde ${clp(SV.apps.desde)}
📍 ${esc(cfg.ciudad)} → todo Chile</div>
    <div class="hlr">${hls.map(([id, n]) => `<figure><img src="img/destacada-${id}.webp" alt="">${n}</figure>`).join('')}</div>
    <div class="grid3">${[...posts].reverse().map((p) => `<img src="${cover(p)}" alt="${esc(p.t)}">`).join('')}</div>
  </div></div>
</div></section>

<section class="band paper" id="marca"><div class="in">
  <span class="tag"><i>{</i>marca<i>}</i><span class="e"><b></b><b></b></span></span>
  <h2 style="margin-top:16px">Dos gatos, una forma de trabajar.</h2>
  <div class="cats">
    <img src="img/isotipo-gatos.webp" alt="Isotipo: gata blanca de línea y gato negro" style="width:min(420px,100%);margin:0 auto">
    <div>
      <p class="lede" style="margin-top:0"><b>Sisi</b>, la gata blanca de línea, diseña: que se vea bien y se entienda a la primera. <b>Noir</b>, el gato negro, programa: que funcione rápido y no se caiga. Es la historia que cuenta todo el contenido.</p>
      <p class="lede">El logo es un raster hecho con IA: falta vectorizarlo. En tamaños chicos el wordmark no se lee, así que la foto de perfil lleva solo los gatos.</p>
    </div>
  </div>
  <div class="sw">${[['#FFFFFF', 'Blanco · 70%', '#0B0B0C'], ['#F5F5F3', 'Papel', '#0B0B0C'], ['#0B0B0C', 'Tinta · 20%', '#fff'], ['#FC4185', 'Rosa {DEV} · 10%', '#fff'], ['#2992C9', 'Ojo azul', '#fff'], ['#F6A22A', 'Ojo ámbar', '#0B0B0C']].map(([c, n, f]) => `<div style="background:${c};color:${f}">${n}<code>${c}</code></div>`).join('')}</div>
  <div class="cards">
    <div class="card"><div style="font:700 36px/1 Montserrat;letter-spacing:-.04em">Montserrat</div><p class="muted" style="margin-top:10px">Titulares. La misma geometría del wordmark.</p></div>
    <div class="card"><div style="font:600 32px/1 Inter">Inter</div><p class="muted" style="margin-top:10px">Textos largos, legibles en el celular.</p></div>
    <div class="card"><div class="mono" style="font-size:28px;line-height:1"><span style="color:var(--pink)">{</span> dev <span style="color:var(--pink)">}</span></div><p class="muted" style="margin-top:10px">JetBrains Mono para etiquetas y datos.</p></div>
  </div>
</div></section>

<section class="band" id="servicios"><div class="in">
  <span class="tag"><i>{</i>servicios<i>}</i><span class="e"><b></b><b></b></span></span>
  <h2 style="margin-top:16px">Apps primero. Lo demás, bien hecho.</h2>
  <p class="lede">${esc(cfg.notaPrecios)} Precios heredados de Vantta Code: validar antes de publicar.</p>
  <div class="svc">${cfg.servicios.map((s, k) => `<div><span class="n">0${k + 1}</span><h3>${esc(s.nombre)}</h3><p>${esc(s.claim)}</p><span class="p">${s.desde ? 'desde ' + clp(s.desde) : 'a medida'}</span></div>`).join('')}</div>
</div></section>

<section class="band ink" id="reels"><div class="in">
  <span class="tag" style="color:#fff"><i>{</i>reels<i>}</i><span class="e"><b></b><b></b></span></span>
  <h2 style="margin-top:16px">Cuatro reels con gancho, listos para subir.</h2>
  <p class="lede">Vienen sin audio a propósito: al subirlos, agrega un audio en tendencia desde Instagram a volumen bajo. La portada es el cuadro del gancho.</p>
  <div class="reels">${reels.map(([f, k, hook, d, why, cap]) => `<div class="reel"><video src="video/${f}.mp4" poster="img/${f}-portada.webp" controls muted loop playsinline preload="none"></video><div><span class="k">${k} · ${d}</span><h3 style="font-size:24px;margin:12px 0 10px;color:#fff">"${esc(hook)}"</h3><p class="muted" style="font-size:15px">${esc(why)}</p><div class="cap">${esc(cap)}</div></div></div>`).join('')}</div>
</div></section>

<section class="band" id="feed"><div class="in">
  <span class="tag"><i>{</i>feed<i>}</i><span class="e"><b></b><b></b></span></span>
  <h2 style="margin-top:16px">12 publicaciones con su caption.</h2>
  <p class="lede">Desliza cada carrusel y copia el texto tal cual.</p>
  ${posts.map((p, i) => `<article class="post" id="${p.id}"><div><div class="track" id="t${i}">${p.slides.map((s, k) => `<img src="img/${s}" alt="${esc(p.t)}, lámina ${k + 1}" loading="${i < 2 ? 'eager' : 'lazy'}">`).join('')}</div>${p.slides.length > 1 ? `<div class="ctl"><button id="pv${i}" aria-label="Anterior">←</button><span id="n${i}">1 / ${p.slides.length}</span><button id="nx${i}" aria-label="Siguiente">→</button></div>` : ''}</div>
  <div><span class="k">${p.k}</span><h3 style="font-size:28px;margin:12px 0 18px">${esc(p.t)}</h3><div class="cap" id="c${i}">${esc(p.c)}</div><button class="cbtn" id="cb${i}">Copiar caption</button></div></article>`).join('')}
</div></section>

<section class="band paper" id="calendario"><div class="in">
  <span class="tag"><i>{</i>calendario<i>}</i><span class="e"><b></b><b></b></span></span>
  <h2 style="margin-top:16px">Primer mes: 3 posts y 1 reel por semana.</h2>
  <p class="lede">Un reel cada jueves: R1, R2, R3 y R4. El primer día conviene subir P01, P02 y P03 juntas para que el perfil no se vea vacío.</p>
  <div class="cal"><div class="h">Lunes</div><div class="h">Miércoles</div><div class="h">Viernes</div>${week.map((w, i) => `<div class="w">Semana ${i + 1}</div>${w.map((k) => `<a href="#${byK[k].id}"><img src="${cover(byK[k])}" alt="">${k} · ${esc(byK[k].t)}</a>`).join('')}`).join('')}</div>
</div></section>

<section class="band" id="historias"><div class="in">
  <span class="tag"><i>{</i>historias<i>}</i><span class="e"><b></b><b></b></span></span>
  <h2 style="margin-top:16px">Historias y destacadas.</h2>
  <p class="lede">La encuesta y el quiz dejan espacio para los stickers nativos de Instagram.</p>
  <div class="row" style="margin-top:28px">${stories.map((s) => `<img src="img/${s}" alt="Historia">`).join('')}</div>
  <div class="hl">${[['foto-perfil.webp', 'Foto de perfil'], ...hls.map(([id, n]) => [`destacada-${id}.webp`, n])].map(([f, n]) => `<figure><img src="img/${f}" alt="">${n}</figure>`).join('')}</div>
</div></section>

<section class="band paper" id="competencia"><div class="in">
  <span class="tag"><i>{</i>competencia<i>}</i><span class="e"><b></b><b></b></span></span>
  <h2 style="margin-top:16px">Todos dicen "hacemos de todo".</h2>
  <p class="lede">Los estudios chilenos comunican con estética corporativa genérica y casi ninguno muestra precio. Sisinoir Dev se diferencia con foco en apps, precio "desde" visible, personaje propio y contenido honesto.</p>
  <div class="tw"><table class="stack"><thead><tr><th>Estudio</th><th>Perfil</th><th>Qué destacan</th></tr></thead><tbody>${comp.map(([n, u, a, b]) => `<tr><td><a href="${u}" style="font-weight:700">${n}</a></td><td>${a}</td><td>${b}</td></tr>`).join('')}</tbody></table></div>
</div></section>

<section class="band ink" id="pendientes"><div class="in">
  <h2>Lo que falta de tu lado.</h2>
  <div class="todo">${['Confirmar el usuario @sisinoir.dev en Instagram.', 'Validar precios y el WhatsApp ' + esc(cfg.whatsapp) + ' (heredados de Vantta Code).', 'Vectorizar el logo en SVG.', 'Confirmar qué casos de Vantta Code se muestran como Sisinoir Dev.', 'Publicar en Vantta Code el aviso del cambio de marca.', 'Web en Astro: espera la plantilla de referencia.'].map((t) => `<div>${t}</div>`).join('')}</div>
</div></section>
<footer><img src="img/isotipo-gatos.webp" alt="" style="width:40px">Kit generado desde el repositorio sisinoirdev. Edita instagram/src/config.json y regenera las gráficas. Las pantallas de los teléfonos son ejemplos.</footer>

<script>{
const n=${posts.length};
for(let i=0;i<n;i++){
  const t=document.getElementById('t'+i),pv=document.getElementById('pv'+i),nx=document.getElementById('nx'+i),lb=document.getElementById('n'+i);
  if(pv){const tot=t.children.length,go=d=>{const k=Math.max(0,Math.min(tot-1,Math.round(t.scrollLeft/t.clientWidth)+d));t.children[k].scrollIntoView({behavior:'smooth',block:'nearest',inline:'start'})};
    pv.addEventListener('click',()=>go(-1));nx.addEventListener('click',()=>go(1));
    t.tabIndex=0;t.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){e.preventDefault();go(1)}if(e.key==='ArrowLeft'){e.preventDefault();go(-1)}});
    t.addEventListener('scroll',()=>{lb.textContent=(Math.round(t.scrollLeft/t.clientWidth)+1)+' / '+tot},{passive:true});}
  const b=document.getElementById('cb'+i),c=document.getElementById('c'+i);
  b.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(c.textContent);b.textContent='Copiado'}catch(e){const r=document.createRange();r.selectNodeContents(c);const s=getSelection();s.removeAllRanges();s.addRange(r);b.textContent='Texto seleccionado: copia con Ctrl+C'}setTimeout(()=>b.textContent='Copiar caption',2500)});
}
}</script>
</body></html>`;
fs.writeFileSync(path.join(__dirname, 'index.html'), html);
console.log('kit/index.html', (html.length / 1024).toFixed(0) + ' KB', Object.keys(caps).length, 'captions');
