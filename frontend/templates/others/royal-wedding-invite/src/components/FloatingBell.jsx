import React from 'react';
import { Volume2 } from 'lucide-react';

export default function FloatingBell({ currentStage, totalStages, isMuted, onToggleMute, showAudioToggle }) {
  return (
    <>
      {/* Stage Progress Beads (Top Center) */}
      <div
        style={{
          position: 'fixed',
          top: '22px',
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 50,
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          padding: '5px 12px',
          borderRadius: '999px',
          background: 'rgba(251, 238, 184, 0.85)',
          border: '1px solid rgba(201, 147, 47, 0.45)',
          boxShadow: '0 4px 14px rgba(43, 22, 8, 0.14)',
          backdropFilter: 'blur(6px)',
        }}
      >
        {Array.from({ length: totalStages }).map((_, i) => {
          const active = i === currentStage;
          const passed = i < currentStage;
          return (
            <div
              key={i}
              style={{
                width: active ? '20px' : '7px',
                height: '7px',
                borderRadius: '999px',
                background: active
                  ? '#711433'
                  : passed
                  ? '#c9932f'
                  : 'rgba(113, 20, 51, 0.2)',
                transition: 'all 0.3s ease',
              }}
            />
          );
        })}
      </div>

      {/* Floating Temple Bell Audio Toggle */}
      {showAudioToggle && (
        <button
          type="button"
          onClick={onToggleMute}
          className={`km-bell ${!isMuted ? 'km-bell--playing' : ''}`}
          aria-label={isMuted ? 'Unmute wedding music' : 'Mute wedding music'}
        >
          <span className="km-bell__disc">
            {isMuted ? (
              <img
                src="/templates/others/royal-wedding-invite/km-audio-off.png"
                alt="Muted"
                style={{ width: '74%', height: '74%', objectFit: 'contain' }}
              />
            ) : (
              <Volume2 size={20} color="#711433" />
            )}
          </span>
        </button>
      )}
    </>
  );
}
