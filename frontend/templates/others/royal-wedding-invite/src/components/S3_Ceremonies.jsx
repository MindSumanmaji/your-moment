import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Calendar, MapPin, Sparkles } from 'lucide-react';

export default function S3_Ceremonies({
  ceremonies,
  activeSubIndex,
  isEditorMode,
  onNextStage,
  fontTheme,
}) {
  const [opened, setOpened] = useState(() => new Set([0]));
  const [selectedIdx, setSelectedIdx] = useState(0);

  useEffect(() => {
    if (typeof activeSubIndex === 'number' && activeSubIndex >= 0 && activeSubIndex < ceremonies.length) {
      setSelectedIdx(activeSubIndex);
      setOpened((prev) => new Set(prev).add(activeSubIndex));
    }
  }, [activeSubIndex, ceremonies.length]);

  const handleTapCard = (idx) => {
    setSelectedIdx(idx);
    setOpened((prev) => new Set(prev).add(idx));
  };

  const allOpened = opened.size >= ceremonies.length || isEditorMode;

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
        padding: '64px 18px 24px',
      }}
    >
      <div style={{ textAlign: 'center', marginBottom: '16px' }}>
        <p style={{ fontSize: '10px', letterSpacing: '0.3em', textTransform: 'uppercase', color: '#d4af37', marginBottom: '4px' }}>
          Chapter II • Celebrations
        </p>
        <h2
          className="gold-gradient-text"
          style={{ fontFamily: fontTheme.serif, fontSize: 'clamp(1.55rem, 4.5vw, 2.2rem)', fontWeight: 600 }}
        >
          Tap Each Card to Reveal
        </h2>
      </div>

      <div
        className="royal-scroll-safe"
        style={{
          width: '100%',
          maxWidth: '460px',
          maxHeight: '62vh',
          display: 'flex',
          flexDirection: 'column',
          gap: '12px',
          padding: '2px',
        }}
      >
        {ceremonies.map((c, idx) => {
          const isOpen = opened.has(idx);
          const isSelected = selectedIdx === idx;
          return (
            <motion.div
              key={idx}
              layout
              onClick={() => handleTapCard(idx)}
              className="gold-border-card"
              style={{
                borderRadius: '20px',
                padding: '16px 18px',
                cursor: 'pointer',
                borderColor: isSelected ? 'rgba(246, 226, 165, 0.72)' : 'rgba(212, 175, 55, 0.28)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <div
                    style={{
                      width: '32px',
                      height: '32px',
                      borderRadius: '50%',
                      background: 'rgba(212, 175, 55, 0.14)',
                      border: '1px solid rgba(212, 175, 55, 0.4)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#f6e2a5',
                      fontSize: '12px',
                      fontFamily: fontTheme.serif,
                      fontWeight: 700,
                      flexShrink: 0,
                    }}
                  >
                    0{idx + 1}
                  </div>
                  <h3
                    style={{
                      fontFamily: fontTheme.serif,
                      fontSize: '1.2rem',
                      fontWeight: 600,
                      color: '#f6e2a5',
                    }}
                  >
                    {c.name}
                  </h3>
                </div>
                <span
                  style={{
                    fontSize: '10px',
                    letterSpacing: '0.14em',
                    textTransform: 'uppercase',
                    color: isOpen ? 'rgba(212, 175, 55, 0.85)' : '#f6e2a5',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '4px',
                  }}
                >
                  <Sparkles size={12} />
                  {isOpen ? 'Revealed' : 'Tap'}
                </span>
              </div>

              <AnimatePresence>
                {isOpen && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.25 }}
                    style={{ overflow: 'hidden' }}
                  >
                    <div
                      style={{
                        marginTop: '12px',
                        paddingTop: '12px',
                        borderTop: '1px solid rgba(212, 175, 55, 0.18)',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '6px',
                        fontSize: '13px',
                        color: 'rgba(251, 244, 230, 0.84)',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <Calendar size={14} color="#d4af37" />
                        <span>{c.time}</span>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <MapPin size={14} color="#d4af37" />
                        <span>{c.venue}</span>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>

      <button
        type="button"
        onClick={onNextStage}
        style={{
          marginTop: '18px',
          padding: '12px 24px',
          borderRadius: '999px',
          border: '1px solid rgba(246, 226, 165, 0.55)',
          background: allOpened
            ? 'linear-gradient(135deg, #e7c66c 0%, #b58529 100%)'
            : 'rgba(46, 12, 22, 0.85)',
          color: allOpened ? '#1f080f' : '#f6e2a5',
          fontWeight: 600,
          fontSize: '13px',
          letterSpacing: '0.06em',
          display: 'inline-flex',
          alignItems: 'center',
          gap: '8px',
          cursor: 'pointer',
        }}
      >
        <span>{allOpened ? 'Read Family Invitation' : `Continue (${opened.size}/${ceremonies.length} opened)`}</span>
        <ArrowRight size={15} />
      </button>
    </motion.div>
  );
}
