// Datos estructurados (JSON-LD) que leen Google y los buscadores de IA.
import { SITE, PRECIOS, abs } from './site';
import type { Faq, Servicio } from './servicios';

const ORG_ID = SITE.url + '/#organizacion';
const WEB_ID = SITE.url + '/#sitio';

export const organizacion = () => ({
  '@type': ['ProfessionalService', 'Organization'],
  '@id': ORG_ID,
  name: SITE.name,
  url: SITE.url + '/',
  logo: { '@type': 'ImageObject', url: abs('/icon-512.png'), width: 512, height: 512 },
  image: abs(SITE.ogDefault),
  description: SITE.description,
  slogan: 'Simple por fuera, bien hecho por dentro.',
  foundingDate: SITE.fundado,
  telephone: SITE.telefono,
  priceRange: '$$',
  currenciesAccepted: 'CLP',
  address: { '@type': 'PostalAddress', addressLocality: SITE.ciudad, addressRegion: SITE.region, addressCountry: SITE.pais },
  geo: { '@type': 'GeoCoordinates', latitude: -53.1638, longitude: -70.9171 },
  areaServed: [{ '@type': 'Country', name: 'Chile' }, { '@type': 'City', name: 'Punta Arenas' }],
  knowsAbout: ['Desarrollo de aplicaciones móviles', 'Flutter', 'Desarrollo web', 'Astro', 'Software a medida', 'Inteligencia artificial', 'Chatbots de WhatsApp', 'Integración de sistemas', 'SEO', 'Optimización para buscadores de IA'],
  contactPoint: { '@type': 'ContactPoint', telephone: SITE.telefono, contactType: 'sales', availableLanguage: ['es'], areaServed: 'CL' },
  sameAs: [SITE.instagram],
  makesOffer: [
    { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Desarrollo de aplicaciones móviles Android e iPhone' }, priceSpecification: { '@type': 'PriceSpecification', minPrice: PRECIOS.app, priceCurrency: 'CLP', valueAddedTaxIncluded: false } },
    { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Diseño y desarrollo de páginas web' }, priceSpecification: { '@type': 'PriceSpecification', minPrice: PRECIOS.web, priceCurrency: 'CLP', valueAddedTaxIncluded: false } },
  ],
});

export const sitioWeb = () => ({ '@type': 'WebSite', '@id': WEB_ID, url: SITE.url + '/', name: SITE.name, inLanguage: 'es-CL', publisher: { '@id': ORG_ID } });

export const migas = (items: { name: string; path: string }[]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: [{ name: 'Inicio', path: '/' }, ...items].map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: abs(it.path) })),
});

export const faqPage = (faq: Faq[]) => ({ '@type': 'FAQPage', mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) });

export const servicioLd = (s: Servicio) => ({
  '@type': 'Service',
  '@id': abs('/' + s.slug) + '#servicio',
  name: s.nombre,
  serviceType: s.nombre,
  description: s.respuesta,
  provider: { '@id': ORG_ID },
  areaServed: { '@type': 'Country', name: 'Chile' },
  url: abs('/' + s.slug),
  ...(s.desde ? { offers: { '@type': 'Offer', priceCurrency: 'CLP', price: s.desde, priceSpecification: { '@type': 'PriceSpecification', minPrice: s.desde, priceCurrency: 'CLP', valueAddedTaxIncluded: false }, availability: 'https://schema.org/InStock' } } : {}),
  hasOfferCatalog: { '@type': 'OfferCatalog', name: s.nombre, itemListElement: s.incluye.map((i) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: i.t, description: i.d } })) },
});

export const articulo = (p: { title: string; description: string; path: string; publishedAt: Date; updatedAt?: Date; keywords: string[]; image: string }) => ({
  '@type': 'BlogPosting',
  '@id': abs(p.path) + '#articulo',
  headline: p.title,
  description: p.description,
  url: abs(p.path),
  mainEntityOfPage: abs(p.path),
  image: abs(p.image),
  datePublished: p.publishedAt.toISOString(),
  dateModified: (p.updatedAt ?? p.publishedAt).toISOString(),
  inLanguage: 'es-CL',
  keywords: p.keywords.join(', '),
  author: { '@id': ORG_ID },
  publisher: { '@id': ORG_ID },
});

export const grafo = (...nodos: object[]) => JSON.stringify({ '@context': 'https://schema.org', '@graph': nodos });
