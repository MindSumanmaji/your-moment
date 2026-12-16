import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight, Heart } from 'lucide-react';
import TempleFrame from './TempleFrame';

export default function S5_GalleryDeck({
  stories,
  activeSubIndex,
  onNextStage,
  fontTheme,
}) {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    if (typeof activeSubIndex === 'number' && activeSubIndex >= 0 && activeSubIndex < stories.length) {
      setIdx(activeSubIndex);
    }
  }, [activeSubIndex, stories.length]);

  const current = stories[idx] || stories[0];
  const step = (delta) => setIdx((prev) => (prev + delta + stories.length) % stories.length);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.45 }}
      style={{ width: '100%', height: '100%' }}
    >
      <TempleFrame showScenery>
        <div
          style={{
            width: '100%',
            maxWidth: '420px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            paddingTop: '24px',
          }}
        >
          <p
            style={{
              fontFamily: fontTheme.heading,
              fontSize: '10px',
              letterSpacing: '0.28em',
              textTransform: 'uppercase',
              color: '#9a1b41',
              marginBottom: '2px',
            }}
          >
            Captured Memories
          </p>
          <h2
            style={{
              fontFamily: fontTheme.heading,
              fontSize: 'clamp(1.3rem, 4.6vw, 1.85rem)',
              color: '#711433',
              marginBottom: '12px',
              textAlign: 'center',
            }}
          >
            Our Journey Together
          </h2>

          <AnimatePresence mode="wait">
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: 18 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -18 }}
              transition={{ duration: 0.3 }}
              onClick={() => step(1)}
              style={{
                width: '100%',
                background: 'rgba(255, 250, 224, 0.94)',
                border: '1.5px solid rgba(201, 147, 47, 0.55)',
                borderRadius: '22px',
                padding: '12px 12px 16px',
                boxShadow: '0 18px 40px rgba(43, 22, 8, 0.16)',
                cursor: 'pointer',
              }}
            >
              <div
                style={{
                  width: '100%',
                  aspectRatio: '4 / 3',
                  borderRadius: '14px',
                  overflow: 'hidden',
                  border: '1px solid rgba(201, 147, 47, 0.35)',
                  position: 'relative',
                }}
              >
                <img
                  src={current.image}
                  alt={current.title}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', ...(current.imageStyle || {}) }}
                />
                <span
                  style={{
                    position: 'absolute',
                    top: '8px',
                    right: '8px',
                    background: 'rgba(113, 20, 51, 0.85)',
                    color: '#fbeeb8',
                    fontSize: '10px',
                    fontFamily: fontTheme.heading,
                    letterSpacing: '0.12em',
                    padding: '4px 10px',
                    borderRadius: '999px',
                  }}
                >
                  {idx + 1} / {stories.length}
                </span>
              </div>

              <div style={{ textAlign: 'center', padding: '12px 6px 2px' }}>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: '#711433', marginBottom: '4px' }}>
                  <Heart size={13} fill="#9a1b41" color="#9a1b41" />
                  <span style={{ fontFamily: fontTheme.heading, fontSize: '1.08rem' }}>{current.title}</span>
                </div>
                <p style={{ fontFamily: fontTheme.serif, fontSize: '0.96rem', lineHeight: 1.45, color: '#3f4a26' }}>
                  {current.caption}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%', marginTop: '12px' }}>
            <button
              type="button"
              onClick={() => step(-1)}
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '50%',
                border: '1px solid rgba(113, 20, 51, 0.35)',
                background: 'rgba(255, 250, 224, 0.9)',
                color: '#711433',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
              }}
            >
              <ChevronLeft size={16} />
            </button>

            <div style={{ display: 'flex', gap: '7px' }}>
              {stories.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setIdx(i)}
                  style={{
                    width: i === idx ? '20px' : '8px',
                    height: '8px',
                    borderRadius: '999px',
                    border: 'none',
                    background: i === idx ? '#711433' : 'rgba(113, 20, 51, 0.25)',
                    cursor: 'pointer',
                  }}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={() => step(1)}
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '50%',
                border: '1px solid rgba(113, 20, 51, 0.35)',
                background: 'rgba(255, 250, 224, 0.9)',
                color: '#711433',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
              }}
            >
              <ChevronRight size={16} />
            </button>
          </div>

          <button type="button" onClick={onNextStage} className="km-pill-cta" style={{ marginTop: '14px' }}>
            <span className="km-pill-cta__inner" style={{ fontFamily: fontTheme.heading }}>
              <span>Muhurtham Countdown</span>
              <ArrowRight size={14} />
            </span>
          </button>
        </div>
      </TempleFrame>
    </motion.div>
  );
}
