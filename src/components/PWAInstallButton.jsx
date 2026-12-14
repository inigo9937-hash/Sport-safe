import { useEffect, useState } from 'react';
import { Download, Smartphone, WifiOff } from 'lucide-react';
import { useOnlineStatus, usePWAInstall } from '../hooks/usePWAInstall';

export function PWAInstallButton({ compact = false }) {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  useEffect(() => {
    if (!showIOSGuide) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setShowIOSGuide(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [showIOSGuide]);

  if (isInstalled) {
    return null;
  }

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={install}
        className={compact ? 'topbar-icon-btn no-print' : 'btn no-print'}
        style={
          compact
            ? { background: 'var(--accent)', borderColor: 'var(--accent)' }
            : { marginBottom: 14, background: 'var(--accent)', borderColor: 'var(--accent)' }
        }
      >
        <Download size={compact ? 14 : 16} aria-hidden="true" />
        <span>{compact ? 'Instalar' : 'Instalar JuegoLimpio en este dispositivo'}</span>
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          type="button"
          onClick={() => setShowIOSGuide(true)}
          className={compact ? 'topbar-icon-btn no-print' : 'btn secondary no-print'}
          style={compact ? undefined : { marginBottom: 14 }}
        >
          <Smartphone size={compact ? 14 : 16} aria-hidden="true" />
          <span>{compact ? 'Instalar' : 'Instalar en iPhone / iPad'}</span>
        </button>

        {showIOSGuide && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="ios-install-title"
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 50,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: 'rgba(15, 23, 42, 0.55)',
              padding: 16,
            }}
            onClick={() => setShowIOSGuide(false)}
          >
            <div
              className="card"
              style={{ maxWidth: 380, width: '100%', marginBottom: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div id="ios-install-title" className="card-title">
                Instalar en iPhone / iPad
              </div>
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
      role="status"
      className="banner privacy no-print"
      style={{
        maxWidth: 1048,
        width: 'calc(100% - 32px)',
        margin: '12px auto 0',
        fontSize: 12.5,
      }}
    >
      <WifiOff size={15} aria-hidden="true" />
      <span>Sin conexión — Estás usando la versión guardada en el dispositivo.</span>
    </div>
  );
}
