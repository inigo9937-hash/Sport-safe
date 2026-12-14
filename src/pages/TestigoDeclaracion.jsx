import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Lock, CheckCircle2 } from 'lucide-react';
import { Page } from '../components/Shell';
import { api } from '../api';

export default function TestigoDeclaracion() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [witness, setWitness] = useState(null);
  const [text, setText] = useState('');
  const [confirm, setConfirm] = useState(false);
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.obtenerTestigo(id)
      .then((data) => {
        setWitness(data);
        if (data?.status === 'completado') {
          setSent(true);
        }
      })
      .catch(() => setWitness(null))
      .finally(() => setLoading(false));
  }, [id]);

  const handleSubmit = async () => {
    if (!witness || !text.trim() || !confirm) return;
    setSending(true);
    setError('');
    try {
      await api.enviarDeclaracion(witness.id, text.trim());
      setSent(true);
    } catch (err) {
      setError(err?.message || 'No se pudo enviar la declaración. Inténtalo de nuevo.');
    } finally {
      setSending(false);
    }
  };

  if (loading) {
    return (
      <Page title="Declaración" back nav={false} narrow>
        <p>Cargando…</p>
      </Page>
    );
  }

  if (!witness) {
    return (
      <Page title="Declaración" back narrow>
        <div className="banner privacy">Enlace no válido o expediente no disponible.</div>
        <button type="button" className="btn secondary" onClick={() => navigate('/')}>
          Volver al inicio
        </button>
      </Page>
    );
  }

  if (sent) {
    return (
      <Page title="Declaración" back nav={false} narrow>
        <div className="banner success">
          <CheckCircle2 size={18} aria-hidden="true" />
          <span>Gracias, {witness.name}. Tu declaración ya está registrada de forma confidencial.</span>
        </div>
        <p style={{ fontSize: 14.5, color: 'var(--text-muted)', marginBottom: 16 }}>
          Solo será utilizada como prueba interna ante el Comité de Competición o las autoridades
          competentes. Tu identidad no se hará pública.
        </p>
        <button
          type="button"
          className="btn secondary"
          onClick={() => navigate(`/testigos?id=${encodeURIComponent(witness.incidenteId)}`)}
        >
          Volver al expediente
        </button>
      </Page>
    );
  }

  return (
    <Page title="Declaración de testigo" back nav={false} narrow>
      <div className="banner privacy">
        <Lock size={16} aria-hidden="true" />
        <span>Enlace privado e intransferible generado por el Delegado/a de Protección.</span>
      </div>

      <p className="page-desc">
        Hola <strong>{witness.name}</strong>. Te invitamos a declarar como testigo ({witness.role})
        sobre lo que presenciaste en el expediente <strong className="tabular-nums">{witness.incidenteId}</strong>.
        Describe únicamente hechos objetivos, sin opiniones ni suposiciones.
      </p>

      <label htmlFor="declaracion-texto" className="field-label">¿Qué presenciaste?</label>
      <textarea
        id="declaracion-texto"
        rows={5}
        placeholder="Describe el momento, lugar y lo que viste u oíste, con el mayor detalle posible."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <label style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 13.5, marginBottom: 16, cursor: 'pointer', minHeight: 44 }}>
        <input type="checkbox" checked={confirm} onChange={(e) => setConfirm(e.target.checked)} />
        Confirmo que mi declaración es veraz y corresponde a hechos que presencié directamente.
      </label>

      {error && <div className="banner danger" role="alert">{error}</div>}

      <button
        type="button"
        className="btn"
        disabled={!text.trim() || !confirm || sending}
        onClick={handleSubmit}
      >
        {sending ? 'Enviando…' : 'Enviar declaración confidencial'}
      </button>
    </Page>
  );
}
