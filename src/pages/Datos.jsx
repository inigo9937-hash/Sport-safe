import { useCallback, useEffect, useState } from 'react';
import { MapPin, TrendingUp, Users, ShieldCheck, Building2, RefreshCw } from 'lucide-react';
import { Page } from '../components/Shell';
import { api } from '../api';

const CATEGORIA_LABEL = {
  racismo: 'Racismo o discriminación',
  machismo: 'Machismo o violencia de género',
  drogas: 'Consumo de drogas',
  violencia: 'Robo o violencia general',
};

export default function Datos() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const cargar = useCallback(() => {
    setLoading(true);
    setError('');
    api.observatorio()
      .then(setData)
      .catch((err) => {
        setData(null);
        setError(err?.message || 'No se pudieron cargar los datos del observatorio.');
      })
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    cargar();
  }, [cargar]);

  if (loading) {
    return (
      <Page title="Observatorio">
        <p>Cargando datos del observatorio…</p>
      </Page>
    );
  }

  if (!data) {
    return (
      <Page title="Observatorio">
        <div className="banner danger" role="alert">{error}</div>
        <button type="button" className="btn" onClick={cargar}>
          <RefreshCw size={16} aria-hidden="true" /> Reintentar
        </button>
      </Page>
    );
  }

  const maxZona = Math.max(...data.porZona.map((z) => z.total), 1);
  const maxCategoria = Math.max(...data.porCategoria.map((c) => c.total), 1);

  return (
    <Page title="Observatorio">
      <div className="kicker">Datos agregados y anónimos</div>
      <h1 className="page-title">Observatorio comunitario</h1>
      <p className="page-desc">
        Tendencias de convivencia deportiva por zona y tipo de alerta, sin señalar clubes ni
        personas concretas.
      </p>

      <div className="stat-grid">
        <div className="stat-box">
          <div className="num">{data.totalClubes}</div>
          <div className="label">
            <Building2 size={12} style={{ verticalAlign: 'middle', marginRight: 4 }} aria-hidden="true" />
            Clubes/centros adheridos
          </div>
        </div>
        <div className="stat-box">
          <div className="num">{data.tecnicosFormados}</div>
          <div className="label">
            <Users size={12} style={{ verticalAlign: 'middle', marginRight: 4 }} aria-hidden="true" />
            Técnicos formados
          </div>
        </div>
        <div className="stat-box">
          <div className="num">{data.protocolosActivados}</div>
          <div className="label">
            <ShieldCheck size={12} style={{ verticalAlign: 'middle', marginRight: 4 }} aria-hidden="true" />
            Protocolos activados
          </div>
        </div>
        <div className="stat-box">
          <div className="num">{data.pctGradaAdulta}%</div>
          <div className="label">
            <TrendingUp size={12} style={{ verticalAlign: 'middle', marginRight: 4 }} aria-hidden="true" />
            Antes o durante el partido
          </div>
        </div>
      </div>

      <div className="banner info">
        El {data.pctGradaAdulta}% de los incidentes ocurren antes o durante el partido; el resto en el
        entorno posterior (vestuario, desplazamiento o redes sociales).
      </div>

      <div className="desktop-grid-2">
        <div className="card" style={{ marginBottom: 0 }}>
          <div className="card-title" style={{ marginBottom: 14 }}>
            <MapPin size={17} aria-hidden="true" /> Clima deportivo por zona
          </div>
          {data.porZona.map((z) => (
            <div className="bar-row" key={z.zona}>
              <div className="bar-label">
                <span>{z.zona}</span>
                <span>{z.total} reportes</span>
              </div>
              <div className="bar-track">
                <div className="bar-fill" style={{ width: `${(z.total / maxZona) * 100}%` }} />
              </div>
            </div>
          ))}
        </div>

        <div className="card" style={{ marginBottom: 0 }}>
          <div className="card-title" style={{ marginBottom: 14 }}>
            Distribución por tipo de alerta
          </div>
          {data.porCategoria.map((c) => (
            <div className="bar-row" key={c.categoria}>
              <div className="bar-label">
                <span>{CATEGORIA_LABEL[c.categoria] || c.categoria}</span>
                <span>{c.total}</span>
              </div>
              <div className="bar-track">
                <div className="bar-fill" style={{ width: `${(c.total / maxCategoria) * 100}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="banner success" style={{ marginTop: 14 }}>
        Las tendencias se muestran de forma agregada por zona, nunca identificando clubes o
        centros concretos en la vista pública.
      </div>
    </Page>
  );
}
