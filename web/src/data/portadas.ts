// Portadas del portafolio cargadas por astro:assets (se optimizan a WebP en varios tamaños).
import type { ImageMetadata } from 'astro';
const files = import.meta.glob<{ default: ImageMetadata }>('../assets/portafolio/*.{png,jpg,jpeg,webp}', { eager: true });
export const portada = (slug: string) => Object.entries(files).find(([k]) => k.includes('/' + slug + '.'))?.[1].default;
