import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export default function S2_HeroMandapam({
  groomName,
  brideName,
  weddingDateLabel,
  venueCity,
  onNextStage,
  fontTheme,
}) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        overflow: 'hidden',
        background: '#fbeeb8',
      }}
    >
      {/* Procession Video Backdrop + Poster Fallback */}
      <video
        autoPlay
        loop
        muted
        playsInline
        poster="/templates/others/royal-wedding-invite/hero-poster.jpg"
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition: 'center',
        }}
      >
        <source src="/templates/others/royal-wedding-invite/hero-procession-bg-v2.mp4" type="video/mp4" />
      </video>

      {/* Warm Parchment Scrim */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(180deg, rgba(251, 238, 184, 0.16) 0%, rgba(251, 238, 184, 0.42) 52%, rgba(251, 238, 184, 0.72) 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* Content Window Anchored Inside Hero Composition */}
      <div
        style={{
          position: 'relative',
          zIndex: 5,
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '64px 22px 48px',
          textAlign: 'center',
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          style={{
            background: 'rgba(251, 238, 184, 0.82)',
            border: '1px solid rgba(201, 147, 47, 0.55)',
            borderRadius: '26px',
            padding: '28px 26px',
            maxWidth: '430px',
            width: '100%',
            boxShadow: '0 22px 48px rgba(43, 22, 8, 0.2)',
            backdropFilter: 'blur(8px)',
          }}
        >
          <p
            style={{
              fontFamily: fontTheme.serif,
              fontSize: 'clamp(0.92rem, 3.4vw, 1.12rem)',
              color: '#9a1b41',
              marginBottom: '10px',
              letterSpacing: '0.04em',
            }}
          >
            || Om Sri Ganeshaya Namah ||
          </p>

          <h2
            style={{
              fontFamily: fontTheme.script,
              fontSize: 'clamp(2.3rem, 8.5vw, 3.4rem)',
              lineHeight: 1.08,
              color: '#711433',
              fontWeight: 400,
            }}
          >
            {groomName}
          </h2>

          <p
            style={{
              fontFamily: fontTheme.serif,
              fontSize: '1.25rem',
              fontStyle: 'italic',
              color: '#c9932f',
              margin: '2px 0',
            }}
          >
            &amp;
          </p>

          <h2
            style={{
              fontFamily: fontTheme.script,
              fontSize: 'clamp(2.3rem, 8.5vw, 3.4rem)',
              lineHeight: 1.08,
              color: '#711433',
              fontWeight: 400,
              marginBottom: '14px',
            }}
          >
            {brideName}
          </h2>

          <p
            style={{
              fontFamily: fontTheme.heading,
              fontSize: 'clamp(0.95rem, 3.2vw, 1.12rem)',
              color: '#3f4a26',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
            }}
          >
            {weddingDateLabel}
          </p>

          <div
            style={{
              width: '40px',
              height: '1px',
              background: 'rgba(201, 147, 47, 0.75)',
              margin: '10px auto',
            }}
          />

          <p
            style={{
              fontFamily: fontTheme.serif,
              fontSize: '1rem',
              color: '#9a1b41',
              marginBottom: '22px',
            }}
          >
            <em style={{ color: '#3f4a26' }}>at</em> {venueCity}
          </p>

          <button type="button" onClick={onNextStage} className="km-pill-cta">
            <span className="km-pill-cta__inner" style={{ fontFamily: fontTheme.heading }}>
              <span>Meet The Couple</span>
              <ArrowRight size={14} />
            </span>
          </button>
        </motion.div>
      </div>
    </motion.div>
  );
}
