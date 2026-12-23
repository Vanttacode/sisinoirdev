---
name: explainer
description: >-
  Video explicativo con historia de "¿qué pasaría si...?": un personaje
  (animado o realista) vive el problema y el producto o servicio lo resuelve.
  "La curiosidad te lleva hasta el último fotograma." Úsala cuando pidan
  explicar un servicio, un video educativo, un personaje de marca, un
  "cómo funciona" o una historia con mascota.
---

# /explainer


## Modo por defecto: Gemini + edición (sin créditos)

1. Lee la ficha de la marca (`marcas/`).
2. Entrega el **guion** y **un prompt de Gemini por escena**, listos para
   copiar, siguiendo `edicion/gemini.md`. Esto va SIEMPRE primero.
3. El usuario genera los clips en Gemini y los adjunta.
4. Edición final con `/edicion` (textos, cierre de marca, subtítulos, música).

Solo usa la generación de vidIQ (abajo) si el usuario lo pide: gasta créditos.

## Guion (vale para los dos modos)

1. Pregunta "¿Qué pasaría si...?" ligada al dolor del cliente. Ej.: "¿Qué
   pasaría si mañana te roban el notebook de la empresa?"
2. 4 a 6 escenas: situación normal → el problema aparece → consecuencia
   (con número real o razonable y marcado como ejemplo) → la solución
   paso a paso → final feliz + llamado a la acción.
3. Un personaje fijo que se repite en todas las escenas.

## Estilo según el negocio

- **Personaje animado 3D** (estilo película animada): cercano y para todo
  público. Bueno para TI Magallanes (dueño de pyme) y Convenio Vecino.
- **Mascota de marca**: Sisinoir tiene a Sisi (diseña) y Noir (programa).
  Úsalos como protagonistas en sus videos.
- **Motion explicativo** sin personajes: usa `/motion` con íconos y diagramas.

## Con vidIQ (gasta créditos, solo si lo piden)

### Producción

1. Genera primero la imagen del personaje (`vidiq_image_generate`) y
   apruébala con el usuario. Esa imagen va como `ingredients` en todas las
   escenas para que el personaje no cambie.
2. Escenas con `vidiq_generate_video`. El personaje dice frases cortas con
   `spokenLine` (español, `spokenLanguage: "es"`) o voz en off con
   `narration`.
3. Cierre de marca con `/motion`.
4. Cotiza siempre antes de generar.
