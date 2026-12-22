// Contenido de cada página de servicio. Cada una abre con una respuesta corta
// (lo que citan Google y los buscadores de IA) y cierra con preguntas frecuentes.
import { PRECIOS, clp } from './site';

export type Faq = { q: string; a: string };
export type Servicio = {
  slug: string;
  orden: number;
  nombre: string;
  corto: string;
  icon: string;
  title: string; // <title> (~60 caracteres)
  description: string; // meta description (~155)
  h1: string;
  respuesta: string; // respuesta directa, 40-60 palabras
  desde: number | null;
  precioTexto: string;
  incluye: { t: string; d: string }[];
  paraQuien: string[];
  tipos?: { t: string; d: string }[];
  stack: string[];
  faq: Faq[];
  pilar: 'apps' | 'web' | 'software' | 'ia' | 'integraciones';
};

export const SERVICIOS: Servicio[] = [
  {
    slug: 'aplicaciones-moviles',
    orden: 1,
    nombre: 'Aplicaciones móviles',
    corto: 'Apps',
    icon: 'phone',
    pilar: 'apps',
    title: 'Desarrollo de apps móviles en Chile · Android e iPhone',
    description: `Diseñamos y programamos apps para Android e iPhone con un solo desarrollo en Flutter. Panel de administración y publicación incluida. Desde ${clp(PRECIOS.app)} + IVA.`,
    h1: 'Desarrollo de aplicaciones móviles para Android e iPhone',
    respuesta: `Sisinoir Dev desarrolla apps móviles a medida para Android e iPhone desde ${clp(PRECIOS.app)} + IVA. Usamos Flutter, que compila un solo código para las dos plataformas, e incluimos panel de administración y la publicación en Google Play. El código y las cuentas quedan a nombre del cliente.`,
    desde: PRECIOS.app,
    precioTexto: `Desde ${clp(PRECIOS.app)} + IVA`,
    incluye: [
      { t: 'Android e iPhone', d: 'Un solo desarrollo en Flutter que compila para las dos tiendas.' },
      { t: 'Panel de administración', d: 'Para editar productos, ver pedidos y gestionar usuarios sin tocar código.' },
      { t: 'Pagos y reservas', d: 'Integración con Transbank, Mercado Pago o Flow, y agenda en línea.' },
      { t: 'Notificaciones push', d: 'Avisos de pedidos, ofertas y recordatorios directo al celular.' },
      { t: 'Publicación incluida', d: 'Subimos la app a Google Play y preparamos la ficha de la tienda.' },
      { t: 'El código es tuyo', d: 'Repositorio y cuentas de desarrollador a nombre de tu empresa.' },
    ],
    paraQuien: ['Comercios con clientes que compran seguido', 'Servicios con reservas u horas', 'Equipos que trabajan en terreno', 'Startups que quieren validar una idea con una versión mínima'],
    tipos: [
      { t: 'App nativa', d: 'Publicada en Google Play y App Store, con notificaciones, cámara, GPS y funcionamiento sin conexión.' },
      { t: 'Web app (PWA)', d: 'Se instala desde el navegador. Cuesta menos y se actualiza al instante, con funciones limitadas en iPhone.' },
      { t: 'Sistema conectado', d: 'App para el equipo en terreno más un panel web para la oficina, conectados en tiempo real.' },
    ],
    stack: ['Flutter', 'Dart', 'Firebase', 'Supabase', 'Google Play', 'App Store'],
    faq: [
      { q: '¿Cuánto cuesta desarrollar una app en Chile?', a: `Una app a medida en Chile suele cotizarse entre $2 y $10 millones. En Sisinoir Dev partimos desde ${clp(PRECIOS.app)} + IVA para Android e iPhone, porque usamos un solo código en Flutter y servicios en la nube ya resueltos. El precio final depende de las cuentas de usuario, los pagos y las integraciones.` },
      { q: '¿Cuánto se demora una app?', a: 'Una versión mínima suele estar lista entre 4 y 8 semanas. Proyectos con pagos, panel complejo o integraciones con otros sistemas toman de 2 a 4 meses. El plazo queda por escrito en la propuesta.' },
      { q: '¿La app funciona en Android y en iPhone?', a: 'Sí. Con Flutter escribimos un solo código que compila para las dos plataformas, así no pagas dos desarrollos.' },
      { q: '¿Quién queda como dueño de la app?', a: 'Tú. Las cuentas de Google Play y Apple quedan a nombre de tu empresa y te entregamos el código fuente.' },
      { q: '¿Qué costos hay después de publicar?', a: 'La cuenta de Apple se paga cada año, la de Google Play una sola vez, los servidores crecen con el uso y conviene presupuestar entre 15% y 20% del desarrollo al año para mantención. Te los detallamos antes de empezar.' },
    ],
  },
  {
    slug: 'desarrollo-web',
    orden: 2,
    nombre: 'Páginas web',
    corto: 'Web',
    icon: 'globe',
    pilar: 'web',
    title: 'Diseño y desarrollo de páginas web en Chile · Sisinoir Dev',
    description: `Páginas web a medida, rápidas y optimizadas para Google y buscadores de IA. Pago único desde ${clp(PRECIOS.web)} + IVA, sin mensualidad obligatoria.`,
    h1: 'Páginas web rápidas, a medida y sin mensualidades',
    respuesta: `Sisinoir Dev diseña y programa páginas web a medida desde ${clp(PRECIOS.web)} + IVA en pago único, sin mensualidad obligatoria. Construimos con Astro, que entrega HTML estático muy rápido, y dejamos cada página lista para Google y para los buscadores de IA. El hosting parte en ${clp(PRECIOS.hosting)} al año.`,
    desde: PRECIOS.web,
    precioTexto: `Desde ${clp(PRECIOS.web)} + IVA`,
    incluye: [
      { t: 'Diseño a medida', d: 'Nada de plantillas genéricas: tu marca, tus textos y tu forma de vender.' },
      { t: 'Velocidad 95–100', d: 'HTML estático en un CDN. Carga en menos de un segundo en celulares.' },
      { t: 'SEO técnico', d: 'Títulos, datos estructurados, sitemap y contenido pensado para aparecer en Google.' },
      { t: 'Listo para IA', d: 'Respuestas claras, llms.txt y marcado para que ChatGPT, Gemini o Claude te citen.' },
      { t: 'Tienda o reservas', d: 'Catálogo, carrito, pagos y agenda cuando tu negocio lo necesita.' },
      { t: 'Dominio y contenido tuyos', d: 'Sin amarras: puedes llevarte el sitio cuando quieras.' },
    ],
    paraQuien: ['Pymes que necesitan su primera web profesional', 'Negocios con una web lenta o que no aparece en Google', 'Profesionales independientes', 'Tiendas que quieren vender en línea'],
    stack: ['Astro', 'React', 'TypeScript', 'Vercel', 'Cloudflare'],
    faq: [
      { q: '¿Cuánto cuesta una página web en Chile?', a: `Depende del tipo de sitio. En Sisinoir Dev una web a medida parte en ${clp(PRECIOS.web)} + IVA en pago único, sin mensualidad obligatoria. El hosting parte en ${clp(PRECIOS.hosting)} al año. Tiendas en línea y sitios con reservas se cotizan según el alcance.` },
      { q: '¿Tengo que pagar una mensualidad?', a: 'No. Pagas el desarrollo una vez. Solo el hosting y el dominio tienen un costo anual, y la mantención es opcional.' },
      { q: '¿Mi web va a aparecer en Google?', a: 'La dejamos técnicamente lista: rápida, con datos estructurados, sitemap y textos que responden lo que buscan tus clientes. El posicionamiento también depende del contenido que publiques y del tiempo; por eso recomendamos un blog.' },
      { q: '¿Qué es una web optimizada para buscadores de IA?', a: 'Es una web que ChatGPT, Gemini, Claude o Perplexity pueden leer y citar fácilmente: respuestas directas al inicio de cada página, datos estructurados, un archivo llms.txt y contenido sin depender de JavaScript.' },
    ],
  },
  {
    slug: 'software-a-medida',
    orden: 3,
    nombre: 'Programas a medida',
    corto: 'Software',
    icon: 'code',
    pilar: 'software',
    title: 'Software a medida para empresas en Chile · Sisinoir Dev',
    description: 'Reemplazamos planillas por sistemas a medida: inventario, ventas, POS, paneles y reportes. En la nube o en tu oficina, con precio cerrado por escrito.',
    h1: 'Software a medida para dejar las planillas atrás',
    respuesta: 'Sisinoir Dev desarrolla software a medida para empresas chilenas: sistemas de inventario, ventas y caja, paneles con reportes y gestión de usuarios con permisos. Funcionan en la nube o en tu oficina y se cotizan con precio cerrado por escrito según el alcance.',
    desde: null,
    precioTexto: 'Precio cerrado por alcance',
    incluye: [
      { t: 'Inventario en tiempo real', d: 'Stock por bodega, alertas de quiebre y movimientos con historial.' },
      { t: 'Ventas y caja (POS)', d: 'Punto de venta conectado al inventario y a tus reportes.' },
      { t: 'Paneles y reportes', d: 'Los números del negocio al día, sin armar planillas a mano.' },
      { t: 'Usuarios y permisos', d: 'Cada persona ve y edita solo lo que le corresponde.' },
      { t: 'Nube u oficina', d: 'Lo instalamos donde te acomode, con respaldos automáticos.' },
      { t: 'Integraciones', d: 'Facturación electrónica, pagos, correo y WhatsApp.' },
    ],
    paraQuien: ['Empresas que operan con Excel compartido', 'Bodegas y distribuidoras', 'Negocios con varias sucursales', 'Equipos que pierden tiempo copiando datos'],
    stack: ['TypeScript', 'Node.js', 'PostgreSQL', 'React', 'Docker'],
    faq: [
      { q: '¿Cuándo conviene un software a medida en vez de una planilla?', a: 'Cuando varias personas editan la misma planilla, cuando se pierden datos o versiones, o cuando pasas horas armando reportes a mano. Un sistema a medida evita errores y deja todo registrado.' },
      { q: '¿Cuánto cuesta un software a medida?', a: 'Depende de los módulos y las integraciones. Entregamos una propuesta con precio cerrado y plazo por escrito antes de empezar.' },
      { q: '¿Puedo empezar con un solo módulo?', a: 'Sí, y es lo que recomendamos: partir con el módulo que más duele, por ejemplo inventario, y sumar los demás después.' },
    ],
  },
  {
    slug: 'inteligencia-artificial',
    orden: 4,
    nombre: 'Soluciones con IA',
    corto: 'IA',
    icon: 'sparkles',
    pilar: 'ia',
    title: 'Chatbots e inteligencia artificial para pymes en Chile',
    description: 'Chatbots y agentes de IA en WhatsApp, automatización de tareas e IA dentro de tu web o app. Soluciones que resuelven algo real, no demos.',
    h1: 'Inteligencia artificial que resuelve algo real',
    respuesta: 'Sisinoir Dev implementa inteligencia artificial para pymes chilenas: chatbots y agentes en WhatsApp que responden, agendan y toman pedidos, automatización de tareas repetitivas e IA integrada en webs y apps. Cada solución parte de un problema concreto del negocio.',
    desde: null,
    precioTexto: 'Cotización según el caso',
    incluye: [
      { t: 'Chatbot en WhatsApp', d: 'Responde dudas, agenda horas y toma pedidos a cualquier hora.' },
      { t: 'Agentes de IA', d: 'Asistentes que consultan tu inventario, tu agenda o tus documentos.' },
      { t: 'Automatización', d: 'Correos, planillas e informes que se arman solos.' },
      { t: 'IA en tu web o app', d: 'Buscadores inteligentes, recomendaciones y asistentes.' },
      { t: 'Visión y sensores', d: 'Cámaras y dispositivos en terreno que detectan y avisan.' },
      { t: 'Datos protegidos', d: 'Diseño acorde a la Ley 21.719 de protección de datos personales.' },
    ],
    paraQuien: ['Negocios que responden lo mismo por WhatsApp todo el día', 'Equipos con tareas administrativas repetitivas', 'Empresas con mucha información en documentos'],
    stack: ['Claude', 'OpenAI', 'Gemini', 'WhatsApp Business API', 'n8n'],
    faq: [
      { q: '¿Un chatbot con IA reemplaza a mi equipo?', a: 'No. Se encarga de las preguntas repetitivas y te pasa la conversación cuando hace falta una persona. Tu equipo atiende menos mensajes y mejores.' },
      { q: '¿Puede conectarse a WhatsApp?', a: 'Sí, usando la API oficial de WhatsApp Business. También puede funcionar en tu web o en Instagram.' },
      { q: '¿Qué pasa con los datos de mis clientes?', a: 'Diseñamos cada solución para tratar solo los datos necesarios, con acceso controlado y de acuerdo con la Ley 21.719.' },
    ],
  },
  {
    slug: 'integraciones',
    orden: 5,
    nombre: 'Integración de tecnologías',
    corto: 'Integraciones',
    icon: 'plug',
    pilar: 'integraciones',
    title: 'Integración de sistemas, pagos y facturación · Sisinoir Dev',
    description: 'Conectamos tus sistemas: pagos con Transbank, Mercado Pago o Flow, facturación, inventario, WhatsApp y hardware como máquinas y sensores.',
    h1: 'Integramos tus sistemas para que se hablen solos',
    respuesta: 'Sisinoir Dev integra los sistemas de tu empresa para que los datos fluyan sin copiarlos a mano: pagos con Transbank, Mercado Pago o Flow, facturación electrónica, inventario, WhatsApp, correo y hardware como máquinas expendedoras, tótems o sensores.',
    desde: null,
    precioTexto: 'Cotización según el caso',
    incluye: [
      { t: 'Pasarelas de pago', d: 'Transbank Webpay, Mercado Pago y Flow, con conciliación.' },
      { t: 'Facturación', d: 'Emisión automática de boletas y facturas al vender.' },
      { t: 'Inventario y ERP', d: 'Stock sincronizado entre tienda, local y bodega.' },
      { t: 'Mensajería', d: 'WhatsApp, correo y notificaciones automáticas.' },
      { t: 'Hardware', d: 'Máquinas expendedoras, tótems, impresoras y sensores conectados.' },
      { t: 'APIs a medida', d: 'Cuando un sistema no tiene API, se la construimos.' },
    ],
    paraQuien: ['Empresas que copian datos entre sistemas', 'Tiendas con venta física y en línea', 'Operaciones con máquinas o sensores en terreno'],
    stack: ['REST', 'Webhooks', 'Transbank', 'Mercado Pago', 'Flow', 'MQTT'],
    faq: [
      { q: '¿Qué significa integrar sistemas?', a: 'Hacer que tus programas compartan información automáticamente. Por ejemplo, que una venta en la web descuente stock, emita la boleta y avise por WhatsApp sin que nadie lo haga a mano.' },
      { q: '¿Se puede integrar un sistema antiguo?', a: 'Casi siempre. Si no tiene API, evaluamos leer su base de datos o sus archivos de exportación. El costo depende de qué tan documentado esté.' },
    ],
  },
];

export const servicio = (slug: string) => SERVICIOS.find((s) => s.slug === slug)!;
