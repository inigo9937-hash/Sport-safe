import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Check, X, MapPin, Phone } from 'lucide-react';
import { Page } from '../components/Shell';
import { Mascot } from '../components/Mascot';

const PROVINCIAS = ['Madrid', 'Barcelona', 'Valencia', 'Sevilla', 'Bilbao'];

const DIRECTORIO = {
  Madrid: [
    { name: 'Red Acoge Madrid', meta: 'Atención a víctimas de discriminación', phone: '91 547 00 00' },
    { name: 'Oficina Municipal de Convivencia', meta: 'Ayuntamiento de Madrid', phone: '010' },
    { name: 'Teléfono de atención a la infancia', meta: 'Servicio 021', phone: '021' },
  ],
  Barcelona: [
    { name: 'Red Acoge Barcelona', meta: 'Atención a víctimas de discriminación', phone: '93 268 00 00' },
    { name: 'Oficina per la No Discriminació', meta: 'Ajuntament de Barcelona', phone: '010' },
    { name: 'Teléfono de atención a la infancia', meta: 'Servicio 021', phone: '021' },
  ],
  Valencia: [
    { name: 'Red Acoge Valencia', meta: 'Atención a víctimas de discriminación', phone: '96 391 00 00' },
    { name: 'Oficina Municipal de Convivencia', meta: 'Ayuntamiento de Valencia', phone: '010' },
    { name: 'Teléfono de atención a la infancia', meta: 'Servicio 021', phone: '021' },
  ],
  Sevilla: [
    { name: 'Red Acoge Sevilla', meta: 'Atención a víctimas de discriminación', phone: '95 490 00 00' },
    { name: 'Oficina Municipal de Convivencia', meta: 'Ayuntamiento de Sevilla', phone: '010' },
    { name: 'Teléfono de atención a la infancia', meta: 'Servicio 021', phone: '021' },
  ],
  Bilbao: [
    { name: 'Red Acoge Bizkaia', meta: 'Atención a víctimas de discriminación', phone: '94 415 00 00' },
    { name: 'Oficina de Convivencia', meta: 'Ayuntamiento de Bilbao', phone: '010' },
    { name: 'Teléfono de atención a la infancia', meta: 'Servicio 021', phone: '021' },
  ],
};

export default function Apoyo() {
  const navigate = useNavigate();
  const [provincia, setProvincia] = useState('Madrid');

  return (
    <Page title="Apoyo a víctimas" back>
      <Mascot pose="consolando" text="Estoy aquí contigo. Vamos paso a paso." />
      <h1 className="page-title">Primeros auxilios emocionales</h1>
      <p className="page-desc">Qué decir y qué evitar en el vestuario o de vuelta a casa tras el incidente.</p>

      <div className="card" style={{ marginBottom: 10 }}>
        <div className="card-title"><Check size={18} color="var(--success)" /> Qué hacer</div>
        <ul style={{ margin: '6px 0 0', paddingLeft: 18, fontSize: 13, color: 'var(--text-muted)' }}>
          <li>Escucha sin interrumpir ni minimizar lo ocurrido.</li>
          <li>Valida la emoción: "Tiene sentido que te sientas así".</li>
          <li>Reafírmale que no ha hecho nada malo.</li>
          <li>Pregunta qué necesita ahora mismo.</li>
        </ul>
      </div>

      <div className="card" style={{ background: 'var(--danger-light)', border: '1.5px solid var(--danger)' }}>
        <div className="card-title" style={{ color: 'var(--danger)' }}><X size={18} /> Qué evitar</div>
        <ul style={{ margin: '6px 0 0', paddingLeft: 18, fontSize: 13, color: '#8a3a3a' }}>
          <li>"No pasa nada, olvídalo y sigue jugando".</li>
          <li>Restar importancia o comparar con otras experiencias.</li>
          <li>Obligar a hablar del tema si no quiere.</li>
          <li>Reaccionar con rabia delante del menor.</li>
        </ul>
      </div>

      <div className="section-label">Líneas nacionales de emergencia y ayuda</div>
      <div className="directory-item">
        <div>
          <div className="name">Emergencias</div>
          <div className="meta">Riesgo vital o asistencia inmediata</div>
        </div>
        <a href="tel:112"><Phone size={14} style={{ verticalAlign: 'middle', marginRight: 4 }} />112</a>
      </div>
      <div className="directory-item">
        <div>
          <div className="name">Atención a víctimas de violencia de género</div>
          <div className="meta">Gratuito, 24h, no deja rastro en la factura</div>
        </div>
        <a href="tel:016"><Phone size={14} style={{ verticalAlign: 'middle', marginRight: 4 }} />016</a>
      </div>
      <div className="directory-item">
        <div>
          <div className="name">Teléfono de atención a la infancia</div>
          <div className="meta">Servicio 021</div>
        </div>
        <a href="tel:021"><Phone size={14} style={{ verticalAlign: 'middle', marginRight: 4 }} />021</a>
      </div>

      <div className="section-label">Directorio de apoyo por territorio</div>
      <label className="field-label"><MapPin size={14} style={{ verticalAlign: 'middle' }} /> Provincia</label>
      <select
        value={provincia}
        onChange={(e) => setProvincia(e.target.value)}
        style={{ width: '100%', padding: 12, borderRadius: 10, border: '1.5px solid var(--border)', marginBottom: 16, fontSize: 14, background: 'white' }}
      >
        {PROVINCIAS.map((p) => <option key={p} value={p}>{p}</option>)}
      </select>

      {DIRECTORIO[provincia].map((item) => (
        <div className="directory-item" key={item.name}>
          <div>
            <div className="name">{item.name}</div>
            <div className="meta">{item.meta}</div>
          </div>
          <a href={`tel:${item.phone}`}><Phone size={14} style={{ verticalAlign: 'middle', marginRight: 4 }} />{item.phone}</a>
        </div>
      ))}

      <button className="btn secondary" style={{ marginTop: 6 }} onClick={() => navigate('/legal')}>
        Asesoría jurídica gratuita
      </button>
    </Page>
  );
}
