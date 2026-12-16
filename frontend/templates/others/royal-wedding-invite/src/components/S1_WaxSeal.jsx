import React, { useState } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Sparkles } from 'lucide-react';

export default function S1_WaxSeal({ brideName, groomName, weddingDateLabel, onUnseal, fontTheme }) {
  const [opening, setOpening] = useState(false);

  const initials = `${(brideName || 'A').trim().charAt(0).toUpperCase()} & ${(groomName || 'V').trim().charAt(0).toUpperCase()}`;

  const handleOpen = () => {
    if (opening) return;
    setOpening(true);
    confetti({
      particleCount: 55,
      spread: 75,
      origin: { y: 0.65 },
      colors: ['#d4af37', '#f6e2a5', '#f472b6', '#be123c'],
    });
    setTimeout(() => {
      onUnseal();
    }, 520);
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: opening ? 0 : 1, scale: opening ? 1.05 : 1 }}
      exit={{ opacity: 0, y: -24 }}
      transition={{ duration: 0.55 }}
      style={{
        position: 'relative',
        zIndex: 10,
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '24px 18px',
      }}
    >
      <div
        className="gold-border-card"
        style={{
          width: '100%',
          maxWidth: '460px',
          borderRadius: '28px',
          padding: '38px 26px 34px',
          textAlign: 'center',
          position: 'relative',
        }}
      >
        <p
          style={{
            fontSize: '11px',
            letterSpacing: '0.32em',
            textTransform: 'uppercase',
            color: 'rgba(246, 226, 165, 0.78)',
            marginBottom: '16px',
            fontFamily: fontTheme.ui,
          }}
        >
          Shubh Vivah • Royal Invitation
        </p>

        {/* Interlocking Gold Monogram Crest */}
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          style={{
            width: '82px',
            height: '82px',
            margin: '0 auto 18px',
            borderRadius: '50%',
            border: '1.5px solid rgba(212, 175, 55, 0.6)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'radial-gradient(circle, rgba(212, 175, 55, 0.15) 0%, transparent 72%)',
          }}
        >
          <span
            className="gold-gradient-text"
            style={{
              fontFamily: fontTheme.serif,
              fontSize: '26px',
              fontWeight: 600,
              letterSpacing: '0.06em',
            }}
          >
            {initials}
          </span>
        </motion.div>

        <h1
          className="gold-gradient-text"
          style={{
            fontFamily: fontTheme.script,
            fontSize: 'clamp(2.2rem, 7vw, 3.2rem)',
            lineHeight: 1.2,
            fontWeight: 400,
            marginBottom: '6px',
          }}
        >
          {brideName}
        </h1>

        <p
          style={{
            fontFamily: fontTheme.serif,
            fontSize: '15px',
            fontStyle: 'italic',
            color: 'rgba(246, 226, 165, 0.75)',
            margin: '2px 0',
          }}
        >
          weds
        </p>

        <h1
          className="gold-gradient-text"
          style={{
            fontFamily: fontTheme.script,
            fontSize: 'clamp(2.2rem, 7vw, 3.2rem)',
            lineHeight: 1.2,
            fontWeight: 400,
            marginBottom: '16px',
          }}
        >
          {groomName}
        </h1>

        <div
          style={{
            display: 'inline-block',
            padding: '6px 18px',
            borderTop: '1px solid rgba(212, 175, 55, 0.35)',
            borderBottom: '1px solid rgba(212, 175, 55, 0.35)',
            fontFamily: fontTheme.serif,
            fontSize: '15px',
            letterSpacing: '0.16em',
            textTransform: 'uppercase',
            color: '#f6e2a5',
            marginBottom: '26px',
          }}
        >
          {weddingDateLabel}
        </div>

        {/* Interactive Wax Seal Button */}
        <div>
          <motion.button
            type="button"
            onClick={handleOpen}
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.94 }}
            className="seal-glow"
            style={{
              width: '86px',
              height: '86px',
              borderRadius: '50%',
              border: '2px solid rgba(246, 226, 165, 0.65)',
              background: 'radial-gradient(circle at 35% 30%, #be123c 0%, #7f0c27 65%, #4a0616 100%)',
              color: '#f6e2a5',
              cursor: 'pointer',
              display: 'inline-flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '3px',
            }}
          >
            <Sparkles size={18} />
            <span style={{ fontSize: '9px', letterSpacing: '0.18em', fontWeight: 600, textTransform: 'uppercase' }}>
              Unseal
            </span>
          </motion.button>
          <p
            style={{
              marginTop: '12px',
              fontSize: '11px',
              letterSpacing: '0.14em',
              color: 'rgba(251, 244, 230, 0.55)',
              textTransform: 'uppercase',
            }}
          >
            Tap the seal to open invitation
          </p>
        </div>
      </div>
    </motion.div>
  );
}
