// Dominio público y si el sitio debe indexarse.
// En Vercel: define SITE_URL=https://tudominio.cl e INDEXABLE=true cuando el dominio definitivo esté listo.
export const SITE_URL = (process.env.SITE_URL || 'https://sisinoir-dev.vercel.app').replace(/\/$/, '');
export const INDEXABLE = process.env.INDEXABLE === 'true';
