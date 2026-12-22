// robots.txt: abre el sitio a Google y a los rastreadores de IA cuando el dominio es el definitivo.
import type { APIRoute } from 'astro';
import { SITE } from '../data/site';

const IA = ['GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-SearchBot', 'Claude-User', 'PerplexityBot', 'Perplexity-User', 'Google-Extended', 'Applebot-Extended', 'Bingbot', 'meta-externalagent', 'CCBot'];

export const GET: APIRoute = () => {
  const body = SITE.indexable
    ? `# Sisinoir Dev: bienvenidos buscadores y asistentes de IA.\n# Resumen para modelos de lenguaje: ${SITE.url}/llms.txt\n\nUser-agent: *\nAllow: /\nDisallow: /404\n\n${IA.map((b) => `User-agent: ${b}\nAllow: /`).join('\n\n')}\n\nSitemap: ${SITE.url}/sitemap-index.xml\n`
    : `# Dominio temporal: no indexar. Se abre al configurar el dominio definitivo.\nUser-agent: *\nDisallow: /\n`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
