// Formulario que arma un mensaje y lo abre en WhatsApp: sin servidor ni datos guardados.
import { useState, type FormEvent } from 'react';

const SERV = ['App móvil', 'Página web', 'Software a medida', 'Inteligencia artificial', 'Integración de sistemas', 'No estoy seguro'];

export default function Contacto({ whatsapp }: { whatsapp: string }) {
  const [f, setF] = useState({ nombre: '', negocio: '', servicio: SERV[0], mensaje: '' });
  const set = (k: keyof typeof f) => (e: { target: { value: string } }) => setF({ ...f, [k]: e.target.value });
  const send = (e: FormEvent) => {
    e.preventDefault();
    const t = `Hola Sisinoir Dev, soy ${f.nombre}${f.negocio ? ' de ' + f.negocio : ''}. Me interesa: ${f.servicio}.\n\n${f.mensaje}`;
    window.open(`https://wa.me/${whatsapp}?text=${encodeURIComponent(t)}`, '_blank', 'noopener');
  };
  return (
    <form className="ct" onSubmit={send}>
      <label>Tu nombre<input required autoComplete="name" value={f.nombre} onChange={set('nombre')} /></label>
      <label>Negocio o empresa<input autoComplete="organization" value={f.negocio} onChange={set('negocio')} /></label>
      <label>¿Qué necesitas?<select value={f.servicio} onChange={set('servicio')}>{SERV.map((s) => <option key={s}>{s}</option>)}</select></label>
      <label>Cuéntanos tu idea<textarea required rows={5} value={f.mensaje} onChange={set('mensaje')} placeholder="Ej.: una app para que mis clientes reserven horas y paguen en línea" /></label>
      <button className="btn pink" type="submit">Enviar por WhatsApp</button>
      <p className="mute" style={{ fontSize: '.85rem' }}>No guardamos tus datos: el mensaje se abre en tu WhatsApp para que lo envíes tú.</p>
    </form>
  );
}
