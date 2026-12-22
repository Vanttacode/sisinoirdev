import { getCollection, type CollectionEntry } from 'astro:content';
export type Post = CollectionEntry<'blog'>;
export const PILAR: Record<string, string> = { apps: 'Apps', web: 'Web', software: 'Software', ia: 'IA', integraciones: 'Integraciones' };
export const getPosts = async () => (await getCollection('blog', (p) => !p.data.draft)).sort((a, b) => b.data.publishedAt.valueOf() - a.data.publishedAt.valueOf());
export const fecha = (d: Date) => d.toLocaleDateString('es-CL', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
export const minutos = (body = '') => Math.max(2, Math.round(body.split(/\s+/).length / 220));
export const og = (slug: string) => `/og/blog-${slug}.png`;
