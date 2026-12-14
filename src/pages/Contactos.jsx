import { useEffect, useState } from 'react';
import { Phone, Mail, ShieldCheck, Building2, Gavel, Users, Siren } from 'lucide-react';
import { Page } from '../components/Shell';
import { api } from '../api';

function cleanPhone(num) {
  return String(num || '').replace(/\s+/g, '');
}

export default function Contactos() {
  const [club, setClub] = useState(null);

  useEffect(() => {
    api.club().then(setClub).catch(() => setClub(null));
  }, []);

  const grupos = [
    {
      grupo: 'Dentro del club / centro',
      items: [
        {
          nombre: club?.delegado || 'María López',
          rol: 'Delegado/a de Protección del Menor (LOPIVI)',
          detalle: 'Primer receptor de todos los reportes. Obligatorio por ley.',
          phone: club?.delegadoTelefono || '600 111 222',
          email: club?.delegadoEmail || 'proteccion@clubesperanza.es',
          icon: ShieldCheck,
        },
        {
          nombre: club?.campoNombre || 'Javier Ortiz',
          rol: 'Delegado/a de campo (día de partido)',
          detalle: 'Autoridad durante el encuentro: puede suspenderlo junto al árbitro.',
          phone: club?.campoTelefono || '600 333 444',
          email: club?.campoEmail || 'campo@clubesperanza.es',
          icon: Users,
        },
      ],
    },
    {
      grupo: 'Federación y autoridades deportivas',
      items: [
        {
          nombre: 'Federación Territorial',
          rol: 'Comité de Competición',
          detalle: 'Recibe actas e incidentes graves para sanción disciplinaria.',
          phone: '91 555 00 00',
          email: 'competicion@federacion.es',
          icon: Gavel,
        },
        {
          nombre: 'Comité Técnico de Árbitros',
          rol: 'Enlace para incidentes arbitrales',
          detalle: 'Gestiona amenazas, coacciones o protección en designaciones.',
          phone: '91 555 01 01',
          email: 'cta@federacion.es',
          icon: Building2,
        },
      ],
    },
    {
      grupo: 'Emergencias y seguridad',
      items: [
        {
          nombre: 'Emergencias',
          rol: '112',
          detalle: 'Riesgo vital o agresión en curso.',
          phone: '112',
          email: null,
          icon: Siren,
        },
        {
          nombre: 'Policía Nacional / Emergencias policiales',
          rol: 'Robos, violencia, posesión de sustancias',
          detalle: 'Para formalizar denuncia e iniciar la vía penal.',
          phone: '091',
          email: null,
          icon: Siren,
        },
      ],
    },
  ];

  return (
    <Page title="Roles y contactos" back>
      <h1 className="page-title">¿Quién es quién?</h1>
      <p className="page-desc">
        Los nexos de unión entre el equipo, {club?.nombre || 'el club'} y la federación, para saber
        a quién avisar en cada situación.
      </p>

      {grupos.map((grupo) => (
        <div key={grupo.grupo}>
          <div className="section-label">{grupo.grupo}</div>
          <div className="desktop-grid-2">
            {grupo.items.map((c) => {
              const Icon = c.icon;
              return (
                <div className="card" key={c.nombre + c.rol} style={{ marginBottom: 0 }}>
                  <div className="card-title"><Icon size={18} aria-hidden="true" /> {c.nombre}</div>
                  <div className="card-sub" style={{ fontWeight: 600, marginBottom: 4, color: 'var(--text)' }}>
                    {c.rol}
                  </div>
                  <div className="card-sub">{c.detalle}</div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, marginTop: 10 }}>
                    <a
                      href={`tel:${cleanPhone(c.phone)}`}
                      style={{ color: 'var(--primary)', fontWeight: 700, fontSize: 13.5, textDecoration: 'none', display: 'inline-flex', alignItems: 'center', minHeight: 36 }}
                    >
                      <Phone size={14} style={{ marginRight: 5 }} aria-hidden="true" />
                      <span className="tabular-nums">{c.phone}</span>
                    </a>
                    {c.email && (
                      <a
                        href={`mailto:${c.email}`}
                        style={{ color: 'var(--primary)', fontWeight: 700, fontSize: 13.5, textDecoration: 'none', display: 'inline-flex', alignItems: 'center', minHeight: 36 }}
                      >
                        <Mail size={14} style={{ marginRight: 5 }} aria-hidden="true" />
                        {c.email}
                      </a>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ))}

      <p style={{ fontSize: 12.5, color: 'var(--text-muted)', marginTop: 16 }}>
        Puedes actualizar los contactos del club desde <strong>Mi Club → Configurar club</strong>.
      </p>
    </Page>
  );
}
