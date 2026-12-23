---
name: motion
description: >-
  Motion graphics hechos con código para reels y anuncios: textos cinéticos,
  cifras que suben, íconos, gráficos, logo, transiciones. Se ve como "una
  animación premium hecha por un editor". Úsala cuando pidan un reel
  animado, un motion, un video con textos o datos, un intro de marca, o
  cuando el video no necesita personas reales.
---

# /motion

Video 100% gráfico, renderizado desde HTML + CSS. No gasta créditos, se puede
editar texto por texto y queda idéntico a la marca. Es lo que usamos para los
reels de TI Magallanes y Sisinoir (`instagram/src/reels.cjs` en cada repo).

## Antes de empezar

1. Lee la ficha de la marca en `.claude/skills/marcas/` (colores, fuentes,
   tono, datos reales). Si el negocio no tiene ficha, créala primero.
2. Si el pedido es para Instagram, pasa el guion por `/ig-reel` para el gancho
   y los tiempos.

## Cómo se arma

- Formato: 1080×1920, 30 fps, 15 a 25 s. Feed: 1080×1350.
- Un HTML con escenas absolutas. Cada escena se muestra con
  `animation: vis {dur}s linear {inicio}s both` y sus elementos entran con
  `animation: up|pop|fade .5s {t}s both`. Nada de JavaScript con
  `setTimeout`: solo animaciones CSS, que el renderizador controla.
- Fuentes locales con `@font-face` (rutas `file://`), nunca de internet.
- Estructura base del reel:
  1. 0–3 s **gancho** en pantalla (6 palabras o menos, grande).
  2. 3–14 s desarrollo: 2 o 3 ideas, una por escena, con movimiento.
  3. Prueba o cifra real (de la ficha de marca, nunca inventada).
  4. Últimos 3 s: logo + llamado a la acción + @usuario.
- Movimiento que "se ve caro": easing `cubic-bezier(.2,.8,.2,1)`, palabras
  que entran de a una (0,13 s entre palabras), parallax suave del fondo,
  barra de progreso arriba, nada que aparezca sin moverse.
- Zona segura: deja libres los 250 px de arriba y los 350 px de abajo
  (ahí Instagram pone su interfaz).

## Render

```bash
NODE_PATH=$(npm root -g) node .claude/skills/motion/render.cjs escena.html salida.mp4 --dur 20 --cover 2.0
```

Opciones: `--w --h --fps`, `--cover <segundo>` (guarda la portada),
`--audio pista.mp3` (mezcla música o voz; con vidIQ se genera con
`vidiq_generate_music` o `vidiq_voiceover_generate`).

## Revisión antes de entregar

- Saca 4 cuadros (gancho, mitad, cifra, cierre) y míralos.
- Ningún texto fuera de la zona segura ni cortado.
- Datos y precios iguales a la ficha de la marca.
- Portada legible en miniatura.
