// Renderiza todo a PNG. Uso: node instagram/src/render.cjs [prefijo]
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');
const { posts } = require('./posts.cjs');
const { stories, highlights, perfil } = require('./extras.cjs');
const OUT = path.resolve(__dirname, '../out');
const only = process.argv[2] || '';

(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ deviceScaleFactor: 1 });
  const pg = await ctx.newPage();
  const shot = async (html, file, w, h) => {
    if (only && !path.basename(file).startsWith(only)) return;
    fs.mkdirSync(path.dirname(file), { recursive: true });
    await pg.setViewportSize({ width: w, height: h });
    const tmp = path.join(require('os').tmpdir(), 'sisinoir-render.html');
    fs.writeFileSync(tmp, html);
    await pg.goto('file://' + tmp, { waitUntil: 'load' });
    await pg.evaluate(() => document.fonts.ready);
    await pg.screenshot({ path: file });
    console.log('✓', path.relative(OUT, file));
  };
  for (const p of posts) for (const [k, s] of p.slides.entries()) await shot(s, path.join(OUT, 'feed', p.slides.length > 1 ? `${p.id}-${k + 1}.png` : `${p.id}.png`), 1080, 1350);
  for (const s of stories) await shot(s.html, path.join(OUT, 'stories', s.id + '.png'), 1080, 1920);
  for (const s of highlights) await shot(s.html, path.join(OUT, 'perfil', s.id + '.png'), 1080, 1920);
  await shot(perfil, path.join(OUT, 'perfil', 'foto-perfil.png'), 1080, 1080);
  await b.close();
})();
