import { useCallback, useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import {
  ShieldCheck,
  UserPlus,
  Link2,
  CheckCircle2,
  Clock,
  Lock,
  Copy,
  Check,
  RefreshCw,
} from 'lucide-react';
import { Page } from '../components/Shell';
import { api } from '../api';

const ROLES_TESTIGO = [
  'Jugador/a propio equipo',
  'Jugador/a equipo rival',
  'Familia',
  'Técnico/a',
  'Árbitro/a',
  'Personal de instalación',
];

export default function Testigos() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const requestedId = searchParams.get('id');

  const [incidente, setIncidente] = useState(null);
  const [adding, setAdding] = useState(false);
  const [name, setName] = useState('');
  const [role, setRole] = useState(ROLES_TESTIGO[0]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [copiedId, setCopiedId] = useState('');

  const cargar = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      let targetId = requestedId;
      if (!targetId) {
        const lista = await api.listarIncidentes();
        const activo = lista.find((i) => i.estado === 'activo') || lista[0];
        targetId = activo?.codigo || 'INC-20261204-07';
      }
      const data = await api.obtenerIncidente(targetId);
      setIncidente(data);
    } catch (err) {
      setIncidente(null);
      setError(err?.message || 'No se pudo cargar el expediente.');
    } finally {
      setLoading(false);
    }
  }, [requestedId]);

  useEffect(() => {
    cargar();
  }, [cargar]);

  const handleAdd = async () => {
    if (!name.trim() || !incidente) return;
    setSubmitting(true);
    setError('');
    try {
      await api.invitarTestigo(incidente.codigo, { name: name.trim(), role });
      setName('');
      setRole(ROLES_TESTIGO[0]);
      setAdding(false);
      await cargar();
    } catch (err) {
      setError(err?.message || 'No se pudo invitar al testigo.');
    } finally {
      setSubmitting(false);
    }
  };

  const copyWitnessLink = async (witnessId) => {
    const link = `${window.location.origin}/#/testigos/declarar/${witnessId}`;
    try {
      await navigator.clipboard.writeText(link);
      setCopiedId(witnessId);
      setTimeout(() => setCopiedId(''), 2000);
    } catch {
      // ignore clipboard errors
    }
  };

  if (loading) {
    return (
      <Page title="Declaración de testigos" back narrow>
        <p>Cargando expediente…</p>
      </Page>
    );
  }

  if (!incidente) {
    return (
      <Page title="Declaración de testigos" back narrow>
        <div className="banner danger" role="alert">
          {error || 'No se encontró el expediente.'}
        </div>
        <button type="button" className="btn" onClick={cargar}>
          <RefreshCw size={16} aria-hidden="true" /> Reintentar
        </button>
      </Page>
    );
  }

  return (
    <Page title="Declaración de testigos" back narrow>
      <div className="kicker tabular-nums">Canal cerrado · Expediente {incidente.codigo}</div>
      <h1 className="page-title">{incidente.detalle || `${incidente.tipo} — ${incidente.instalacion}`}</h1>

      <div className="banner info">
        <Lock size={16} aria-hidden="true" />
        <span>
          Canal privado controlado por el Delegado/a de Protección. Solo las personas invitadas de
          forma nominal reciben un enlace único e intransferible, y su declaración solo es visible
          para el Delegado/a y la autoridad competente.
        </span>
      </div>

      {error && <div className="banner danger" role="alert">{error}</div>}

      <div className="section-label">Testigos invitados ({incidente.testigos.length})</div>
      {incidente.testigos.length === 0 ? (
        <div className="card">
          <div className="card-sub">Aún no se ha invitado a ningún testigo para este expediente.</div>
        </div>
      ) : (
        incidente.testigos.map((w) => (
          <div className="card" key={w.id}>
            <div className="card-title">
              {w.status === 'completado' ? (
                <CheckCircle2 size={18} color="var(--success)" aria-hidden="true" />
              ) : (
                <Clock size={18} color="var(--warning)" aria-hidden="true" />
              )}
              <span>{w.name}</span>
            </div>
            <div className="card-sub">
              {w.role} · {w.status === 'completado' ? 'Declaración recibida' : 'Pendiente de respuesta'}
            </div>
            {w.status === 'completado' ? (
              <p style={{ fontSize: 13.5, marginTop: 10, background: 'var(--bg)', padding: 12, borderRadius: 10, marginBottom: 0 }}>
                “{w.statement}”
              </p>
            ) : (
              <div className="btn-row" style={{ marginTop: 12 }}>
                <button
                  type="button"
                  className="btn secondary"
                  onClick={() => copyWitnessLink(w.id)}
                >
                  {copiedId === w.id ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
                  {copiedId === w.id ? 'Enlace copiado' : 'Copiar enlace'}
                </button>
                <button
                  type="button"
                  className="btn"
                  onClick={() => navigate(`/testigos/declarar/${w.id}`)}
                >
                  <Link2 size={14} aria-hidden="true" /> Abrir formulario
                </button>
              </div>
            )}
          </div>
        ))
      )}

      {!adding ? (
        <button type="button" className="btn secondary" onClick={() => setAdding(true)}>
          <UserPlus size={16} aria-hidden="true" /> Invitar nuevo testigo
        </button>
      ) : (
        <div className="card">
          <label htmlFor="witness-name" className="field-label">Nombre del testigo</label>
          <input
            id="witness-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Nombre y apellidos"
          />
          <label className="field-label">Relación con el incidente</label>
          <div className="option-list">
            {ROLES_TESTIGO.map((r) => (
              <button
                type="button"
                key={r}
                className={role === r ? 'selected' : ''}
                onClick={() => setRole(r)}
              >
                {r}
              </button>
            ))}
          </div>
          <div className="btn-row">
            <button type="button" className="btn secondary btn-back-step" onClick={() => setAdding(false)}>
              Cancelar
            </button>
            <button type="button" className="btn" disabled={!name.trim() || submitting} onClick={handleAdd}>
              <ShieldCheck size={16} aria-hidden="true" />
              {submitting ? 'Generando…' : 'Generar enlace e invitar'}
            </button>
          </div>
        </div>
      )}
    </Page>
  );
}
