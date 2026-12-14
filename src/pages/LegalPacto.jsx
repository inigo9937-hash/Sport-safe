import { useEffect, useState } from 'react';
import { Quote, CheckCircle2, QrCode } from 'lucide-react';
import { Page } from '../components/Shell';
import { QrShareCard } from '../components/QrShareCard';
import { api } from '../api';

export default function LegalPacto() {
  const [familia, setFamilia] = useState('');
  const [equipo, setEquipo] = useState('');
  const [signed, setSigned] = useState(false);
  const [totalFirmas, setTotalFirmas] = useState(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const pactoUrl = `${window.location.origin}/#/legal/pacto`;

  useEffect(() => {
    api.pactos()
      .then((res) => setTotalFirmas(res?.total ?? 0))
      .catch(() => setTotalFirmas(null));
  }, []);

  const firmar = async (e) => {
    e.preventDefault();
    if (!familia.trim()) return;
    setSaving(true);
    setError('');
    try {
      const res = await api.firmarPacto({
        familia: familia.trim(),
        equipo: equipo.trim() || 'General',
      });
      setTotalFirmas(res.total);
      setSigned(true);
    } catch (err) {
      setError(err?.message || 'No se pudo registrar la firma. Inténtalo de nuevo.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <Page title="Pacto de convivencia" back narrow>
      <div className="kicker">Adhesión familias y deportistas</div>
      <h1 className="page-title">Pacto de Convivencia de Grada</h1>
      <p className="page-desc">
        Cláusula que las familias aceptan al inicio de temporada mediante QR o enlace desde la app
        {totalFirmas !== null ? ` · ${totalFirmas} familias adheridas` : ''}.
      </p>

      <div className="card" style={{ background: '#eaf1f9' }}>
        <div className="card-title"><Quote size={18} aria-hidden="true" /> Compromiso</div>
        <div className="card-sub" style={{ fontStyle: 'italic', color: 'var(--text)' }}>
          «Nuestra app traslada los estándares de tolerancia cero de la Ley Vinícius y la Ley
          19/2007 al deporte base y escolar, permitiendo que clubes y centros educativos cumplan de
          forma digital, trazable y auditada con las obligaciones de canal seguro y protección
          frente a la discriminación que exige la LOPIVI.»
        </div>
      </div>

      <div className="card">
        <div className="card-title"><QrCode size={18} aria-hidden="true" /> Firma mediante QR</div>
        <div className="card-sub">
          Cartel disponible en vestuarios y gradas con QR directo a esta pantalla. Cada familia
          firma el pacto al inscribir al menor en el club o centro.
        </div>
      </div>

      <QrShareCard
        url={pactoUrl}
        label="Pacto de Convivencia de Grada"
        filename="juegolimpio-pacto-qr.png"
        size={180}
      />

      {!signed ? (
        <form onSubmit={firmar} className="card no-print">
          <div className="card-title" style={{ marginBottom: 10 }}>Firmar adhesión al pacto</div>
          <label htmlFor="pacto-familia" className="field-label">Nombre y apellidos (familia o deportista)</label>
          <input
            id="pacto-familia"
            type="text"
            placeholder="Ej: Familia Morales Ruiz"
            value={familia}
            onChange={(e) => setFamilia(e.target.value)}
          />
          <label htmlFor="pacto-equipo" className="field-label">Equipo o categoría (opcional)</label>
          <input
            id="pacto-equipo"
            type="text"
            placeholder="Ej: Alevín A / 5º Primaria"
            value={equipo}
            onChange={(e) => setEquipo(e.target.value)}
          />
          {error && <div className="banner danger" role="alert">{error}</div>}
          <button type="submit" className="btn" disabled={!familia.trim() || saving}>
            {saving ? 'Registrando firma…' : 'Firmar el pacto'}
          </button>
        </form>
      ) : (
        <div className="banner success">
          <CheckCircle2 size={18} aria-hidden="true" />
          <span>
            Pacto firmado por <strong>{familia}</strong>. Queda registrado en el expediente del
            club/centro ({totalFirmas} firmas acumuladas).
          </span>
        </div>
      )}
    </Page>
  );
}
