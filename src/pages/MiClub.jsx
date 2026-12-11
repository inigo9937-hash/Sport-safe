import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldCheck, Award, Users, ClipboardCheck, AlertCircle, Gavel, Contact2, QrCode } from 'lucide-react';
import { Page } from '../components/Shell';
import { api } from '../api';

export default function MiClub() {
  const navigate = useNavigate();
  const [club, setClub] = useState(null);

  useEffect(() => {
    api.club().then(setClub).catch(() => setClub(null));
  }, []);

  if (!club) {
    return (
      <Page title="Mi Club/Centro">
        <p>Cargando panel…</p>
      </Page>
    );
  }

  return (
    <Page title="Mi Club/Centro">
      <h1 className="page-title">{club.nombre}</h1>
      <p className="page-desc">Panel de la figura del Delegado/a de Protección del Menor (LOPIVI).</p>

      <div className="banner info">
        <ShieldCheck size={18} />
        Delegada de Protección: <strong>&nbsp;{club.delegado}</strong>
      </div>

      <div className="stat-grid">
        <div className="stat-box">
          <div className="num">{club.incidentesActivos}</div>
          <div className="label">Incidentes activos</div>
        </div>
        <div className="stat-box">
          <div className="num">{club.tecnicosFormados}</div>
          <div className="label">Técnicos formados</div>
        </div>
        <div className="stat-box">
          <div className="num">{club.maduezInclusiva !== null ? `${club.maduezInclusiva}%` : '—'}</div>
          <div className="label">Madurez inclusiva</div>
        </div>
        <div className="stat-box">
          <div className="num">{club.equiposAdheridos}</div>
          <div className="label">Equipos adheridos</div>
        </div>
      </div>

      <a className="card" onClick={() => navigate('/evalua-club')}>
        <div className="card-title"><ClipboardCheck size={18} /> Autodiagnóstico del club</div>
        <div className="card-sub">{club.maduezInclusiva !== null ? 'Última evaluación disponible' : 'Aún no se ha completado ninguna evaluación'}</div>
      </a>

      <a className="card" onClick={() => navigate('/compartir?destino=reportar')}>
        <div className="card-title"><QrCode size={18} /> Cartelería QR y compartir app</div>
        <div className="card-sub">Generar e imprimir el código QR para vestuarios, gradas y familias</div>
      </a>

      <a className="card" onClick={() => navigate('/legal')}>
        <div className="card-title"><Gavel size={18} /> Marco legal y protocolo oficial</div>
        <div className="card-sub">LOPIVI, Ley Vinícius, Ley 19/2007 y cláusula RGPD</div>
      </a>

      <a className="card" onClick={() => navigate('/contactos')}>
        <div className="card-title"><Contact2 size={18} /> Roles y contactos</div>
        <div className="card-sub">Delegado de campo, federación, seguridad — quién hace qué</div>
      </a>

      <a className="card" onClick={() => navigate('/capsula')}>
        <div className="card-title"><Users size={18} /> Formación de equipos</div>
        <div className="card-sub">4 cápsulas pendientes de completar esta temporada</div>
      </a>

      <a className="card" style={{ background: 'var(--accent-light)' }} onClick={() => navigate('/certificado')}>
        <div className="card-title" style={{ color: 'var(--accent)' }}><Award size={18} /> Sello «Espacio Libre de Racismo»</div>
        <div className="card-sub">Ver certificado de diligencia debida emitido por la app</div>
      </a>

      {club.incidentesActivos > 0 && (
        <a className="card" style={{ background: 'var(--danger-light)', border: '1.5px solid var(--danger)' }} onClick={() => navigate('/testigos')}>
          <div className="card-title" style={{ color: 'var(--danger)' }}><AlertCircle size={18} /> Incidente pendiente de revisión</div>
          <div className="card-sub">Partido Alevín vs C.D. Norte · gestionar testigos</div>
        </a>
      )}
    </Page>
  );
}
