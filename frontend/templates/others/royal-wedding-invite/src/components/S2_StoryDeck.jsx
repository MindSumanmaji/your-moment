import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight, Heart } from 'lucide-react';

export default function S2_StoryDeck({
  stories,
  activeSubIndex,
  isEditorMode,
  onNextStage,
  fontTheme,
}) {
  const [cardIdx, setCardIdx] = useState(0);
  const [visited, setVisited] = useState(() => new Set([0]));

  useEffect(() => {
    if (typeof activeSubIndex === 'number' && activeSubIndex >= 0 && activeSubIndex < stories.length) {
      setCardIdx(activeSubIndex);
    }
  }, [activeSubIndex, stories.length]);

  const current = stories[cardIdx] || stories[0];
  const allViewed = visited.size >= stories.length || isEditorMode;

  const goTo = (nextIdx) => {
    const safe = (nextIdx + stories.length) % stories.length;
    setCardIdx(safe);
    setVisited((prev) => new Set(prev).add(safe));
  };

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
      <div style={{ textAlign: 'center', marginBottom: '14px' }}>
        <p style={{ fontSize: '10px', letterSpacing: '0.3em', textTransform: 'uppercase', color: '#d4af37', marginBottom: '4px' }}>
          Chapter I • Our Story
        </p>
        <h2
          className="gold-gradient-text"
          style={{ fontFamily: fontTheme.serif, fontSize: 'clamp(1.55rem, 4.5vw, 2.2rem)', fontWeight: 600 }}
        >
          Moments That Led Us Here
        </h2>
      </div>

      {/* Interactive Story Card */}
      <div style={{ width: '100%', maxWidth: '400px', position: 'relative' }}>
        <AnimatePresence mode="wait">
          <motion.div
            key={cardIdx}
            initial={{ opacity: 0, x: 24, rotate: 1.5 }}
            animate={{ opacity: 1, x: 0, rotate: 0 }}
            exit={{ opacity: 0, x: -24, rotate: -1.5 }}
            transition={{ duration: 0.35 }}
            onClick={() => goTo(cardIdx + 1)}
            className="gold-border-card"
            style={{
              borderRadius: '24px',
              padding: '14px 14px 20px',
              cursor: 'pointer',
            }}
          >
            <div
              style={{
                width: '100%',
                aspectRatio: '4 / 3',
                borderRadius: '16px',
                overflow: 'hidden',
                background: '#120509',
                border: '1px solid rgba(212, 175, 55, 0.25)',
                position: 'relative',
              }}
            >
              <img
                src={current.image}
                alt={current.title}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  ...(current.imageStyle || {}),
                }}
              />
              <span
                style={{
                  position: 'absolute',
                  top: '10px',
                  right: '10px',
                  background: 'rgba(18, 5, 9, 0.78)',
                  border: '1px solid rgba(212, 175, 55, 0.45)',
                  color: '#f6e2a5',
                  fontSize: '10px',
                  letterSpacing: '0.14em',
                  padding: '4px 10px',
                  borderRadius: '999px',
                  backdropFilter: 'blur(6px)',
                }}
              >
                {cardIdx + 1} / {stories.length}
              </span>
            </div>

            <div style={{ padding: '14px 8px 2px', textAlign: 'center' }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: '#f6e2a5', marginBottom: '6px' }}>
                <Heart size={13} fill="#d4af37" color="#d4af37" />
                <span style={{ fontFamily: fontTheme.serif, fontSize: '1.25rem', fontWeight: 600 }}>
                  {current.title}
                </span>
              </div>
              <p
                style={{
                  fontFamily: fontTheme.ui,
                  fontSize: '13px',
                  lineHeight: 1.55,
                  color: 'rgba(251, 244, 230, 0.8)',
                }}
              >
                {current.caption}
              </p>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Card Navigation Controls */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginTop: '14px',
            gap: '10px',
          }}
        >
          <button
            type="button"
            onClick={() => goTo(cardIdx - 1)}
            style={{
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              border: '1px solid rgba(212, 175, 55, 0.35)',
              background: 'rgba(30, 7, 14, 0.8)',
              color: '#f6e2a5',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
            }}
          >
            <ChevronLeft size={18} />
          </button>

          <div style={{ display: 'flex', gap: '8px' }}>
            {stories.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => goTo(i)}
                aria-label={`View memory ${i + 1}`}
                style={{
                  width: i === cardIdx ? '24px' : '9px',
                  height: '9px',
                  borderRadius: '999px',
                  border: 'none',
                  background: i === cardIdx ? '#d4af37' : visited.has(i) ? 'rgba(212, 175, 55, 0.5)' : 'rgba(255,255,255,0.2)',
                  cursor: 'pointer',
                  transition: 'all 0.25s ease',
                }}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={() => goTo(cardIdx + 1)}
            style={{
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              border: '1px solid rgba(212, 175, 55, 0.35)',
              background: 'rgba(30, 7, 14, 0.8)',
              color: '#f6e2a5',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
            }}
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>

      {/* Continue CTA */}
      <button
        type="button"
        onClick={onNextStage}
        style={{
          marginTop: '18px',
          padding: '12px 24px',
          borderRadius: '999px',
          border: '1px solid rgba(246, 226, 165, 0.55)',
          background: allViewed
            ? 'linear-gradient(135deg, #e7c66c 0%, #b58529 100%)'
            : 'rgba(46, 12, 22, 0.85)',
          color: allViewed ? '#1f080f' : '#f6e2a5',
          fontWeight: 600,
          fontSize: '13px',
          letterSpacing: '0.06em',
          display: 'inline-flex',
          alignItems: 'center',
          gap: '8px',
          cursor: 'pointer',
          transition: 'all 0.3s ease',
        }}
      >
        <span>{allViewed ? 'Reveal Wedding Events' : `Tap cards (${visited.size}/${stories.length}) or Skip`}</span>
        <ArrowRight size={15} />
      </button>
    </motion.div>
  );
}
