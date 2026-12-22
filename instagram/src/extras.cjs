// Historias (1080x1920), portadas de destacadas y foto de perfil.
const { cfg, C, clp, icon, page, tag, eyes, ck, cats, peek, svg, phone, L } = require('./lib.cjs');
const W = 1080, H = 1920;
const SV = Object.fromEntries(cfg.servicios.map((s) => [s.id, s]));
const T = (top, html, o = {}) => `<div class="abs" style="left:${o.left ?? 90}px;top:${top}px;width:${o.w ?? 900}px;${o.css || ''}">${html}</div>`;
const h = (t, size = 110, extra = '') => `<h1 class="h" style="font-size:${size}px;${extra}">${t}</h1>`;
const p = (t, size = 40, extra = '') => `<p class="body" style="font-size:${size}px;${extra}">${t}</p>`;
const lab = (t) => `<div style="display:flex;align-items:center;gap:22px">${tag(t)}${eyes()}</div>`;
// zona segura: nada importante en los 250px de arriba ni los 340px de abajo
const st = (html, theme = 'white') => page(html + `<img class="abs" src="${L(theme === 'white' || theme === 'paper' ? 'wordmark.png' : 'wordmark-blanco.png')}" style="left:90px;top:260px;height:44px">`, { theme, W, H, noHead: true, noFoot: true });

const stories = [
  {
    id: 's01-encuesta',
    html: st(T(420, lab('encuesta')) + T(500, h('¿Tu negocio tiene app?', 120)) +
      T(880, `<div class="card" style="height:300px;display:grid;place-items:center;border-style:dashed;border-width:4px"><span class="mono mute" style="font-size:30px">[ sticker de encuesta: Sí / Todavía no ]</span></div>`) +
      peek(540, 480, 0, 0.62)),
  },
  {
    id: 's02-precio-app',
    html: st(T(420, lab('apps')) + T(500, `<div class="mono" style="font-size:40px;color:#8D8D94">desde</div>`) + T(560, h(clp(SV.apps.desde), 160, 'color:#fff')) +
      T(760, `<div class="mono" style="font-size:38px;color:${C.pink}">+ IVA · Android e iPhone</div>`) +
      T(900, [ck('Publicación en Google Play incluida'), ck('Panel de administración'), ck('El código es tuyo')].join('<div style="height:26px"></div>')) +
      T(1300, `<span class="pill p" style="font-size:36px;padding:22px 34px">Responde APP a esta historia ${icon('arrow-right', 36, '#fff', 2.4)}</span>`), 'ink'),
  },
  {
    id: 's03-mito-quiz',
    html: st(T(420, lab('quiz')) + T(500, h('Una app para Android e iPhone son dos desarrollos.', 96)) +
      T(1000, `<div style="display:flex;gap:24px"><div class="card" style="flex:1;padding:40px;text-align:center"><span class="h" style="font-size:56px">Verdad</span></div><div class="card" style="flex:1;padding:40px;text-align:center;border-color:${C.pink};border-width:4px"><span class="h" style="font-size:56px;color:${C.pink}">Mito</span></div></div>`) +
      T(1250, p('Con Flutter se escribe un solo código para las dos. (Pon aquí el sticker de quiz.)', 34, `color:${C.mute}`))),
  },
  {
    id: 's04-detras',
    html: st(T(420, lab('detrás de cámara')) + T(500, h('Sisi diseña.<br>Noir programa.', 112)) +
      svg(W, H, phone(340, 860, 0.95, 'booking', -3)), 'paper'),
  },
  {
    id: 's05-contacto',
    html: st(T(420, lab('hablemos')) + T(500, h('Cuéntanos tu idea.<br>Te respondemos hoy.', 96, 'color:#fff')) +
      T(900, [['brand-instagram', 'DM a ' + cfg.handle], ['brand-whatsapp', cfg.whatsapp], ['map-pin', cfg.ciudad + ' · todo Chile']].map(([i, t]) => `<div style="display:flex;align-items:center;gap:26px;padding:30px 0;border-bottom:2px solid rgba(255,255,255,.3)">${icon(i, 56, '#fff', 1.8)}<span style="font-size:42px;font-weight:600">${t}</span></div>`).join('')) +
      peek(540, 480, 0, 0.62), 'pinkbg'),
  },
];

const hl = [['apps', 'device-mobile', 'Apps'], ['web', 'world', 'Web'], ['software', 'code', 'Software'], ['ia', 'sparkles', 'IA'], ['casos', 'briefcase', 'Casos'], ['contacto', 'message-circle', 'Contacto']];
const highlights = hl.map(([id, ic, label], k) => ({
  id: 'destacada-' + id,
  html: page(`<div class="abs" style="left:0;top:0;width:${W}px;height:${H}px;display:grid;place-items:center">
      <div style="width:620px;height:620px;border-radius:50%;background:${k === 0 ? C.pink : '#fff'};border:${k === 0 ? 0 : `8px solid ${C.ink}`};display:grid;place-items:center">${icon(ic, 300, k === 0 ? '#fff' : C.ink, 1.5)}</div></div>
      <div class="abs mono" style="left:0;width:${W}px;top:1420px;text-align:center;font-size:44px;color:${C.mute}">{ ${label.toLowerCase()} }</div>`, { theme: 'paper', W, H, noHead: true, noFoot: true }),
}));

const perfil = page(`<div class="abs" style="left:0;top:0;width:1080px;height:1080px;display:grid;place-items:center">
  <img src="${L('isotipo-gatos.png')}" style="width:660px;margin-top:50px"></div>`, { theme: 'white', W: 1080, H: 1080, noHead: true, noFoot: true });

module.exports = { stories, highlights, perfil };
