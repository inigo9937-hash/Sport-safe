import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldCheck, UserPlus, Link2, CheckCircle2, Clock, Lock } from 'lucide-react';
import { Page } from '../components/Shell';
import { api } from '../api';

const ROLES_TESTIGO = ['Jugador/a propio equipo', 'Jugador/a equipo rival', 'Familia', 'Técnico/a', 'Árbitro/a', 'Personal de instalación'];
const INCIDENTE_ID = 'INC-20261204-07';

export default function Testigos() {
  const navigate = useNavigate();
  const [incidente, setIncidente] = useState(null);
  const [adding, setAdding] = useState(false);
  const [name, setName] = useState('');
  const [role, setRole] = useState(ROLES_TESTIGO[0]);
  const [loading, setLoading] = useState(true);

  const cargar = () => {
    api.obtenerIncidente(INCIDENTE_ID).then(setIncidente).catch(() => setIncidente(null)).finally(() => setLoading(false));
  };

  useEffect(() => { cargar(); }, []);

  const handleAdd = async () => {
    if (!name) return;
    await api.invitarTestigo(INCIDENTE_ID, { name, role });
    setName('');
    setRole(ROLES_TESTIGO[0]);
    setAdding(false);
    cargar();
  };

  if (loading || !incidente) {
    return (
      <Page title="Declaración de testigos" back>
        <p>{loading ? 'Cargando expediente…' : 'No se encontró el expediente.'}</p>
      </Page>
    );
  }

  return (
    <Page title="Declaración de testigos" back>
      <div className="chip">CANAL CERRADO · EXPEDIENTE {incidente.codigo}</div>
      <h1 className="page-title">{incidente.detalle}</h1>

      <div className="banner info">
        <Lock size={16} />
        Canal privado controlado por el Delegado/a de Protección. No es una votación pública: solo
        las personas invitadas de forma nominal reciben un enlace único e intransferible, y su
        declaración solo es visible para el Delegado/a y la autoridad competente.
      </div>

      <div className="section-label">Testigos invitados</div>
      {incidente.testigos.map((w) => (
        <div className="card" key={w.id}>
          <div className="card-title">
            {w.status === 'completado'
              ? <CheckCircle2 size={18} color="var(--success)" />
              : <Clock size={18} color="var(--warning)" />}
            {w.name}
          </div>
          <div className="card-sub">{w.role} · {w.status === 'completado' ? 'Declaración recibida' : 'Pendiente de respuesta'}</div>
          {w.status === 'completado' ? (
            <p style={{ fontSize: 13, marginTop: 8, background: '#f4f6f9', padding: 10, borderRadius: 8 }}>
              "{w.statement}"
            </p>
          ) : (
            <button className="btn secondary" style={{ marginTop: 10 }} onClick={() => navigate(`/testigos/declarar/${w.id}`)}>
              <Link2 size={14} /> Simular apertura del enlace privado
            </button>
          )}
        </div>
      ))}

      {!adding ? (
        <button className="btn secondary" onClick={() => setAdding(true)}>
          <UserPlus size={16} /> Invitar nuevo testigo
        </button>
      ) : (
        <div className="card">
          <label className="field-label">Nombre del testigo</label>
          <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Nombre y apellidos" />
          <label className="field-label">Relación con el incidente</label>
          <div className="option-list">
            {ROLES_TESTIGO.map((r) => (
              <button key={r} className={role === r ? 'selected' : ''} onClick={() => setRole(r)}>{r}</button>
            ))}
          </div>
          <button className="btn" disabled={!name} onClick={handleAdd}>
            <ShieldCheck size={16} /> Generar enlace privado e invitar
          </button>
        </div>
      )}
    </Page>
  );
}
