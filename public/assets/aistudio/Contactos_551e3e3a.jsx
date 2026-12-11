import { Phone, Mail, ShieldCheck, Building2, Gavel, Users, Siren } from 'lucide-react';
import { Page } from '../components/Shell';

const CONTACTOS = [
  {
    grupo: 'Dentro del club / centro',
    items: [
      { nombre: 'María López', rol: 'Delegada de Protección del Menor (LOPIVI)', detalle: 'Primer receptor de todos los reportes. Obligatorio por ley.', phone: '600 111 222', email: 'proteccion@clubesperanza.es', icon: ShieldCheck },
      { nombre: 'Javier Ortiz', rol: 'Delegado de campo (día de partido)', detalle: 'Autoridad durante el encuentro: puede suspenderlo junto al árbitro.', phone: '600 333 444', email: 'campo@clubesperanza.es', icon: Users },
    ],
  },
  {
    grupo: 'Federación y autoridades deportivas',
    items: [
      { nombre: 'Federación Territorial de Fútbol', rol: 'Comité de Competición', detalle: 'Recibe actas e incidentes graves para sanción disciplinaria.', phone: '91 555 00 00', email: 'competicion@federacion.es', icon: Gavel },
      { nombre: 'Comité Técnico de Árbitros', rol: 'Enlace para incidentes arbitrales', detalle: 'Gestiona amenazas, coacciones o protección en designaciones.', phone: '91 555 01 01', email: 'cta@federacion.es', icon: Building2 },
    ],
  },
  {
    grupo: 'Emergencias y seguridad',
    items: [
      { nombre: 'Emergencias', rol: '112', detalle: 'Riesgo vital o agresión en curso.', phone: '112', email: null, icon: Siren },
      { nombre: 'Policía Local / Nacional', rol: 'Robos, violencia, posesión de sustancias', detalle: 'Para formalizar denuncia e iniciar la vía penal.', phone: '091', email: null, icon: Siren },
    ],
  },
];

export default function Contactos() {
  return (
    <Page title="Roles y contactos" back>
      <h1 className="page-title">¿Quién es quién?</h1>
      <p className="page-desc">
        Los nexos de unión entre el equipo, el club y la federación, para saber a quién avisar en
        cada situación.
      </p>

      {CONTACTOS.map((grupo) => (
        <div key={grupo.grupo}>
          <div className="section-label">{grupo.grupo}</div>
          {grupo.items.map((c) => {
            const Icon = c.icon;
            return (
              <div className="card" key={c.nombre}>
                <div className="card-title"><Icon size={18} /> {c.nombre}</div>
                <div className="card-sub" style={{ fontWeight: 600, marginBottom: 4 }}>{c.rol}</div>
                <div className="card-sub">{c.detalle}</div>
                <div style={{ display: 'flex', gap: 14, marginTop: 10 }}>
                  <a href={`tel:${c.phone}`} style={{ color: 'var(--primary)', fontWeight: 700, fontSize: 13, textDecoration: 'none' }}>
                    <Phone size={14} style={{ verticalAlign: 'middle', marginRight: 4 }} />{c.phone}
                  </a>
                  {c.email && (
                    <a href={`mailto:${c.email}`} style={{ color: 'var(--primary)', fontWeight: 700, fontSize: 13, textDecoration: 'none' }}>
                      <Mail size={14} style={{ verticalAlign: 'middle', marginRight: 4 }} />{c.email}
                    </a>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      ))}

      <p style={{ fontSize: 12, color: 'var(--text-muted)' }}>
        Cada club/centro personaliza estos contactos desde su panel de administración al darse de
        alta en la plataforma.
      </p>
    </Page>
  );
}
