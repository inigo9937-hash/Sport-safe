import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ShieldAlert, MegaphoneOff, ClipboardList, Phone, DoorClosed, EyeOff, PhoneCall, Siren,
  MessageSquareWarning, Users, Car, Camera, Smartphone, HeartHandshake, CalendarClock,
  Megaphone, Scale, Pill,
} from 'lucide-react';
import { Page } from '../components/Shell';
import { Mascot } from '../components/Mascot';

const CONTEXTS = [
  { id: 'federado', label: 'Deporte Federado Base', authority: 'acta arbitral / delegado de campo' },
  { id: 'escolar', label: 'Deporte Escolar / Recreo', authority: 'monitor / docente / coordinación de centro' },
];

const MOMENTOS = [
  { id: 'antes', label: 'Antes' },
  { id: 'durante', label: 'Durante' },
  { id: 'despues', label: 'Después' },
];

const CATEGORIAS = [
  { id: 'racismo', label: 'Racismo', icon: Megaphone },
  { id: 'machismo', label: 'Machismo', icon: Scale },
  { id: 'drogas', label: 'Drogas', icon: Pill },
  { id: 'violencia', label: 'Robo/Violencia', icon: Siren },
];

const DURANTE_PROTOCOLS = {
  racismo: [
    { color: '#c73535', icon: ShieldAlert, title: 'Fase 1 · Detención y protección inmediata (0–1 min)', items: ['Interrumpe el juego de inmediato.', 'Acércate primero a la víctima y valida su emoción: no minimices con "no pasa nada, sigue jugando".', 'Sepárala del foco del conflicto.'] },
    { color: '#c2880a', icon: MegaphoneOff, title: 'Fase 2 · Advertencia pública y desescalada (1–3 min)', items: ['Comunica a banquillos y grada el cese inmediato.', 'Advierte de la suspensión definitiva del evento.', 'Pide apoyo a la autoridad competente si continúa.'] },
    { color: '#7c3496', icon: DoorClosed, title: 'Fase 3 · Suspensión definitiva y desalojo', items: ['Si persiste o es de gravedad extrema, suspende el encuentro.', 'Activa el protocolo de seguridad del recinto.'] },
    { color: '#1f8a5e', icon: ClipboardList, title: 'Fase 4 · Registro y anexo al acta', items: ['Hechos literales, sin juicios de valor, con sello de tiempo y geolocalización.', 'Traslado al Comité de Competición o Fiscalía de Delitos de Odio.', 'Deriva al Delegado/a de Protección del Menor.'] },
  ],
  machismo: [
    { color: '#c73535', icon: EyeOff, title: 'Fase 1 · Proteger sin exponer (0–1 min)', items: ['Aparta a la víctima con discreción; evita que relate lo ocurrido delante de todo el grupo.', 'No la obligues a confrontar públicamente a quien la ha agredido.'] },
    { color: '#c2880a', icon: MegaphoneOff, title: 'Fase 2 · Advertencia y separación (1–3 min)', items: ['Advertencia privada (no necesariamente pública) a la persona agresora.', 'Separa físicamente a ambas partes.', 'Si hay agresión sexual o física, trátalo como emergencia: ver Fase 3.'] },
    { color: '#7c3496', icon: PhoneCall, title: 'Fase 3 · Emergencia si hay agresión física o sexual', items: ['Llama al 112 si hay riesgo inmediato.', 'Línea 016 para atención especializada a la víctima.', 'Aísla a la persona agresora del resto del grupo.'] },
    { color: '#1f8a5e', icon: ClipboardList, title: 'Fase 4 · Registro confidencial', items: ['Registro con máxima confidencialidad para proteger la identidad de la víctima.', 'Deriva al Delegado/a de Protección e Igualdad.', 'Base legal: LO 1/2004 y LO 10/2022.'] },
  ],
  drogas: [
    { color: '#c73535', icon: ShieldAlert, title: 'Fase 1 · No confrontar, alejar a menores (0–1 min)', items: ['No te enfrentes directamente a quien consume: prioriza tu seguridad y la de los menores.', 'Aleja discretamente a los menores de la zona.'] },
    { color: '#c2880a', icon: PhoneCall, title: 'Fase 2 · Avisar a seguridad (1–3 min)', items: ['Avisa al personal de seguridad de la instalación o al Delegado/a.', 'Si hay riesgo vital o médico, llama al 112 de inmediato.'] },
    { color: '#7c3496', icon: EyeOff, title: 'Fase 3 · No manipular evidencia', items: ['No toques ni muevas sustancias u objetos encontrados.', 'Señaliza la zona si es posible, sin poner a nadie en riesgo.'] },
    { color: '#1f8a5e', icon: ClipboardList, title: 'Fase 4 · Registro y derivación', items: ['Registro objetivo del incidente en la app.', 'Si hay posesión o venta, se notifica a las Fuerzas y Cuerpos de Seguridad.', 'Base legal: LO 4/2015, art. 36.16.'] },
  ],
  violencia: [
    { color: '#c73535', icon: ShieldAlert, title: 'Fase 1 · Seguridad física de todos (0–1 min)', items: ['No intervengas físicamente si hay riesgo para ti.', 'Pide ayuda en voz alta y aleja a menores y espectadores de la zona.'] },
    { color: '#c2880a', icon: PhoneCall, title: 'Fase 2 · Pedir apoyo (1–3 min)', items: ['Avisa a personal de seguridad u organización del recinto.', 'Llama al 112 si la agresión está en curso o hay heridos.'] },
    { color: '#7c3496', icon: EyeOff, title: 'Fase 3 · Ante un robo, no persigas', items: ['No persigas ni confrontes al presunto autor de un robo.', 'Anota una descripción (ropa, altura, dirección de huida) sin ponerte en riesgo.'] },
    { color: '#1f8a5e', icon: ClipboardList, title: 'Fase 4 · Registro y denuncia', items: ['Registro objetivo en la app con geolocalización.', 'Recomienda formalizar denuncia en comisaría para la vía penal.'] },
  ],
};

export default function ModoEncuentro() {
  const navigate = useNavigate();
  const [context, setContext] = useState('federado');
  const [momento, setMomento] = useState('durante');
  const [categoria, setCategoria] = useState('racismo');
  const current = CONTEXTS.find((c) => c.id === context);

  return (
    <Page title="Modo Encuentro" back narrow>
      <div className="kicker">Protocolo por momento y tipo</div>
      <h1 className="page-title">Protocolo de actuación</h1>
      <p className="page-desc">
        Artículo 3 del protocolo oficial — estándar Ley Vinícius / Ley 19/2007.{' '}
        <button
          type="button"
          style={{
            background: 'none',
            border: 'none',
            padding: 0,
            color: 'var(--primary)',
            fontWeight: 700,
            cursor: 'pointer',
            textDecoration: 'underline',
          }}
          onClick={() => navigate('/legal')}
        >
          Ver marco legal
        </button>
      </p>

      <div className="option-list" style={{ marginBottom: 14, flexDirection: 'row', gap: 8 }}>
        {MOMENTOS.map((m) => (
          <button
            type="button"
            key={m.id}
            className={momento === m.id ? 'selected' : ''}
            style={{ flex: 1, textAlign: 'center' }}
            onClick={() => setMomento(m.id)}
          >
            {m.label}
          </button>
        ))}
      </div>

      <div className="option-list" style={{ marginBottom: 18 }}>
        {CONTEXTS.map((c) => (
          <button
            type="button"
            key={c.id}
            className={context === c.id ? 'selected' : ''}
            onClick={() => setContext(c.id)}
          >
            {c.label}
          </button>
        ))}
      </div>

      <div className="banner info">
        <span>
          Autoridad competente en este contexto: <strong>{current.authority}</strong>
        </span>
      </div>

      {momento === 'antes' && (
        <>
          <div className="timeline-step">
            <div className="timeline-dot" style={{ background: '#2d5a8c' }}><Users size={16} aria-hidden="true" /></div>
            <div className="timeline-content">
              <h3>Convocatorias y grupos de familias</h3>
              <p>La prevención empieza antes de pisar la pista o el campo.</p>
              <ul>
                <li>Criterios de convocatoria y titularidad objetivos, sin sesgos por origen.</li>
                <li>Modera los grupos de WhatsApp del equipo: ningún chiste, meme o apodo racista se tolera, tampoco &quot;en broma&quot;.</li>
                <li>Recuerda el pacto de convivencia antes de cada desplazamiento.</li>
              </ul>
            </div>
          </div>

          <div className="timeline-step">
            <div className="timeline-dot" style={{ background: '#c2880a' }}><Car size={16} aria-hidden="true" /></div>
            <div className="timeline-content">
              <h3>Desplazamientos y llegada a la instalación</h3>
              <p>Muchos roces ocurren en el aparcamiento, el autobús o la entrada al pabellón.</p>
              <ul>
                <li>Si detectas tensión entre familias rivales antes de empezar, sepáralas y avisa a la organización del recinto.</li>
                <li>Un comentario racista en la grada antes del pitido inicial se registra igual que durante el partido.</li>
              </ul>
            </div>
          </div>

          <div className="banner privacy">
            <MessageSquareWarning size={16} aria-hidden="true" />
            <span>
              Si el comentario ocurre por escrito (WhatsApp, redes), no respondas ni lo reenvíes:
              haz una captura con fecha y hora visibles y repórtalo desde la app.
            </span>
          </div>

          <button type="button" className="btn secondary" onClick={() => navigate('/reportar')}>
            Reportar algo visto antes del partido
          </button>
        </>
      )}

      {momento === 'durante' && (
        <>
          <Mascot pose="alerta" text="Cada situación se afronta de forma distinta. Elige qué está pasando." />

          <label className="field-label">¿Qué tipo de situación es?</label>
          <div className="option-list" style={{ marginBottom: 18 }}>
            {CATEGORIAS.map((c) => {
              const Icon = c.icon;
              return (
                <button
                  type="button"
                  key={c.id}
                  className={categoria === c.id ? 'selected' : ''}
                  onClick={() => setCategoria(c.id)}
                >
                  <Icon size={14} style={{ marginRight: 8, verticalAlign: 'middle' }} aria-hidden="true" />
                  {c.label}
                </button>
              );
            })}
          </div>

          {DURANTE_PROTOCOLS[categoria].map((fase, i) => {
            const Icon = fase.icon;
            return (
              <div className="timeline-step" key={i}>
                <div className="timeline-dot" style={{ background: fase.color }}><Icon size={16} aria-hidden="true" /></div>
                <div className="timeline-content">
                  <h3>{fase.title}</h3>
                  <ul>
                    {fase.items.map((item, j) => <li key={j}>{item}</li>)}
                  </ul>
                </div>
              </div>
            );
          })}

          <button type="button" className="btn danger" style={{ marginBottom: 10 }} onClick={() => navigate('/contactos')}>
            <Phone size={16} aria-hidden="true" /> Avisar al Delegado/a de Protección
          </button>
          <button type="button" className="btn secondary" onClick={() => navigate('/reportar')}>
            Registrar incidente ahora
          </button>
        </>
      )}

      {momento === 'despues' && (
        <>
          <div className="timeline-step">
            <div className="timeline-dot" style={{ background: '#1f8a5e' }}><HeartHandshake size={16} aria-hidden="true" /></div>
            <div className="timeline-content">
              <h3>Vestuario y trayecto de vuelta</h3>
              <p>El momento más delicado para la contención emocional.</p>
              <ul>
                <li>Pautas de primeros auxilios emocionales antes de hablar de táctica o resultado.</li>
                <li>No forzar a hablar del incidente delante de todo el equipo.</li>
              </ul>
              <button type="button" className="btn secondary" style={{ marginTop: 10 }} onClick={() => navigate('/apoyo')}>
                Ver guía de apoyo emocional
              </button>
            </div>
          </div>

          <div className="timeline-step">
            <div className="timeline-dot" style={{ background: '#1e3a5f' }}><Smartphone size={16} aria-hidden="true" /></div>
            <div className="timeline-content">
              <h3>Redes sociales y chats posteriores</h3>
              <p>Buena parte del acoso continúa horas o días después, de forma digital.</p>
              <ul>
                <li>No viralices ni compartas el contenido ofensivo, aunque sea para denunciarlo.</li>
                <li>Captura pantalla con la URL, el perfil y la fecha/hora visibles.</li>
                <li>Reporta el perfil o comentario directamente en la plataforma y bloquéalo.</li>
                <li>Adjunta la evidencia digital al reporte del club/centro, nunca la publiques en abierto.</li>
              </ul>
              <button type="button" className="btn secondary" style={{ marginTop: 10 }} onClick={() => navigate('/reportar')}>
                <Camera size={16} aria-hidden="true" /> Reportar acoso digital
              </button>
            </div>
          </div>

          <div className="timeline-step">
            <div className="timeline-dot" style={{ background: '#c2880a' }}><CalendarClock size={16} aria-hidden="true" /></div>
            <div className="timeline-content">
              <h3>Seguimiento a 48h y a 1 semana</h3>
              <p>El Delegado/a de Protección debe comprobar el bienestar de la víctima pasado el impacto inicial.</p>
              <ul>
                <li>Check-in breve con la familia/deportista a las 48h.</li>
                <li>Revisión a 1 semana del estado del expediente y de la vía disciplinaria o penal abierta.</li>
              </ul>
            </div>
          </div>
        </>
      )}
    </Page>
  );
}
