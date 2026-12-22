import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { SITE } from '../data/site';
import { getPosts } from '../data/blog';

export async function GET(context: APIContext) {
  const posts = await getPosts();
  return rss({
    title: `Blog de ${SITE.name}`,
    description: 'Guías sobre apps móviles, páginas web, software a medida e inteligencia artificial para negocios en Chile.',
    site: context.site!,
    customData: '<language>es-cl</language>',
    items: posts.map((p) => ({ title: p.data.title, description: p.data.resumen, pubDate: p.data.publishedAt, link: `/blog/${p.id}`, categories: p.data.keywords })),
  });
}
