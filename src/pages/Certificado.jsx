import { useCallback, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { BadgeCheck, Download, Stamp, AlertTriangle, RefreshCw } from 'lucide-react';
import { Page } from '../components/Shell';
import { Mascot } from '../components/Mascot';
import { api } from '../api';

export default function Certificado() {
  const navigate = useNavigate();
  const [evaluacion, setEvaluacion] = useState(undefined);
  const [club, setClub] = useState(null);
  const [error, setError] = useState('');

  const cargar = useCallback(async () => {
    setEvaluacion(undefined);
    setError('');
    try {
      const [ev, cl] = await Promise.all([api.ultimaEvaluacion(), api.club()]);
      setEvaluacion(ev);
      setClub(cl);
    } catch (err) {
      setError(err?.message || 'No se pudo cargar el certificado.');
      setEvaluacion(null);
    }
  }, []);

  useEffect(() => {
    cargar();
  }, [cargar]);

  if (evaluacion === undefined) {
    return (
      <Page title="Certificado" back narrow>
        <p>Cargando certificado…</p>
      </Page>
    );
  }

  if (error) {
    return (
      <Page title="Certificado" back narrow>
        <div className="banner danger" role="alert">{error}</div>
        <button type="button" className="btn" onClick={cargar}>
          <RefreshCw size={16} aria-hidden="true" /> Reintentar
        </button>
      </Page>
    );
  }

  if (!evaluacion) {
    return (
      <Page title="Certificado" back narrow>
        <div className="banner privacy">
          <AlertTriangle size={16} aria-hidden="true" />
          <span>
            Aún no hay ninguna evaluación completada. Realiza primero el autodiagnóstico en
            &quot;Evalúa tu club&quot;.
          </span>
        </div>
        <button type="button" className="btn" onClick={() => navigate('/evalua-club')}>
          Ir a Evalúa tu club
        </button>
      </Page>
    );
  }

  const fecha = new Date(evaluacion.created_at).toLocaleDateString('es-ES', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <Page title="Certificado" back narrow>
      <div className="no-print">
        <Mascot pose="celebrando" text="¡Enhorabuena! Este esfuerzo se nota en cada entrenamiento." />
      </div>
      <div
        className="card"
        style={{ border: '2px solid var(--primary)', textAlign: 'center', padding: 24 }}
      >
        <Stamp size={40} color="var(--primary)" style={{ margin: '0 auto' }} aria-hidden="true" />
        <h1 className="page-title" style={{ marginTop: 10 }}>Certificado de Diligencia Debida</h1>
        <p className="page-desc" style={{ marginBottom: 0, margin: '0 auto' }}>
          Emitido automáticamente por JuegoLimpio
        </p>
      </div>

      <div className="card">
        <div className="card-sub">Este certificado acredita que</div>
        <div className="card-title" style={{ fontSize: 19 }}>
          {club?.nombre || 'Club Deportivo Esperanza'}
        </div>
        {club?.delegado && (
          <div className="card-sub">
            Delegado/a de Protección del Menor: <strong>{club.delegado}</strong>
          </div>
        )}
      </div>

      <div className="card">
        <div className="card-title">
          <BadgeCheck size={18} color="var(--success)" aria-hidden="true" /> Auditoría de inclusión
        </div>
        <div className="card-sub">
          Ha completado la auditoría interna de inclusión y prevención del racismo (Termómetro de
          Inclusión).
        </div>
      </div>

      <div className="card">
        <div className="card-title">
          <BadgeCheck size={18} color="var(--success)" aria-hidden="true" /> Cartelería y canal de denuncia
        </div>
        <div className="card-sub">
          Mantiene visible en sus instalaciones la cartelería informativa con acceso directo al
          canal de denuncia, cumpliendo el deber preventivo del art. 3 de la Ley 19/2007 y
          estándares Ley Vinícius.
        </div>
      </div>

      <div className="card">
        <div className="card-title">
          <BadgeCheck size={18} color="var(--success)" aria-hidden="true" /> Delegado/a de Protección
        </div>
        <div className="card-sub">
          Cuenta con un Delegado/a de Protección vinculado al sistema de recepción de alertas en
          tiempo real.
        </div>
      </div>

      <div className="banner info tabular-nums">
        Fecha de emisión: {fecha} · Madurez inclusiva: {evaluacion.pct}% · Código: CERT-{evaluacion.id}
      </div>

      <button type="button" className="btn no-print" onClick={() => window.print()}>
        <Download size={16} aria-hidden="true" /> Descargar certificado (PDF / Imprimir)
      </button>
    </Page>
  );
}
