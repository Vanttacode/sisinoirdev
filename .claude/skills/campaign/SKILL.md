---
name: campaign
description: >-
  Campaña visual completa con estética de marca premium: fotos de producto o
  servicio en contexto, piezas que combinan entre sí y clips cortos. "Vende
  estilo, no el producto." Úsala cuando pidan una campaña, un lanzamiento,
  fotos para redes, un lookbook o varias piezas coherentes para un negocio.
---

# /campaign

Un concepto, varias piezas. Mezcla imágenes generadas
(`vidiq_image_generate`), clips (`/animation`) y diseño propio (los
`posts.cjs` y `/motion`).


## Modo por defecto: Gemini + edición (sin créditos)

1. Lee la ficha de la marca (`marcas/`).
2. Entrega el **guion** y **un prompt de Gemini por escena**, listos para
   copiar, siguiendo `edicion/gemini.md`. Esto va SIEMPRE primero.
3. El usuario genera los clips en Gemini y los adjunta.
4. Edición final con `/edicion` (textos, cierre de marca, subtítulos, música).

Solo usa la generación de vidIQ (abajo) si el usuario lo pide: gasta créditos.

## Con vidIQ (gasta créditos, solo si lo piden)

### Pasos

1. **Concepto en una línea**: qué siente el cliente con la marca, no qué
   vende. Ej. TI Magallanes: "la oficina que funciona sola".
2. **Biblia visual** (guárdala en la ficha de marca): paleta, luz, lugar,
   tipo de personas, encuadres y 3 palabras de estilo. Todas las piezas la
   repiten igual.
3. **Lista de piezas**, típica de lanzamiento:
   - 1 imagen héroe (4:5) para el feed y la web.
   - 3 fotos de contexto (el servicio en uso, el lugar, el detalle).
   - 2 clips de 5–8 s desde esas fotos (`/animation` con `startFrameUrl`).
   - 1 reel `/motion` con el mensaje y la oferta.
   - Historias 9:16 con las mismas fotos.
4. Genera primero la imagen héroe y valídala con el usuario. Después el resto
   usando la héroe como `ingredients` para que todo combine.
5. Textos de cada pieza con `/ig-caption`, revisados con `/ig-human`.

## Reglas (siempre)

- Estética local real: si el negocio está en Punta Arenas, se ve como
  Punta Arenas (viento, luz baja, calles, el Estrecho), no como París.
- Muestra el precio en créditos antes de generar y espera aprobación.
- No inventar clientes, cifras ni testimonios: si una pieza los necesita,
  se marca como "ejemplo" o se pide el dato real.
