import { useNavigate } from 'react-router-dom';
import { Gavel, ShieldCheck, FileLock2, Users2, ChevronRight, ScrollText, AlertTriangle } from 'lucide-react';
import { Page } from '../components/Shell';

const NORMATIVA = [
  { ley: 'Ley 39/2022, de 30 de noviembre, del Deporte', desc: 'Marco estatal vigente: disciplina deportiva, protección de personas menores y deber de prevención de la violencia en el deporte.' },
  { ley: 'Ley 19/2007 (reformada 2023, "Ley Vinícius")', desc: 'Contra la violencia, el racismo, la xenofobia y la intolerancia en el deporte. Endurece sanciones y amplía su aplicación al deporte base.' },
  { ley: 'Real Decreto 203/2010', desc: 'Reglamento de prevención de la violencia, el racismo, la xenofobia y la intolerancia en el deporte.' },
  { ley: 'Ley Orgánica 8/2021 (LOPIVI)', desc: 'Protección integral a la infancia y la adolescencia frente a la violencia. Obliga a entidades con menores a tener Delegado/a de Protección y canal seguro.' },
  { ley: 'Ley Orgánica 1/1996, de Protección Jurídica del Menor', desc: 'Principio del interés superior del menor en toda actuación y decisión que le afecte.' },
  { ley: 'Ley 15/2022, integral para la igualdad de trato y no discriminación', desc: 'Define infracciones y régimen sancionador por discriminación por origen racial o étnico.' },
  { ley: 'Código Penal — art. 510 y art. 22.4ª', desc: 'Delitos de odio y agravante de discriminación aplicable a hechos de especial gravedad.' },
  { ley: 'Reglamento (UE) 2016/679 (RGPD) y LO 3/2018 (LOPDGDD)', desc: 'Tratamiento de datos personales, con garantías reforzadas para menores de 14 años.' },
  { ley: 'Convención de Naciones Unidas sobre los Derechos del Niño (art. 3 y 19)', desc: 'Interés superior del menor y protección frente a toda forma de violencia.' },
  { ley: 'Ley Orgánica 4/2015, de Protección de la Seguridad Ciudadana — art. 36.16', desc: 'Infracción grave por consumo o tenencia de drogas en espacios e instalaciones públicas, incluidas las deportivas.' },
  { ley: 'Ley Orgánica 1/2004, de Medidas de Protección Integral contra la Violencia de Género', desc: 'Protección, asistencia y derechos de las víctimas de violencia machista, aplicable también en el ámbito deportivo.' },
  { ley: 'Ley Orgánica 10/2022, de garantía integral de la libertad sexual ("solo sí es sí")', desc: 'Define el consentimiento y amplía la protección frente a cualquier forma de violencia sexual, incluido el acoso en el deporte.' },
  { ley: 'Código Penal — Título III (lesiones) y Título XIII (hurto, robo, daños)', desc: 'Base para denunciar agresiones físicas, robos o vandalismo en instalaciones deportivas, aunque no tengan motivación discriminatoria.' },
];

export default function Legal() {
  const navigate = useNavigate();

  return (
    <Page title="Marco legal" back>
      <div className="chip">PROTOCOLO OFICIAL</div>
      <h1 className="page-title">Protocolo de Actuación Integrado</h1>
      <p className="page-desc">
        Texto normativo que el club o centro educativo aprueba y vincula al uso de la aplicación.
      </p>

      <div className="banner" style={{ background: 'var(--warning-light)', color: '#7a5a06' }}>
        <AlertTriangle size={16} />
        Contenido orientativo generado como propuesta de producto. Antes de aprobarlo o vincularlo
        formalmente a la actividad de un club/centro, debe ser revisado y validado por una asesoría
        jurídica especializada en protección de menores y derecho deportivo.
      </div>

      <div className="card">
        <div className="card-title"><Gavel size={18} /> Artículo 1. Objeto y ámbito</div>
        <div className="card-sub">
          Regula la prevención, detección, interrupción y gestión de incidentes racistas, xenófobos,
          machistas, de consumo de sustancias, robo o violencia en entrenamientos, competiciones y
          desplazamientos organizados por la Entidad, incluyendo deportistas, personal técnico,
          arbitral y público asistente.
        </div>
      </div>

      <div className="card">
        <div className="card-title"><ShieldCheck size={18} /> Artículo 2. Canal digital habilitado</div>
        <div className="card-sub">
          La Entidad designa esta aplicación como su <strong>Canal Seguro y Confidencial de
          Comunicación</strong>, conforme al art. 48 de la LOPIVI (Ley Orgánica 8/2021), con acceso
          directo para menores, familias, personal técnico y espectadores.
        </div>
      </div>

      <a className="card" onClick={() => navigate('/modo-encuentro')}>
        <div className="card-title">
          <Users2 size={18} /> Artículo 3. Protocolo de interrupción en vivo
          <ChevronRight size={16} style={{ marginLeft: 'auto' }} />
        </div>
        <div className="card-sub">
          Estándar Ley Vinícius / Ley 19/2007, en 4 fases asistidas por la app. Ver Modo Encuentro.
        </div>
      </a>

      <a className="card" onClick={() => navigate('/legal/datos')}>
        <div className="card-title">
          <FileLock2 size={18} /> Cláusula de protección de datos
          <ChevronRight size={16} style={{ marginLeft: 'auto' }} />
        </div>
        <div className="card-sub">RGPD y LOPDGDD — tratamiento de alertas y garantías para menores.</div>
      </a>

      <a className="card" onClick={() => navigate('/legal/pacto')}>
        <div className="card-title">
          <Users2 size={18} /> Pacto de convivencia de grada
          <ChevronRight size={16} style={{ marginLeft: 'auto' }} />
        </div>
        <div className="card-sub">Cláusula de adhesión de familias y deportistas al inicio de temporada.</div>
      </a>

      <button className="btn secondary" onClick={() => navigate('/certificado')} style={{ marginBottom: 20 }}>
        Ver certificado de diligencia debida
      </button>

      <div className="section-label"><ScrollText size={14} style={{ verticalAlign: 'middle' }} /> Normativa aplicable completa</div>
      {NORMATIVA.map((n) => (
        <div className="card" key={n.ley}>
          <div className="card-title" style={{ fontSize: 14 }}>{n.ley}</div>
          <div className="card-sub">{n.desc}</div>
        </div>
      ))}
      <p style={{ fontSize: 12, color: 'var(--text-muted)' }}>
        La entidad puede añadir normativa autonómica propia (ej. leyes de convivencia escolar o
        decretos de deporte de su comunidad autónoma) desde el panel de administración del club/centro.
      </p>
    </Page>
  );
}
