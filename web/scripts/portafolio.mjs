// Portadas ilustradas del portafolio (1600x1200) en src/assets/portafolio. Correr: npm run portafolio
// Si tienes capturas reales, reemplaza el PNG del proyecto por la captura con el mismo nombre.
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const src = readFileSync(path.join(root, 'src/data/portafolio.ts'), 'utf8');
const P = [...src.matchAll(/slug: '([^']+)',\s*nombre: '([^']+)',\s*tipo: '([^']+)'[\s\S]*?color: '([^']+)'[\s\S]*?incluye: \[([^\]]*)\][\s\S]*?formato: '([^']+)'/g)]
  .map((m) => ({ slug: m[1], nombre: m[2], tipo: m[3], color: m[4], items: [...m[5].matchAll(/'([^']+)'/g)].map((x) => x[1]), formato: m[6] }));
const font = (f) => 'data:font/woff2;base64,' + readFileSync(path.join(root, 'public/fonts', f)).toString('base64');

const phone = (p, x, y, s = 1, rot = 0) => `<div class="ph" style="left:${x}px;top:${y}px;transform:scale(${s}) rotate(${rot}deg)">
  <div class="notch"></div><p class="hi">${p.nombre}</p><p class="mu">${p.tipo}</p>
  <div class="hero" style="background:${p.color}"></div>
  ${p.items.slice(0, 3).map((t, i) => `<div class="row"><i style="background:${p.color};opacity:${1 - i * 0.25}"></i><span>${t}</span></div>`).join('')}
  <div class="btn" style="background:${p.color === '#0B0B0C' ? '#FC4185' : '#0B0B0C'}">Continuar</div></div>`;
const browser = (p, x, y, w = 980) => `<div class="br" style="left:${x}px;top:${y}px;width:${w}px">
  <div class="bar"><b></b><b></b><b></b><span>vista ilustrativa · ${p.nombre}</span></div>
  <div class="pg"><div class="nav"><strong>${p.nombre}</strong><em></em><em></em><em></em><u style="background:${p.color}"></u></div>
  <div class="cols"><div><h2>${p.items[0]}</h2><p class="l"></p><p class="l s"></p><div class="cta" style="background:${p.color}"></div></div><div class="img" style="background:${p.color}"></div></div>
  <div class="cards">${p.items.slice(1, 4).map((t) => `<div><i style="background:${p.color}"></i><span>${t}</span></div>`).join('')}</div></div></div>`;

const html = (p) => `<!doctype html><html><head><style>
@font-face{font-family:I;src:url(${font('inter-latin-500-normal.woff2')});font-weight:500}
@font-face{font-family:I;src:url(${font('inter-latin-600-normal.woff2')});font-weight:600}
*{margin:0;box-sizing:border-box}body{width:1600px;height:1200px;overflow:hidden;font-family:I;position:relative;
background:radial-gradient(60% 70% at 80% 20%, ${p.color}55, transparent 70%),radial-gradient(50% 60% at 10% 90%, ${p.color}33, transparent 70%),#f4f4f2}
.ph{position:absolute;width:420px;height:860px;background:#fff;border:12px solid #0b0b0c;border-radius:64px;padding:70px 34px;box-shadow:0 60px 120px -40px rgba(0,0,0,.35);transform-origin:top left}
.notch{position:absolute;left:50%;top:18px;width:120px;height:30px;border-radius:20px;background:#0b0b0c;transform:translateX(-50%)}
.hi{font:600 34px I;letter-spacing:-.03em;color:#0b0b0c}.mu{font:500 18px I;color:#66666b;margin-top:6px}
.hero{height:200px;border-radius:24px;margin:28px 0 22px}
.row{display:flex;gap:14px;align-items:center;padding:14px 0;border-bottom:2px solid #eee;font:500 18px I;color:#0b0b0c}.row i{width:40px;height:40px;border-radius:12px;flex:none}
.btn{margin-top:26px;height:64px;border-radius:32px;color:#fff;font:600 20px I;display:grid;place-items:center}
.br{position:absolute;background:#fff;border-radius:22px;overflow:hidden;box-shadow:0 60px 120px -40px rgba(0,0,0,.35);border:2px solid #e4e4e0}
.bar{height:52px;background:#f1f1ef;display:flex;align-items:center;gap:10px;padding:0 20px}.bar b{width:14px;height:14px;border-radius:50%;background:#d9d9d5}.bar span{margin-left:20px;background:#fff;border-radius:10px;padding:6px 18px;font:500 16px I;color:#66666b}
.pg{padding:30px 40px 40px}.nav{display:flex;align-items:center;gap:22px}.nav strong{font:600 24px I;letter-spacing:-.02em;margin-right:auto}.nav em{width:70px;height:10px;border-radius:5px;background:#e4e4e0}.nav u{width:120px;height:40px;border-radius:8px}
.cols{display:grid;grid-template-columns:1fr 1fr;gap:36px;margin-top:40px;align-items:center}.cols h2{font:600 46px/1.05 I;letter-spacing:-.04em;color:#0b0b0c}
.l{height:14px;border-radius:7px;background:#e4e4e0;margin-top:22px;width:90%}.l.s{width:60%;margin-top:12px}.cta{width:180px;height:52px;border-radius:10px;margin-top:28px}
.img{height:300px;border-radius:18px;opacity:.85}
.cards{display:grid;grid-template-columns:repeat(3,1fr);gap:18px;margin-top:34px}.cards div{border:2px solid #eee;border-radius:14px;padding:18px;font:500 17px I;display:flex;gap:12px;align-items:center}.cards i{width:34px;height:34px;border-radius:10px;flex:none}
</style></head><body>${
  p.formato === 'app' ? phone(p, 380, 170, 1.02, -6) + phone({ ...p, items: [...p.items].reverse() }, 840, 150, 1.02, 6)
  : p.formato === 'combo' ? browser(p, 120, 220, 1000) + phone(p, 1060, 230, 0.98, 0)
  : browser(p, 190, 200, 1220)
}</body></html>`;

const b = await chromium.launch();
const page = await b.newPage({ viewport: { width: 1600, height: 1200 } });
for (const p of P) {
  await page.setContent(html(p), { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: path.join(root, 'src/assets/portafolio', p.slug + '.png') });
}
await b.close();
console.log('Portadas:', P.map((p) => p.slug).join(', '));
