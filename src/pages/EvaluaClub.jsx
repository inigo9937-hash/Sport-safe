import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Award, Download, FileCheck2, Users2, GraduationCap, ClipboardList, Palette } from 'lucide-react';
import { Page } from '../components/Shell';
import { api } from '../api';

const AREAS = [
  { id: 'normativa', label: 'Normativa interna', icon: FileCheck2, question: '¿Existe un código de conducta escrito contra el racismo firmado por familias y técnicos?' },
  { id: 'formacion', label: 'Formación de técnicos', icon: GraduationCap, question: '¿Los entrenadores/as han recibido formación en gestión de conflictos y diversidad?' },
  { id: 'gradas', label: 'Gestión de gradas/familias', icon: Users2, question: '¿Hay un protocolo claro de actuación ante incidentes desde la grada familiar?' },
  { id: 'diversidad', label: 'Diversidad', icon: Palette, question: '¿El club/centro refleja y celebra activamente la diversidad cultural de sus miembros?' },
];

export default function EvaluaClub() {
  const navigate = useNavigate();
  const [answers, setAnswers] = useState({});
  const [finished, setFinished] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const score = Object.values(answers).reduce((a, b) => a + b, 0);
  const maxScore = AREAS.length * 3;
  const pct = Math.round((score / maxScore) * 100) || 0;

  const answer = (id, val) => setAnswers((a) => ({ ...a, [id]: val }));
  const allAnswered = AREAS.every((a) => answers[a.id] !== undefined);

  const verResultado = async () => {
    setSaving(true);
    setError('');
    try {
      await api.enviarEvaluacion({
        normativa: answers.normativa,
        formacion: answers.formacion,
        gradas: answers.gradas,
        diversidad: answers.diversidad,
      });
      setFinished(true);
    } catch (err) {
      setError(err?.message || 'No se pudo guardar la evaluación. Inténtalo de nuevo.');
    } finally {
      setSaving(false);
    }
  };

  if (finished) {
    return (
      <Page title="Evalúa tu club" back narrow>
        <div style={{ textAlign: 'center', marginBottom: 20 }}>
          <Award size={56} color={pct >= 60 ? 'var(--success)' : 'var(--warning)'} style={{ margin: '0 auto' }} aria-hidden="true" />
          <h1 className="page-title tabular-nums">{pct}% de madurez inclusiva</h1>
          <p className="page-desc" style={{ margin: '0 auto' }}>
            {pct >= 60
              ? 'Tu club/centro está en buen camino para obtener el sello.'
              : 'Tienes margen de mejora. Activa el plan de acción para avanzar.'}
          </p>
        </div>

        <div className="card">
          {AREAS.map((a) => (
            <div className="bar-row" key={a.id}>
              <div className="bar-label">
                <span>{a.label}</span>
                <span>{answers[a.id]}/3</span>
              </div>
              <div className="bar-track">
                <div className="bar-fill" style={{ width: `${(answers[a.id] / 3) * 100}%` }} />
              </div>
            </div>
          ))}
        </div>

        <div className="banner success">
          <Award size={18} aria-hidden="true" />
          <span>Sello «Espacio Libre de Racismo» disponible al completar el plan de acción.</span>
        </div>

        <button type="button" className="btn" style={{ marginBottom: 10 }} onClick={() => navigate('/compartir?destino=reportar')}>
          <Download size={16} aria-hidden="true" /> Descargar kit (cartelería QR + código)
        </button>
        {pct >= 60 && (
          <button type="button" className="btn secondary" style={{ marginBottom: 10 }} onClick={() => navigate('/certificado')}>
            <Award size={16} aria-hidden="true" /> Ver certificado de diligencia debida
          </button>
        )}
        <button type="button" className="btn secondary" onClick={() => { setFinished(false); setAnswers({}); }}>
          Repetir autodiagnóstico
        </button>
      </Page>
    );
  }

  return (
    <Page title="Evalúa tu club" back narrow>
      <div className="kicker">
        <ClipboardList size={13} aria-hidden="true" /> Autodiagnóstico · 10 minutos
      </div>
      <h1 className="page-title">Termómetro de Inclusión</h1>
      <p className="page-desc">Autodiagnóstico para juntas directivas, coordinadores deportivos y equipos directivos.</p>

      {AREAS.map((a) => {
        const Icon = a.icon;
        return (
          <div className="card" key={a.id}>
            <div className="card-title"><Icon size={18} aria-hidden="true" /> {a.label}</div>
            <div className="card-sub" style={{ marginBottom: 12 }}>{a.question}</div>
            <div className="grid-2" style={{ gridTemplateColumns: '1fr 1fr 1fr' }}>
              {[
                { v: 0, l: 'No' },
                { v: 1.5, l: 'En parte' },
                { v: 3, l: 'Sí' },
              ].map((opt) => {
                const selected = answers[a.id] === opt.v;
                return (
                  <button
                    type="button"
                    key={opt.l}
                    className={`navitem ${selected ? 'active' : ''}`}
                    aria-pressed={selected}
                    style={{
                      border: `1.5px solid ${selected ? 'var(--primary)' : 'var(--border)'}`,
                      borderRadius: 10,
                      padding: '10px 4px',
                      background: selected ? '#eaf1f9' : '#ffffff',
                      fontSize: 13.5,
                    }}
                    onClick={() => answer(a.id, opt.v)}
                  >
                    {opt.l}
                  </button>
                );
              })}
            </div>
          </div>
        );
      })}

      {error && <div className="banner danger" role="alert">{error}</div>}

      <button type="button" className="btn" disabled={!allAnswered || saving} onClick={verResultado}>
        {saving ? 'Guardando resultado…' : 'Ver resultado'}
      </button>
    </Page>
  );
}
