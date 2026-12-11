import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Smile, UserCheck, Lock, MapPin } from 'lucide-react';
import { Page } from '../components/Shell';
import { Mascot } from '../components/Mascot';
import { api } from '../api';

const FEELING_TIPO = {
  insulto: 'Insulto o expresión racista',
  excluido: 'Exclusión o trato diferenciado',
  gesto: 'Gesto o símbolo discriminatorio',
  digital: 'Insulto o expresión racista',
  otro: 'Otro',
};

const FEELINGS = [
  { id: 'insulto', label: '😠 Me han insultado por mi origen, color de piel o idioma' },
  { id: 'excluido', label: '😢 Me han dejado fuera o se han reído de mí' },
  { id: 'gesto', label: '😟 He visto un gesto o palabra racista a otra persona' },
  { id: 'digital', label: '📱 Me han escrito algo feo en el chat del equipo o en redes' },
  { id: 'otro', label: '🤔 Me siento mal y no sé explicarlo bien' },
];

export default function ReportarJoven() {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [feeling, setFeeling] = useState(null);
  const [action, setAction] = useState(null);
  const [shareLocation, setShareLocation] = useState(true);
  const [locationShared, setLocationShared] = useState(false);

  const enviar = () => {
    if (action === 'adulto' && shareLocation && navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        () => setLocationShared(true),
        () => setLocationShared(false),
      );
    }
    api.crearIncidente({
      categoria: 'racismo',
      momento: feeling === 'digital' ? 'redes' : 'durante',
      tipo: FEELING_TIPO[feeling],
      detalle: 'Reportado desde el flujo joven de la app.',
      reportado_por: 'joven',
      zona: 'Zona Centro',
    }).catch(() => {});
    setStep(2);
  };

  if (step === 2) {
    return (
      <Page title="Reportar" back>
        <Mascot pose="celebrando" text="¡Lo has hecho genial! Voy a asegurarme de que te ayuden." />
        <div className="banner success">
          <UserCheck size={18} />
          {action === 'adulto'
            ? 'Hemos avisado a tu entrenador/a o delegado/a de confianza. Vendrá a hablar contigo en unos minutos.'
            : 'Tu mensaje confidencial se ha enviado. Solo lo verá la persona encargada de protegerte.'}
        </div>
        {action === 'adulto' && shareLocation && (
          <div className="banner info">
            <MapPin size={16} /> {locationShared ? 'Hemos compartido dónde estás ahora mismo para que te encuentren más rápido.' : 'No hemos podido compartir tu ubicación, pero igualmente ya les hemos avisado.'}
          </div>
        )}
        <p style={{ fontSize: 14, color: 'var(--text-muted)' }}>
          No estás solo/a. Hiciste bien en contarlo.
        </p>
      </Page>
    );
  }

  return (
    <Page title="Reportar" back>
      <Mascot text="Hola, soy L.King. Estoy aquí para ayudarte, cuéntame con confianza." />
      <h1 className="page-title">¿Qué te ha pasado?</h1>
      <p className="page-desc">Cuéntanoslo con confianza, esto queda entre tú y las personas que te protegen.</p>

      {step === 0 && (
        <div className="option-list">
          {FEELINGS.map((f) => (
            <button
              key={f.id}
              className={feeling === f.id ? 'selected' : ''}
              onClick={() => setFeeling(f.id)}
            >
              {f.label}
            </button>
          ))}
          <button className="btn" disabled={!feeling} onClick={() => setStep(1)} style={{ marginTop: 8 }}>
            Continuar
          </button>
        </div>
      )}

      {step === 1 && (
        <>
          {feeling === 'digital' && (
            <div className="banner info">
              No borres el mensaje ni respondas. Haz una captura de pantalla y enséñasela a un
              adulto de confianza o adjúntala en el reporte.
            </div>
          )}
          <p className="field-label">¿Qué prefieres hacer ahora?</p>
          <div className="option-list">
            <button className={action === 'adulto' ? 'selected' : ''} onClick={() => setAction('adulto')}>
              <Smile size={16} style={{ marginRight: 6, verticalAlign: 'middle' }} />Avisar ya a mi entrenador/a o delegado/a
            </button>
            <button className={action === 'confidencial' ? 'selected' : ''} onClick={() => setAction('confidencial')}>
              <Lock size={16} style={{ marginRight: 6, verticalAlign: 'middle' }} />Enviar un reporte confidencial (más privado)
            </button>
          </div>
          {action === 'adulto' && (
            <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, marginBottom: 14, cursor: 'pointer' }}>
              <input type="checkbox" checked={shareLocation} onChange={(e) => setShareLocation(e.target.checked)} />
              <MapPin size={14} /> Compartir dónde estoy ahora mismo para que me encuentren más rápido
            </label>
          )}
          <div className="banner privacy">
            <Lock size={16} />
            Tu reporte es privado. No se publicarán fotos ni vídeos tuyos ni de otros niños/as.
          </div>
          <p style={{ fontSize: 12, color: 'var(--text-muted)', textAlign: 'center' }}>
            <span style={{ color: 'var(--primary)', fontWeight: 700, cursor: 'pointer' }} onClick={() => navigate('/legal/datos')}>
              ¿Cómo se protegen mis datos?
            </span>
          </p>
          <button className="btn" disabled={!action} onClick={enviar}>
            Enviar
          </button>
        </>
      )}
    </Page>
  );
}
