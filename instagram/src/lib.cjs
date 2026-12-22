// Sistema visual Sisinoir Dev: minimalista, blanco, tipografía fuerte y un solo acento.
const fs = require('fs');
const path = require('path');
const ROOT = path.resolve(__dirname, '../..');
const cfg = JSON.parse(fs.readFileSync(path.join(__dirname, 'config.json'), 'utf8'));
const F = (f) => 'file://' + path.join(ROOT, 'brand/fonts', f);
const L = (f) => 'file://' + path.join(ROOT, 'brand/logos', f);
const ICONS = JSON.parse(fs.readFileSync(path.join(__dirname, 'icons.json'), 'utf8'));

const C = { ink: '#0B0B0C', paper: '#F5F5F3', line: '#E4E4E0', mute: '#6B6B70', pink: '#FC4185', blue: '#2992C9', amber: '#F6A22A', white: '#FFFFFF' };
const clp = (n) => '$' + n.toLocaleString('es-CL');

const icon = (name, size = 40, color = 'currentColor', stroke = 2) => {
  const i = ICONS[name];
  if (!i) throw new Error('icono no encontrado: ' + name);
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" style="color:${color};flex:none">${i.replace(/stroke-width="2"/g, `stroke-width="${stroke}"`)}</svg>`;
};

const css = (W, H) => `
@font-face{font-family:M;src:url(${F('montserrat-latin-500-normal.woff2')});font-weight:500}
@font-face{font-family:M;src:url(${F('montserrat-latin-600-normal.woff2')});font-weight:600}
@font-face{font-family:M;src:url(${F('montserrat-latin-700-normal.woff2')});font-weight:700}
@font-face{font-family:M;src:url(${F('montserrat-latin-800-normal.woff2')});font-weight:800}
@font-face{font-family:I;src:url(${F('inter-latin-400-normal.woff2')});font-weight:400}
@font-face{font-family:I;src:url(${F('inter-latin-500-normal.woff2')});font-weight:500}
@font-face{font-family:I;src:url(${F('inter-latin-600-normal.woff2')});font-weight:600}
@font-face{font-family:I;src:url(${F('inter-latin-700-normal.woff2')});font-weight:700}
@font-face{font-family:J;src:url(${F('jetbrains-mono-latin-500-normal.woff2')});font-weight:500}
@font-face{font-family:J;src:url(${F('jetbrains-mono-latin-700-normal.woff2')});font-weight:700}
*{margin:0;padding:0;box-sizing:border-box}
html,body{width:${W}px;height:${H}px;overflow:hidden}
body{font-family:I;color:${C.ink};background:#fff;-webkit-font-smoothing:antialiased;position:relative}
.abs{position:absolute}
.h{font-family:M;font-weight:700;letter-spacing:-.035em;line-height:1.02}
.h b,.h .p{color:${C.pink};font-weight:700}
.mono{font-family:J;font-weight:500;letter-spacing:-.01em}
.tag{font-family:J;font-weight:500;font-size:28px;color:${C.ink};display:inline-flex;align-items:center;gap:10px}
.tag i{font-style:normal;color:${C.pink};font-weight:700}
.body{font-size:36px;line-height:1.42;color:#3A3A3F}
.mute{color:${C.mute}}
.eyes{display:inline-flex;gap:12px;align-items:center}
.eyes span{width:16px;height:16px;border-radius:50%;display:block}
.eyes span:first-child{background:${C.blue}}.eyes span:last-child{background:${C.amber}}
.card{background:#fff;border:2px solid ${C.line};border-radius:32px}
.pill{display:inline-flex;align-items:center;gap:12px;padding:16px 26px;border-radius:99px;font-family:I;font-weight:700;font-size:30px}
.pill.k{background:${C.ink};color:#fff}.pill.p{background:${C.pink};color:#fff}.pill.o{border:2px solid ${C.ink}}
.ck{display:flex;gap:20px;align-items:flex-start;font-size:34px;line-height:1.35;color:${C.ink}}
.ck .i{width:46px;height:46px;border-radius:50%;background:${C.pink};color:#fff;display:grid;place-items:center;flex:none;margin-top:-2px}
.ck .i.x{background:${C.paper};color:${C.mute};border:2px solid ${C.line}}
.rule{height:2px;background:${C.line}}
.ink{background:${C.ink};color:#fff}
.ink .h{color:#fff}.ink .body{color:#C9C9CE}.ink .tag{color:#fff}.ink .card{background:#151517;border-color:#2A2A2E}.ink .ck{color:#fff}.ink .rule{background:#2A2A2E}.ink .mute{color:#8D8D94}
.paper{background:${C.paper}}
.pinkbg{background:${C.pink};color:#fff}
.pinkbg .h,.pinkbg .h b{color:#fff}.pinkbg .body{color:#FFE3EE}.pinkbg .tag,.pinkbg .tag i{color:#fff}
`;

// Marco común: logo arriba, contador, pie con handle y flecha
const page = (inner, o = {}) => {
  const { theme = 'white', i, n, W = 1080, H = 1350, extra = '', noHead = false, noFoot = false } = o;
  const dark = theme === 'ink' || theme === 'pinkbg';
  const wm = dark ? 'wordmark-blanco.png' : 'wordmark.png';
  const head = noHead
    ? ''
    : `<img class="abs" src="${L(wm)}" style="left:80px;top:70px;height:40px">
       ${n > 1 ? `<div class="abs mono" style="right:80px;top:76px;font-size:26px;color:${dark ? 'rgba(255,255,255,.7)' : C.mute}">${String(i).padStart(2, '0')} / ${String(n).padStart(2, '0')}</div>` : ''}`;
  const foot = noFoot
    ? ''
    : `<div class="abs" style="left:80px;right:80px;bottom:110px;height:2px;background:${dark ? 'rgba(255,255,255,.18)' : C.line}"></div>
       <div class="abs mono" style="left:80px;bottom:56px;font-size:26px;color:${dark ? 'rgba(255,255,255,.75)' : C.mute}">${cfg.handle}</div>
       ${n > 1 && i < n ? `<div class="abs" style="right:80px;bottom:50px;display:flex;align-items:center;gap:12px;font-family:J;font-size:26px;color:${dark ? '#fff' : C.ink}">desliza ${icon('arrow-right', 34, dark ? '#fff' : C.pink, 2.4)}</div>` : ''}`;
  return `<!doctype html><html><head><meta charset="utf-8"><style>${css(W, H)}${extra}</style></head><body class="${theme}">${inner}${head}${foot}</body></html>`;
};

const tag = (t) => `<span class="tag"><i>{</i>${t}<i>}</i></span>`;
const eyes = () => `<span class="eyes"><span></span><span></span></span>`;
const ck = (t, x = false) => `<div class="ck"><span class="i ${x ? 'x' : ''}">${icon(x ? 'x' : 'check', 28, 'currentColor', 3)}</span><span>${t}</span></div>`;
const cats = (x, y, w, extra = '') => `<img class="abs" src="${L('isotipo-gatos.png')}" style="left:${x}px;top:${y}px;width:${w}px;${extra}">`;
// gatos asomándose desde el borde inferior
const peek = (x, w, bottom = 0, show = 0.42) => `<div class="abs" style="left:${x}px;bottom:${bottom}px;width:${w}px;height:${Math.round(w * 0.983 * show)}px;overflow:hidden"><img src="${L('isotipo-gatos.png')}" style="width:${w}px;display:block"></div>`;

// ---------- Ilustraciones de línea (SVG) ----------
const S = 7; // grosor de trazo, igual al de los gatos
const svg = (W, H, body, style = '') => `<svg class="abs" style="left:0;top:0;${style}" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${body}</svg>`;

const screens = {
  shop: () => `
    <rect x="34" y="96" width="292" height="44" rx="12" fill="${C.paper}"/>
    <text x="56" y="126" font-family="I" font-weight="600" font-size="20" fill="${C.mute}">Buscar productos</text>
    ${[[34, 160, C.pink], [186, 160, C.blue], [34, 336, C.amber], [186, 336, C.paper]].map(([x, y, c]) => `<rect x="${x}" y="${y}" width="140" height="160" rx="18" fill="#fff" stroke="${C.ink}" stroke-width="4"/><rect x="${x + 14}" y="${y + 14}" width="112" height="84" rx="10" fill="${c}"/><rect x="${x + 14}" y="${y + 112}" width="80" height="12" rx="6" fill="${C.ink}"/><rect x="${x + 14}" y="${y + 134}" width="50" height="10" rx="5" fill="${C.mute}" opacity=".5"/>`).join('')}
    <rect x="34" y="524" width="292" height="68" rx="34" fill="${C.ink}"/>
    <text x="180" y="567" text-anchor="middle" font-family="I" font-weight="700" font-size="24" fill="#fff">Comprar · $12.990</text>`,
  booking: () => `
    <text x="40" y="136" font-family="M" font-weight="700" font-size="30" fill="${C.ink}">Reservar hora</text>
    ${Array.from({ length: 21 }, (_, k) => { const x = 40 + (k % 7) * 42, y = 168 + Math.floor(k / 7) * 46; const sel = k === 10; return `<rect x="${x}" y="${y}" width="34" height="36" rx="10" fill="${sel ? C.pink : C.paper}"/><text x="${x + 17}" y="${y + 25}" text-anchor="middle" font-family="I" font-weight="600" font-size="16" fill="${sel ? '#fff' : C.ink}">${k + 8}</text>`; }).join('')}
    ${['10:00', '11:30', '15:00', '17:30'].map((t, k) => `<rect x="40" y="${320 + k * 62}" width="280" height="50" rx="14" fill="#fff" stroke="${k === 1 ? C.pink : C.line}" stroke-width="${k === 1 ? 4 : 3}"/><text x="62" y="${352 + k * 62}" font-family="J" font-weight="500" font-size="20" fill="${C.ink}">${t}</text>`).join('')}
    <rect x="40" y="572" width="280" height="56" rx="28" fill="${C.ink}"/><text x="180" y="607" text-anchor="middle" font-family="I" font-weight="700" font-size="22" fill="#fff">Confirmar</text>`,
  notif: () => `
    <text x="180" y="200" text-anchor="middle" font-family="M" font-weight="600" font-size="86" fill="${C.ink}">9:41</text>
    <text x="180" y="240" text-anchor="middle" font-family="I" font-weight="500" font-size="20" fill="${C.mute}">martes 22 de diciembre</text>
    ${[['Tu pedido está listo', 'Retíralo en el local', C.pink], ['Nueva reserva', 'Hoy 17:30 · Mesa 4', C.blue], ['20% en tu próxima compra', 'Solo por hoy', C.amber]].map(([a, b, c], k) => `<rect x="26" y="${300 + k * 104}" width="308" height="88" rx="22" fill="#fff" stroke="${C.ink}" stroke-width="4"/><rect x="44" y="${318 + k * 104}" width="52" height="52" rx="14" fill="${c}"/><text x="112" y="${340 + k * 104}" font-family="I" font-weight="700" font-size="19" fill="${C.ink}">${a}</text><text x="112" y="${366 + k * 104}" font-family="I" font-weight="500" font-size="17" fill="${C.mute}">${b}</text>`).join('')}`,
  dash: () => `
    <text x="40" y="136" font-family="M" font-weight="700" font-size="28" fill="${C.ink}">Ventas hoy</text>
    <text x="40" y="196" font-family="M" font-weight="700" font-size="50" fill="${C.ink}">$842.300</text>
    <text x="40" y="228" font-family="J" font-weight="500" font-size="18" fill="${C.pink}">+18% vs ayer</text>
    ${[90, 140, 110, 180, 150, 230, 200].map((h, k) => `<rect x="${44 + k * 40}" y="${480 - h}" width="26" height="${h}" rx="8" fill="${k === 5 ? C.pink : C.ink}" opacity="${k === 5 ? 1 : 0.85}"/>`).join('')}
    <line x1="40" y1="492" x2="320" y2="492" stroke="${C.line}" stroke-width="3"/>
    ${[['Pedidos', '38'], ['Clientes', '27']].map(([a, b], k) => `<rect x="${40 + k * 146}" y="520" width="134" height="96" rx="18" fill="${C.paper}"/><text x="${58 + k * 146}" y="556" font-family="I" font-weight="600" font-size="17" fill="${C.mute}">${a}</text><text x="${58 + k * 146}" y="596" font-family="M" font-weight="700" font-size="32" fill="${C.ink}">${b}</text>`).join('')}`,
  chat: () => `
    <text x="40" y="136" font-family="M" font-weight="700" font-size="26" fill="${C.ink}">Asistente</text>
    <rect x="40" y="170" width="230" height="78" rx="22" fill="${C.paper}"/><text x="62" y="204" font-family="I" font-weight="500" font-size="19" fill="${C.ink}">¿Tienen hora mañana</text><text x="62" y="230" font-family="I" font-weight="500" font-size="19" fill="${C.ink}">en la tarde?</text>
    <rect x="90" y="270" width="230" height="104" rx="22" fill="${C.ink}"/><text x="112" y="304" font-family="I" font-weight="500" font-size="19" fill="#fff">Sí: 15:00 o 17:30.</text><text x="112" y="330" font-family="I" font-weight="500" font-size="19" fill="#fff">¿Te reservo una?</text><text x="112" y="356" font-family="I" font-weight="500" font-size="19" fill="#fff">Solo dime tu nombre.</text>
    <rect x="40" y="396" width="150" height="52" rx="22" fill="${C.paper}"/><text x="62" y="430" font-family="I" font-weight="500" font-size="19" fill="${C.ink}">17:30 porfa</text>
    <rect x="90" y="470" width="230" height="78" rx="22" fill="${C.pink}"/><text x="112" y="504" font-family="I" font-weight="600" font-size="19" fill="#fff">Listo, reservado</text><text x="112" y="530" font-family="I" font-weight="600" font-size="19" fill="#fff">mañana 17:30.</text>
    <rect x="40" y="580" width="280" height="50" rx="25" fill="#fff" stroke="${C.line}" stroke-width="3"/>`,
  home: () => `
    ${Array.from({ length: 16 }, (_, k) => { const x = 46 + (k % 4) * 70, y = 120 + Math.floor(k / 4) * 92; const me = k === 5; const cs = [C.paper, C.paper, C.line, C.paper]; return me ? `<rect x="${x - 4}" y="${y - 4}" width="62" height="62" rx="18" fill="#fff" stroke="${C.pink}" stroke-width="5"/><image href="${L('isotipo-gatos.png')}" x="${x + 5}" y="${y + 5}" width="46" height="46"/>` : `<rect x="${x}" y="${y}" width="54" height="54" rx="16" fill="${cs[k % 4]}"/>`; }).join('')}
    <rect x="30" y="520" width="300" height="96" rx="30" fill="${C.paper}"/>
    ${[0, 1, 2, 3].map((k) => `<rect x="${52 + k * 70}" y="540" width="54" height="54" rx="16" fill="#fff" stroke="${C.line}" stroke-width="3"/>`).join('')}`,
  blank: () => '',
};

// Teléfono de línea, 360x720 local, escala s
const phone = (x, y, s = 1, screen = 'blank', rot = 0) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">
  <rect x="14" y="18" width="360" height="720" rx="58" fill="${C.ink}" opacity=".08"/>
  <rect x="0" y="0" width="360" height="720" rx="58" fill="#fff" stroke="${C.ink}" stroke-width="${S}"/>
  <rect x="130" y="26" width="100" height="30" rx="15" fill="${C.ink}"/>
  <g>${screens[screen]()}</g>
  <rect x="130" y="690" width="100" height="6" rx="3" fill="${C.ink}" opacity=".7"/>
</g>`;

const browser = (x, y, w, h, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">
  <rect x="12" y="16" width="${w}" height="${h}" rx="26" fill="${C.ink}" opacity=".07"/>
  <rect x="0" y="0" width="${w}" height="${h}" rx="26" fill="#fff" stroke="${C.ink}" stroke-width="${S}"/>
  <line x1="0" y1="70" x2="${w}" y2="70" stroke="${C.ink}" stroke-width="${S - 2}"/>
  <circle cx="40" cy="36" r="10" fill="${C.pink}"/><circle cx="72" cy="36" r="10" fill="${C.blue}"/><circle cx="104" cy="36" r="10" fill="${C.amber}"/>
  <rect x="150" y="20" width="${w - 190}" height="32" rx="16" fill="${C.paper}"/>
  <rect x="46" y="118" width="${w * 0.5}" height="34" rx="10" fill="${C.ink}"/>
  <rect x="46" y="168" width="${w * 0.38}" height="34" rx="10" fill="${C.ink}"/>
  <rect x="46" y="230" width="${w * 0.44}" height="16" rx="8" fill="${C.mute}" opacity=".4"/>
  <rect x="46" y="258" width="${w * 0.34}" height="16" rx="8" fill="${C.mute}" opacity=".4"/>
  <rect x="46" y="306" width="170" height="54" rx="27" fill="${C.pink}"/>
  <rect x="${w * 0.6}" y="112" width="${w * 0.33}" height="${h - 160}" rx="20" fill="${C.paper}"/>
  <image href="${L('isotipo-gatos.png')}" x="${w * 0.6 + 20}" y="${(h - 160) / 2 + 112 - w * 0.12}" width="${w * 0.33 - 40}" height="${w * 0.24}" preserveAspectRatio="xMidYMid meet"/>
</g>`;

const codeWin = (x, y, w, h, lines = 9) => {
  const cols = [C.pink, C.blue, C.amber, '#fff', '#8D8D94'];
  let r = 7, rnd = () => ((r = (r * 9301 + 49297) % 233280) / 233280);
  const ls = Array.from({ length: lines }, (_, k) => { let xx = 40 + (k % 3 === 0 ? 0 : k % 3 === 1 ? 36 : 72); let out = ''; const parts = 2 + Math.floor(rnd() * 3); for (let p = 0; p < parts; p++) { const ww = 50 + rnd() * 140; out += `<rect x="${xx}" y="${96 + k * 40}" width="${ww}" height="16" rx="8" fill="${cols[Math.floor(rnd() * cols.length)]}" opacity=".9"/>`; xx += ww + 16; if (xx > w - 120) break; } return out; }).join('');
  return `<g transform="translate(${x} ${y})"><rect x="12" y="16" width="${w}" height="${h}" rx="26" fill="${C.ink}" opacity=".08"/><rect width="${w}" height="${h}" rx="26" fill="${C.ink}"/>
  <circle cx="40" cy="36" r="10" fill="#3a3a40"/><circle cx="72" cy="36" r="10" fill="#3a3a40"/><circle cx="104" cy="36" r="10" fill="#3a3a40"/>
  <text x="${w - 36}" y="44" text-anchor="end" font-family="J" font-size="20" fill="#8D8D94">app.dart</text>${ls}</g>`;
};

// Nodo con icono para diagramas
const node = (x, y, r, ic, label, hot = false) => `<g transform="translate(${x} ${y})">
  <circle r="${r}" fill="${hot ? C.pink : '#fff'}" stroke="${C.ink}" stroke-width="${S - 1}"/>
  <foreignObject x="${-r * 0.5}" y="${-r * 0.5}" width="${r}" height="${r}"><div xmlns="http://www.w3.org/1999/xhtml" style="width:${r}px;height:${r}px;display:grid;place-items:center">${icon(ic, r * 0.9, hot ? '#fff' : C.ink, 1.8)}</div></foreignObject>
  ${label ? `<text y="${r + 46}" text-anchor="middle" font-family="I" font-weight="600" font-size="28" fill="${C.ink}">${label}</text>` : ''}
</g>`;

module.exports = { cfg, C, clp, icon, css, page, tag, eyes, ck, cats, peek, svg, phone, browser, codeWin, node, L, F, S };
