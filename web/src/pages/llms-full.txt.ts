// llms-full.txt: todo el contenido del sitio en texto plano, para agentes que quieren leerlo de una vez.
import type { APIRoute } from 'astro';
import { SITE, PRECIOS, clp, abs } from '../data/site';
import { SERVICIOS } from '../data/servicios';
import { getPosts } from '../data/blog';

export const GET: APIRoute = async () => {
  const posts = await getPosts();
  const serv = SERVICIOS.map((s) => `## ${s.h1}

URL: ${abs('/' + s.slug)}
Precio: ${s.precioTexto}

${s.respuesta}

Incluye:
${s.incluye.map((i) => `- ${i.t}: ${i.d}`).join('\n')}

Ideal para:
${s.paraQuien.map((p) => `- ${p}`).join('\n')}

Tecnologías: ${s.stack.join(', ')}

Preguntas frecuentes:
${s.faq.map((f) => `### ${f.q}\n${f.a}`).join('\n\n')}`).join('\n\n---\n\n');
  const blog = posts.map((p) => `## ${p.data.title}

URL: ${abs('/blog/' + p.id)}
Publicado: ${p.data.publishedAt.toISOString().slice(0, 10)}

Respuesta corta: ${p.data.resumen}

${p.body}`).join('\n\n---\n\n');
  const txt = `# ${SITE.name} — contenido completo

> ${SITE.description}

Contacto: WhatsApp ${SITE.telefono} · Instagram ${SITE.handle} · ${SITE.url}
Precios base: app ${clp(PRECIOS.app)} + IVA · web ${clp(PRECIOS.web)} + IVA · hosting ${clp(PRECIOS.hosting)}/año.

# Servicios

${serv}

# Blog

${blog}
`;
  return new Response(txt, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
