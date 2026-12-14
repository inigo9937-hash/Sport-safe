import { useNavigate } from 'react-router-dom';
import {
  AlertTriangle,
  FileText,
  HeartHandshake,
  ClipboardCheck,
  PlayCircle,
  QrCode,
  Search,
} from 'lucide-react';
import { Page } from '../components/Shell';
import { Mascot } from '../components/Mascot';
import { useAppContext, ROLES } from '../AppContext';

export default function Home() {
  const navigate = useNavigate();
  const { role } = useAppContext();

  return (
    <Page title="Inicio">
      {role === 'joven' ? (
        <Mascot text="¡Hola! Soy L.King, tu guía en la app. Estoy aquí si me necesitas." />
      ) : (
        <div style={{ marginBottom: 14 }}>
          <h1 className="page-title">Protección integral en el deporte</h1>
          <p className="page-desc" style={{ marginBottom: 10 }}>
            Canal seguro en el deporte base y escolar frente a racismo, machismo, drogas, robos y
            violencia · Perfil activo: <strong>{ROLES[role]}</strong>.
          </p>
        </div>
      )}

      <div className="desktop-grid-2" style={{ marginBottom: 6 }}>
        <button
          type="button"
          className="card card-urgent"
          style={{ marginBottom: 0, height: '100%' }}
          onClick={() => navigate(role === 'aficionado' ? '/aficionado' : '/modo-encuentro')}
        >
          <div className="card-title">
            <AlertTriangle size={20} aria-hidden="true" /> ESTÁ PASANDO AHORA
          </div>
          <div className="card-sub">
            {role === 'aficionado'
              ? 'Qué hacer si lo ves desde la grada — tú no detienes el partido, pero tu reacción importa'
              : 'Modo Encuentro / Patio — guía rápida paso a paso para actuar ya'}
          </div>
        </button>

        <button
          type="button"
          className="card card-report"
          style={{ marginBottom: 0, height: '100%' }}
          onClick={() => navigate('/reportar')}
        >
          <div className="card-title">
            <FileText size={20} aria-hidden="true" /> Reportar incidente
          </div>
          <div className="card-sub">
            Racismo, machismo, drogas, robos o violencia · Confidencial · Trazable
          </div>
        </button>
      </div>

      <div className="section-label">Acciones de prevención y apoyo</div>
      <div className="grid-2" style={{ marginBottom: 14 }}>
        <button type="button" className="card" onClick={() => navigate('/apoyo')}>
          <div className="card-title">
            <HeartHandshake size={18} color="var(--success)" aria-hidden="true" /> Apoyo a víctimas
          </div>
          <div className="card-sub">Primeros auxilios emocionales y asesoría jurídica</div>
        </button>
        <button type="button" className="card" onClick={() => navigate('/evalua-club')}>
          <div className="card-title">
            <ClipboardCheck size={18} color="var(--primary)" aria-hidden="true" /> Evalúa tu club
          </div>
          <div className="card-sub">Autodiagnóstico y cartelería QR</div>
        </button>
      </div>

      <div className="desktop-grid-2">
        <div>
          <div className="section-label">Cápsula de la semana (vestuario / aula)</div>
          <button type="button" className="card" onClick={() => navigate('/capsula')}>
            <div className="card-title">
              <PlayCircle size={18} color="var(--accent)" aria-hidden="true" /> El pacto de la grada familiar
            </div>
            <div className="card-sub">Dinámica de 5 minutos para trabajar antes del entrenamiento</div>
          </button>
        </div>

        <div>
          <div className="section-label">Herramientas del canal</div>
          <div className="grid-2">
            <button type="button" className="card" onClick={() => navigate('/seguimiento')}>
              <div className="card-title">
                <Search size={18} color="var(--primary)" aria-hidden="true" /> Seguimiento
              </div>
              <div className="card-sub">Consulta el estado con tu código</div>
            </button>
            <button type="button" className="card" onClick={() => navigate('/compartir')}>
              <div className="card-title">
                <QrCode size={18} color="var(--primary)" aria-hidden="true" /> Cartel QR
              </div>
              <div className="card-sub">Comparte o imprime para gradas</div>
            </button>
          </div>
        </div>
      </div>
    </Page>
  );
}
