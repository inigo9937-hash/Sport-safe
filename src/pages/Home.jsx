import { useNavigate } from 'react-router-dom';
import { AlertTriangle, FileText, HeartHandshake, ClipboardCheck, PlayCircle, QrCode } from 'lucide-react';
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
        <p className="page-desc" style={{ marginTop: -4 }}>
          Protección integral en el deporte base y escolar: racismo, machismo, drogas, robos y
          violencia, todo en un mismo canal.
        </p>
      )}
      <div className="banner info">
        Conectado como <strong>&nbsp;{ROLES[role]}</strong>
      </div>

      <a className="card card-urgent" onClick={() => navigate(role === 'aficionado' ? '/aficionado' : '/modo-encuentro')}>
        <div className="card-title"><AlertTriangle size={20} /> ESTÁ PASANDO AHORA</div>
        <div className="card-sub">
          {role === 'aficionado'
            ? 'Qué hacer si lo ves desde la grada — tú no detienes el partido, pero tu reacción importa'
            : 'Modo Encuentro / Patio — guía rápida paso a paso para actuar ya'}
        </div>
      </a>

      <a className="card card-report" onClick={() => navigate('/reportar')}>
        <div className="card-title"><FileText size={20} /> Reportar incidente</div>
        <div className="card-sub">Racismo, machismo, drogas, robos o violencia · Confidencial · Trazable</div>
      </a>

      <div className="section-label">Acciones de prevención y apoyo</div>
      <div className="grid-2">
        <a className="card" onClick={() => navigate('/apoyo')}>
          <div className="card-title"><HeartHandshake size={18} /> Apoyo a víctimas</div>
          <div className="card-sub">Primeros auxilios emocionales y asesoría jurídica</div>
        </a>
        <a className="card" onClick={() => navigate('/evalua-club')}>
          <div className="card-title"><ClipboardCheck size={18} /> Evalúa tu club</div>
          <div className="card-sub">Autodiagnóstico y cartelería QR</div>
        </a>
      </div>

      <div className="section-label">Cápsula de la semana (vestuario / aula)</div>
      <a className="card" onClick={() => navigate('/capsula')}>
        <div className="card-title"><PlayCircle size={18} /> El pacto de la grada familiar</div>
        <div className="card-sub">Dinámica de 5 minutos para trabajar antes del entrenamiento</div>
      </a>

      <a className="card" onClick={() => navigate('/compartir')}>
        <div className="card-title"><QrCode size={18} color="var(--primary)" /> Compartir app por QR</div>
        <div className="card-sub">Escanea en otro móvil o imprime el cartel para vestuarios y gradas</div>
      </a>
    </Page>
  );
}
