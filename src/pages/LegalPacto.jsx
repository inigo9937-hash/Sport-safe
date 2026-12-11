import { useState } from 'react';
import { Quote, CheckCircle2, QrCode } from 'lucide-react';
import { Page } from '../components/Shell';
import { QrShareCard } from '../components/QrShareCard';

export default function LegalPacto() {
  const [signed, setSigned] = useState(false);
  const pactoUrl = `${window.location.origin}/#/legal/pacto`;

  return (
    <Page title="Pacto de convivencia" back>
      <div className="chip">ADHESIÓN FAMILIAS Y DEPORTISTAS</div>
      <h1 className="page-title">Pacto de Convivencia de Grada</h1>
      <p className="page-desc">
        Cláusula que las familias aceptan al inicio de temporada mediante QR o enlace desde la app.
      </p>

      <div className="card" style={{ background: '#eaf1f9' }}>
        <div className="card-title"><Quote size={18} /> Compromiso</div>
        <div className="card-sub" style={{ fontStyle: 'italic' }}>
          «Nuestra app traslada los estándares de tolerancia cero de la Ley Vinícius y la Ley
          19/2007 al deporte base y escolar, permitiendo que clubes y centros educativos cumplan de
          forma digital, trazable y auditada con las obligaciones de canal seguro y protección
          frente a la discriminación que exige la LOPIVI.»
        </div>
      </div>

      <div className="card">
        <div className="card-title"><QrCode size={18} /> Firma mediante QR</div>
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
        <button className="btn" onClick={() => setSigned(true)}>Firmar el pacto</button>
      ) : (
        <div className="banner success">
          <CheckCircle2 size={18} />
          Pacto firmado. Queda registrado en el expediente de la familia del club/centro.
        </div>
      )}
    </Page>
  );
}
