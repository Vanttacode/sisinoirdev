// Edición final de clips (Gemini, celular, banco de imágenes) sin créditos: ffmpeg puro.
// Uso:
//   node editar.cjs --out final.mp4 --clips "c1.mp4,c2.mp4:1.5-6,c3.mp4" \
//     [--cierre cierre.mp4] [--xfade 0.4] [--musica m.mp3 --vol-musica 0.25] [--voz voz.mp3] \
//     [--srt subs.srt --fonts carpeta_fuentes --font "Inter"] [--audio-clips] [--w 1080 --h 1920 --fps 30]
// clip:ini-fin recorta en segundos. Cada clip se ajusta a WxH llenando el cuadro (recorte centrado).
// --cierre: video de marca hecho con /motion que se agrega al final.
// --audio-clips: conserva el sonido de los clips (cortes secos, sin fundido).
const fs = require('fs'), os = require('os'), path = require('path');
const { execFileSync } = require('child_process');
const a = process.argv.slice(2);
const opt = (k, d) => { const i = a.indexOf('--' + k); return i > -1 ? a[i + 1] : d; };
const flag = (k) => a.includes('--' + k);
const W = +opt('w', 1080), H = +opt('h', 1920), FPS = +opt('fps', 30);
const out = opt('out'); const list = (opt('clips') || '').split(',').filter(Boolean);
if (!out || !list.length) { console.error('uso: node editar.cjs --out final.mp4 --clips a.mp4,b.mp4'); process.exit(1); }
const keepAudio = flag('audio-clips'); const XF = keepAudio ? 0 : +opt('xfade', 0.4);
const ff = (args) => execFileSync('ffmpeg', ['-y', '-loglevel', 'error', ...args], { stdio: 'inherit' });
const dur = (f) => +execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]).toString();
const hasAudio = (f) => execFileSync('ffprobe', ['-v', 'error', '-select_streams', 'a', '-show_entries', 'stream=index', '-of', 'csv=p=0', f]).toString().trim() !== '';
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'edicion-'));
const items = [...list.map((s) => { const m = s.match(/^(.*?):([\d.]+)-([\d.]+)$/); return m ? { f: m[1], ss: m[2], to: m[3] } : { f: s }; })];
if (opt('cierre')) items.push({ f: opt('cierre') });
// 1) normalizar cada clip
const norm = items.map((it, i) => {
  const o = path.join(tmp, `n${i}.mp4`);
  const args = [];
  if (it.ss) args.push('-ss', it.ss, '-to', it.to);
  args.push('-i', it.f);
  const vf = `scale=${W}:${H}:force_original_aspect_ratio=increase,crop=${W}:${H},fps=${FPS},setsar=1,format=yuv420p`;
  if (keepAudio && hasAudio(it.f)) args.push('-vf', vf, '-c:a', 'aac', '-ar', '48000', '-ac', '2');
  else if (keepAudio) { args.push('-f', 'lavfi', '-i', 'anullsrc=r=48000:cl=stereo', '-vf', vf, '-shortest', '-c:a', 'aac'); }
  else args.push('-vf', vf, '-an');
  args.push('-c:v', 'libx264', '-crf', '17', '-preset', 'fast', o);
  ff(args); return o;
});
// 2) unir
const joined = path.join(tmp, 'joined.mp4');
if (norm.length === 1) fs.copyFileSync(norm[0], joined);
else if (XF > 0) {
  let fc = '', last = '[0:v]', t = 0;
  norm.forEach((f, i) => { if (i === 0) { t = dur(f); return; } t -= XF; const lab = i === norm.length - 1 ? '[v]' : `[x${i}]`; fc += `${last}[${i}:v]xfade=transition=fade:duration=${XF}:offset=${t.toFixed(3)}${lab};`; last = lab; t += dur(f); });
  ff([...norm.flatMap((f) => ['-i', f]), '-filter_complex', fc.replace(/;$/, ''), '-map', '[v]', '-c:v', 'libx264', '-crf', '17', '-preset', 'fast', joined]);
} else {
  const n = norm.length, ins = norm.flatMap((f) => ['-i', f]);
  const streams = norm.map((_, i) => keepAudio ? `[${i}:v][${i}:a]` : `[${i}:v]`).join('');
  ff([...ins, '-filter_complex', `${streams}concat=n=${n}:v=1:a=${keepAudio ? 1 : 0}[v]${keepAudio ? '[a]' : ''}`, '-map', '[v]', ...(keepAudio ? ['-map', '[a]', '-c:a', 'aac'] : []), '-c:v', 'libx264', '-crf', '17', '-preset', 'fast', joined]);
}
// 3) subtítulos, música y voz
const args = ['-i', joined]; const T = dur(joined);
let vf = null;
if (opt('srt')) {
  const fonts = opt('fonts') ? `:fontsdir='${path.resolve(opt('fonts'))}'` : '';
  const style = `FontName=${opt('font', 'Inter')},FontSize=11,Bold=1,PrimaryColour=&H00FFFFFF,OutlineColour=&H00000000,BorderStyle=1,Outline=2,Shadow=0,Alignment=2,MarginV=60`;
  vf = `subtitles='${path.resolve(opt('srt'))}'${fonts}:force_style='${style}'`;
}
const aIn = []; let ai = 1;
if (keepAudio) aIn.push('[0:a]volume=1[a0]');
if (opt('musica')) { args.push('-stream_loop', '-1', '-i', opt('musica')); aIn.push(`[${ai}:a]volume=${opt('vol-musica', keepAudio || opt('voz') ? '0.25' : '0.8')},afade=t=out:st=${Math.max(0, T - 1.5)}:d=1.5[a${ai}]`); ai++; }
if (opt('voz')) { args.push('-i', opt('voz')); aIn.push(`[${ai}:a]volume=1.2[a${ai}]`); ai++; }
const labels = aIn.map((s) => s.match(/\[a\d+\]$/)[0]);
let fc = aIn.join(';'); const maps = ['-map', vf ? '[vout]' : '0:v'];
if (vf) fc = (fc ? fc + ';' : '') + `[0:v]${vf}[vout]`;
if (labels.length > 1) { fc += `;${labels.join('')}amix=inputs=${labels.length}:duration=first:normalize=0[aout]`; maps.push('-map', '[aout]'); }
else if (labels.length === 1) maps.push('-map', labels[0]);
if (fc) args.push('-filter_complex', fc.replace(/^;/, ''));
args.push(...maps, '-t', T.toFixed(3), '-c:v', 'libx264', '-crf', '18', '-preset', 'medium', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '160k', '-movflags', '+faststart', out);
ff(args);
ff(['-ss', '1', '-i', out, '-frames:v', '1', '-q:v', '3', out.replace(/\.mp4$/, '-portada.jpg')]);
fs.rmSync(tmp, { recursive: true, force: true });
console.log('✓', out, T.toFixed(1) + ' s');
