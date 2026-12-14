import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { PlayCircle, Users2, MessageCircleHeart, Gavel } from 'lucide-react';
import { Page } from '../components/Shell';
import { Mascot } from '../components/Mascot';
import { api } from '../api';

const CAPSULA_ID = 'pacto-grada';

export default function Capsula() {
  const navigate = useNavigate();
  const [done, setDone] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    api.capsulas()
      .then((res) => {
        if (Array.isArray(res?.completadas) && res.completadas.includes(CAPSULA_ID)) {
          setDone(true);
        }
      })
      .catch(() => {});
  }, []);

  const marcarRealizada = async () => {
    setSaving(true);
    try {
      await api.completarCapsula(CAPSULA_ID);
      setDone(true);
    } finally {
      setSaving(false);
    }
  };

  return (
    <Page title="Cápsula de la semana" back narrow>
      <Mascot text="Esta semana os propongo trabajar el pacto de la grada. ¿Lo hacemos juntos?" />
      <div className="kicker">5 minutos · Vestuario / Aula</div>
      <h1 className="page-title">El pacto de la grada familiar</h1>
      <p className="page-desc">
        Dinámica para trabajar con el equipo y, sobre todo, con las familias antes del inicio
        de temporada.
      </p>

      <div className="card">
        <div className="card-title"><Users2 size={18} aria-hidden="true" /> Objetivo</div>
        <div className="card-sub">
          La mayoría de los incidentes racistas en deporte base provienen de adultos en la grada,
          no de los niños/as. Este pacto se firma en familia al inscribirse.
        </div>
      </div>

      <div className="card">
        <div className="card-title"><MessageCircleHeart size={18} aria-hidden="true" /> Dinámica</div>
        <ul style={{ margin: '6px 0 0', paddingLeft: 18, fontSize: 13.5, color: 'var(--text-muted)' }}>
          <li>Reúne a familias y jugadores/as 5 minutos antes del primer entrenamiento.</li>
          <li>Lee en voz alta el compromiso: &quot;Animo, no insulto. Corrijo, no humillo&quot;.</li>
          <li>Cada familia firma el pacto físico o digital (QR en vestuario).</li>
          <li>El cartel del pacto se coloca visible en la grada durante toda la temporada.</li>
        </ul>
      </div>

      {!done ? (
        <button type="button" className="btn" disabled={saving} onClick={marcarRealizada}>
          <PlayCircle size={16} aria-hidden="true" />
          {saving ? 'Registrando…' : 'Marcar cápsula como realizada'}
        </button>
      ) : (
        <>
          <Mascot pose="celebrando" text="¡Bien hecho, equipo! Esto marca la diferencia en la grada." />
          <div className="banner success">¡Cápsula completada! Se ha guardado en el historial de formación del club.</div>
        </>
      )}

      <button type="button" className="btn secondary" style={{ marginTop: 10 }} onClick={() => navigate('/legal/pacto')}>
        <Gavel size={16} aria-hidden="true" /> Ver y firmar el pacto oficial
      </button>
    </Page>
  );
}
