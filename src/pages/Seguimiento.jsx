import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { CheckCircle2, Clock, Search, ShieldCheck } from 'lucide-react';
import { Page } from '../components/Shell';
import { api } from '../api';

const CATEGORIA_LABEL = {
  racismo: 'Racismo o discriminación',
  machismo: 'Machismo o violencia de género',
  drogas: 'Consumo o posesión de sustancias',
  violencia: 'Robo, vandalismo o violencia general',
};

export default function Seguimiento() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [codigo, setCodigo] = useState(() => searchParams.get('codigo') || '');
  const [resultado, setResultado] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const buscar = async (e) => {
    e?.preventDefault();
    const clean = codigo.trim().toUpperCase();
    if (!clean) return;
    setLoading(true);
    setError('');
    setResultado(null);
    try {
      const res = await api.consultarSeguimiento(clean);
      setResultado(res);
    } catch (err) {
      setError(err?.message || 'No se encontró ningún expediente con ese código.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Page title="Seguimiento de reporte" back narrow>
      <div className="kicker">Trazabilidad confidencial</div>
      <h1 className="page-title">Consultar estado de un reporte</h1>
      <p className="page-desc">
        Introduce el código de seguimiento generado al enviar tu alerta (por ejemplo,{' '}
        <span className="tabular-nums">INC-20261204-07</span>). Por privacidad, solo se muestra el
        estado y la resolución del expediente.
      </p>

      <form onSubmit={buscar} className="card">
        <label htmlFor="codigo-seguimiento" className="field-label">
          Código de seguimiento
        </label>
        <input
          id="codigo-seguimiento"
          type="text"
          placeholder="Ej: INC-20261204-07"
          value={codigo}
          onChange={(e) => setCodigo(e.target.value.toUpperCase())}
        />
        <button type="submit" className="btn" disabled={!codigo.trim() || loading}>
          <Search size={16} aria-hidden="true" />
          {loading ? 'Consultando…' : 'Consultar estado'}
        </button>
      </form>

      {error && (
        <div className="banner privacy" role="alert">
          {error}
        </div>
      )}

      {resultado && (
        <div className="card" style={{ border: '1.5px solid var(--primary)' }}>
          <div className="card-title tabular-nums">
            {resultado.estado === 'cerrado' ? (
              <CheckCircle2 size={18} color="var(--success)" aria-hidden="true" />
            ) : (
              <Clock size={18} color="var(--warning)" aria-hidden="true" />
            )}
            <span>Expediente {resultado.codigo}</span>
          </div>
          <div className="card-sub" style={{ marginBottom: 12 }}>
            {CATEGORIA_LABEL[resultado.categoria] || resultado.categoria} ·{' '}
            {resultado.estado === 'cerrado' ? 'Cerrado / Resuelto' : 'Activo / En revisión'}
          </div>

          <div className="banner info" style={{ marginBottom: resultado.notasResolucion ? 12 : 0 }}>
            <ShieldCheck size={16} aria-hidden="true" />
            <span>
              Registrado el{' '}
              {new Date(resultado.created_at).toLocaleDateString('es-ES', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
              {resultado.testigosCount > 0 ? ` · ${resultado.testigosCount} testigo(s) vinculados` : ''}
            </span>
          </div>

          {resultado.notasResolucion && (
            <div className="banner success" style={{ marginBottom: 0 }}>
              <span>
                <strong>Resolución del Delegado/a:</strong> {resultado.notasResolucion}
              </span>
            </div>
          )}
        </div>
      )}

      <button type="button" className="btn secondary" onClick={() => navigate('/reportar')}>
        Crear un nuevo reporte
      </button>
    </Page>
  );
}
