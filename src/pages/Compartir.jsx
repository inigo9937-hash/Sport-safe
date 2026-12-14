import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Printer, QrCode, Smartphone } from 'lucide-react';
import { Page } from '../components/Shell';
import { QrShareCard } from '../components/QrShareCard';
import { PWAInstallButton } from '../components/PWAInstallButton';

const DESTINOS = [
  {
    id: 'inicio',
    label: 'App completa (Inicio)',
    desc: 'Para instalar o abrir JuegoLimpio directamente desde cualquier móvil',
    hash: '#/',
    filename: 'juegolimpio-app-qr.png',
  },
  {
    id: 'reportar',
    label: 'Cartel canal de reporte rápido',
    desc: 'Para colgar en vestuarios, gradas y pasillos escolares',
    hash: '#/reportar',
    filename: 'juegolimpio-reportar-qr.png',
  },
  {
    id: 'pacto',
    label: 'Pacto de convivencia de grada',
    desc: 'Para que las familias firmen el compromiso al inicio de temporada',
    hash: '#/legal/pacto',
    filename: 'juegolimpio-pacto-qr.png',
  },
  {
    id: 'encuentro',
    label: 'Modo Encuentro / Patio',
    desc: 'Acceso directo a la guía de actuación en vivo para técnicos y árbitros',
    hash: '#/modo-encuentro',
    filename: 'juegolimpio-encuentro-qr.png',
  },
];

export default function Compartir() {
  const [searchParams] = useSearchParams();
  const initialId = searchParams.get('destino') || 'inicio';
  const [selectedId, setSelectedId] = useState(
    DESTINOS.some((d) => d.id === initialId) ? initialId : 'inicio',
  );
  const [customBaseUrl, setCustomBaseUrl] = useState(() => window.location.origin);

  const destino = DESTINOS.find((d) => d.id === selectedId) || DESTINOS[0];
  const cleanBase = (customBaseUrl || window.location.origin).trim().replace(/\/+$/, '');
  const targetUrl = `${cleanBase}/${destino.hash}`;

  return (
    <Page title="Compartir por QR" back>
      <div className="no-print">
        <div className="kicker">
          <QrCode size={13} aria-hidden="true" /> Compartir y cartelería
        </div>
        <h1 className="page-title">Compartir JuegoLimpio por QR</h1>
        <p className="page-desc">
          Genera un código QR listo para escanear desde otro móvil o imprimir como cartel en
          vestuarios y gradas.
        </p>

        <PWAInstallButton />
      </div>

      <div className="desktop-grid-2">
        <div className="no-print">
          <label className="field-label">¿Qué pantalla abrirá el QR?</label>
          <div className="option-list">
            {DESTINOS.map((d) => (
              <button
                key={d.id}
                type="button"
                className={selectedId === d.id ? 'selected' : ''}
                onClick={() => setSelectedId(d.id)}
              >
                <div style={{ fontWeight: 700 }}>{d.label}</div>
                <div style={{ fontSize: 12.5, color: 'var(--text-muted)', marginTop: 2 }}>{d.desc}</div>
              </button>
            ))}
          </div>

          <label htmlFor="public-url-input" className="field-label">
            URL pública de la app (editable si usas tu propio dominio)
          </label>
          <input
            id="public-url-input"
            type="text"
            value={customBaseUrl}
            onChange={(e) => setCustomBaseUrl(e.target.value)}
            placeholder="https://..."
          />

          <button type="button" className="btn secondary" style={{ marginBottom: 14 }} onClick={() => window.print()}>
            <Printer size={16} aria-hidden="true" /> Imprimir cartel con QR
          </button>

          <div className="card">
            <div className="card-title"><Smartphone size={18} aria-hidden="true" /> Instalar en Android o crear APK</div>
            <div className="card-sub">
              <strong>En el móvil:</strong> abre el enlace público en Chrome y pulsa{' '}
              <em>Instalar aplicación</em> para tener JuegoLimpio en tu pantalla de inicio.
              <br /><br />
              <strong>Archivo .apk instalable:</strong> la app cumple todos los requisitos PWA
              (manifiesto, iconos y modo offline). Puedes generar el paquete <code>.apk</code> en
              1 minuto pegando tu enlace público en <strong>pwabuilder.com</strong>.
            </div>
          </div>
        </div>

        <div>
          <QrShareCard
            url={targetUrl}
            label={destino.label}
            filename={destino.filename}
          />
        </div>
      </div>
    </Page>
  );
}
