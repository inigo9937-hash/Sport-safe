import { useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft, BarChart3, BookOpen, Home, QrCode, ShieldCheck } from 'lucide-react';
import { ROLES, useAppContext } from '../AppContext';
import { OfflineIndicator, PWAInstallButton } from './PWAInstallButton';

export function Page({ title, back = false, nav = true, children }) {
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
    <div className="phone">
      <header className="topbar">
        <div className="logo" onClick={() => navigate('/')} role="button" tabIndex={0}>
          <ShieldCheck size={20} color="#ff6b35" />
          <span>JuegoLimpio</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <PWAInstallButton compact />
          <button
            type="button"
            aria-label="Compartir por QR"
            title="Compartir por QR"
            onClick={() => navigate('/compartir')}
            style={{
              background: 'rgba(255,255,255,0.15)',
              color: 'white',
              border: '1px solid rgba(255,255,255,0.3)',
              borderRadius: 8,
              padding: '6px 8px',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
            }}
          >
            <QrCode size={16} />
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
      </header>

      {back && (
        <div
          className="back-row"
          onClick={() => navigate(-1)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') navigate(-1);
          }}
        >
          <ArrowLeft size={18} />
          <span>{title}</span>
        </div>
      )}

      <OfflineIndicator />
      <main className="content">{children}</main>

      {nav && (
        <nav className="bottomnav" aria-label="Navegación principal">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = pathname === tab.path;
            return (
              <button
                key={tab.path}
                type="button"
                className={`navitem ${isActive ? 'active' : ''}`}
                onClick={() => navigate(tab.path)}
              >
                <Icon size={20} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </nav>
      )}
    </div>
  );
}
