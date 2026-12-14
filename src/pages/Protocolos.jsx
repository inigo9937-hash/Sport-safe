import { useNavigate } from 'react-router-dom';
import {
  AlertTriangle,
  HeartHandshake,
  ClipboardCheck,
  PlayCircle,
  FileText,
  Gavel,
  Users,
  Contact2,
  Search,
} from 'lucide-react';
import { Page } from '../components/Shell';

export default function Protocolos() {
  const navigate = useNavigate();

  const items = [
    { path: '/modo-encuentro', icon: AlertTriangle, title: 'Modo Encuentro / Patio', sub: 'Guía de actuación en vivo, 3 tiempos', color: 'var(--danger)' },
    { path: '/reportar', icon: FileText, title: 'Reportar incidente', sub: 'Flujo joven, adulto y arbitral', color: 'var(--primary)' },
    { path: '/seguimiento', icon: Search, title: 'Seguimiento por código', sub: 'Consultar el estado de un expediente enviado', color: 'var(--primary)' },
    { path: '/apoyo', icon: HeartHandshake, title: 'Primeros auxilios emocionales', sub: 'Qué decir y qué evitar', color: 'var(--success)' },
    { path: '/evalua-club', icon: ClipboardCheck, title: 'Termómetro de Inclusión', sub: 'Autodiagnóstico del club/centro', color: 'var(--warning)' },
    { path: '/capsula', icon: PlayCircle, title: 'Cápsulas formativas', sub: 'Micro-retos de 3–5 minutos', color: 'var(--accent)' },
    { path: '/legal', icon: Gavel, title: 'Marco legal y protocolo oficial', sub: 'LOPIVI, Ley Vinícius, Ley 19/2007, RGPD', color: 'var(--primary)' },
    { path: '/testigos', icon: Users, title: 'Declaración de testigos', sub: 'Canal cerrado para corroborar un incidente abierto', color: 'var(--primary-light)' },
    { path: '/contactos', icon: Contact2, title: 'Roles y contactos', sub: 'Quién es el nexo con el club, la federación y seguridad', color: 'var(--primary)' },
    { path: '/aficionado', icon: AlertTriangle, title: 'Guía para el público', sub: 'Qué puede y qué no puede hacer un aficionado', color: 'var(--warning)' },
  ];

  return (
    <Page title="Protocolos">
      <h1 className="page-title">Guías y protocolos</h1>
      <p className="page-desc">Todos los protocolos adaptados al deporte base y escolar, en un solo lugar.</p>

      <div className="desktop-grid-2">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <button
              type="button"
              className="card"
              style={{ marginBottom: 0, height: '100%' }}
              key={item.path}
              onClick={() => navigate(item.path)}
            >
              <div className="card-title"><Icon size={18} color={item.color} aria-hidden="true" /> {item.title}</div>
              <div className="card-sub">{item.sub}</div>
            </button>
          );
        })}
      </div>
    </Page>
  );
}
