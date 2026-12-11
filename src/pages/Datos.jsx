import { useEffect, useState } from 'react';
import { MapPin, TrendingUp, Users, ShieldCheck, Building2 } from 'lucide-react';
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

  useEffect(() => {
    api.observatorio().then(setData).catch(() => setData(null));
  }, []);

  if (!data) {
    return (
      <Page title="Observatorio">
        <p>Cargando datos…</p>
      </Page>
    );
  }

  const maxZona = Math.max(...data.porZona.map((z) => z.total), 1);
  const maxCategoria = Math.max(...data.porCategoria.map((c) => c.total), 1);

  return (
    <Page title="Observatorio">
      <h1 className="page-title">Observatorio comunitario</h1>
      <p className="page-desc">Datos agregados y anónimos. Sin señalar clubes concretos: solo tendencias.</p>

      <div className="stat-grid">
        <div className="stat-box">
          <div className="num">{data.totalClubes}</div>
          <div className="label"><Building2 size={12} style={{ verticalAlign: 'middle' }} /> Clubes/centros adheridos</div>
        </div>
        <div className="stat-box">
          <div className="num">{data.tecnicosFormados}</div>
          <div className="label"><Users size={12} style={{ verticalAlign: 'middle' }} /> Técnicos formados</div>
        </div>
        <div className="stat-box">
          <div className="num">{data.protocolosActivados}</div>
          <div className="label"><ShieldCheck size={12} style={{ verticalAlign: 'middle' }} /> Protocolos activados</div>
        </div>
        <div className="stat-box">
          <div className="num">{data.pctGradaAdulta}%</div>
          <div className="label"><TrendingUp size={12} style={{ verticalAlign: 'middle' }} /> Incidentes antes/durante el partido</div>
        </div>
      </div>

      <div className="banner info">
        {data.pctGradaAdulta}% de los incidentes ocurren antes o durante el partido, el resto en el
        entorno posterior (vestuario, redes sociales).
      </div>

      <div className="section-label"><MapPin size={14} style={{ verticalAlign: 'middle' }} /> Clima deportivo por zona</div>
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

      <div className="section-label">Distribución por tipo de alerta</div>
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

      <div className="banner success" style={{ marginTop: 10 }}>
        Las tendencias se muestran de forma agregada por zona, nunca identificando clubes o
        centros concretos en la vista pública.
      </div>
    </Page>
  );
}
