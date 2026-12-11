import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { PlayCircle, Users2, MessageCircleHeart, Gavel } from 'lucide-react';
import { Page } from '../components/Shell';
import { Mascot } from '../components/Mascot';

export default function Capsula() {
  const navigate = useNavigate();
  const [done, setDone] = useState(false);

  return (
    <Page title="Cápsula de la semana" back>
      <Mascot text="Esta semana os propongo trabajar el pacto de la grada. ¿Lo hacemos juntos?" />
      <div className="chip">5 MINUTOS · VESTUARIO / AULA</div>
      <h1 className="page-title">El pacto de la grada familiar</h1>
      <p className="page-desc">
        Dinámica para trabajar con el equipo y, sobre todo, con las familias antes del inicio
        de temporada.
      </p>

      <div className="card">
        <div className="card-title"><Users2 size={18} /> Objetivo</div>
        <div className="card-sub">
          La mayoría de los incidentes racistas en deporte base provienen de adultos en la grada,
          no de los niños/as. Este pacto se firma en familia al inscribirse.
        </div>
      </div>

      <div className="card">
        <div className="card-title"><MessageCircleHeart size={18} /> Dinámica</div>
        <ul style={{ margin: '6px 0 0', paddingLeft: 18, fontSize: 13, color: 'var(--text-muted)' }}>
          <li>Reúne a familias y jugadores/as 5 minutos antes del primer entrenamiento.</li>
          <li>Lee en voz alta el compromiso: "Animo, no insulto. Corrijo, no humillo".</li>
          <li>Cada familia firma el pacto físico o digital (QR en vestuario).</li>
          <li>El cartel del pacto se coloca visible en la grada durante toda la temporada.</li>
        </ul>
      </div>

      {!done ? (
        <button className="btn" onClick={() => setDone(true)}>
          <PlayCircle size={16} /> Marcar cápsula como realizada
        </button>
      ) : (
        <>
          <Mascot pose="celebrando" text="¡Bien hecho, equipo! Esto marca la diferencia en la grada." />
          <div className="banner success">¡Cápsula completada! Se ha registrado en el historial de formación del club.</div>
        </>
      )}

      <button className="btn secondary" style={{ marginTop: 10 }} onClick={() => navigate('/legal/pacto')}>
        <Gavel size={16} /> Ver y firmar el pacto oficial
      </button>
    </Page>
  );
}
