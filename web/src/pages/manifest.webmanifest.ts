import type { APIRoute } from 'astro';
export const GET: APIRoute = () => new Response(JSON.stringify({
  name: 'Sisinoir Dev', short_name: 'Sisinoir', lang: 'es-CL', start_url: '/', display: 'standalone',
  background_color: '#ffffff', theme_color: '#ffffff',
  icons: [{ src: '/icon-192.png', sizes: '192x192', type: 'image/png' }, { src: '/icon-512.png', sizes: '512x512', type: 'image/png' }],
}), { headers: { 'Content-Type': 'application/manifest+json' } });
