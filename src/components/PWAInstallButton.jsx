import { useState } from 'react';
import { Download, Smartphone, WifiOff } from 'lucide-react';
import { useOnlineStatus, usePWAInstall } from '../hooks/usePWAInstall';

export function PWAInstallButton({ compact = false }) {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={install}
        className={compact ? undefined : 'btn'}
        style={
          compact
            ? {
                background: 'var(--accent)',
                color: 'white',
                border: 'none',
                borderRadius: 8,
                padding: '6px 10px',
                fontSize: 12,
                fontWeight: 700,
                display: 'inline-flex',
                alignItems: 'center',
                gap: 4,
                cursor: 'pointer',
              }
            : { marginBottom: 14, background: 'var(--accent)' }
        }
      >
        <Download size={compact ? 14 : 16} />
        {compact ? 'Instalar' : 'Instalar JuegoLimpio en este dispositivo'}
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          type="button"
          onClick={() => setShowIOSGuide(true)}
          className={compact ? undefined : 'btn secondary'}
          style={
            compact
              ? {
                  background: 'rgba(255,255,255,0.15)',
                  color: 'white',
                  border: '1px solid rgba(255,255,255,0.3)',
                  borderRadius: 8,
                  padding: '6px 8px',
                  fontSize: 12,
                  fontWeight: 600,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 4,
                  cursor: 'pointer',
                }
              : { marginBottom: 14 }
          }
        >
          <Smartphone size={compact ? 14 : 16} />
          {compact ? 'Instalar' : 'Instalar en iPhone / iPad'}
        </button>

        {showIOSGuide && (
          <div
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 50,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: 'rgba(0,0,0,0.5)',
              padding: 16,
            }}
          >
            <div className="card" style={{ maxWidth: 360, width: '100%', marginBottom: 0 }}>
              <div className="card-title">Instalar en iPhone / iPad</div>
              <p className="card-sub" style={{ marginTop: 8, marginBottom: 16 }}>
                1. Pulsa el botón <strong>Compartir</strong> en la barra inferior de Safari.
                <br />
                2. Desliza hacia abajo y pulsa <strong>Añadir a pantalla de inicio</strong>.
              </p>
              <button
                type="button"
                className="btn"
                onClick={() => setShowIOSGuide(false)}
              >
                Entendido
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
}

export function OfflineIndicator() {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div
      className="banner privacy"
      style={{
        margin: '10px 18px 0',
        fontSize: 12,
      }}
    >
      <WifiOff size={15} />
      <span>Sin conexión — Estás usando la versión guardada en el dispositivo.</span>
    </div>
  );
}
