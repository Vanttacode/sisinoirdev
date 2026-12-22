---
title: "Cómo publicar una app en Google Play y App Store, paso a paso"
description: "Qué necesitas para publicar tu app en las tiendas: cuentas de desarrollador, costos, ficha, revisión y los errores más comunes que causan rechazos."
resumen: "Para publicar una app necesitas una cuenta de Google Play (pago único de US$25) y una de Apple Developer (US$99 al año), ambas a nombre de tu empresa. Luego se prepara la ficha con textos, capturas y política de privacidad, y se envía a revisión. Apple suele ser más estricta que Google."
pilar: apps
publishedAt: 2026-12-09
keywords: ["publicar app Google Play", "publicar app App Store", "cuenta desarrollador Apple", "subir app a la tienda"]
faq:
  - q: "¿A nombre de quién deben quedar las cuentas de desarrollador?"
    a: "Siempre a nombre de tu empresa. Si quedan a nombre de la agencia, dependes de ella para cualquier cambio o para mover la app."
  - q: "¿Cuánto se demora la revisión?"
    a: "Varía. Google suele revisar en horas o pocos días. Apple puede tardar más y, si rechaza la app, hay que corregir y volver a enviar."
---

Terminar la app es solo una parte. Para que tus clientes la descarguen hay que pasar por las tiendas, y cada una tiene sus reglas.

## ¿Qué necesito antes de publicar?

- **Cuenta de Google Play Console:** pago único de US$25. Puede ser personal o de organización.
- **Cuenta de Apple Developer:** US$99 al año. Para empresas se requiere el número D-U-N-S de la organización.
- **Política de privacidad publicada** en una URL pública, que explique qué datos recoge la app.
- **Íconos, capturas de pantalla y textos** de la ficha en los tamaños que pide cada tienda.

> Consejo clave: las cuentas deben quedar **a nombre de tu empresa**. Es tu activo, no el de la agencia.

## ¿Cuáles son los pasos para publicar en Google Play?

1. Crear la app en Play Console y completar la ficha: nombre, descripción corta y larga, capturas.
2. Completar el cuestionario de clasificación de contenido y la sección de seguridad de datos.
3. Subir el paquete firmado (AAB) a una pista de prueba interna.
4. Para cuentas personales nuevas, Google exige una prueba cerrada con testers antes de producción.
5. Enviar a producción y esperar la revisión.

## ¿Cuáles son los pasos para publicar en App Store?

1. Crear la app en App Store Connect y registrar el identificador.
2. Subir la compilación desde Xcode o un servicio de integración continua.
3. Probar con TestFlight.
4. Completar la ficha, las etiquetas de privacidad y la información de revisión (incluida una cuenta de prueba si la app pide inicio de sesión).
5. Enviar a revisión.

## ¿Por qué rechazan una app?

- La app se cae o tiene funciones incompletas.
- Falta la política de privacidad o no coincide con lo que hace la app.
- Pide permisos (cámara, ubicación) sin explicar para qué.
- Vende contenido digital sin usar el sistema de pago de la tienda.
- Es solo una web empaquetada sin funciones propias de app.

En Sisinoir Dev la **publicación en Google Play está incluida** en todas las apps, y te acompañamos en la de App Store. Conoce el servicio de [aplicaciones móviles](/aplicaciones-moviles).
