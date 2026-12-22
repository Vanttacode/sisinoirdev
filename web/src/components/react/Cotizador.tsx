// Cotizador referencial: suma módulos sobre el precio base y arma el mensaje de WhatsApp.
import { useMemo, useState } from 'react';

type Opcion = { id: string; t: string; d: string; v: number };
const BASE = { app: 459990, web: 259990 };
const OPC: Record<'app' | 'web', Opcion[]> = {
  app: [
    { id: 'usuarios', t: 'Cuentas de usuario', d: 'Registro, inicio de sesión y perfiles', v: 150000 },
    { id: 'pagos', t: 'Pagos en la app', d: 'Transbank, Mercado Pago o Flow', v: 220000 },
    { id: 'reservas', t: 'Reservas o agenda', d: 'Horas, mesas o turnos', v: 180000 },
    { id: 'panel', t: 'Panel avanzado', d: 'Reportes, roles y varias sucursales', v: 250000 },
    { id: 'tiempo', t: 'Tiempo real o mapas', d: 'Seguimiento, chat o geolocalización', v: 260000 },
    { id: 'integ', t: 'Integración con otro sistema', d: 'Inventario, ERP o facturación', v: 300000 },
  ],
  web: [
    { id: 'paginas', t: 'Más de 5 páginas', d: 'Secciones extra por servicio o sucursal', v: 90000 },
    { id: 'blog', t: 'Blog para SEO', d: 'Gestor de artículos y categorías', v: 80000 },
    { id: 'tienda', t: 'Tienda en línea', d: 'Catálogo, carrito y pagos', v: 350000 },
    { id: 'reservas', t: 'Reservas en línea', d: 'Agenda conectada a tu calendario', v: 150000 },
    { id: 'idiomas', t: 'Dos idiomas', d: 'Español e inglés', v: 120000 },
  ],
};
const clp = (n: number) => '$' + (Math.round(n / 1000) * 1000).toLocaleString('es-CL');

export default function Cotizador({ whatsapp }: { whatsapp: string }) {
  const [tipo, setTipo] = useState<'app' | 'web'>('app');
  const [sel, setSel] = useState<string[]>([]);
  const opciones = OPC[tipo];
  const total = useMemo(() => BASE[tipo] + opciones.filter((o) => sel.includes(o.id)).reduce((a, o) => a + o.v, 0), [tipo, sel, opciones]);
  const hasta = total * 1.25;
  const elegidas = opciones.filter((o) => sel.includes(o.id)).map((o) => o.t);
  const msg = `Hola Sisinoir Dev, quiero cotizar ${tipo === 'app' ? 'una app' : 'una página web'}${elegidas.length ? ' con: ' + elegidas.join(', ') : ''}. El cotizador me dio entre ${clp(total)} y ${clp(hasta)} + IVA.`;
  const toggle = (id: string) => setSel((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));

  return (
    <div className="cz">
      <div className="cz-tabs" role="radiogroup" aria-label="Tipo de proyecto">
        {(['app', 'web'] as const).map((k) => (
          <button key={k} type="button" role="radio" aria-checked={tipo === k} className={tipo === k ? 'on' : ''} onClick={() => { setTipo(k); setSel([]); }}>
            {k === 'app' ? 'App móvil' : 'Página web'}
          </button>
        ))}
      </div>
      <fieldset className="cz-opts">
        <legend className="sr-only">Funciones</legend>
        {opciones.map((o) => (
          <label key={o.id} className={sel.includes(o.id) ? 'on' : ''}>
            <input type="checkbox" checked={sel.includes(o.id)} onChange={() => toggle(o.id)} />
            <span><strong>{o.t}</strong><small>{o.d}</small></span>
          </label>
        ))}
      </fieldset>
      <div className="cz-res" aria-live="polite">
        <p className="cz-lbl">Estimación referencial</p>
        <p className="cz-num">{clp(total)} <span>a {clp(hasta)}</span></p>
        <p className="cz-note">+ IVA · {tipo === 'app' ? 'Android e iPhone, publicación en Google Play incluida' : 'Pago único, sin mensualidad obligatoria'}. La propuesta final va por escrito.</p>
        <a className="btn pink" href={`https://wa.me/${whatsapp}?text=${encodeURIComponent(msg)}`} target="_blank" rel="noopener">Enviar esta cotización por WhatsApp</a>
      </div>
    </div>
  );
}
