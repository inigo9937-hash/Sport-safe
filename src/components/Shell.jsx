import { useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft, BarChart3, BookOpen, Home, QrCode, ShieldCheck } from 'lucide-react';
import { ROLES, useAppContext } from '../AppContext';
import { OfflineIndicator, PWAInstallButton } from './PWAInstallButton';

export function Page({ title, back = false, nav = true, narrow = false, children }) {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const { role, setRole } = useAppContext();

  const tabs = [
    { path: '/', label: 'Inicio', icon: Home },
    { path: '/protocolos', label: 'Protocolos', icon: BookOpen },
    { path: '/mi-club', label: 'Mi Club', icon: ShieldCheck },
    { path: '/datos', label: 'Datos', icon: BarChart3 },
  ];

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="topbar-inner">
          <button
            type="button"
            className="logo"
            onClick={() => navigate('/')}
            aria-label="Ir al inicio de JuegoLimpio"
          >
            <ShieldCheck size={20} color="#ff6b35" aria-hidden="true" />
            <span>JuegoLimpio</span>
          </button>

          <nav className="desktop-nav" aria-label="Navegación principal">
            {tabs.map((tab) => {
              const isActive = pathname === tab.path;
              return (
                <button
                  key={tab.path}
                  type="button"
                  className={`desktop-nav-link ${isActive ? 'active' : ''}`}
                  onClick={() => navigate(tab.path)}
                  aria-current={isActive ? 'page' : undefined}
                >
                  {tab.label}
                </button>
              );
            })}
          </nav>

          <div className="topbar-actions">
            <PWAInstallButton compact />
            <button
              type="button"
              className="topbar-icon-btn"
              aria-label="Compartir por QR"
              title="Compartir por QR"
              onClick={() => navigate('/compartir')}
            >
              <QrCode size={16} aria-hidden="true" />
            </button>
            <select
              aria-label="Cambiar rol"
              value={role}
              onChange={(e) => setRole(e.target.value)}
            >
              {Object.entries(ROLES).map(([key, label]) => (
                <option key={key} value={key}>
                  {label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </header>

      {back && (
        <div className="back-bar">
          <button
            type="button"
            className="back-row"
            onClick={() => (window.history.length > 1 ? navigate(-1) : navigate('/'))}
          >
            <ArrowLeft size={18} aria-hidden="true" />
            <span>{title}</span>
          </button>
        </div>
      )}

      <OfflineIndicator />

      <main className="content">
        <div className={narrow ? 'content-narrow' : undefined}>
          {children}
          <footer className="app-footer">
            <span>JuegoLimpio · Canal seguro LOPIVI y Ley 19/2007</span>
            <div className="app-footer-links">
              <button type="button" onClick={() => navigate('/seguimiento')}>
                Seguimiento
              </button>
              <button type="button" onClick={() => navigate('/legal')}>
                Marco legal
              </button>
              <button type="button" onClick={() => navigate('/legal/datos')}>
                Privacidad RGPD
              </button>
              <button type="button" onClick={() => navigate('/compartir')}>
                Cartelería QR
              </button>
            </div>
          </footer>
        </div>
      </main>

      {nav && (
        <nav className="bottomnav" aria-label="Navegación móvil">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = pathname === tab.path;
            return (
              <button
                key={tab.path}
                type="button"
                className={`navitem ${isActive ? 'active' : ''}`}
                onClick={() => navigate(tab.path)}
                aria-current={isActive ? 'page' : undefined}
              >
                <Icon size={20} aria-hidden="true" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </nav>
      )}
    </div>
  );
}
