// Genera las imágenes Open Graph (1200x630) en public/og con Playwright. Correr localmente: npm run og
import { createRequire } from 'node:module';
import { readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright'); // usa la copia global si no está instalada en el proyecto
const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const fm = (f) => { const m = readFileSync(f, 'utf8').match(/^---\n([\s\S]*?)\n---/)[1]; const g = (k) => (m.match(new RegExp(`^${k}:\\s*"?(.*?)"?$`, 'm')) || [])[1]; return { title: g('title'), pilar: g('pilar') }; };
const cats = 'data:image/png;base64,' + readFileSync(path.join(root, 'src/assets/isotipo-gatos.png')).toString('base64');
const font = (f) => 'data:font/woff2;base64,' + readFileSync(path.join(root, 'public/fonts', f)).toString('base64');

const items = [
  { file: 'default', tag: 'estudio de desarrollo', title: 'Apps, webs y software <em>bien hechos</em>.', sub: 'Android e iPhone desde $459.990 + IVA' },
  { file: 'aplicaciones-moviles', tag: 'apps', title: 'Apps para Android <em>e iPhone</em>.', sub: 'Desde $459.990 + IVA · un solo desarrollo' },
  { file: 'desarrollo-web', tag: 'web', title: 'Páginas web rápidas, <em>sin mensualidad</em>.', sub: 'Desde $259.990 + IVA · pago único' },
  { file: 'software-a-medida', tag: 'software', title: 'Software a medida para dejar <em>las planillas</em>.', sub: 'Inventario, ventas, POS y reportes' },
  { file: 'inteligencia-artificial', tag: 'ia', title: 'IA que resuelve <em>algo real</em>.', sub: 'Chatbots de WhatsApp y automatización' },
  { file: 'integraciones', tag: 'integraciones', title: 'Sistemas que se <em>hablan solos</em>.', sub: 'Pagos, facturación, inventario y hardware' },
];
const dir = path.join(root, 'src/content/blog');
for (const f of readdirSync(dir).filter((x) => x.endsWith('.md'))) {
  const d = fm(path.join(dir, f));
  items.push({ file: 'blog-' + f.replace(/\.md$/, ''), tag: 'blog · ' + d.pilar, title: d.title.replace(/\\"/g, '"'), sub: 'sisinoir.dev · guía' });
}

const html = (it) => `<!doctype html><html><head><style>
@font-face{font-family:M;src:url(${font('montserrat-latin-700-normal.woff2')})}
@font-face{font-family:J;src:url(${font('jetbrains-mono-latin-500-normal.woff2')})}
*{margin:0;box-sizing:border-box}body{width:1200px;height:630px;background:#fff;color:#0b0b0c;font-family:M;position:relative;overflow:hidden}
.t{position:absolute;left:80px;top:72px;font:500 26px J}.t b{color:#fc4185;font-weight:500}
h1{position:absolute;left:80px;top:140px;width:${it.file.startsWith('blog') ? 760 : 720}px;font-size:${it.title.length > 60 ? 54 : 66}px;line-height:1.06;letter-spacing:-.04em}
em{font-style:normal;color:#fc4185}
.s{position:absolute;left:80px;bottom:72px;font:500 24px J;color:#66666b}
.b{position:absolute;right:80px;bottom:66px;font-size:30px;letter-spacing:-.03em}.b span{color:#fc4185}
img{position:absolute;right:40px;top:90px;width:330px}
.bar{position:absolute;left:0;top:0;width:100%;height:14px;background:#fc4185}
</style></head><body><div class="bar"></div><p class="t"><b>{</b>${it.tag}<b>}</b></p><h1>${it.title}</h1><img src="${cats}"><p class="s">${it.sub}</p><p class="b">Sisinoir <span>{dev}</span></p></body></html>`;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
for (const it of items) {
  await page.setContent(html(it), { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: path.join(root, 'public/og', it.file + '.png') });
}
await browser.close();
console.log('OG:', items.length);
