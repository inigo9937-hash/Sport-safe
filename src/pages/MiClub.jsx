import { useCallback, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ShieldCheck,
  Award,
  Users,
  ClipboardCheck,
  AlertCircle,
  Gavel,
  Contact2,
  QrCode,
  CheckCircle2,
  Settings,
  RefreshCw,
} from 'lucide-react';
import { Page } from '../components/Shell';
import { api } from '../api';

const CATEGORIA_LABEL = {
  racismo: 'Racismo',
  machismo: 'Machismo',
  drogas: 'Drogas',
  violencia: 'Robo/Violencia',
};

export default function MiClub() {
  const navigate = useNavigate();
  const [club, setClub] = useState(null);
  const [incidentes, setIncidentes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filtro, setFiltro] = useState('activos');
  const [editingId, setEditingId] = useState(null);
  const [notaTexto, setNotaTexto] = useState('');
  const [savingIncident, setSavingIncident] = useState(false);

  const [showConfig, setShowConfig] = useState(false);
  const [configForm, setConfigForm] = useState(null);
  const [savingConfig, setSavingConfig] = useState(false);
  const [configMsg, setConfigMsg] = useState('');

  const cargar = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const [clubData, incData] = await Promise.all([api.club(), api.listarIncidentes()]);
      setClub(clubData);
      setIncidentes(Array.isArray(incData) ? incData : []);
      setConfigForm({
        nombre: clubData.nombre || '',
        delegado: clubData.delegado || '',
        delegadoTelefono: clubData.delegadoTelefono || '',
        delegadoEmail: clubData.delegadoEmail || '',
        campoNombre: clubData.campoNombre || '',
        campoTelefono: clubData.campoTelefono || '',
        provincia: clubData.provincia || 'Madrid',
        tecnicosFormados: clubData.tecnicosFormados ?? 0,
        equiposAdheridos: clubData.equiposAdheridos ?? 0,
      });
    } catch (err) {
      setError(err?.message || 'No se pudo cargar el panel del club.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    cargar();
  }, [cargar]);

  const toggleEstado = async (inc, nuevoEstado) => {
    setSavingIncident(true);
    try {
      await api.actualizarIncidente(inc.codigo, {
        estado: nuevoEstado,
        notasResolucion: editingId === inc.codigo ? notaTexto : inc.notasResolucion || '',
      });
      setEditingId(null);
      setNotaTexto('');
      await cargar();
    } catch (err) {
      setError(err?.message || 'No se pudo actualizar el expediente.');
    } finally {
      setSavingIncident(false);
    }
  };

  const guardarConfig = async (e) => {
    e.preventDefault();
    if (!configForm) return;
    setSavingConfig(true);
    setConfigMsg('');
    try {
      await api.actualizarClub({
        ...configForm,
        tecnicosFormados: Number(configForm.tecnicosFormados) || 0,
        equiposAdheridos: Number(configForm.equiposAdheridos) || 0,
      });
      setConfigMsg('Datos del club guardados correctamente.');
      await cargar();
    } catch (err) {
      setError(err?.message || 'No se pudo guardar la configuración.');
    } finally {
      setSavingConfig(false);
    }
  };

  if (loading) {
    return (
      <Page title="Mi Club/Centro">
        <p>Cargando panel del club…</p>
      </Page>
    );
  }

  if (!club) {
    return (
      <Page title="Mi Club/Centro">
        <div className="banner danger" role="alert">
          {error || 'No se pudo conectar con el servidor.'}
        </div>
        <button type="button" className="btn" onClick={cargar}>
          <RefreshCw size={16} aria-hidden="true" /> Reintentar
        </button>
      </Page>
    );
  }

  const incidentesFiltrados = incidentes.filter((i) => {
    if (filtro === 'activos') return i.estado === 'activo';
    if (filtro === 'cerrados') return i.estado === 'cerrado';
    return true;
  });

  const capsulasDone = Array.isArray(club.capsulasCompletadas) ? club.capsulasCompletadas.length : 0;
  const capsulasPendientes = Math.max(0, 4 - capsulasDone);

  return (
    <Page title="Mi Club/Centro">
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12, marginBottom: 8 }}>
        <div>
          <div className="kicker">Panel LOPIVI · {club.provincia || 'España'}</div>
          <h1 className="page-title">{club.nombre}</h1>
          <p className="page-desc" style={{ marginBottom: 10 }}>
            Gestión del Delegado/a de Protección del Menor · {club.pactosFirmados ?? 0} pactos familiares firmados.
          </p>
        </div>
        <button
          type="button"
          className="btn secondary"
          style={{ width: 'auto' }}
          onClick={() => {
            setShowConfig((v) => !v);
            setConfigMsg('');
          }}
        >
          <Settings size={16} aria-hidden="true" /> {showConfig ? 'Cerrar ajustes' : 'Configurar club'}
        </button>
      </div>

      <div className="banner info">
        <ShieldCheck size={18} aria-hidden="true" />
        <span>
          Delegado/a de Protección: <strong>{club.delegado}</strong> · {club.delegadoTelefono}
        </span>
      </div>

      {error && (
        <div className="banner danger" role="alert">
          {error}
        </div>
      )}

      {showConfig && configForm && (
        <form onSubmit={guardarConfig} className="card" style={{ border: '1.5px solid var(--primary)' }}>
          <div className="card-title" style={{ marginBottom: 12 }}>
            <Settings size={18} aria-hidden="true" /> Personalizar datos del club / centro
          </div>
          <div className="desktop-grid-2">
            <div>
              <label htmlFor="cfg-nombre" className="field-label">Nombre del club o centro</label>
              <input
                id="cfg-nombre"
                type="text"
                value={configForm.nombre}
                onChange={(e) => setConfigForm((f) => ({ ...f, nombre: e.target.value }))}
              />
            </div>
            <div>
              <label htmlFor="cfg-provincia" className="field-label">Provincia / Territorio</label>
              <input
                id="cfg-provincia"
                type="text"
                value={configForm.provincia}
                onChange={(e) => setConfigForm((f) => ({ ...f, provincia: e.target.value }))}
              />
            </div>
            <div>
              <label htmlFor="cfg-delegado" className="field-label">Delegado/a de Protección</label>
              <input
                id="cfg-delegado"
                type="text"
                value={configForm.delegado}
                onChange={(e) => setConfigForm((f) => ({ ...f, delegado: e.target.value }))}
              />
            </div>
            <div>
              <label htmlFor="cfg-tel" className="field-label">Teléfono de protección</label>
              <input
                id="cfg-tel"
                type="tel"
                value={configForm.delegadoTelefono}
                onChange={(e) => setConfigForm((f) => ({ ...f, delegadoTelefono: e.target.value }))}
              />
            </div>
            <div>
              <label htmlFor="cfg-email" className="field-label">Email de protección</label>
              <input
                id="cfg-email"
                type="email"
                value={configForm.delegadoEmail}
                onChange={(e) => setConfigForm((f) => ({ ...f, delegadoEmail: e.target.value }))}
              />
            </div>
            <div>
              <label htmlFor="cfg-campo" className="field-label">Delegado/a de campo</label>
              <input
                id="cfg-campo"
                type="text"
                value={configForm.campoNombre}
                onChange={(e) => setConfigForm((f) => ({ ...f, campoNombre: e.target.value }))}
              />
            </div>
          </div>
          {configMsg && <div className="banner success">{configMsg}</div>}
          <button type="submit" className="btn" disabled={savingConfig}>
            {savingConfig ? 'Guardando…' : 'Guardar configuración del club'}
          </button>
        </form>
      )}

      <div className="stat-grid">
        <div className="stat-box">
          <div className="num">{club.incidentesActivos}</div>
          <div className="label">Incidentes activos</div>
        </div>
        <div className="stat-box">
          <div className="num">{club.tecnicosFormados}</div>
          <div className="label">Técnicos formados</div>
        </div>
        <div className="stat-box">
          <div className="num">{club.maduezInclusiva !== null ? `${club.maduezInclusiva}%` : '—'}</div>
          <div className="label">Madurez inclusiva</div>
        </div>
        <div className="stat-box">
          <div className="num">{club.equiposAdheridos}</div>
          <div className="label">Equipos adheridos</div>
        </div>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 10, margin: '20px 0 12px' }}>
        <div className="section-label" style={{ margin: 0 }}>
          Expedientes e incidentes ({incidentes.length})
        </div>
        <div className="segmented" role="tablist" aria-label="Filtrar incidentes">
          {[
            { id: 'activos', label: `Activos (${incidentes.filter((i) => i.estado === 'activo').length})` },
            { id: 'cerrados', label: `Cerrados (${incidentes.filter((i) => i.estado === 'cerrado').length})` },
            { id: 'todos', label: 'Todos' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={filtro === tab.id}
              className={filtro === tab.id ? 'active' : ''}
              onClick={() => setFiltro(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {incidentesFiltrados.length === 0 ? (
        <div className="card">
          <div className="card-sub">No hay expedientes en esta vista.</div>
        </div>
      ) : (
        incidentesFiltrados.map((inc) => (
          <div
            key={inc.codigo}
            className="card"
            style={
              inc.estado === 'activo'
                ? { background: 'var(--danger-light)', border: '1.5px solid var(--danger)' }
                : undefined
            }
          >
            <div className="card-title" style={inc.estado === 'activo' ? { color: 'var(--danger)' } : undefined}>
              {inc.estado === 'activo' ? (
                <AlertCircle size={18} aria-hidden="true" />
              ) : (
                <CheckCircle2 size={18} color="var(--success)" aria-hidden="true" />
              )}
              <span className="tabular-nums">{inc.codigo}</span>
              <span>· {CATEGORIA_LABEL[inc.categoria] || inc.categoria}</span>
            </div>
            <div className="card-sub" style={{ marginBottom: 6 }}>
              {inc.instalacion} · {inc.tipo} ·{' '}
              {new Date(inc.created_at).toLocaleDateString('es-ES')}
            </div>
            {inc.detalle && (
              <p style={{ fontSize: 13.5, margin: '6px 0 10px', color: 'var(--text)' }}>
                {inc.detalle}
              </p>
            )}
            {inc.location && (
              <div style={{ fontSize: 12.5, color: 'var(--text-muted)', marginBottom: 8 }}>
                Geolocalización adjunta: {inc.location.lat.toFixed(4)}, {inc.location.lng.toFixed(4)}
              </div>
            )}
            {inc.notasResolucion && (
              <div style={{ fontSize: 13, background: 'rgba(255,255,255,0.75)', padding: '8px 10px', borderRadius: 8, marginBottom: 10 }}>
                <strong>Resolución:</strong> {inc.notasResolucion}
              </div>
            )}

            {editingId === inc.codigo ? (
              <div style={{ marginTop: 10 }}>
                <label htmlFor={`nota-${inc.codigo}`} className="field-label">
                  Nota de cierre o seguimiento (visible en el buscador por código)
                </label>
                <textarea
                  id={`nota-${inc.codigo}`}
                  rows={2}
                  value={notaTexto}
                  onChange={(e) => setNotaTexto(e.target.value)}
                  placeholder="Ej: Mediación realizada con familias y recordatorio del protocolo."
                />
                <div className="btn-row">
                  <button
                    type="button"
                    className="btn secondary"
                    onClick={() => {
                      setEditingId(null);
                      setNotaTexto('');
                    }}
                  >
                    Cancelar
                  </button>
                  <button
                    type="button"
                    className="btn"
                    disabled={savingIncident}
                    onClick={() => toggleEstado(inc, 'cerrado')}
                  >
                    {savingIncident ? 'Guardando…' : 'Confirmar cierre'}
                  </button>
                </div>
              </div>
            ) : (
              <div className="btn-row" style={{ marginTop: 8 }}>
                <button
                  type="button"
                  className="btn secondary"
                  onClick={() => navigate(`/testigos?id=${encodeURIComponent(inc.codigo)}`)}
                >
                  Gestionar testigos
                </button>
                {inc.estado === 'activo' ? (
                  <button
                    type="button"
                    className="btn"
                    onClick={() => {
                      setEditingId(inc.codigo);
                      setNotaTexto(inc.notasResolucion || '');
                    }}
                  >
                    Cerrar expediente
                  </button>
                ) : (
                  <button
                    type="button"
                    className="btn secondary"
                    disabled={savingIncident}
                    onClick={() => toggleEstado(inc, 'activo')}
                  >
                    Reabrir
                  </button>
                )}
              </div>
            )}
          </div>
        ))
      )}

      <div className="section-label">Herramientas de gestión y cumplimiento</div>
      <div className="desktop-grid-2">
        <button type="button" className="card" onClick={() => navigate('/evalua-club')}>
          <div className="card-title">
            <ClipboardCheck size={18} aria-hidden="true" /> Autodiagnóstico del club
          </div>
          <div className="card-sub">
            {club.maduezInclusiva !== null
              ? `Última evaluación: ${club.maduezInclusiva}% de madurez inclusiva`
              : 'Aún no se ha completado ninguna evaluación'}
          </div>
        </button>

        <button type="button" className="card" onClick={() => navigate('/compartir?destino=reportar')}>
          <div className="card-title">
            <QrCode size={18} aria-hidden="true" /> Cartelería QR y compartir app
          </div>
          <div className="card-sub">Generar e imprimir el código QR para vestuarios, gradas y familias</div>
        </button>

        <button type="button" className="card" onClick={() => navigate('/legal')}>
          <div className="card-title">
            <Gavel size={18} aria-hidden="true" /> Marco legal y protocolo oficial
          </div>
          <div className="card-sub">LOPIVI, Ley Vinícius, Ley 19/2007 y cláusula RGPD</div>
        </button>

        <button type="button" className="card" onClick={() => navigate('/contactos')}>
          <div className="card-title">
            <Contact2 size={18} aria-hidden="true" /> Roles y contactos
          </div>
          <div className="card-sub">Delegado de campo, federación, seguridad — quién hace qué</div>
        </button>

        <button type="button" className="card" onClick={() => navigate('/capsula')}>
          <div className="card-title">
            <Users size={18} aria-hidden="true" /> Formación de equipos
          </div>
          <div className="card-sub">
            {capsulasPendientes === 0
              ? 'Todas las cápsulas de esta temporada completadas'
              : `${capsulasPendientes} cápsulas pendientes esta temporada (${capsulasDone}/4 realizadas)`}
          </div>
        </button>

        <button
          type="button"
          className="card"
          style={{ background: 'var(--accent-light)', borderColor: '#f3cbbd' }}
          onClick={() => navigate('/certificado')}
        >
          <div className="card-title" style={{ color: 'var(--accent)' }}>
            <Award size={18} aria-hidden="true" /> Sello «Espacio Libre de Racismo»
          </div>
          <div className="card-sub">Ver certificado de diligencia debida emitido por la app</div>
        </button>
      </div>
    </Page>
  );
}
