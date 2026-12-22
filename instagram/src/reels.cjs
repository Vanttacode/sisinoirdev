// Reels animados (1080x1920, 30 fps). Cada escena es HTML con animaciones CSS;
// el render congela todas las animaciones y avanza el reloj cuadro a cuadro.
// Uso: node instagram/src/reels.cjs [r1|r2]
const fs = require('fs');
const os = require('os');
const path = require('path');
const { execFileSync } = require('child_process');
const { chromium } = require('playwright');
const { cfg, C, clp, icon, css, tag, eyes, svg, phone, L } = require('./lib.cjs');
const W = 1080, H = 1920, FPS = 30;
const OUT = path.resolve(__dirname, '../out/reels');
const SV = Object.fromEntries(cfg.servicios.map((s) => [s.id, s]));

const anim = `
@keyframes vis{0%{opacity:0}2%{opacity:1}98%{opacity:1}100%{opacity:0}}
@keyframes up{from{opacity:0;transform:translateY(70px)}to{opacity:1;transform:none}}
@keyframes pop{0%{opacity:0;transform:scale(.6)}70%{transform:scale(1.06)}100%{opacity:1;transform:scale(1)}}
@keyframes fade{from{opacity:0}to{opacity:1}}
@keyframes slideL{from{opacity:0;transform:translateX(420px) rotate(8deg)}to{opacity:1;transform:none}}
@keyframes strike{from{width:0}to{width:100%}}
@keyframes grow{from{transform:scaleX(0)}to{transform:scaleX(1)}}
@keyframes bob{0%,100%{transform:translateY(0)}50%{transform:translateY(-14px)}}
.sc{position:absolute;inset:0;opacity:0}
.a{opacity:0}
`;
// escena visible entre s y e (segundos)
const scene = (s, e, html, bg = '#fff', color = C.ink) => `<div class="sc ${bg === C.ink ? 'ink' : ''}" style="background:${bg};color:${color};animation:vis ${e - s}s linear ${s}s both">${html}</div>`;
// elemento con entrada en t (segundos absolutos)
const A = (t, kind, html, style = '', dur = 0.55) => `<div class="a" style="animation:${kind} ${dur}s cubic-bezier(.2,.8,.2,1) ${t}s both;${style}">${html}</div>`;
const box = (top, html, o = {}) => `<div class="abs" style="left:${o.left ?? 90}px;top:${top}px;width:${o.w ?? 900}px;${o.css || ''}">${html}</div>`;
const h = (t, size, extra = '') => `<div class="h" style="font-size:${size}px;${extra}">${t}</div>`;
const lab = (t) => `<div style="display:flex;align-items:center;gap:22px">${tag(t)}${eyes()}</div>`;
const wm = (dark) => `<img class="abs" src="${L(dark ? 'wordmark-blanco.png' : 'wordmark.png')}" style="left:90px;top:200px;height:44px;z-index:5">`;
const words = (t0, text, size, step = 0.14, extra = '') => `<div class="h" style="font-size:${size}px;${extra}">${text.split(' ').map((w, k) => `<span class="a" style="display:inline-block;margin-right:.24em;animation:up .5s cubic-bezier(.2,.8,.2,1) ${(t0 + k * step).toFixed(2)}s both">${w}</span>`).join('')}</div>`;
const catsBottom = (t) => A(t, 'up', `<img src="${L('isotipo-gatos.png')}" style="width:520px;display:block">`, 'position:absolute;left:280px;bottom:-140px', 0.7);
const doc = (dur, body) => `<!doctype html><html><head><meta charset="utf-8"><style>${css(W, H)}${anim}</style></head><body>${body}
<div class="abs" style="left:0;top:0;height:8px;width:${W}px;background:${C.pink};transform-origin:left;animation:grow ${dur}s linear 0s both;z-index:9;opacity:.9"></div></body></html>`;

// ───────── Reel 1 · venta (apps) ─────────
const r1dur = 18;
const feat = [['shop', 'Pedidos y pagos', 'shopping-cart'], ['booking', 'Reservas', 'calendar-event'], ['notif', 'Notificaciones', 'bell']];
const reel1 = doc(r1dur, [
  scene(0, 2.9, wm(false) + box(560, words(0.15, 'Tu competencia ya está en el celular de tus clientes.', 112, 0.13)) +
    box(1180, A(1.6, 'fade', `<div class="mono" style="font-size:34px;color:${C.mute}">// y no es una exageración</div>`))),
  scene(2.9, 4.6, `<div class="abs" style="inset:0;display:grid;place-items:center">${A(2.95, 'pop', h('¿Y tú?', 260, 'color:#fff'))}</div>`, C.pink, '#fff'),
  ...feat.map(([sc, label, ic], k) => {
    const s = 4.6 + k * 1.6, e = s + 1.6;
    return scene(s, e, wm(false) + box(330, A(s + 0.05, 'up', lab('tu app puede')) + A(s + 0.15, 'up', `<div style="display:flex;align-items:center;gap:26px;margin-top:24px">${icon(ic, 96, C.pink, 1.8)}${h(label, 104)}</div>`)) +
      `<div class="a" style="position:absolute;left:0;top:0;animation:${k === 0 ? 'slideL' : 'fade'} .6s cubic-bezier(.2,.8,.2,1) ${s}s both">${svg(W, H, phone(300, 720, 1.3, sc, k % 2 ? 3 : -3))}</div>`);
  }),
  scene(9.4, 12, wm(false) + box(520, A(9.5, 'up', h('Android<br>+ iPhone.', 150))) +
    box(940, A(10.1, 'up', h('Un solo desarrollo.', 84, `color:${C.pink}`))) +
    box(1180, A(10.6, 'fade', `<div style="display:flex;gap:46px;font-family:I;font-weight:700;font-size:40px"><span style="display:flex;gap:14px;align-items:center">${icon('brand-android', 60, C.ink, 1.8)} Google Play</span><span style="display:flex;gap:14px;align-items:center">${icon('brand-apple', 60, C.ink, 1.8)} App Store</span></div>`))),
  scene(12, 15, wm(true) + box(560, A(12.1, 'fade', `<div class="mono" style="font-size:46px;color:#8D8D94">desde</div>`)) +
    box(640, A(12.25, 'pop', h(clp(SV.apps.desde), 190, 'color:#fff'))) +
    box(870, A(12.6, 'fade', `<div class="mono" style="font-size:46px;color:${C.pink}">+ IVA</div>`)) +
    box(1040, A(13.1, 'up', `<div style="display:flex;align-items:center;gap:22px;font-size:46px;font-weight:600">${icon('check', 56, C.pink, 3)} Google Play incluido</div>`) +
      A(13.5, 'up', `<div style="display:flex;align-items:center;gap:22px;font-size:46px;font-weight:600;margin-top:24px">${icon('check', 56, C.pink, 3)} El código es tuyo</div>`)), C.ink, '#fff'),
  scene(15, r1dur, wm(false) + box(480, A(15.1, 'up', h('Escribe <span style="color:' + C.pink + '">APP</span><br>por DM.', 150))) +
    box(900, A(15.6, 'fade', `<div class="mono" style="font-size:42px;color:${C.mute}">${cfg.handle}</div>`)) + catsBottom(15.9)),
].join(''));

// ───────── Reel 2 · informativo (¿necesitas app?) ─────────
const r2dur = 21;
const qs = [['bell', '¿Las notificaciones son el centro de tu negocio?'], ['camera', '¿Usas cámara o GPS todo el tiempo?'], ['wifi-off', '¿Tiene que funcionar sin internet?']];
const reel2 = doc(r2dur, [
  scene(0, 3, wm(false) + box(560, A(0.1, 'up', h('No siempre', 150)) + A(0.35, 'up', h('necesitas', 150)) +
    `<div class="a" style="position:relative;display:inline-block;animation:up .5s cubic-bezier(.2,.8,.2,1) .6s both">${h('una app.', 150, `color:${C.pink}`)}<div style="position:absolute;left:0;top:52%;height:16px;background:${C.ink};border-radius:8px;animation:strike .45s ease-out 1.5s both"></div></div>`) +
    box(1250, A(1.9, 'fade', `<div class="mono" style="font-size:36px;color:${C.mute}">// y te lo dice alguien que las hace</div>`))),
  scene(3, 4.8, wm(true) + box(640, A(3.05, 'up', h('Hazte estas<br><span style="color:' + C.pink + '">3 preguntas</span><br>antes de gastar.', 120, 'color:#fff'))), C.ink, '#fff'),
  ...qs.map(([ic, q], k) => {
    const s = 4.8 + k * 3.4, e = s + 3.4;
    return scene(s, e, wm(false) + box(420, A(s + 0.05, 'pop', `<div class="h" style="font-size:300px;color:${C.pink};line-height:.8">0${k + 1}</div>`)) +
      `<div class="abs" style="right:90px;top:440px">${A(s + 0.2, 'fade', `<div style="animation:bob 2s ease-in-out infinite">${icon(ic, 200, C.ink, 1.3)}</div>`)}</div>` +
      box(800, words(s + 0.3, q, 104, 0.09)) +
      box(1340, A(s + 1.6, 'fade', `<div class="mono" style="font-size:38px;color:${C.mute}">sí → app nativa · no → sigue</div>`)), k === 1 ? C.paper : '#fff');
  }),
  scene(15, 18.4, wm(true) + box(460, A(15.1, 'up', lab('¿respondiste no a las 3?'))) +
    box(560, A(15.3, 'up', h('Una <span style="color:' + C.pink + '">web app</span> te basta.', 132, 'color:#fff'))) +
    box(1000, A(16, 'up', `<div style="display:flex;align-items:center;gap:22px;font-size:44px;font-weight:600">${icon('check', 54, C.pink, 3)} Se instala desde el navegador</div>`) +
      A(16.4, 'up', `<div style="display:flex;align-items:center;gap:22px;font-size:44px;font-weight:600;margin-top:24px">${icon('check', 54, C.pink, 3)} Sin revisión de tiendas</div>`) +
      A(16.8, 'up', `<div style="display:flex;align-items:center;gap:22px;font-size:44px;font-weight:600;margin-top:24px">${icon('check', 54, C.pink, 3)} Cuesta bastante menos</div>`)), C.ink, '#fff'),
  scene(18.4, r2dur, wm(false) + box(460, A(18.5, 'up', `<div style="display:flex;align-items:center;gap:26px">${icon('bookmark', 110, C.pink, 1.8)}${h('Guárdalo.', 150)}</div>`)) +
    box(720, A(19, 'up', `<div class="body" style="font-size:48px">Y mándaselo a quien está pensando en hacer una app.</div>`)) +
    box(1000, A(19.4, 'fade', `<div class="mono" style="font-size:42px;color:${C.mute}">${cfg.handle}</div>`)) + catsBottom(19.6)),
].join(''));


// ───────── Reel 3 · el error de los millones (MVP) ─────────
const r3dur = 20;
const all = ['Login', 'Chat', 'Pagos', 'Mapa', 'Puntos', 'Reseñas', 'Cupones', 'Tienda', 'Agenda', 'Perfil', 'Ranking', 'Blog'];
const reel3 = doc(r3dur, [
  scene(0, 3.2, wm(false) + box(520, words(0.1, 'El error que hace perder millones en una app.', 120, 0.12)) +
    box(1200, A(1.8, 'fade', `<div class="mono" style="font-size:36px;color:${C.mute}">// lo vemos todo el tiempo</div>`))),
  scene(3.2, 7, wm(false) + box(380, A(3.25, 'up', lab('el error'))) + box(460, A(3.35, 'up', h('Querer todo<br>desde el día 1.', 110))) +
    box(820, `<div style="display:flex;flex-wrap:wrap;gap:16px">${all.map((t, k) => A(3.9 + k * 0.17, 'pop', `<span class="pill o" style="font-size:36px">${t}</span>`, '', 0.35)).join('')}</div>`) +
    box(1300, A(6, 'fade', `<div class="mono" style="font-size:38px;color:${C.pink}">= meses de desarrollo y millones</div>`))),
  scene(7, 10.4, `<div class="abs" style="inset:0;display:grid;place-items:center;text-align:center;padding:0 90px">${A(7.05, 'pop', h('Y al final la gente usa 2 funciones.', 120, 'color:#fff'))}</div>`, C.pink, '#fff'),
  scene(10.4, 14.6, wm(false) + box(380, A(10.45, 'up', lab('lo que conviene'))) + box(460, A(10.55, 'up', h('Una versión mínima <span style="color:' + C.pink + '">de verdad</span>.', 110))) +
    box(860, `<div style="display:flex;flex-wrap:wrap;gap:16px">${['Login', 'Pedidos', 'Avisos'].map((t, k) => A(11.3 + k * 0.25, 'pop', `<span class="pill k" style="font-size:40px">${t}</span>`, '', 0.4)).join('')}</div>`) +
    box(1060, A(12.4, 'up', `<div class="body" style="font-size:44px">Lo justo para resolver el problema principal. Después creces con lo que tus usuarios piden.</div>`))),
  scene(14.6, 17.4, wm(true) + box(560, A(14.7, 'up', h('Menos plata.<br>Menos tiempo.<br><span style="color:' + C.pink + '">Más ventas.</span>', 130, 'color:#fff'))), C.ink, '#fff'),
  scene(17.4, r3dur, wm(false) + box(460, A(17.5, 'up', h('Escribe <span style="color:' + C.pink + '">APP</span>', 150))) +
    box(660, A(17.9, 'up', `<div class="body" style="font-size:48px">y armamos juntos la versión mínima de tu idea.</div>`)) +
    box(900, A(18.3, 'fade', `<div class="mono" style="font-size:42px;color:${C.mute}">${cfg.handle}</div>`)) + catsBottom(18.4)),
].join(''));

// ───────── Reel 4 · costos ocultos ─────────
const r4dur = 21;
const hidden = [['brand-apple', 'Apple cobra todos los años', 'Si no renuevas la cuenta, tu app sale de la App Store.'], ['server', 'Los servidores crecen contigo', 'Parten gratis, pero suben con el uso.'], ['tool', 'La mantención no es opcional', 'Android e iPhone cambian cada año. Calcula 15% a 20% anual.'], ['clock', 'Las tiendas revisan tu app', 'Apple puede rechazarla. Hay que contar con ese tiempo.']];
const reel4 = doc(r4dur, [
  scene(0, 3, wm(false) + box(520, words(0.1, 'Lo que nadie te dice antes de hacer una app.', 124, 0.12)) +
    box(1200, A(1.8, 'fade', `<div class="mono" style="font-size:36px;color:${C.mute}">// 4 costos que casi nadie cotiza</div>`))),
  ...hidden.map(([ic, a, b], k) => {
    const s = 3 + k * 3.3, e = s + 3.3;
    return scene(s, e, wm(k % 2 === 1) + box(400, A(s + 0.05, 'pop', `<div class="h" style="font-size:280px;color:${C.pink};line-height:.8">0${k + 1}</div>`)) +
      `<div class="abs" style="right:90px;top:420px">${A(s + 0.2, 'fade', icon(ic, 190, k % 2 ? '#fff' : C.ink, 1.3))}</div>` +
      box(760, words(s + 0.25, a, 100, 0.08, k % 2 ? 'color:#fff' : '')) +
      box(1150, A(s + 1.2, 'up', `<div class="body" style="font-size:44px">${b}</div>`)), k % 2 ? C.ink : '#fff', k % 2 ? '#fff' : C.ink);
  }),
  scene(16.2, 18.6, `<div class="abs" style="inset:0;display:grid;place-items:center;text-align:center;padding:0 90px">${A(16.25, 'pop', h('Nosotros te los decimos <u style="text-decoration-thickness:12px;text-underline-offset:16px">antes</u> de empezar.', 112, 'color:#fff'))}</div>`, C.pink, '#fff'),
  scene(18.6, r4dur, wm(false) + box(460, A(18.7, 'up', `<div style="display:flex;align-items:center;gap:26px">${icon('bookmark', 110, C.pink, 1.8)}${h('Guárdalo.', 150)}</div>`)) +
    box(720, A(19.1, 'up', `<div class="body" style="font-size:48px">Y si quieres una cotización sin letra chica, escribe APP.</div>`)) +
    box(1000, A(19.5, 'fade', `<div class="mono" style="font-size:42px;color:${C.mute}">${cfg.handle}</div>`)) + catsBottom(19.6)),
].join(''));

const reels = { r1: { html: reel1, dur: r1dur, name: 'reel-1-apps-venta' }, r2: { html: reel2, dur: r2dur, name: 'reel-2-necesitas-app' }, r3: { html: reel3, dur: r3dur, name: 'reel-3-error-millones' }, r4: { html: reel4, dur: r4dur, name: 'reel-4-costos-ocultos' } };

(async () => {
  const which = process.argv[2] ? [process.argv[2]] : Object.keys(reels);
  fs.mkdirSync(OUT, { recursive: true });
  const b = await chromium.launch();
  const pg = await b.newPage({ viewport: { width: W, height: H } });
  for (const id of which) {
    const r = reels[id];
    const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'reel-'));
    fs.writeFileSync(path.join(tmp, 'r.html'), r.html);
    await pg.goto('file://' + path.join(tmp, 'r.html'), { waitUntil: 'load' });
    await pg.evaluate(() => document.fonts.ready);
    await pg.evaluate(() => document.getAnimations().forEach((a) => a.pause()));
    const n = Math.round(r.dur * FPS);
    for (let f = 0; f < n; f++) {
      await pg.evaluate((ms) => document.getAnimations().forEach((a) => { a.currentTime = ms; }), (f * 1000) / FPS);
      await pg.screenshot({ path: path.join(tmp, `f${String(f).padStart(4, '0')}.jpg`), type: 'jpeg', quality: 92 });
    }
    // portada: cuadro del gancho
    fs.copyFileSync(path.join(tmp, `f${String(Math.round(1.9 * FPS)).padStart(4, '0')}.jpg`), path.join(OUT, r.name + '-portada.jpg'));
    execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-framerate', String(FPS), '-i', path.join(tmp, 'f%04d.jpg'),
      '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '18', '-preset', 'medium', '-movflags', '+faststart', path.join(OUT, r.name + '.mp4')]);
    fs.rmSync(tmp, { recursive: true, force: true });
    console.log('✓', r.name + '.mp4', n, 'cuadros');
  }
  await b.close();
})();
