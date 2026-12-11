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

  const score = Object.values(answers).reduce((a, b) => a + b, 0);
  const maxScore = AREAS.length * 3;
  const pct = Math.round((score / maxScore) * 100) || 0;

  const answer = (id, val) => setAnswers((a) => ({ ...a, [id]: val }));
  const allAnswered = AREAS.every((a) => answers[a.id] !== undefined);

  const verResultado = async () => {
    try {
      await api.enviarEvaluacion({
        normativa: answers.normativa,
        formacion: answers.formacion,
        gradas: answers.gradas,
        diversidad: answers.diversidad,
      });
    } catch {
      // handled gracefully
    }
    setFinished(true);
  };

  if (finished) {
    return (
      <Page title="Evalúa tu club" back>
        <div style={{ textAlign: 'center', marginBottom: 20 }}>
          <Award size={56} color={pct >= 60 ? 'var(--success)' : 'var(--warning)'} style={{ margin: '0 auto' }} />
          <h1 className="page-title">{pct}% de madurez inclusiva</h1>
          <p className="page-desc">
            {pct >= 60
              ? 'Tu club/centro está en buen camino para obtener el sello.'
              : 'Tienes margen de mejora. Activa el plan de acción para avanzar.'}
          </p>
        </div>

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

        <div className="banner success" style={{ marginTop: 10 }}>
          <Award size={18} />
          Sello «Espacio Libre de Racismo» disponible al completar el plan de acción.
        </div>

        <button className="btn" style={{ marginBottom: 10 }} onClick={() => navigate('/compartir?destino=reportar')}>
          <Download size={16} /> Descargar kit (cartelería QR + código)
        </button>
        {pct >= 60 && (
          <button className="btn secondary" style={{ marginBottom: 10 }} onClick={() => navigate('/certificado')}>
            <Award size={16} /> Ver certificado de diligencia debida
          </button>
        )}
        <button className="btn secondary" onClick={() => { setFinished(false); setAnswers({}); }}>
          Repetir autodiagnóstico
        </button>
      </Page>
    );
  }

  return (
    <Page title="Evalúa tu club" back>
      <div className="chip"><ClipboardList size={12} style={{ verticalAlign: 'middle', marginRight: 4 }} />10 minutos</div>
      <h1 className="page-title">Termómetro de Inclusión</h1>
      <p className="page-desc">Autodiagnóstico para juntas directivas, coordinadores deportivos y equipos directivos.</p>

      {AREAS.map((a) => {
        const Icon = a.icon;
        return (
          <div className="card" key={a.id}>
            <div className="card-title"><Icon size={18} /> {a.label}</div>
            <div className="card-sub" style={{ marginBottom: 12 }}>{a.question}</div>
            <div className="grid-2" style={{ gridTemplateColumns: '1fr 1fr 1fr' }}>
              {[
                { v: 0, l: 'No' },
                { v: 1.5, l: 'En parte' },
                { v: 3, l: 'Sí' },
              ].map((opt) => (
                <button
                  key={opt.l}
                  className={`navitem ${answers[a.id] === opt.v ? 'active' : ''}`}
                  style={{
                    border: '1.5px solid var(--border)',
                    borderRadius: 10,
                    padding: '10px 4px',
                    background: answers[a.id] === opt.v ? '#eaf1f9' : 'white',
                  }}
                  onClick={() => answer(a.id, opt.v)}
                >
                  {opt.l}
                </button>
              ))}
            </div>
          </div>
        );
      })}

      <button className="btn" disabled={!allAnswered} onClick={verResultado}>
        Ver resultado
      </button>
    </Page>
  );
}
