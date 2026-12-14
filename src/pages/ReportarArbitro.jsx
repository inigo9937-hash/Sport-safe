import { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Lock,
  Paperclip,
  CheckCircle2,
  ShieldOff,
  Smartphone,
  Copy,
  Check,
  Search,
  Home,
  X,
} from 'lucide-react';
import { Page } from '../components/Shell';
import { GpsCapture } from '../components/GpsCapture';
import { api } from '../api';

const STEPS = ['Encuentro', 'Momento', 'Incidente', 'Protección', 'Evidencia'];
const MAX_FILE_BYTES = 10 * 1024 * 1024;

const MOMENTOS = [
  { id: 'antes', label: 'Antes del partido (vestuario arbitral, acceso)' },
  { id: 'durante', label: 'Durante el partido' },
  { id: 'despues', label: 'Después (salida, aparcamiento, trayecto)' },
  { id: 'redes', label: 'En redes sociales tras el encuentro' },
];

const TIPOS = [
  'Insulto o expresión racista',
  'Amenaza o coacción',
  'Intento de soborno o presión indebida',
  'Acoso en redes sociales',
  'Agresión física',
  'Otro',
];

export default function ReportarArbitro() {
  const navigate = useNavigate();
  const fileRef = useRef(null);
  const [step, setStep] = useState(0);
  const [data, setData] = useState({
    encuentro: '', momento: '', tipo: '', detalle: '',
    noDesignar: false, confidencialClub: true, location: null,
  });
  const [attachedName, setAttachedName] = useState('');
  const [fileError, setFileError] = useState('');
  const [sent, setSent] = useState(false);
  const [codigo, setCodigo] = useState(null);
  const [copied, setCopied] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');

  const update = (key, val) => setData((d) => ({ ...d, [key]: val }));
  const next = () => setStep((s) => Math.min(s + 1, STEPS.length - 1));
  const prev = () => setStep((s) => Math.max(s - 1, 0));
  const isDigital = data.momento === 'redes';

  const enviar = async () => {
    setSending(true);
    setError('');
    try {
      const res = await api.crearIncidente({
        categoria: data.tipo === 'Agresión física' ? 'violencia' : 'racismo',
        instalacion: data.encuentro.trim(),
        deporte: null,
        momento: data.momento,
        tipo: data.tipo,
        detalle: data.detalle.trim(),
        reportado_por: 'arbitro',
        zona: 'Zona Centro',
        location: data.location,
        evidencia: attachedName || null,
      });
      setCodigo(res.codigo);
      setSent(true);
    } catch (err) {
      setError(err?.message || 'No se pudo registrar el reporte arbitral. Inténtalo de nuevo.');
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
          <span>Incidente registrado y notificado al Comité Técnico de Árbitros / Federación.</span>
        </div>
        {data.confidencialClub && (
          <p style={{ fontSize: 14.5 }}>
            Tus datos identificativos quedan ocultos para el club implicado; solo los ve el Comité
            de Árbitros y, en su caso, el Comité de Competición.
          </p>
        )}
        {data.noDesignar && (
          <div className="banner info">
            Se ha registrado tu solicitud de no ser designado/a para este club/equipo en las
            próximas semanas.
          </div>
        )}
        {data.location && (
          <div className="banner info">
            Sello de tiempo y geolocalización adjunto: {data.location.lat.toFixed(5)}, {data.location.lng.toFixed(5)} · {data.location.timestamp}
          </div>
        )}
        <div className="card" style={{ border: '1.5px solid var(--primary)' }}>
          <div className="card-sub">Código de seguimiento arbitral</div>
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
        <button type="button" className="btn secondary" onClick={() => navigate('/')}>
          <Home size={16} aria-hidden="true" /> Volver al inicio
        </button>
      </Page>
    );
  }

  return (
    <Page title="Reportar incidente arbitral" back narrow>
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
          <label htmlFor="encuentro-input" className="field-label">
            Encuentro (categoría y equipos)
          </label>
          <input
            id="encuentro-input"
            type="text"
            placeholder="Ej: Alevín, C.D. Norte vs C.D. Esperanza"
            value={data.encuentro}
            onChange={(e) => update('encuentro', e.target.value)}
          />
          <button type="button" className="btn" disabled={!data.encuentro.trim()} onClick={next}>
            Continuar
          </button>
        </>
      )}

      {step === 1 && (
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

      {step === 2 && (
        <>
          <label className="field-label">Tipo de incidente</label>
          <div className="option-list">
            {TIPOS.map((t) => (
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
          <label htmlFor="detalle-arbitro" className="field-label">
            Descripción objetiva de los hechos
          </label>
          <textarea
            id="detalle-arbitro"
            rows={4}
            placeholder="Hechos literales: quién, qué dijo o hizo, minuto aproximado."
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

      {step === 3 && (
        <>
          <div className="banner info">
            <ShieldOff size={16} aria-hidden="true" />
            <span>
              Tu seguridad en próximas designaciones también importa. Estas opciones son
              confidenciales.
            </span>
          </div>
          <label style={{ display: 'flex', alignItems: 'flex-start', gap: 10, fontSize: 14, marginBottom: 14, cursor: 'pointer', minHeight: 44 }}>
            <input type="checkbox" checked={data.confidencialClub} onChange={(e) => update('confidencialClub', e.target.checked)} style={{ marginTop: 4 }} />
            Ocultar mi identidad frente al club implicado; que solo la vea el Comité de Árbitros.
          </label>
          <label style={{ display: 'flex', alignItems: 'flex-start', gap: 10, fontSize: 14, marginBottom: 20, cursor: 'pointer', minHeight: 44 }}>
            <input type="checkbox" checked={data.noDesignar} onChange={(e) => update('noDesignar', e.target.checked)} style={{ marginTop: 4 }} />
            Solicitar no ser designado/a para este club/equipo en las próximas semanas.
          </label>
          <div className="btn-row">
            <button type="button" className="btn secondary btn-back-step" onClick={prev}>
              Atrás
            </button>
            <button type="button" className="btn" onClick={next}>
              Continuar
            </button>
          </div>
        </>
      )}

      {step === 4 && (
        <>
          {isDigital ? (
            <div className="banner info">
              <Smartphone size={16} aria-hidden="true" />
              <span>
                No compartas ni viralices el contenido ofensivo. Adjunta solo la captura con la URL,
                el perfil y la fecha/hora visibles.
              </span>
            </div>
          ) : (
            <div className="banner privacy">
              <Lock size={16} aria-hidden="true" />
              <span>
                Las pruebas son accesibles solo para el Comité de Árbitros y, si procede,
                el Comité de Competición o la Fiscalía de Delitos de Odio.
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
                : 'Adjuntar evidencia (acta, audio, captura)'}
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
              cláusula de protección de datos (RGPD)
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
