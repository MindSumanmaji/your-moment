import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export default function S4_InvitationLetter({
  letterHeader,
  letterBody,
  brideName,
  groomName,
  onNextStage,
  fontTheme,
}) {
  const formattedBody = (letterBody || '')
    .replace(/\{brideName\}/g, brideName)
    .replace(/\{groomName\}/g, groomName);

  const paragraphs = formattedBody.split('\n').filter((line) => line.trim() !== '');

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.45 }}
      style={{
        position: 'relative',
        zIndex: 10,
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '62px 18px 24px',
      }}
    >
      <div style={{ textAlign: 'center', marginBottom: '12px' }}>
        <p style={{ fontSize: '10px', letterSpacing: '0.3em', textTransform: 'uppercase', color: '#d4af37' }}>
          Chapter III • From Our Hearts
        </p>
      </div>

      <motion.div
        initial={{ scale: 0.96, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.45 }}
        className="parchment-card royal-scroll-safe"
        style={{
          width: '100%',
          maxWidth: '470px',
          maxHeight: '64vh',
          borderRadius: '24px',
          padding: '28px 26px',
          position: 'relative',
        }}
      >
        <div
          style={{
            border: '1px solid rgba(156, 116, 36, 0.35)',
            borderRadius: '16px',
            padding: '22px 18px',
          }}
        >
          <h3
            style={{
              fontFamily: fontTheme.script,
              fontSize: 'clamp(1.65rem, 4.5vw, 2.15rem)',
              color: '#7f1d38',
              marginBottom: '14px',
              fontWeight: 400,
              lineHeight: 1.25,
            }}
          >
            {letterHeader}
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {paragraphs.map((p, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 + i * 0.12 }}
                style={{
                  fontFamily: fontTheme.serif,
                  fontSize: 'clamp(1rem, 2.8vw, 1.15rem)',
                  lineHeight: 1.6,
                  color: '#3c1822',
                }}
              >
                {p}
              </motion.p>
            ))}
          </div>

          <p
            style={{
              marginTop: '18px',
              textAlign: 'right',
              fontFamily: fontTheme.script,
              fontSize: '1.5rem',
              color: '#7f1d38',
            }}
          >
            {brideName} &amp; {groomName}
          </p>
        </div>
      </motion.div>

      <button
        type="button"
        onClick={onNextStage}
        style={{
          marginTop: '18px',
          padding: '12px 26px',
          borderRadius: '999px',
          border: '1px solid rgba(246, 226, 165, 0.6)',
          background: 'linear-gradient(135deg, #e7c66c 0%, #b58529 100%)',
          color: '#1f080f',
          fontWeight: 600,
          fontSize: '13px',
          letterSpacing: '0.06em',
          display: 'inline-flex',
          alignItems: 'center',
          gap: '8px',
          cursor: 'pointer',
        }}
      >
        <span>Wedding Day Countdown &amp; Venue</span>
        <ArrowRight size={15} />
      </button>
    </motion.div>
  );
}
