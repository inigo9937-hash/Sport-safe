import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Smile, UserCheck, Lock, MapPin, Home, Search } from 'lucide-react';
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
  { id: 'insulto', label: 'Me han insultado por mi origen, color de piel o idioma' },
  { id: 'excluido', label: 'Me han dejado fuera o se han reído de mí' },
  { id: 'gesto', label: 'He visto un gesto o palabra racista a otra persona' },
  { id: 'digital', label: 'Me han escrito algo feo en el chat del equipo o en redes' },
  { id: 'otro', label: 'Me siento mal y no sé explicarlo bien' },
];

function getOptionalLocation() {
  return new Promise((resolve) => {
    if (!navigator.geolocation) {
      resolve(null);
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) =>
        resolve({
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
          timestamp: new Date().toLocaleString('es-ES'),
        }),
      () => resolve(null),
      { enableHighAccuracy: true, timeout: 3500 },
    );
  });
}

export default function ReportarJoven() {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [feeling, setFeeling] = useState(null);
  const [action, setAction] = useState(null);
  const [shareLocation, setShareLocation] = useState(true);
  const [locationShared, setLocationShared] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');
  const [codigo, setCodigo] = useState('');

  const enviar = async () => {
    setSending(true);
    setError('');
    try {
      let location = null;
      if (action === 'adulto' && shareLocation) {
        location = await getOptionalLocation();
        setLocationShared(Boolean(location));
      }
      const res = await api.crearIncidente({
        categoria: 'racismo',
        instalacion: 'Canal Joven / Deportista',
        momento: feeling === 'digital' ? 'redes' : 'durante',
        tipo: FEELING_TIPO[feeling],
        detalle: `Reportado desde el flujo joven (${action === 'adulto' ? 'aviso directo' : 'reporte confidencial'}).`,
        reportado_por: 'joven',
        zona: 'Zona Centro',
        location,
      });
      setCodigo(res.codigo || '');
      setStep(2);
    } catch (err) {
      setError(err?.message || 'No pudimos enviar el mensaje ahora mismo. Inténtalo de nuevo o avisa a un adulto de confianza.');
    } finally {
      setSending(false);
    }
  };

  if (step === 2) {
    return (
      <Page title="Reportar" back narrow>
        <Mascot pose="celebrando" text="¡Lo has hecho genial! Voy a asegurarme de que te ayuden." />
        <div className="banner success">
          <UserCheck size={18} aria-hidden="true" />
          <span>
            {action === 'adulto'
              ? 'Hemos avisado a tu entrenador/a o delegado/a de confianza. Vendrá a hablar contigo en unos minutos.'
              : 'Tu mensaje confidencial se ha enviado. Solo lo verá la persona encargada de protegerte.'}
          </span>
        </div>
        {action === 'adulto' && shareLocation && (
          <div className="banner info">
            <MapPin size={16} aria-hidden="true" />
            <span>
              {locationShared
                ? 'Hemos compartido dónde estás ahora mismo para que te encuentren más rápido.'
                : 'No hemos podido compartir tu ubicación, pero igualmente ya les hemos avisado.'}
            </span>
          </div>
        )}
        {codigo && (
          <div className="banner info tabular-nums">
            <span>Código guardado: <strong>{codigo}</strong></span>
          </div>
        )}
        <p style={{ fontSize: 14.5, color: 'var(--text-muted)', marginBottom: 16 }}>
          No estás solo/a. Hiciste bien en contarlo.
        </p>
        <div className="btn-row">
          <button type="button" className="btn secondary" onClick={() => navigate('/apoyo')}>
            Ver apoyo
          </button>
          <button
            type="button"
            className="btn"
            onClick={() => (codigo ? navigate(`/seguimiento?codigo=${encodeURIComponent(codigo)}`) : navigate('/'))}
          >
            {codigo ? <Search size={16} aria-hidden="true" /> : <Home size={16} aria-hidden="true" />}
            {codigo ? 'Ver estado' : 'Inicio'}
          </button>
        </div>
      </Page>
    );
  }

  return (
    <Page title="Reportar" back narrow>
      <Mascot text="Hola, soy L.King. Estoy aquí para ayudarte, cuéntame con confianza." />
      <h1 className="page-title">¿Qué te ha pasado?</h1>
      <p className="page-desc">Cuéntanoslo con confianza, esto queda entre tú y las personas que te protegen.</p>

      {step === 0 && (
        <div className="option-list">
          {FEELINGS.map((f) => (
            <button
              type="button"
              key={f.id}
              className={feeling === f.id ? 'selected' : ''}
              onClick={() => setFeeling(f.id)}
            >
              {f.label}
            </button>
          ))}
          <button type="button" className="btn" disabled={!feeling} onClick={() => setStep(1)} style={{ marginTop: 8 }}>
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
            <button type="button" className={action === 'adulto' ? 'selected' : ''} onClick={() => setAction('adulto')}>
              <Smile size={16} style={{ marginRight: 8, verticalAlign: 'middle' }} aria-hidden="true" />
              Avisar ya a mi entrenador/a o delegado/a
            </button>
            <button type="button" className={action === 'confidencial' ? 'selected' : ''} onClick={() => setAction('confidencial')}>
              <Lock size={16} style={{ marginRight: 8, verticalAlign: 'middle' }} aria-hidden="true" />
              Enviar un reporte confidencial (más privado)
            </button>
          </div>
          {action === 'adulto' && (
            <label style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 13.5, marginBottom: 14, cursor: 'pointer', minHeight: 44 }}>
              <input type="checkbox" checked={shareLocation} onChange={(e) => setShareLocation(e.target.checked)} />
              <MapPin size={15} aria-hidden="true" /> Compartir dónde estoy ahora mismo para que me encuentren más rápido
            </label>
          )}
          <div className="banner privacy">
            <Lock size={16} aria-hidden="true" />
            <span>Tu reporte es privado. No se publicarán fotos ni vídeos tuyos ni de otros niños/as.</span>
          </div>
          <p style={{ fontSize: 12.5, color: 'var(--text-muted)', textAlign: 'center', marginBottom: 14 }}>
            <button
              type="button"
              style={{
                background: 'none',
                border: 'none',
                padding: 0,
                color: 'var(--primary)',
                fontWeight: 700,
                cursor: 'pointer',
                textDecoration: 'underline',
              }}
              onClick={() => navigate('/legal/datos')}
            >
              ¿Cómo se protegen mis datos?
            </button>
          </p>
          {error && <div className="banner danger" role="alert">{error}</div>}
          <div className="btn-row">
            <button type="button" className="btn secondary btn-back-step" disabled={sending} onClick={() => setStep(0)}>
              Atrás
            </button>
            <button type="button" className="btn" disabled={!action || sending} onClick={enviar}>
              {sending ? 'Enviando…' : 'Enviar'}
            </button>
          </div>
        </>
      )}
    </Page>
  );
}
