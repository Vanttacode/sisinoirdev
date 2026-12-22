// Datos de la marca: una sola fuente para textos, contacto y datos estructurados.
import cfg from './marca.json'; // copia de instagram/src/config.json: misma fuente de precios y casos
import { SITE_URL, INDEXABLE } from './env.mjs';

export const SITE = {
  url: SITE_URL,
  indexable: INDEXABLE,
  name: 'Sisinoir Dev',
  legalName: 'Sisinoir Dev',
  tagline: 'Desarrollo de apps móviles, páginas web y software a medida en Chile',
  description:
    'Estudio de desarrollo en Punta Arenas que diseña y programa apps móviles para Android e iPhone, páginas web rápidas y software a medida para empresas de todo Chile. Apps desde $459.990 + IVA.',
  ciudad: 'Punta Arenas',
  region: 'Magallanes y la Antártica Chilena',
  pais: 'CL',
  whatsapp: '56937766334',
  telefono: '+56 9 3776 6334',
  instagram: 'https://www.instagram.com/sisinoir.dev',
  handle: '@sisinoir.dev',
  github: 'https://github.com/Vanttacode',
  fundado: '2026',
  locale: 'es_CL',
  ogDefault: '/og/default.png',
};

export const PRECIOS = {
  app: cfg.servicios.find((s) => s.id === 'apps')!.desde as number,
  web: cfg.servicios.find((s) => s.id === 'web')!.desde as number,
  hosting: 29990,
  nota: 'Valores + IVA. 40% al empezar y el resto contra entrega.',
};

export const clp = (n: number) => '$' + n.toLocaleString('es-CL');
export const wa = (texto = 'Hola Sisinoir Dev, quiero cotizar un proyecto') => `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(texto)}`;
export const abs = (p: string) => SITE.url + (p.startsWith('/') ? p : '/' + p);

export const CASOS = cfg.casos as { nombre: string; tipo: string; resumen: string }[];

export const NAV = [
  { href: '/aplicaciones-moviles', label: 'Apps' },
  { href: '/desarrollo-web', label: 'Web' },
  { href: '/software-a-medida', label: 'Software' },
  { href: '/inteligencia-artificial', label: 'IA' },
  { href: '/precios', label: 'Precios' },
  { href: '/blog', label: 'Blog' },
];
