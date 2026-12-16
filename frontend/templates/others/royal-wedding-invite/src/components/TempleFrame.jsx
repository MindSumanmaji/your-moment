import React from 'react';

export default function TempleFrame({ children, showToranam = false, showScenery = false }) {
  return (
    <div className="km-stage-shell">
      <div className="km-kolam-bg" aria-hidden="true" />
      <div className="km-silk-bg" aria-hidden="true" />

      {showScenery && (
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            bottom: 0,
            height: '42%',
            backgroundImage: "url('/templates/others/royal-wedding-invite/temple-scenery.png')",
            backgroundSize: 'cover',
            backgroundPosition: 'bottom center',
            opacity: 0.2,
            maskImage: 'linear-gradient(to top, rgba(0,0,0,0.95) 20%, transparent 100%)',
            WebkitMaskImage: 'linear-gradient(to top, rgba(0,0,0,0.95) 20%, transparent 100%)',
            pointerEvents: 'none',
            zIndex: 0,
          }}
        />
      )}

      {showToranam && (
        <img
          src="/templates/others/royal-wedding-invite/toranam-strip.webp"
          alt=""
          aria-hidden="true"
          style={{
            position: 'absolute',
            top: 'var(--km-frame-w)',
            left: '50%',
            transform: 'translateX(-50%)',
            width: 'min(96%, 560px)',
            height: 'auto',
            zIndex: 4,
            pointerEvents: 'none',
          }}
        />
      )}

      {/* Carved Gaja-Thara Temple Border */}
      <div className="km-frame" aria-hidden="true">
        <div className="km-frame-corner km-frame-corner--tl" />
        <div className="km-frame-corner km-frame-corner--tr" />
        <div className="km-frame-corner km-frame-corner--bl" />
        <div className="km-frame-corner km-frame-corner--br" />
        <div className="km-frame-rail km-frame-rail--top" />
        <div className="km-frame-rail km-frame-rail--bottom" />
        <div className="km-frame-rail km-frame-rail--left" />
        <div className="km-frame-rail km-frame-rail--right" />
      </div>

      {/* Inner Content Area */}
      <div
        style={{
          position: 'relative',
          zIndex: 10,
          flex: 1,
          width: '100%',
          height: '100%',
          padding: 'calc(var(--km-frame-w) + 10px)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {children}
      </div>
    </div>
  );
}
