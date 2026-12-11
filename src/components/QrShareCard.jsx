import { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import { Check, Copy, Download, Share2 } from 'lucide-react';

export function QrShareCard({ url, label = 'JuegoLimpio', filename = 'juegolimpio-qr.png', size = 220 }) {
  const [dataUrl, setDataUrl] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    let active = true;
    QRCode.toDataURL(url, {
      width: size * 2,
      margin: 2,
      errorCorrectionLevel: 'M',
      color: {
        dark: '#1e3a5f',
        light: '#ffffff',
      },
    })
      .then((generated) => {
        if (active) setDataUrl(generated);
      })
      .catch(() => {
        if (active) setDataUrl('');
      });
    return () => {
      active = false;
    };
  }, [url, size]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked fallback
    }
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'JuegoLimpio — Canal seguro',
          text: label,
          url,
        });
        return;
      } catch {
        // User cancelled or share unsupported in iframe
      }
    }
    handleCopy();
  };

  return (
    <div
      className="card"
      style={{
        textAlign: 'center',
        border: '2px solid var(--primary)',
        padding: 20,
      }}
    >
      <div style={{ fontWeight: 700, fontSize: 15, color: 'var(--primary)', marginBottom: 4 }}>
        {label}
      </div>
      <div className="card-sub" style={{ marginBottom: 14 }}>
        Escanea este código QR con la cámara del móvil para abrirlo al instante
      </div>

      {dataUrl ? (
        <div
          style={{
            display: 'inline-block',
            padding: 12,
            background: '#ffffff',
            borderRadius: 16,
            border: '1px solid var(--border)',
            marginBottom: 14,
          }}
        >
          <img
            src={dataUrl}
            alt={`Código QR para ${label}`}
            style={{ width: size, height: size, display: 'block' }}
          />
        </div>
      ) : (
        <div style={{ height: size, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          Generando código QR…
        </div>
      )}

      <div
        style={{
          fontSize: 12,
          color: 'var(--text-muted)',
          background: 'var(--bg)',
          padding: '8px 10px',
          borderRadius: 8,
          wordBreak: 'break-all',
          marginBottom: 14,
        }}
      >
        {url}
      </div>

      <div className="grid-2" style={{ marginBottom: 10 }}>
        <button type="button" className="btn secondary" onClick={handleCopy}>
          {copied ? <Check size={16} /> : <Copy size={16} />}
          {copied ? 'Copiado' : 'Copiar enlace'}
        </button>
        <button type="button" className="btn" onClick={handleShare}>
          <Share2 size={16} /> Compartir
        </button>
      </div>

      {dataUrl && (
        <a
          href={dataUrl}
          download={filename}
          className="btn secondary"
          style={{ textDecoration: 'none' }}
        >
          <Download size={16} /> Descargar QR (PNG)
        </a>
      )}
    </div>
  );
}
