import { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Lock,
  Paperclip,
  CheckCircle2,
  Smartphone,
  PhoneCall,
  Pill,
  Megaphone,
  Scale,
  Siren,
  Copy,
  Check,
  X,
  Search,
  Home,
} from 'lucide-react';
import { Page } from '../components/Shell';
import { GpsCapture } from '../components/GpsCapture';
import { api } from '../api';
import { useAppContext } from '../AppContext';

const STEPS = ['Categoría', 'Instalación', 'Deporte', 'Momento', 'Incidente', 'Evidencia'];
const MAX_FILE_BYTES = 10 * 1024 * 1024;

const CATEGORIAS = [
  { id: 'racismo', label: 'Racismo o discriminación', icon: Megaphone },
  { id: 'machismo', label: 'Machismo o violencia de género', icon: Scale },
  { id: 'drogas', label: 'Consumo de drogas en el recinto', icon: Pill },
  { id: 'violencia', label: 'Robo, vandalismo o violencia general', icon: Siren },
];

const DEPORTES = ['Fútbol', 'Baloncesto', 'Balonmano', 'Voleibol', 'Atletismo', 'Otro'];
const MOMENTOS = [
  { id: 'antes', label: 'Antes del partido (convocatoria, desplazamiento, chat de grupo)' },
  { id: 'durante', label: 'Durante el partido o entrenamiento' },
  { id: 'despues', label: 'Después del partido (vestuario, trayecto de vuelta)' },
  { id: 'redes', label: 'En redes sociales o mensajería tras el encuentro' },
];

const TIPOS = {
  racismo: [
    'Insulto o expresión racista',
    'Gesto o símbolo discriminatorio',
    'Exclusión o trato diferenciado',
    'Agresión física con motivación racista',
    'Otro',
  ],
  machismo: [
    'Comentario o insulto sexista',
    'Trato discriminatorio por sexo (convocatorias, minutos de juego, instalaciones)',
    'Acoso o insinuación de carácter sexual',
    'Agresión sexual o física por razón de género',
    'Otro',
  ],
  drogas: [
    'Consumo visible de alcohol o drogas',
    'Posesión o venta sospechosa de sustancias',
    'Menor bajo posible influencia de sustancias',
    'Objetos o parafernalia encontrados en el recinto',
    'Otro',
  ],
  violencia: [
    'Robo o hurto de pertenencias',
    'Vandalismo o daños a instalaciones',
    'Pelea o agresión física (no discriminatoria)',
    'Amenaza o intimidación',
    'Otro',
  ],
};

const EMERGENCY_BANNER = {
  machismo: (
    <>
      Si estás en peligro inmediato llama al <strong>112</strong>. Para atención
      especializada y confidencial a víctimas de violencia de género, llama al{' '}
      <strong>016</strong> (gratuito, no deja rastro en la factura).
    </>
  ),
  drogas: (
    <>
      Si hay riesgo vital o necesitas asistencia médica inmediata, llama al{' '}
      <strong>112</strong> antes de continuar con el reporte.
    </>
  ),
  violencia: (
    <>
      Si la agresión está en curso o hay riesgo inmediato, llama al <strong>112</strong>.
      Para un robo ya consumado, interpón además denuncia en comisaría o en la sede electrónica de
      Policía Nacional/Guardia Civil para iniciar la vía penal.
    </>
  ),
};

const CONFIRM_TEXT = {
  machismo: 'El caso ha sido notificado de forma confidencial al Delegado/a de Protección e Igualdad del club/centro, conforme a la LOPIVI y la Ley Orgánica 1/2004 de Medidas de Protección Integral contra la Violencia de Género.',
  drogas: 'El caso ha sido notificado de forma confidencial al Delegado/a de Protección y, si procede por posesión o venta, a las Fuerzas y Cuerpos de Seguridad, conforme a la LOPIVI y la Ley Orgánica 4/2015 de Protección de la Seguridad Ciudadana.',
  violencia: 'El caso ha sido notificado al Delegado/a de Protección y, si procede, a las Fuerzas y Cuerpos de Seguridad. Se recomienda formalizar denuncia en comisaría para iniciar la vía penal.',
  racismo: 'El caso ha sido notificado de forma confidencial al Delegado/a de Protección del Menor del club/centro, conforme a la LOPIVI.',
};

export default function ReportarAdulto() {
  const navigate = useNavigate();
  const { role } = useAppContext();
  const fileRef = useRef(null);
  const [step, setStep] = useState(0);
  const [data, setData] = useState({ categoria: '', instalacion: '', deporte: '', momento: '', tipo: '', detalle: '', location: null });
  const [attachedName, setAttachedName] = useState('');
  const [fileError, setFileError] = useState('');
  const [sent, setSent] = useState(false);
  const [codigo, setCodigo] = useState(null);
  const [copied, setCopied] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState(null);

  const update = (key, val) => setData((d) => ({ ...d, [key]: val }));
  const next = () => setStep((s) => Math.min(s + 1, STEPS.length - 1));
  const prev = () => setStep((s) => Math.max(s - 1, 0));
  const isDigital = data.momento === 'redes';
  const isSensitive = ['drogas', 'machismo', 'violencia'].includes(data.categoria);

  const enviar = async () => {
    setSending(true);
    setError(null);
    try {
      const zonaPorDeporte = { Fútbol: 'Zona Norte', Baloncesto: 'Zona Centro', Balonmano: 'Zona Sur', Voleibol: 'Zona Este' };
      const res = await api.crearIncidente({
        categoria: data.categoria,
        instalacion: data.instalacion.trim(),
        deporte: data.deporte,
        momento: data.momento,
        tipo: data.tipo,
        detalle: data.detalle.trim(),
        reportado_por: role,
        zona: zonaPorDeporte[data.deporte] || 'Zona Centro',
        location: data.location,
        evidencia: attachedName || null,
      });
      setCodigo(res.codigo);
      setSent(true);
    } catch (err) {
      setError(err?.message || 'No se ha podido enviar el reporte. Inténtalo de nuevo.');
    } finally {
      setSending(false);
    }
  };

  const copyCode = async () => {
    if (!codigo) return;
    try {
      await navigator.clipboard.writeText(codigo);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore clipboard errors
    }
  };

  if (sent) {
    return (
      <Page title="Reportar incidente" back narrow>
        <div className="banner success">
          <CheckCircle2 size={18} aria-hidden="true" />
          <span>Incidente registrado correctamente. Trazabilidad garantizada.</span>
        </div>
        <p style={{ fontSize: 14.5 }}>{CONFIRM_TEXT[data.categoria] || CONFIRM_TEXT.racismo}</p>
        {data.location && (
          <div className="banner info">
            Sello de tiempo y geolocalización adjunto: {data.location.lat.toFixed(5)}, {data.location.lng.toFixed(5)} · {data.location.timestamp}
          </div>
        )}
        <div className="card" style={{ border: '1.5px solid var(--primary)' }}>
          <div className="card-sub">Código de seguimiento confidencial</div>
          <div className="card-title tabular-nums" style={{ fontSize: 20, marginBottom: 12 }}>
            {codigo}
          </div>
          <div className="btn-row">
            <button type="button" className="btn secondary" onClick={copyCode}>
              {copied ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
              {copied ? 'Copiado' : 'Copiar código'}
            </button>
            <button
              type="button"
              className="btn"
              onClick={() => navigate(`/seguimiento?codigo=${encodeURIComponent(codigo || '')}`)}
            >
              <Search size={16} aria-hidden="true" /> Ver estado
            </button>
          </div>
        </div>
        <div className="btn-row">
          <button type="button" className="btn secondary" onClick={() => navigate('/apoyo')}>
            Apoyo emocional
          </button>
          <button type="button" className="btn secondary" onClick={() => navigate('/')}>
            <Home size={16} aria-hidden="true" /> Inicio
          </button>
        </div>
      </Page>
    );
  }

  return (
    <Page title="Reportar incidente" back narrow>
      <div className="kicker tabular-nums">
        Paso {step + 1} de {STEPS.length}
      </div>
      <h1 className="page-title">{STEPS[step]}</h1>
      <div className="step-indicator" aria-hidden="true">
        {STEPS.map((_, i) => (
          <div key={i} className={`step-dot ${i <= step ? 'done' : ''}`} />
        ))}
      </div>

      {step === 0 && (
        <>
          <label className="field-label">¿Qué tipo de alerta quieres reportar?</label>
          <div className="option-list">
            {CATEGORIAS.map((c) => {
              const Icon = c.icon;
              return (
                <button
                  type="button"
                  key={c.id}
                  className={data.categoria === c.id ? 'selected' : ''}
                  onClick={() => update('categoria', c.id)}
                >
                  <Icon size={15} style={{ marginRight: 8, verticalAlign: 'middle' }} aria-hidden="true" />
                  {c.label}
                </button>
              );
            })}
          </div>
          <button type="button" className="btn" disabled={!data.categoria} onClick={next}>
            Continuar
          </button>
        </>
      )}

      {step === 1 && (
        <>
          <label htmlFor="instalacion-input" className="field-label">
            Nombre de la instalación o centro
          </label>
          <input
            id="instalacion-input"
            type="text"
            placeholder="Ej: Polideportivo Municipal / CEIP Las Flores"
            value={data.instalacion}
            onChange={(e) => update('instalacion', e.target.value)}
          />
          <div className="btn-row">
            <button type="button" className="btn secondary btn-back-step" onClick={prev}>
              Atrás
            </button>
            <button type="button" className="btn" disabled={!data.instalacion.trim()} onClick={next}>
              Continuar
            </button>
          </div>
        </>
      )}

      {step === 2 && (
        <>
          <label className="field-label">Deporte</label>
          <div className="option-list">
            {DEPORTES.map((d) => (
              <button
                type="button"
                key={d}
                className={data.deporte === d ? 'selected' : ''}
                onClick={() => update('deporte', d)}
              >
                {d}
              </button>
            ))}
          </div>
          <div className="btn-row">
            <button type="button" className="btn secondary btn-back-step" onClick={prev}>
              Atrás
            </button>
            <button type="button" className="btn" disabled={!data.deporte} onClick={next}>
              Continuar
            </button>
          </div>
        </>
      )}

      {step === 3 && (
        <>
          <label className="field-label">¿Cuándo ocurrió?</label>
          <div className="option-list">
            {MOMENTOS.map((m) => (
              <button
                type="button"
                key={m.id}
                className={data.momento === m.id ? 'selected' : ''}
                onClick={() => update('momento', m.id)}
              >
                {m.label}
              </button>
            ))}
          </div>
          <div className="btn-row">
            <button type="button" className="btn secondary btn-back-step" onClick={prev}>
              Atrás
            </button>
            <button type="button" className="btn" disabled={!data.momento} onClick={next}>
              Continuar
            </button>
          </div>
        </>
      )}

      {step === 4 && (
        <>
          {EMERGENCY_BANNER[data.categoria] && (
            <div className="banner danger">
              <PhoneCall size={16} aria-hidden="true" />
              <span>{EMERGENCY_BANNER[data.categoria]}</span>
            </div>
          )}
          <label className="field-label">Tipo de incidente</label>
          <div className="option-list">
            {TIPOS[data.categoria || 'racismo'].map((t) => (
              <button
                type="button"
                key={t}
                className={data.tipo === t ? 'selected' : ''}
                onClick={() => update('tipo', t)}
              >
                {t}
              </button>
            ))}
          </div>
          <label htmlFor="detalle-incidente" className="field-label">
            Descripción objetiva de los hechos
          </label>
          <textarea
            id="detalle-incidente"
            rows={4}
            placeholder="Describe lo ocurrido con hechos literales, sin juicios de valor."
            value={data.detalle}
            onChange={(e) => update('detalle', e.target.value)}
          />
          <div className="btn-row">
            <button type="button" className="btn secondary btn-back-step" onClick={prev}>
              Atrás
            </button>
            <button type="button" className="btn" disabled={!data.tipo} onClick={next}>
              Continuar
            </button>
          </div>
        </>
      )}

      {step === 5 && (
        <>
          {isDigital ? (
            <div className="banner info">
              <Smartphone size={16} aria-hidden="true" />
              <span>
                No compartas ni viralices el contenido ofensivo. Adjunta solo la captura con la URL,
                el perfil y la fecha/hora visibles; repórtalo también en la propia plataforma.
              </span>
            </div>
          ) : (
            <div className="banner privacy">
              <Lock size={16} aria-hidden="true" />
              <span>
                Protocolo de privacidad reforzada: queda bloqueada la subida de fotos o vídeos donde
                aparezcan rostros de menores. Solo se registra la referencia de la prueba para el
                Delegado/a de Protección del Menor{isSensitive ? ' y las autoridades competentes' : ''}.
              </span>
            </div>
          )}
          <input
            ref={fileRef}
            type="file"
            accept="image/*,application/pdf,audio/*"
            style={{ display: 'none' }}
            onChange={(e) => {
              const file = e.target.files?.[0];
              setFileError('');
              if (!file) return;
              if (file.size > MAX_FILE_BYTES) {
                setFileError('El archivo supera los 10 MB permitidos.');
                return;
              }
              setAttachedName(file.name);
            }}
          />
          <div style={{ display: 'flex', gap: 8, marginBottom: 14 }}>
            <button
              type="button"
              className="btn secondary"
              onClick={() => fileRef.current?.click()}
            >
              <Paperclip size={16} aria-hidden="true" />
              {attachedName
                ? `Evidencia: ${attachedName}`
                : isDigital
                  ? 'Adjuntar captura de pantalla'
                  : 'Adjuntar evidencia (sin rostros de menores)'}
            </button>
            {attachedName && (
              <button
                type="button"
                className="btn secondary btn-back-step"
                aria-label="Quitar archivo adjunto"
                onClick={() => {
                  setAttachedName('');
                  if (fileRef.current) fileRef.current.value = '';
                }}
              >
                <X size={16} aria-hidden="true" />
              </button>
            )}
          </div>
          {fileError && <div className="banner privacy">{fileError}</div>}
          <GpsCapture onCapture={(loc) => update('location', loc)} />
          <p style={{ fontSize: 12.5, color: 'var(--text-muted)', textAlign: 'center', marginBottom: 14 }}>
            Al enviar aceptas el tratamiento de tus datos conforme a la{' '}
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
              cláusula de protección de datos (RGPD/LOPIVI)
            </button>.
          </p>
          {error && <div className="banner danger" role="alert">{error}</div>}
          <div className="btn-row">
            <button type="button" className="btn secondary btn-back-step" disabled={sending} onClick={prev}>
              Atrás
            </button>
            <button type="button" className="btn" disabled={sending} onClick={enviar}>
              {sending ? 'Enviando…' : 'Enviar incidente'}
            </button>
          </div>
        </>
      )}
    </Page>
  );
}
