import React from 'react';
import { motion } from 'framer-motion';
import { Volume2, VolumeX } from 'lucide-react';

// Precomputed ambient gold sparkles & rose petals (pure across renders)
const PARTICLES = Array.from({ length: 22 }, (_, i) => ({
  id: i,
  left: ((i * 37 + 11) % 94) + 3,
  size: i % 3 === 0 ? 7 : 4,
  delay: (i % 7) * 0.9,
  duration: 8 + (i % 5) * 2.2,
  isPetal: i % 4 === 0,
}));

export default function RoyalBackdrop({ currentStage, totalStages, isMuted, onToggleMute, showAudioToggle }) {
  return (
    <div style={{ position: 'fixed', inset: 0, overflow: 'hidden', pointerEvents: 'none', zIndex: 0 }}>
      {/* Base Royal Silk Background Image + Rich Wine Overlay */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: "url('/templates/others/royal-wedding-invite/royal-bg.jpg')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          opacity: 0.45,
        }}
      />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(circle at 50% 35%, rgba(122, 24, 51, 0.45) 0%, rgba(30, 7, 14, 0.88) 60%, rgba(14, 3, 7, 0.98) 100%)',
        }}
      />

      {/* Rotating Ornate Gold Mandala Watermark */}
      <svg
        className="mandala-spin"
        viewBox="0 0 400 400"
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          width: 'min(92vw, 640px)',
          height: 'min(92vw, 640px)',
          opacity: 0.08,
          pointerEvents: 'none',
        }}
      >
        <g fill="none" stroke="#d4af37" strokeWidth="1.2">
          <circle cx="200" cy="200" r="180" strokeDasharray="4 6" />
          <circle cx="200" cy="200" r="150" />
          <circle cx="200" cy="200" r="110" strokeDasharray="2 5" />
          <circle cx="200" cy="200" r="70" />
          {Array.from({ length: 16 }).map((_, idx) => {
            const angle = (idx * 360) / 16;
            return (
              <g key={idx} transform={`rotate(${angle} 200 200)`}>
                <path d="M200 20 Q218 75 200 130 Q182 75 200 20 Z" />
                <path d="M200 90 Q210 135 200 175 Q190 135 200 90 Z" />
              </g>
            );
          })}
        </g>
      </svg>

      {/* Ornate Corner Gold Frames */}
      <div
        style={{
          position: 'absolute',
          inset: '14px',
          border: '1px solid rgba(212, 175, 55, 0.22)',
          borderRadius: '20px',
          pointerEvents: 'none',
        }}
      />

      {/* Floating Gold Dust & Rose Petals */}
      {PARTICLES.map((p) => (
        <motion.div
          key={p.id}
          initial={{ y: '105vh', opacity: 0, rotate: 0 }}
          animate={{
            y: '-10vh',
            opacity: [0, 0.65, 0.5, 0],
            rotate: p.isPetal ? [0, 140, 280] : 0,
            x: p.isPetal ? [0, 18, -14, 10] : 0,
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
          style={{
            position: 'absolute',
            left: `${p.left}%`,
            width: p.isPetal ? '10px' : `${p.size}px`,
            height: p.isPetal ? '14px' : `${p.size}px`,
            borderRadius: p.isPetal ? '70% 10% 70% 10%' : '50%',
            background: p.isPetal
              ? 'linear-gradient(135deg, #f472b6 0%, #9f1239 100%)'
              : 'radial-gradient(circle, #fff3c4 0%, #d4af37 70%, transparent 100%)',
            boxShadow: p.isPetal ? 'none' : '0 0 8px rgba(212, 175, 55, 0.55)',
          }}
        />
      ))}

      {/* Top Stage Progress Beads + Audio Button */}
      <div
        style={{
          position: 'fixed',
          top: '24px',
          left: '26px',
          right: '26px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          zIndex: 40,
          pointerEvents: 'auto',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '7px' }}>
          {Array.from({ length: totalStages }).map((_, i) => {
            const active = i === currentStage;
            const passed = i < currentStage;
            return (
              <div
                key={i}
                style={{
                  width: active ? '22px' : '7px',
                  height: '7px',
                  borderRadius: '999px',
                  background: active
                    ? 'linear-gradient(90deg, #f6e2a5, #d4af37)'
                    : passed
                    ? 'rgba(212, 175, 55, 0.6)'
                    : 'rgba(255, 255, 255, 0.18)',
                  transition: 'all 0.35s ease',
                }}
              />
            );
          })}
        </div>

        {showAudioToggle && (
          <button
            type="button"
            onClick={onToggleMute}
            aria-label={isMuted ? 'Unmute music' : 'Mute music'}
            style={{
              width: '36px',
              height: '36px',
              borderRadius: '50%',
              border: '1px solid rgba(212, 175, 55, 0.35)',
              background: 'rgba(30, 7, 14, 0.72)',
              color: '#f6e2a5',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              backdropFilter: 'blur(8px)',
            }}
          >
            {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
          </button>
        )}
      </div>
    </div>
  );
}
