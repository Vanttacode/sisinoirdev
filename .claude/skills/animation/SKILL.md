---
name: animation
description: >-
  Cortometraje cinematográfico generado con IA: una escena con personajes,
  luz de cine y movimiento de cámara, como "un corto de los que verías en el
  cine". Úsala cuando pidan un video con personas o lugares realistas, un
  corto, una escena de película, o animar una foto o imagen.
---

# /animation

Clip de 5 a 15 s (o varias escenas) generado con los modelos de video de
vidIQ (`vidiq_generate_video`). Cuesta créditos: siempre cotiza primero.


## Modo por defecto: Gemini + edición (sin créditos)

1. Lee la ficha de la marca (`marcas/`).
2. Entrega el **guion** y **un prompt de Gemini por escena**, listos para
   copiar, siguiendo `edicion/gemini.md`. Esto va SIEMPRE primero.
3. El usuario genera los clips en Gemini y los adjunta.
4. Edición final con `/edicion` (textos, cierre de marca, subtítulos, música).

Solo usa la generación de vidIQ (abajo) si el usuario lo pide: gasta créditos.

## Con vidIQ (gasta créditos, solo si lo piden)

### Pasos

1. **Ficha de marca** en `.claude/skills/marcas/`: tono, paleta y qué NO
   puede aparecer.
2. **Fotograma inicial** (recomendado): genera o usa una imagen y pásala como
   `startFrameUrl`. Con una imagen fija el personaje y el lugar quedan
   controlados. Para personajes que se repiten, usa la misma imagen como
   `ingredients` en todas las escenas.
3. **Prompt de cine**, en este orden: plano (primer plano, plano medio,
   general), sujeto y acción (una sola por escena), lugar, luz ("golden
   hour", "luz cálida de ventana"), cámara ("travelling lento",
   "dolly in", "cámara en mano suave"), lente ("35 mm, poca profundidad de
   campo"), estilo ("grano de película, color cálido").
4. **Cotiza** con `quoteOnly: true`, muestra precio y espera el "sí".
5. Genera, revisa el resultado y recién ahí sigue con más escenas.

## Reglas (siempre)

- 9:16 para reels, 16:9 para web o YouTube.
- Nunca personas reales ni marcas de otros (logos, productos) sin permiso.
- Si el cliente quiere a una persona real (el dueño, un empleado), pide la
  foto y úsala como ingrediente.
- Si sale con defecto (manos, texto deformado), se pide otra toma de esa
  escena, no se rehace todo.
