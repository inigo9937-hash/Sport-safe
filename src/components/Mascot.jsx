const POSE_STYLES = {
  normal: {
    bg: '#eaf1f9',
    border: '#bfd2e8',
    mane: '#ff6b35',
    badge: null,
  },
  alerta: {
    bg: '#fcf1d9',
    border: '#e6a817',
    mane: '#e6a817',
    badge: '!',
  },
  consolando: {
    bg: '#e3f6ee',
    border: '#2a9d6f',
    mane: '#2a9d6f',
    badge: '♥',
  },
  celebrando: {
    bg: '#ffe8df',
    border: '#ff6b35',
    mane: '#ff6b35',
    badge: '★',
  },
};

export function Mascot({ pose = 'normal', text }) {
  const style = POSE_STYLES[pose] || POSE_STYLES.normal;

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        background: style.bg,
        border: `1.5px solid ${style.border}`,
        borderRadius: 16,
        padding: '12px 14px',
        marginBottom: 16,
      }}
    >
      <div style={{ position: 'relative', flexShrink: 0 }}>
        <svg
          width="54"
          height="54"
          viewBox="0 0 64 64"
          role="img"
          aria-label={`L.King (${pose})`}
        >
          {/* Mane */}
          <circle cx="32" cy="32" r="26" fill={style.mane} />
          {/* Ears */}
          <circle cx="17" cy="17" r="7" fill="#f7b267" />
          <circle cx="47" cy="17" r="7" fill="#f7b267" />
          <circle cx="17" cy="17" r="3.5" fill="#1e3a5f" opacity="0.2" />
          <circle cx="47" cy="17" r="3.5" fill="#1e3a5f" opacity="0.2" />
          {/* Face */}
          <circle cx="32" cy="34" r="18" fill="#ffd199" />
          {/* Eyes */}
          {pose === 'celebrando' ? (
            <>
              <path d="M22 30 Q25 26 28 30" stroke="#1e3a5f" strokeWidth="2.5" fill="none" strokeLinecap="round" />
              <path d="M36 30 Q39 26 42 30" stroke="#1e3a5f" strokeWidth="2.5" fill="none" strokeLinecap="round" />
            </>
          ) : pose === 'consolando' ? (
            <>
              <circle cx="25" cy="30" r="2.5" fill="#1e3a5f" />
              <circle cx="39" cy="30" r="2.5" fill="#1e3a5f" />
              <path d="M21 25 L28 27" stroke="#1e3a5f" strokeWidth="2" strokeLinecap="round" />
              <path d="M43 25 L36 27" stroke="#1e3a5f" strokeWidth="2" strokeLinecap="round" />
            </>
          ) : (
            <>
              <circle cx="25" cy="30" r="2.6" fill="#1e3a5f" />
              <circle cx="39" cy="30" r="2.6" fill="#1e3a5f" />
              <circle cx="25.8" cy="29.2" r="0.9" fill="#ffffff" />
              <circle cx="39.8" cy="29.2" r="0.9" fill="#ffffff" />
            </>
          )}
          {/* Nose & Mouth */}
          <polygon points="32,34 28.5,38 35.5,38" fill="#1e3a5f" />
          {pose === 'alerta' ? (
            <circle cx="32" cy="43" r="3" fill="#1e3a5f" />
          ) : (
            <path
              d="M26 41 Q32 46 38 41"
              stroke="#1e3a5f"
              strokeWidth="2.2"
              fill="none"
              strokeLinecap="round"
            />
          )}
        </svg>
        {style.badge && (
          <span
            style={{
              position: 'absolute',
              top: -2,
              right: -2,
              width: 20,
              height: 20,
              borderRadius: '50%',
              background: '#1e3a5f',
              color: 'white',
              fontSize: 11,
              fontWeight: 800,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {style.badge}
          </span>
        )}
      </div>

      <div style={{ fontSize: 13, lineHeight: 1.4, color: 'var(--text)' }}>
        <div style={{ fontWeight: 700, fontSize: 12, color: 'var(--primary)', marginBottom: 2 }}>
          L.King · Guía JuegoLimpio
        </div>
        <div>{text}</div>
      </div>
    </div>
  );
}
