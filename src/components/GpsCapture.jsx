import { useState } from 'react';
import { CheckCircle2, MapPin } from 'lucide-react';

export function GpsCapture({ onCapture }) {
  const [status, setStatus] = useState('idle');
  const [captured, setCaptured] = useState(null);
  const [errorMsg, setErrorMsg] = useState('');

  const handleCapture = () => {
    if (!navigator.geolocation) {
      setStatus('error');
      setErrorMsg('Tu navegador no admite geolocalización.');
      return;
    }

    setStatus('loading');
    setErrorMsg('');
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const loc = {
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
          timestamp: new Date().toLocaleString('es-ES'),
        };
        setCaptured(loc);
        setStatus('done');
        onCapture?.(loc);
      },
      () => {
        setStatus('error');
        setErrorMsg('No se pudo obtener la ubicación (permiso denegado o no disponible). Puedes enviar el reporte igualmente.');
      },
      { enableHighAccuracy: true, timeout: 8000 },
    );
  };

  if (status === 'done' && captured) {
    return (
      <div className="banner success">
        <CheckCircle2 size={16} />
        <span>
          Sello GPS adjunto: {captured.lat.toFixed(5)}, {captured.lng.toFixed(5)} · {captured.timestamp}
        </span>
      </div>
    );
  }

  return (
    <div style={{ marginBottom: 14 }}>
      <button
        type="button"
        className="btn secondary"
        disabled={status === 'loading'}
        onClick={handleCapture}
      >
        <MapPin size={16} />
        {status === 'loading'
          ? 'Obteniendo ubicación…'
          : 'Adjuntar sello de tiempo y geolocalización'}
      </button>
      {status === 'error' && (
        <div className="banner privacy" style={{ marginTop: 10, marginBottom: 0 }}>
          {errorMsg}
        </div>
      )}
    </div>
  );
}
