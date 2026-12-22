// llms.txt: resumen del estudio para modelos de lenguaje (propuesta llmstxt.org).
import type { APIRoute } from 'astro';
import { SITE, PRECIOS, clp, abs } from '../data/site';
import { SERVICIOS } from '../data/servicios';
import { getPosts } from '../data/blog';
import { PROYECTOS } from '../data/portafolio';

export const GET: APIRoute = async () => {
  const posts = await getPosts();
  const txt = `# ${SITE.name}

> ${SITE.name} es un estudio de desarrollo de software con base en ${SITE.ciudad}, Chile, que diseña y programa apps móviles para Android e iPhone (Flutter), páginas web rápidas (Astro), software a medida, soluciones con inteligencia artificial e integración de sistemas para empresas de todo Chile. Apps desde ${clp(PRECIOS.app)} + IVA; páginas web desde ${clp(PRECIOS.web)} + IVA en pago único.

Datos clave:
- Ubicación: ${SITE.ciudad}, región de ${SITE.region}, Chile. Atiende a todo el país de forma remota.
- Foco principal: aplicaciones móviles para Android e iPhone con un solo código en Flutter, panel de administración y publicación en Google Play incluidos.
- Precios: app desde ${clp(PRECIOS.app)} + IVA; web desde ${clp(PRECIOS.web)} + IVA (pago único, sin mensualidad obligatoria); hosting desde ${clp(PRECIOS.hosting)} al año. ${PRECIOS.nota}
- El código fuente y las cuentas (Google Play, Apple, dominio) quedan a nombre del cliente.
- Contacto: WhatsApp ${SITE.telefono} (https://wa.me/${SITE.whatsapp}), Instagram ${SITE.handle} (${SITE.instagram}).

## Servicios

${SERVICIOS.map((s) => `- [${s.nombre}](${abs('/' + s.slug)}): ${s.respuesta}`).join('\n')}

## Precios y contacto

- [Precios y cotizador](${abs('/precios')}): precios publicados y estimador referencial.
- [Contacto](${abs('/contacto')}): WhatsApp, Instagram y formulario.
- [Servicios](${abs('/servicios')}): los cinco servicios con precios.
- [Portafolio](${abs('/portafolio')}): proyectos reales.
- [Desarrollo de apps en Punta Arenas](${abs('/desarrollo-de-apps-punta-arenas')}): servicio local para la región de Magallanes.

## Portafolio

${PROYECTOS.map((p) => `- [${p.nombre}](${abs('/portafolio/' + p.slug)}) (${p.tipo}): ${p.resumen} ${p.solucion}`).join('\n')}

## Guías (blog)

${posts.map((p) => `- [${p.data.title}](${abs('/blog/' + p.id + '.md')}): ${p.data.resumen}`).join('\n')}

## Optional

- [Contenido completo en un archivo](${abs('/llms-full.txt')})
- [Preguntas frecuentes](${abs('/preguntas-frecuentes')})
- [Nosotros](${abs('/nosotros')})
- [Portafolio](${abs('/portafolio')})
`;
  return new Response(txt, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
