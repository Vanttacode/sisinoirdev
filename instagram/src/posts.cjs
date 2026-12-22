// Publicaciones del feed (1080x1350). Cada post = lista de slides HTML.
const { cfg, C, clp, icon, page, tag, eyes, ck, cats, peek, svg, phone, browser, codeWin, node, L } = require('./lib.cjs');

const SV = Object.fromEntries(cfg.servicios.map((s) => [s.id, s]));
const W = 1080, H = 1350;
// bloque de texto posicionado
const T = (top, html, o = {}) => `<div class="abs" style="left:${o.left ?? 80}px;top:${top}px;width:${o.w ?? 920}px;${o.css || ''}">${html}</div>`;
const h = (t, size = 96, extra = '') => `<h1 class="h" style="font-size:${size}px;${extra}">${t}</h1>`;
const p = (t, size = 36, extra = '') => `<p class="body" style="font-size:${size}px;${extra}">${t}</p>`;
const lab = (t, extra = '') => `<div style="display:flex;align-items:center;gap:22px;${extra}">${tag(t)}${eyes()}</div>`;
const mk = (slides, theme) => slides.map((s, k) => (typeof s === 'string' ? { html: s, theme } : s)).map((s, k, a) => page(s.html, { theme: s.theme || 'white', i: k + 1, n: a.length }));

const posts = [];
const add = (id, title, slides) => posts.push({ id, title, slides: mk(slides) });

// ───────── P01 · Lanzamiento ─────────
add('p01-lanzamiento', 'Lanzamiento', [
  {
    html: T(220, lab('hola')) +
      T(300, h('Diseñamos y programamos <b>apps</b>, webs y software.', 96)) +
      T(760, p('Desde Punta Arenas para todo Chile. Simple por fuera, bien hecho por dentro.', 36), { w: 600 }) +
      peek(560, 470, 112, 0.62),
  },
  {
    html: T(200, lab('quiénes somos')) +
      T(280, h('Dos gatos,<br>una forma de trabajar.', 88)) +
      cats(300, 560, 480) +
      T(1080, `<div style="display:flex;justify-content:space-between;gap:40px">
        <div style="width:420px"><div class="mono" style="font-size:26px;color:${C.blue}">● Sisi diseña</div><p class="body" style="font-size:28px;margin-top:8px">Que se vea bien y se entienda a la primera.</p></div>
        <div style="width:420px;text-align:right"><div class="mono" style="font-size:26px;color:${C.amber}">Noir programa ●</div><p class="body" style="font-size:28px;margin-top:8px">Que funcione rápido y no se caiga.</p></div></div>`),
  },
  {
    theme: 'ink',
    html: T(200, lab('qué hacemos')) +
      T(290, cfg.servicios.map((s, k) => `<div style="display:flex;align-items:center;gap:28px;padding:26px 0;border-bottom:2px solid #2A2A2E">
        <span class="mono" style="font-size:28px;color:${k === 0 ? C.pink : '#8D8D94'}">0${k + 1}</span>
        ${icon(s.icon, 50, k === 0 ? C.pink : '#fff', 1.8)}
        <span class="h" style="font-size:${k === 0 ? 58 : 46}px;color:#fff">${s.nombre}</span></div>`).join('')) +
      T(1060, `<span class="pill p">Escríbenos HOLA por DM ${icon('arrow-right', 32, '#fff', 2.4)}</span>`),
  },
]);

// ───────── P02 · Apps (venta) ─────────
const feats = [
  ['shopping-cart', 'Pedidos y pagos'], ['calendar-event', 'Reservas y agenda'], ['bell', 'Notificaciones'],
  ['layout-dashboard', 'Panel de administración'], ['map-pin', 'Mapas y ubicación'], ['users', 'Cuentas de clientes'],
];
add('p02-apps', 'Apps móviles', [
  {
    html: T(200, lab('apps')) + T(280, h('Tu negocio en el bolsillo de tus clientes.', 76), { w: 520 }) +
      T(760, p('Una app para Android e iPhone, hecha para tu negocio.', 34), { w: 460 }) +
      svg(W, H, phone(640, 260, 1.05, 'home', 4)),
  },
  {
    theme: 'paper',
    html: T(200, lab('un solo desarrollo')) + T(280, h('Una app.<br>Dos tiendas.', 100)) +
      svg(W, H, phone(130, 500, 0.84, 'shop', -6) + phone(590, 480, 0.84, 'booking', 6)) +
      T(1150, `<div style="display:flex;justify-content:center;gap:46px;font-family:I;font-weight:700;font-size:30px">
        <span style="display:flex;gap:12px;align-items:center">${icon('brand-android', 44, C.ink, 1.8)} Android</span>
        <span style="display:flex;gap:12px;align-items:center">${icon('brand-apple', 44, C.ink, 1.8)} iPhone</span></div>`),
  },
  {
    html: T(200, lab('funciones')) + T(280, h('Lo que puede hacer tu app.', 84)) +
      T(520, `<div style="display:grid;grid-template-columns:1fr 1fr;gap:24px">${feats.map(([i, t], k) => `<div class="card" style="padding:34px;display:flex;flex-direction:column;gap:22px;height:190px">${icon(i, 54, k === 0 ? C.pink : C.ink, 1.8)}<span class="h" style="font-size:36px">${t}</span></div>`).join('')}</div>`),
  },
  {
    theme: 'ink',
    html: T(200, lab('precio')) + T(290, `<div class="mono" style="font-size:34px;color:#8D8D94">desde</div>`) +
      T(340, h(`${clp(SV.apps.desde)}`, 150, 'color:#fff')) + T(510, `<div class="mono" style="font-size:34px;color:${C.pink}">+ IVA · Android e iPhone</div>`) +
      T(640, [ck('Publicación en Google Play incluida'), ck('Panel de administración'), ck('El código y las cuentas quedan a tu nombre')].join('<div style="height:22px"></div>')) +
      T(1020, `<p class="body" style="font-size:28px">${cfg.mercadoApp} Nosotros partimos en una fracción.</p>`),
  },
  {
    theme: 'pinkbg',
    html: T(220, lab('¿tienes una idea?')) + T(300, h('Escríbenos APP<br>por DM.', 112)) +
      T(640, p('Te decimos en 24 horas si tu idea necesita una app o si se resuelve con algo más simple y barato.', 38), { w: 860 }) +
      peek(560, 440, 112, 0.6),
  },
]);

// ───────── P03 · ¿Nativa o web app? (informativo) ─────────
add('p03-nativa-o-webapp', 'App nativa o web app', [
  {
    html: T(200, lab('guía rápida')) + T(280, h('¿App nativa<br>o <b>web app</b>?', 104)) +
      T(560, p('Elegir bien te puede ahorrar la mitad del presupuesto.', 36), { w: 470 }) +
      svg(W, H, phone(620, 500, 0.8, 'notif', 6)),
  },
  {
    html: T(200, lab('opción 1')) + T(280, h('Web app (PWA)', 92)) +
      T(410, p('Una página web que se instala en el celular como si fuera una app.', 34)) +
      T(560, [ck('Se instala desde el navegador, sin tiendas'), ck('Cuesta bastante menos'), ck('Los cambios se ven al instante'), ck('Notificaciones limitadas en iPhone', true), ck('Acceso parcial a cámara y sensores', true)].join('<div style="height:24px"></div>')),
  },
  {
    html: T(200, lab('opción 2')) + T(280, h('App nativa', 92)) +
      T(410, p('Una app de verdad, publicada en Google Play y App Store.', 34)) +
      T(560, [ck('Está en las tiendas: da confianza'), ck('Notificaciones push en todos los celulares'), ck('Cámara, GPS y sensores completos'), ck('Funciona sin conexión'), ck('Más costosa y con revisión de tienda', true)].join('<div style="height:24px"></div>')),
  },
  {
    theme: 'ink',
    html: T(200, lab('regla rápida')) + T(280, h('Necesitas app nativa si…', 80)) +
      T(500, ['Las notificaciones son centrales', 'Usas cámara o GPS todo el tiempo', 'Tiene que funcionar sin internet', 'Estar en las tiendas es parte del producto'].map((t, k) => `<div style="display:flex;gap:24px;align-items:baseline;padding:20px 0;border-bottom:2px solid #2A2A2E"><span class="mono" style="font-size:28px;color:${C.pink}">0${k + 1}</span><span style="font-size:36px;font-weight:600">${t}</span></div>`).join('')) +
      T(1030, `<p class="body" style="font-size:30px">¿Ninguna? Una web app probablemente te basta. <b style="color:#fff">Guárdalo.</b></p>`),
  },
]);

// ───────── P04 · ¿Cuánto cuesta una app? ─────────
add('p04-cuanto-cuesta-app', '¿Cuánto cuesta una app?', [
  {
    html: T(200, lab('precios')) + T(280, h('¿Cuánto cuesta una app?', 112)) +
      T(620, p('Depende de seis cosas. Te las explicamos sin letra chica.', 38), { w: 640 }) +
      T(860, `<div class="h" style="font-size:300px;color:${C.pink};line-height:.8;text-align:right">6</div>`),
  },
  {
    html: T(200, lab('lo que mueve el precio')) +
      T(290, [['Plataformas', 'Android, iPhone o ambas'], ['Cuentas de usuario', 'Registro, perfiles, roles'], ['Backend propio', 'Datos que se guardan y sincronizan'], ['Pagos', 'Transbank, Mercado Pago, Flow'], ['Integraciones', 'Con tu inventario o facturación'], ['Diseño', 'Estándar o 100% a medida']].map(([a, b], k) => `<div style="display:flex;gap:28px;align-items:baseline;padding:22px 0;border-bottom:2px solid ${C.line}"><span class="mono" style="font-size:28px;color:${C.pink}">0${k + 1}</span><span class="h" style="font-size:44px;width:440px">${a}</span><span class="body" style="font-size:28px">${b}</span></div>`).join('')),
  },
  {
    theme: 'paper',
    html: T(200, lab('ojo con esto')) + T(280, h('Los costos que casi nadie cotiza.', 84)) +
      T(540, [['Google Play', 'Pago único de inscripción'], ['App Store', 'Suscripción anual de Apple'], ['Servidores', 'Parten gratis y crecen con el uso'], ['Mantención', 'Entre 15% y 20% del desarrollo al año']].map(([a, b]) => `<div class="card" style="padding:28px 34px;margin-bottom:18px;display:flex;justify-content:space-between;align-items:center"><span class="h" style="font-size:40px">${a}</span><span class="body" style="font-size:28px;text-align:right;width:420px">${b}</span></div>`).join('')),
  },
  {
    html: T(200, lab('cómo bajar el presupuesto')) +
      T(290, [ck('Parte con una versión mínima de verdad'), ck('Pregúntate si necesitas app o te basta una web app'), ck('Usa servicios que ya existen (login, pagos, avisos)'), ck('Define todo antes de empezar: los cambios a mitad de camino son lo más caro')].join('<div style="height:34px"></div>')),
  },
  {
    theme: 'ink',
    html: T(200, lab('con nosotros')) + T(290, h('Apps desde<br>' + clp(SV.apps.desde) + '<span style="font-size:50px;color:#8D8D94"> + IVA</span>', 104, 'color:#fff')) +
      T(620, [ck('Publicación en Google Play incluida'), ck('Precio cerrado por escrito antes de empezar'), ck('El código es tuyo')].join('<div style="height:22px"></div>')) +
      T(1000, `<span class="pill p">Escribe APP por DM ${icon('arrow-right', 32, '#fff', 2.4)}</span>`),
  },
]);

// ───────── P05 · Páginas web (venta) ─────────
add('p05-web', 'Páginas web', [
  {
    html: T(200, lab('web')) + T(280, h('Páginas web que cargan antes de que sueltes el dedo.', 86)) +
      svg(W, H, browser(80, 690, 920, 440)),
  },
  {
    html: T(200, lab('qué incluye')) + T(280, h('Tu sitio, bien hecho y tuyo.', 88)) +
      T(540, [ck('Diseño a medida, nada de plantillas genéricas'), ck('Tienda en línea, reservas o formularios'), ck('Rápido y optimizado para aparecer en Google'), ck('El dominio y el contenido son tuyos')].join('<div style="height:30px"></div>')),
  },
  {
    theme: 'ink',
    html: T(200, lab('precio')) + T(290, `<div class="mono" style="font-size:34px;color:#8D8D94">desde</div>`) +
      T(340, h(clp(SV.web.desde), 150, 'color:#fff')) + T(510, `<div class="mono" style="font-size:34px;color:${C.pink}">+ IVA · pago único</div>`) +
      T(650, [ck('Sin mensualidad obligatoria'), ck('Hosting desde $29.990 al año'), ck('40% al empezar, el resto contra entrega')].join('<div style="height:22px"></div>')),
  },
  {
    theme: 'pinkbg',
    html: T(220, lab('¿tu web no vende?')) + T(300, h('Escribe WEB<br>por DM.', 112)) +
      T(640, p('Revisamos tu sitio actual sin costo y te decimos qué arreglar primero.', 38), { w: 820 }) + peek(560, 440, 112, 0.6),
  },
]);

// ───────── P06 · 5 señales de que necesitas una app ─────────
const senales = [
  ['brand-whatsapp', 'Respondes lo mismo por WhatsApp todo el día.', 'Horarios, precios, stock. Una app lo muestra sola.'],
  ['refresh', 'Tus clientes vuelven cada semana.', 'Si te compran seguido, merecen estar en su pantalla de inicio.'],
  ['file-spreadsheet', 'Tomas pedidos o reservas a mano.', 'Cuaderno, planilla o mensajes: ahí se pierden ventas.'],
  ['bell', 'Necesitas avisarles cosas.', 'Ofertas, pedidos listos, recordatorios: una notificación llega, un post no siempre.'],
  ['truck', 'Tu equipo trabaja en terreno.', 'Reportes, fotos y firmas desde el celular, directo a tu panel.'],
];
add('p06-cinco-senales', '5 señales de que necesitas una app', [
  { html: T(200, lab('checklist')) + T(280, h('5 señales de que tu negocio necesita una <b>app</b>.', 100)) + T(800, p('¿Cuántas te pasan? Cuéntanos en los comentarios.', 34), { w: 560 }) + svg(W, H, phone(700, 720, 0.62, 'notif', 8)) },
  ...senales.map(([i, a, b], k) => ({
    html: T(220, `<div class="h" style="font-size:240px;color:${C.pink};line-height:.8">0${k + 1}</div>`) +
      T(520, h(a, 76)) + T(820, p(b, 36), { w: 820 }) +
      `<div class="abs" style="right:80px;top:230px">${icon(i, 140, C.ink, 1.4)}</div>`,
  })),
  { theme: 'ink', html: T(200, lab('¿te identificas?')) + T(290, h('Si marcaste dos o más, conversemos.', 96, 'color:#fff')) + T(700, p('Te decimos si conviene una app, una web app o nada todavía. Gratis.', 36), { w: 820 }) + T(1000, `<span class="pill p">Escribe APP por DM ${icon('arrow-right', 32, '#fff', 2.4)}</span>`) },
]);

// ───────── P07 · Caso Milodón Vending ─────────
add('p07-caso-milodon', 'Caso: Milodón Vending', [
  { html: T(200, lab('caso real')) + T(280, h('Milodón Vending', 96)) + T(410, p('App Android y panel web para operar máquinas expendedoras.', 36), { w: 450 }) + svg(W, H, phone(620, 400, 0.95, 'dash', 4)) },
  {
    html: T(200, lab('el problema')) + T(280, h('Recorrer máquinas sin saber cuál necesitaba algo.', 76)) +
      T(620, `<div class="rule"></div>`) + T(670, lab('la solución')) +
      T(750, [ck('App Android para el equipo en terreno'), ck('Panel web para el dueño'), ck('Stock, ventas y fallas en un solo lugar')].join('<div style="height:24px"></div>')),
  },
  { theme: 'ink', html: T(200, lab('¿y tu operación?')) + T(290, h('Si tu negocio se mueve, tu sistema también debería.', 88, 'color:#fff')) + T(800, p('Apps para equipos en terreno, máquinas, rutas y bodegas.', 36), { w: 820 }) + T(1000, `<span class="pill p">Escribe APP por DM ${icon('arrow-right', 32, '#fff', 2.4)}</span>`) },
]);

// ───────── P08 · Programas a medida ─────────
add('p08-software', 'Programas a medida', [
  { html: T(200, lab('software')) + T(280, h('Si tu negocio vive en planillas, vive en riesgo.', 92)) + svg(W, H, codeWin(80, 760, 920, 400, 7)) },
  {
    html: T(200, lab('qué reemplazamos')) +
      T(290, [['Inventario en Excel', 'Sistema de stock en tiempo real'], ['Ventas en el cuaderno', 'Caja / POS conectado'], ['Reportes a mano', 'Panel con números al día'], ['Todos con la misma clave', 'Usuarios con permisos']].map(([a, b]) => `<div style="display:grid;grid-template-columns:1fr 60px 1fr;align-items:center;gap:16px;padding:30px 0;border-bottom:2px solid ${C.line}"><span class="body" style="font-size:32px;color:${C.mute};text-decoration:line-through;text-decoration-color:${C.pink}">${a}</span>${icon('arrow-right', 44, C.pink, 2.2)}<span class="h" style="font-size:38px">${b}</span></div>`).join('')),
  },
  { theme: 'ink', html: T(200, lab('a medida')) + T(290, h('Programas hechos para cómo trabajas tú.', 92, 'color:#fff')) + T(700, p('En la nube o en tu oficina. Precio cerrado por alcance, por escrito.', 36), { w: 820 }) + T(1000, `<span class="pill p">Escribe SOFTWARE por DM ${icon('arrow-right', 32, '#fff', 2.4)}</span>`) },
]);

// ───────── P09 · IA ─────────
add('p09-ia', 'IA que atiende', [
  {
    html: T(200, lab('ia')) + T(280, h('IA que responde a tus clientes mientras duermes.', 78), { w: 540 }) +
      T(760, [ck('Responde dudas frecuentes'), ck('Agenda horas y toma pedidos'), ck('Te pasa la conversación cuando hace falta')].join('<div style="height:22px"></div>'), { w: 520 }) +
      svg(W, H, phone(640, 300, 1.0, 'chat', 3)),
  },
]);

// ───────── P10 · Proceso ─────────
const pasos = [
  ['Conversación', 'Entendemos tu idea y te decimos si conviene una app.'],
  ['Propuesta cerrada', 'Pantallas, funciones, precio y plazo por escrito.'],
  ['Diseño', 'Sisi dibuja cada pantalla. Tú apruebas antes de programar.'],
  ['Desarrollo', 'Noir programa. Ves avances cada semana.'],
  ['Publicación', 'La subimos a Google Play y te entregamos el código.'],
];
add('p10-proceso', 'Así hacemos tu app', [
  {
    html: T(200, lab('proceso')) + T(280, h('Así hacemos tu app.', 92)) +
      T(450, pasos.map(([a, b], k) => `<div style="display:grid;grid-template-columns:90px 1fr;gap:20px;padding:22px 0;border-bottom:2px solid ${C.line}"><span class="h" style="font-size:56px;color:${k === 4 ? C.pink : C.ink}">0${k + 1}</span><div><div class="h" style="font-size:40px">${a}</div><p class="body" style="font-size:28px;margin-top:6px">${b}</p></div></div>`).join('')),
  },
]);

// ───────── P11 · Integraciones ─────────
const R = 70, cx = 540, cy = 750;
const sat = [['credit-card', 'Pagos'], ['receipt', 'Facturación'], ['brand-whatsapp', 'WhatsApp'], ['database', 'Inventario'], ['world', 'Web'], ['device-mobile', 'App']];
const satPos = sat.map((s, k) => { const a = (-90 + k * 60) * Math.PI / 180; return [cx + Math.cos(a) * 330, cy + Math.sin(a) * 250, ...s]; });
add('p11-integraciones', 'Integraciones', [
  {
    html: T(200, lab('integraciones')) + T(280, h('Que tus sistemas se hablen.', 92)) +
      svg(W, H, satPos.map(([x, y]) => `<line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" stroke="${C.ink}" stroke-width="4" stroke-dasharray="2 14" stroke-linecap="round"/>`).join('') +
        node(cx, cy, 96, 'building-store', '', true) + satPos.map(([x, y, i, l]) => node(x, y, R - 14, i, l)).join('')) +
      T(1135, p('Pagos, facturación, inventario, WhatsApp y hardware conectados. Sin copiar datos a mano.', 30), { css: 'text-align:center' }),
  },
]);

// ───────── P12 · Mito ─────────
add('p12-mito-pymes', 'Mito: apps solo para grandes', [
  { html: T(200, `<div class="mono" style="font-size:30px;color:${C.pink}">✕ mito</div>`) + T(280, h('"Las apps son solo para empresas grandes."', 100)) + peek(560, 440, 112, 0.6) },
  {
    html: T(200, `<div class="mono" style="font-size:30px;color:${C.blue}">✓ realidad</div>`) + T(280, h('Hoy una pyme puede tener su app.', 92)) +
      T(560, `<div style="display:grid;grid-template-columns:1fr 1fr;gap:24px">
        <div class="card" style="padding:36px"><div class="mono mute" style="font-size:24px">app a medida en Chile</div><div class="h" style="font-size:58px;margin-top:14px">$2 a $10<br>millones</div></div>
        <div class="card" style="padding:36px;border-color:${C.pink};border-width:3px"><div class="mono" style="font-size:24px;color:${C.pink}">con nosotros, desde</div><div class="h" style="font-size:58px;margin-top:14px">${clp(SV.apps.desde)}</div></div></div>`) +
      T(900, p('Un solo código para Android e iPhone y servicios en la nube hacen la diferencia.', 32)),
  },
  {
    theme: 'ink',
    html: T(200, lab('ejemplos')) + T(280, h('Apps que una pyme sí usa:', 84, 'color:#fff')) +
      T(520, [['Peluquería', 'Reservas y recordatorios'], ['Almacén', 'Pedidos para retiro'], ['Gimnasio', 'Planes y asistencia'], ['Taller', 'Estado del auto en vivo']].map(([a, b]) => `<div style="display:flex;justify-content:space-between;padding:24px 0;border-bottom:2px solid #2A2A2E"><span class="h" style="font-size:42px;color:#fff">${a}</span><span class="body" style="font-size:30px">${b}</span></div>`).join('')) +
      T(1060, `<span class="pill p">Escribe APP por DM ${icon('arrow-right', 32, '#fff', 2.4)}</span>`),
  },
]);

module.exports = { posts };
