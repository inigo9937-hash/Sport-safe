import { useNavigate } from 'react-router-dom';
import { Home, FileText } from 'lucide-react';
import { Page } from '../components/Shell';

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <Page title="Página no encontrada" back narrow>
      <div className="kicker">Error 404</div>
      <h1 className="page-title">Esta pantalla no existe</h1>
      <p className="page-desc">
        El enlace puede estar desactualizado o haber cambiado. Puedes volver al inicio o acceder
        directamente al canal de reporte.
      </p>
      <div className="btn-row">
        <button type="button" className="btn" onClick={() => navigate('/')}>
          <Home size={16} aria-hidden="true" /> Ir al inicio
        </button>
        <button type="button" className="btn secondary" onClick={() => navigate('/reportar')}>
          <FileText size={16} aria-hidden="true" /> Reportar
        </button>
      </div>
    </Page>
  );
}
