// Portafolio: proyectos reales de Sisinoir Dev. Las portadas son ilustraciones (scripts/portafolio.mjs);
// para usar capturas reales, deja la imagen en public/portafolio/<slug>.webp y vuelve a compilar.
export type Proyecto = {
  slug: string;
  nombre: string;
  tipo: string;
  servicios: string[];
  plataformas: string[];
  color: string; // color de la portada ilustrada
  resumen: string;
  desafio: string;
  solucion: string;
  incluye: string[];
  servicio: string; // slug del servicio relacionado
  formato: 'app' | 'web' | 'combo';
};

export const PROYECTOS: Proyecto[] = [
  {
    slug: 'milodon-vending',
    nombre: 'Milodón Vending',
    tipo: 'App Android + panel web',
    servicios: ['App móvil', 'Panel web', 'Integración'],
    plataformas: ['Android', 'Web'],
    color: '#2992C9',
    resumen: 'Operación de máquinas expendedoras desde el celular.',
    desafio: 'Reponer, recaudar y controlar el inventario de cada máquina expendedora dependía de anotaciones a mano y planillas que se actualizaban tarde.',
    solucion: 'Una app Android para el equipo en terreno y un panel web para la oficina, conectados en tiempo real: cada visita a una máquina queda registrada con su reposición, recaudación e inventario.',
    incluye: ['App Android para el equipo en terreno', 'Panel web de administración', 'Inventario por máquina', 'Registro de reposición y recaudación'],
    servicio: 'aplicaciones-moviles',
    formato: 'combo',
  },
  {
    slug: 'un-millon-de-flores',
    nombre: 'Un Millón de Flores',
    tipo: 'Tienda en línea + app Android',
    servicios: ['E-commerce', 'App móvil'],
    plataformas: ['Web', 'Android', 'Flutter'],
    color: '#F6A22A',
    resumen: 'Miel cruda: tienda en línea y app en Flutter que comparten todo.',
    desafio: 'Vender miel cruda por varios canales sin duplicar catálogo, pedidos ni clientes.',
    solucion: 'Una tienda en línea y una app en Flutter que comparten el mismo catálogo, pedidos y clientes: un solo sistema para vender por todos los canales.',
    incluye: ['Tienda en línea', 'App Android en Flutter', 'Catálogo y pedidos compartidos', 'Base de clientes única'],
    servicio: 'aplicaciones-moviles',
    formato: 'combo',
  },
  {
    slug: 'ubikapp',
    nombre: 'Ubikapp',
    tipo: 'Plataforma',
    servicios: ['Software a medida', 'E-commerce', 'Integración'],
    plataformas: ['Web'],
    color: '#FC4185',
    resumen: 'Tienda online, POS e inventario real en un solo panel.',
    desafio: 'El stock de la tienda en línea, del local y de la bodega no coincidía porque cada canal funcionaba por separado.',
    solucion: 'Una plataforma que une tienda en línea, punto de venta e inventario en un solo panel, para que el stock sea el mismo en todos lados.',
    incluye: ['Tienda en línea', 'Punto de venta (POS)', 'Inventario unificado', 'Panel de administración'],
    servicio: 'software-a-medida',
    formato: 'web',
  },
  {
    slug: 'famlog',
    nombre: 'Famlog',
    tipo: 'App',
    servicios: ['App móvil', 'Diseño UX/UI'],
    plataformas: ['App móvil'],
    color: '#7C6CF2',
    resumen: 'Bitácora familiar para coordinar la crianza entre cuidadores.',
    desafio: 'Coordinar rutinas, salud, gastos y acuerdos de la crianza entre varios cuidadores por chats sueltos.',
    solucion: 'Una app que reúne en un solo lugar la bitácora familiar: rutinas, salud, gastos y acuerdos, visibles para todos los cuidadores.',
    incluye: ['Bitácora compartida', 'Rutinas y salud', 'Registro de gastos', 'Acuerdos entre cuidadores'],
    servicio: 'aplicaciones-moviles',
    formato: 'app',
  },
  {
    slug: 'dos-patitas',
    nombre: 'Dos Patitas',
    tipo: 'Tienda en línea',
    servicios: ['E-commerce', 'Panel de administración'],
    plataformas: ['Web'],
    color: '#22B07D',
    resumen: 'E-commerce con panel de administración propio.',
    desafio: 'Vender productos para mascotas en línea sin pagar comisiones por venta a plataformas externas.',
    solucion: 'Una tienda en línea propia con panel de administración a medida para gestionar productos, pedidos y clientes.',
    incluye: ['Tienda en línea', 'Panel de administración propio', 'Gestión de productos y pedidos'],
    servicio: 'desarrollo-web',
    formato: 'web',
  },
  {
    slug: 'podogo',
    nombre: 'PodoGo!',
    tipo: 'Sitio + agenda',
    servicios: ['Página web', 'Reservas en línea'],
    plataformas: ['Web'],
    color: '#0B0B0C',
    resumen: 'Reservas en línea para podología a domicilio.',
    desafio: 'Agendar visitas de podología a domicilio por teléfono y mensajes, coordinando horarios y comunas a mano.',
    solucion: 'Un sitio web con agenda en línea donde los pacientes eligen hora, comuna y servicio.',
    incluye: ['Sitio web', 'Agenda en línea', 'Selección de comuna y servicio'],
    servicio: 'desarrollo-web',
    formato: 'web',
  },
];

export const proyecto = (slug: string) => PROYECTOS.find((p) => p.slug === slug)!;
