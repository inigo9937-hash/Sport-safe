import { useNavigate } from 'react-router-dom';
import { Check, X, FileText, Users2 } from 'lucide-react';
import { Page } from '../components/Shell';
import { Mascot } from '../components/Mascot';

export default function ModoAficionado() {
  const navigate = useNavigate();

  return (
    <Page title="¿Qué hago si lo veo?" back narrow>
      <Mascot pose="alerta" text="Tú también puedes ayudar, pero no eres quien debe intervenir físicamente." />
      <h1 className="page-title">Guía para el público</h1>
      <p className="page-desc">
        No tienes autoridad para suspender el partido, pero tu reacción importa. Esto es lo que sí
        puedes hacer.
      </p>

      <div className="desktop-grid-2" style={{ marginBottom: 14 }}>
        <div className="card" style={{ marginBottom: 0 }}>
          <div className="card-title"><Check size={18} color="var(--success)" aria-hidden="true" /> Qué hacer</div>
          <ul style={{ margin: '6px 0 0', paddingLeft: 18, fontSize: 13.5, color: 'var(--text-muted)' }}>
            <li>Avisa en voz alta a un árbitro, delegado de campo o personal de seguridad: ellos tienen autoridad para detener el encuentro.</li>
            <li>Si es seguro hacerlo, acompaña y apoya a la persona afectada sin dejarla sola.</li>
            <li>Reporta lo que has visto desde la app — tu testimonio como testigo puede ser clave.</li>
            <li>Si te invitan a declarar como testigo, hazlo de forma objetiva: solo hechos, sin opiniones.</li>
          </ul>
        </div>

        <div className="card" style={{ marginBottom: 0, background: 'var(--danger-light)', border: '1.5px solid var(--danger)' }}>
          <div className="card-title" style={{ color: 'var(--danger)' }}><X size={18} aria-hidden="true" /> Qué evitar</div>
          <ul style={{ margin: '6px 0 0', paddingLeft: 18, fontSize: 13.5, color: '#8a2323' }}>
            <li>No te enfrentes ni confrontes físicamente a la persona agresora.</li>
            <li>No grabes ni fotografíes a menores, ni siquiera &quot;para denunciarlo&quot;.</li>
            <li>No lo compartas en redes sociales ni intentes identificar públicamente a nadie.</li>
            <li>No tomes la justicia por tu cuenta — para eso están el árbitro, el delegado y, si procede, la Policía.</li>
          </ul>
        </div>
      </div>

      <div className="btn-row">
        <button type="button" className="btn" onClick={() => navigate('/reportar')}>
          <FileText size={16} aria-hidden="true" /> Reportar lo que he visto
        </button>
        <button type="button" className="btn secondary" onClick={() => navigate('/legal/pacto')}>
          <Users2 size={16} aria-hidden="true" /> Ver pacto de grada
        </button>
      </div>
    </Page>
  );
}
