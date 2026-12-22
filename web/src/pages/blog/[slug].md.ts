// Versión Markdown de cada artículo, para agentes y buscadores de IA.
import type { APIRoute } from 'astro';
import { getPosts, fecha } from '../../data/blog';
import { abs } from '../../data/site';

export async function getStaticPaths() {
  return (await getPosts()).map((post) => ({ params: { slug: post.id }, props: { post } }));
}
export const GET: APIRoute = ({ props }) => {
  const { post } = props as { post: Awaited<ReturnType<typeof getPosts>>[number] };
  const d = post.data;
  const faq = d.faq.length ? '\n\n## Preguntas frecuentes\n\n' + d.faq.map((f) => `### ${f.q}\n\n${f.a}`).join('\n\n') : '';
  const md = `# ${d.title}\n\n> ${d.resumen}\n\nPublicado: ${fecha(d.publishedAt)} · Fuente: ${abs('/blog/' + post.id)} · Autor: Sisinoir Dev\n\n${post.body}${faq}\n`;
  return new Response(md, { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
};
