---
name: commercial
description: >-
  Comercial de 15 a 30 s con tratamiento cinematográfico: escenas, voz en off,
  música, subtítulos y cierre con oferta. Hace que la marca "se perciba
  premium". Úsala cuando pidan un comercial, un anuncio, un spot, un video
  para publicidad pagada (Meta Ads) o un video de marca.
---

# /commercial


## Modo por defecto: Gemini + edición (sin créditos)

1. Lee la ficha de la marca (`marcas/`).
2. Entrega el **guion** y **un prompt de Gemini por escena**, listos para
   copiar, siguiendo `edicion/gemini.md`. Esto va SIEMPRE primero.
3. El usuario genera los clips en Gemini y los adjunta.
4. Edición final con `/edicion` (textos, cierre de marca, subtítulos, música).

Solo usa la generación de vidIQ (abajo) si el usuario lo pide: gasta créditos.

## Guion (vale para los dos modos)

Estructura de 20–30 s:

| Tiempo | Bloque | Qué pasa |
|---|---|---|
| 0–3 s | Gancho | Imagen fuerte + frase corta (usa `/ig-reel` para elegir fórmula) |
| 3–10 s | Problema | La escena que el cliente reconoce |
| 10–20 s | Cambio | La marca entra y la escena mejora |
| 20–27 s | Prueba / oferta | Dato real o precio desde la ficha de marca |
| 27–30 s | Cierre | Logo, llamado a la acción, @usuario |

Escribe la voz en off completa (≈2,5 palabras por segundo) y muéstrala junto
al guion para aprobarla.

## Con vidIQ (gasta créditos, solo si lo piden)

### Producción

1. Escenas con `vidiq_generate_video` (`scenes`, 9:16 para redes, 16:9 para
   YouTube o web). Personajes consistentes con `ingredients`.
2. Voz con `vidiq_voiceover_generate` (voz nativa en español de Chile si
   existe; pregunta al usuario si quiere elegirla).
3. Música con `vidiq_generate_music` o `music` en el video.
4. Cierre de marca con `/motion` (logo y oferta exactos, sin errores de
   texto que la IA suele cometer) y se une con `vidiq_compose`.
5. Siempre `quoteOnly` primero y pedir "sí" al precio total.

## Para Meta Ads

- Hacer 2 versiones del gancho (A/B), mismo cuerpo.
- Subtítulos siempre (la mayoría lo ve sin sonido).
- Que funcione en los primeros 3 s sin audio.
