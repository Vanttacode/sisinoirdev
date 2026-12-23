// Renderiza un HTML con animaciones CSS/Web Animations a MP4, cuadro a cuadro (sin saltos).
// Uso: node render.cjs escena.html salida.mp4 --dur 20 [--w 1080 --h 1920 --fps 30 --cover 2.0 --audio pista.mp3]
// Requiere: playwright (Chromium preinstalado) y ffmpeg.
const fs = require('fs'), os = require('os'), path = require('path');
const { execFileSync } = require('child_process');
const { chromium } = require('playwright');
const a = process.argv.slice(2);
const opt = (k, d) => { const i = a.indexOf('--' + k); return i > -1 ? a[i + 1] : d; };
const [src, out] = a;
if (!src || !out) { console.error('uso: node render.cjs escena.html salida.mp4 --dur 20'); process.exit(1); }
const W = +opt('w', 1080), H = +opt('h', 1920), FPS = +opt('fps', 30), DUR = +opt('dur', 15);
const cover = opt('cover'), audio = opt('audio');
(async () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'motion-'));
  const br = await chromium.launch();
  const pg = await br.newPage({ viewport: { width: W, height: H } });
  await pg.goto('file://' + path.resolve(src), { waitUntil: 'load' });
  await pg.evaluate(() => document.fonts.ready);
  await pg.evaluate(() => document.getAnimations().forEach((x) => x.pause()));
  const n = Math.round(DUR * FPS);
  for (let f = 0; f < n; f++) {
    await pg.evaluate((ms) => document.getAnimations().forEach((x) => { x.currentTime = ms; }), (f * 1000) / FPS);
    await pg.screenshot({ path: path.join(tmp, `f${String(f).padStart(5, '0')}.jpg`), type: 'jpeg', quality: 92 });
  }
  await br.close();
  if (cover) fs.copyFileSync(path.join(tmp, `f${String(Math.round(+cover * FPS)).padStart(5, '0')}.jpg`), out.replace(/\.mp4$/, '-portada.jpg'));
  const args = ['-y', '-loglevel', 'error', '-framerate', String(FPS), '-i', path.join(tmp, 'f%05d.jpg')];
  if (audio) args.push('-i', audio, '-map', '0:v', '-map', '1:a', '-c:a', 'aac', '-b:a', '160k', '-shortest');
  args.push('-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '18', '-preset', 'medium', '-movflags', '+faststart', out);
  execFileSync('ffmpeg', args);
  fs.rmSync(tmp, { recursive: true, force: true });
  console.log('✓', out, n, 'cuadros');
})();
