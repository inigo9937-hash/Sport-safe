import { useEffect, useState } from 'react';
import { BadgeCheck, Download, Stamp, AlertTriangle } from 'lucide-react';
import { Page } from '../components/Shell';
import { Mascot } from '../components/Mascot';
import { api } from '../api';

export default function Certificado() {
  const [evaluacion, setEvaluacion] = useState(undefined);

  useEffect(() => {
    api.ultimaEvaluacion().then(setEvaluacion).catch(() => setEvaluacion(null));
  }, []);

  if (evaluacion === undefined) {
    return (
      <Page title="Certificado" back>
        <p>Cargando…</p>
      </Page>
    );
  }

  if (!evaluacion) {
    return (
      <Page title="Certificado" back>
        <div className="banner" style={{ background: 'var(--warning-light)', color: '#7a5a06' }}>
          <AlertTriangle size={16} />
          Aún no hay ninguna evaluación completada. Realiza primero el autodiagnóstico en "Evalúa tu club".
        </div>
      </Page>
    );
  }

  const fecha = new Date(evaluacion.created_at).toLocaleDateString('es-ES', { year: 'numeric', month: 'long', day: 'numeric' });

  return (
    <Page title="Certificado" back>
      <Mascot pose="celebrando" text="¡Enhorabuena! Este esfuerzo se nota en cada entrenamiento." />
      <div
        className="card"
        style={{ border: '2px solid var(--primary)', textAlign: 'center', padding: 24 }}
      >
        <Stamp size={40} color="var(--primary)" style={{ margin: '0 auto' }} />
        <h1 className="page-title" style={{ marginTop: 10 }}>Certificado de Diligencia Debida</h1>
        <p className="page-desc" style={{ marginBottom: 0 }}>Emitido automáticamente por la aplicación</p>
      </div>

      <div className="card">
        <div className="card-sub">Este certificado acredita que</div>
        <div className="card-title" style={{ fontSize: 18 }}>Club Deportivo Esperanza</div>
      </div>

      <div className="card">
        <div className="card-title"><BadgeCheck size={18} color="var(--success)" /> Auditoría de inclusión</div>
        <div className="card-sub">
          Ha completado la auditoría interna de inclusión y prevención del racismo (Termómetro de
          Inclusión).
        </div>
      </div>

      <div className="card">
        <div className="card-title"><BadgeCheck size={18} color="var(--success)" /> Cartelería y canal de denuncia</div>
        <div className="card-sub">
          Mantiene visible en sus instalaciones la cartelería informativa con acceso directo al
          canal de denuncia, cumpliendo el deber preventivo del art. 3 de la Ley 19/2007 y
          estándares Ley Vinícius.
        </div>
      </div>

      <div className="card">
        <div className="card-title"><BadgeCheck size={18} color="var(--success)" /> Delegado/a de Protección</div>
        <div className="card-sub">
          Cuenta con un Delegado/a de Protección vinculado al sistema de recepción de alertas en
          tiempo real.
        </div>
      </div>

      <div className="banner info">Fecha de emisión: {fecha} · Madurez inclusiva: {evaluacion.pct}% · Código: CERT-ESP-2026-034</div>

      <button className="btn" onClick={() => window.print()}>
        <Download size={16} /> Descargar certificado (PDF)
      </button>
    </Page>
  );
}
