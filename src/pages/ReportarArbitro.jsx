import { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, Paperclip, CheckCircle2, ShieldOff, Smartphone } from 'lucide-react';
import { Page } from '../components/Shell';
import { GpsCapture } from '../components/GpsCapture';
import { api } from '../api';

const STEPS = ['Encuentro', 'Momento', 'Incidente', 'Protección', 'Evidencia'];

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
  const [sent, setSent] = useState(false);
  const [codigo, setCodigo] = useState(null);
  const [sending, setSending] = useState(false);

  const update = (key, val) => setData((d) => ({ ...d, [key]: val }));
  const next = () => setStep((s) => Math.min(s + 1, STEPS.length - 1));
  const isDigital = data.momento === 'redes';

  const enviar = async () => {
    setSending(true);
    try {
      const res = await api.crearIncidente({
        categoria: 'racismo',
        instalacion: data.encuentro,
        deporte: null,
        momento: data.momento,
        tipo: data.tipo,
        detalle: data.detalle,
        reportado_por: 'arbitro',
        zona: 'Zona Centro',
        location: data.location,
        evidencia: attachedName || null,
      });
      setCodigo(res.codigo);
      setSent(true);
    } finally {
      setSending(false);
    }
  };

  if (sent) {
    return (
      <Page title="Reportar incidente" back>
        <div className="banner success">
          <CheckCircle2 size={18} />
          Incidente registrado y notificado al Comité Técnico de Árbitros / Federación.
        </div>
        {data.confidencialClub && (
          <p style={{ fontSize: 14 }}>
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
            Sello de tiempo y geolocalización adjunto: {data.location.lat.toFixed(5)}, {data.location.lng.toFixed(5)} — {data.location.timestamp}
          </div>
        )}
        <div className="banner info">Código de seguimiento: {codigo}</div>
      </Page>
    );
  }

  return (
    <Page title="Reportar incidente arbitral" back>
      <h1 className="page-title">{STEPS[step]}</h1>
      <div className="step-indicator">
        {STEPS.map((_, i) => (
          <div key={i} className={`step-dot ${i <= step ? 'done' : ''}`} />
        ))}
      </div>

      {step === 0 && (
        <>
          <label className="field-label">Encuentro (categoría y equipos)</label>
          <input
            type="text"
            placeholder="Ej: Alevín, C.D. Norte vs C.D. Esperanza"
            value={data.encuentro}
            onChange={(e) => update('encuentro', e.target.value)}
          />
          <button className="btn" disabled={!data.encuentro} onClick={next}>Continuar</button>
        </>
      )}

      {step === 1 && (
        <>
          <label className="field-label">¿Cuándo ocurrió?</label>
          <div className="option-list">
            {MOMENTOS.map((m) => (
              <button key={m.id} className={data.momento === m.id ? 'selected' : ''} onClick={() => update('momento', m.id)}>
                {m.label}
              </button>
            ))}
          </div>
          <button className="btn" disabled={!data.momento} onClick={next}>Continuar</button>
        </>
      )}

      {step === 2 && (
        <>
          <label className="field-label">Tipo de incidente</label>
          <div className="option-list">
            {TIPOS.map((t) => (
              <button key={t} className={data.tipo === t ? 'selected' : ''} onClick={() => update('tipo', t)}>
                {t}
              </button>
            ))}
          </div>
          <label className="field-label">Descripción objetiva de los hechos</label>
          <textarea
            rows={4}
            placeholder="Hechos literales: quién, qué dijo o hizo, minuto aproximado."
            value={data.detalle}
            onChange={(e) => update('detalle', e.target.value)}
          />
          <button className="btn" disabled={!data.tipo} onClick={next}>Continuar</button>
        </>
      )}

      {step === 3 && (
        <>
          <div className="banner info">
            <ShieldOff size={16} />
            Tu seguridad en próximas designaciones también importa. Estas opciones son
            confidenciales.
          </div>
          <label style={{ display: 'flex', alignItems: 'flex-start', gap: 8, fontSize: 14, marginBottom: 14, cursor: 'pointer' }}>
            <input type="checkbox" checked={data.confidencialClub} onChange={(e) => update('confidencialClub', e.target.checked)} />
            Ocultar mi identidad frente al club implicado; que solo la vea el Comité de Árbitros.
          </label>
          <label style={{ display: 'flex', alignItems: 'flex-start', gap: 8, fontSize: 14, marginBottom: 20, cursor: 'pointer' }}>
            <input type="checkbox" checked={data.noDesignar} onChange={(e) => update('noDesignar', e.target.checked)} />
            Solicitar no ser designado/a para este club/equipo en las próximas semanas.
          </label>
          <button className="btn" onClick={next}>Continuar</button>
        </>
      )}

      {step === 4 && (
        <>
          {isDigital ? (
            <div className="banner info">
              <Smartphone size={16} />
              No compartas ni viralices el contenido ofensivo. Adjunta solo la captura con la URL,
              el perfil y la fecha/hora visibles.
            </div>
          ) : (
            <div className="banner privacy">
              <Lock size={16} />
              Las pruebas se cifran y solo son accesibles para el Comité de Árbitros y, si procede,
              el Comité de Competición o la Fiscalía de Delitos de Odio.
            </div>
          )}
          <input
            ref={fileRef}
            type="file"
            accept="image/*,application/pdf,audio/*"
            style={{ display: 'none' }}
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) setAttachedName(file.name);
            }}
          />
          <button
            type="button"
            className="btn secondary"
            style={{ marginBottom: 14 }}
            onClick={() => fileRef.current?.click()}
          >
            <Paperclip size={16} />
            {attachedName
              ? `Evidencia adjunta: ${attachedName}`
              : 'Adjuntar evidencia (acta, audio, captura)'}
          </button>
          <GpsCapture onCapture={(loc) => update('location', loc)} />
          <p style={{ fontSize: 12, color: 'var(--text-muted)', textAlign: 'center' }}>
            Al enviar aceptas el tratamiento de tus datos conforme a la{' '}
            <span style={{ color: 'var(--primary)', fontWeight: 700, cursor: 'pointer' }} onClick={() => navigate('/legal/datos')}>
              cláusula de protección de datos (RGPD)
            </span>.
          </p>
          <button className="btn" disabled={sending} onClick={enviar}>{sending ? 'Enviando…' : 'Enviar incidente'}</button>
        </>
      )}
    </Page>
  );
}
