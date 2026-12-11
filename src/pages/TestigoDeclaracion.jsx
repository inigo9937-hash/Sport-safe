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
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.obtenerTestigo(id).then(setWitness).catch(() => setWitness(null)).finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <Page title="Declaración" back nav={false}>
        <p>Cargando…</p>
      </Page>
    );
  }

  if (!witness) {
    return (
      <Page title="Declaración" back>
        <p>Enlace no válido o ya utilizado.</p>
      </Page>
    );
  }

  if (sent) {
    return (
      <Page title="Declaración" back nav={false}>
        <div className="banner success">
          <CheckCircle2 size={18} />
          Gracias, {witness.name}. Tu declaración se ha enviado de forma confidencial.
        </div>
        <p style={{ fontSize: 14, color: 'var(--text-muted)' }}>
          Solo será utilizada como prueba interna ante el Comité de Competición o las autoridades
          competentes. Tu identidad no se hará pública.
        </p>
        <button className="btn secondary" onClick={() => navigate('/testigos')}>Volver al caso</button>
      </Page>
    );
  }

  return (
    <Page title="Declaración de testigo" back nav={false}>
      <div className="banner privacy">
        <Lock size={16} />
        Enlace privado e intransferible generado por el Delegado/a de Protección.
      </div>

      <p className="page-desc">
        Hola {witness.name}. Te invitamos a declarar como testigo ({witness.role}) sobre lo que
        presenciaste. Describe únicamente hechos objetivos, sin opiniones ni suposiciones.
      </p>

      <label className="field-label">¿Qué presenciaste?</label>
      <textarea
        rows={5}
        placeholder="Describe el momento, lugar y lo que viste u oíste, con el mayor detalle posible."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, marginBottom: 16, cursor: 'pointer' }}>
        <input type="checkbox" checked={confirm} onChange={(e) => setConfirm(e.target.checked)} />
        Confirmo que mi declaración es veraz y corresponde a hechos que presencié directamente.
      </label>

      <button
        className="btn"
        disabled={!text || !confirm}
        onClick={async () => { await api.enviarDeclaracion(witness.id, text); setSent(true); }}
      >
        Enviar declaración confidencial
      </button>
    </Page>
  );
}
