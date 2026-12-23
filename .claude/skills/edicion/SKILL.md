---
name: edicion
description: >-
  Edición final, sin créditos, de clips que manda el usuario (hechos en
  Gemini/Veo, con el celular o de bancos gratis): orden, recorte a vertical,
  transiciones, textos y cierre de marca, subtítulos, música y voz. Úsala
  cuando el usuario adjunte videos para armar un reel o comercial, o diga
  "edita estos clips", "te mando los clips de Gemini", "arma el video final".
---

# /edicion

Flujo de dos pasos que usan /commercial, /explainer, /animation y /campaign:

**Paso 1 · Prompts.** Se escribe el guion y un prompt de Gemini por escena
siguiendo `gemini.md` (en esta carpeta). El usuario genera los clips en
Gemini y los adjunta en el chat.

**Paso 2 · Edición** (esta skill):

1. Revisa cada clip: duración (`ffprobe`), orientación, si tiene audio, y
   saca 1 cuadro de cada uno para ver qué trae (defectos, marca de agua en
   las esquinas, texto raro). Avisa si alguno no sirve y qué pedir de nuevo
   en Gemini.
2. Arma el cierre de marca con /motion (logo, oferta, @usuario, 3 s) y, si
   hace falta, textos animados sobre los clips.
3. Escribe el `.srt` de subtítulos (frases cortas, 2 líneas máx.).
4. Une todo:

```bash
node .claude/skills/edicion/editar.cjs --out final.mp4 \
  --clips "1.mp4,2.mp4:0.5-7,3.mp4,4.mp4" --cierre cierre.mp4 \
  --srt subs.srt --fonts <carpeta de fuentes de la marca> --font "Inter" \
  --musica musica.mp3
```

   - `clip:ini-fin` recorta. Por defecto fundido de 0,4 s entre clips.
   - `--audio-clips` conserva el sonido de Gemini (cortes secos).
   - `--voz voz.mp3` suma voz en off; la música baja sola a 0,25.
   - Sale 1080×1920 + `-portada.jpg`.
5. Mira 4 cuadros del resultado (inicio, mitad, subtítulo, cierre) antes de
   entregarlo. Revisa que nada importante quede en la zona que tapa
   Instagram (250 px arriba, 350 px abajo).
6. Entrega el video. Si es para @timagallanes, ofrece programarlo (borrador
   primero, como siempre).

Música: libre de derechos (YouTube Audio Library, Pixabay Music) o la que el
usuario mande; en Instagram también se puede poner audio en tendencia al
subirlo a mano. Nada de esto gasta créditos.
