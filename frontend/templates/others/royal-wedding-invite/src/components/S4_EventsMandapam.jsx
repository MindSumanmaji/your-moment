import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Calendar, MapPin, Sparkles, ScrollText } from 'lucide-react';
import TempleFrame from './TempleFrame';

export default function S4_EventsMandapam({
  ceremonies,
  letterHeader,
  letterBody,
  activeSubIndex,
  activeStateKey,
  onNextStage,
  fontTheme,
}) {
  const [opened, setOpened] = useState(() => new Set([0]));
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [showNote, setShowNote] = useState(false);

  useEffect(() => {
    if (activeStateKey === 'letterHeader' || activeStateKey === 'letterBody') {
      setShowNote(true);
    } else if (
      (activeStateKey === 'ceremonyNames' || activeStateKey === 'ceremonyTimes' || activeStateKey === 'ceremonyVenues') &&
      typeof activeSubIndex === 'number' &&
      activeSubIndex >= 0 &&
      activeSubIndex < ceremonies.length
    ) {
      setShowNote(false);
      setSelectedIdx(activeSubIndex);
      setOpened((prev) => new Set(prev).add(activeSubIndex));
    }
  }, [activeStateKey, activeSubIndex, ceremonies.length]);

  const handleTapCard = (idx) => {
    setSelectedIdx(idx);
    setOpened((prev) => new Set(prev).add(idx));
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.45 }}
      style={{ width: '100%', height: '100%' }}
    >
      <TempleFrame showToranam>
        <div
          style={{
            width: '100%',
            maxWidth: '500px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            paddingTop: '48px',
          }}
        >
          <p
            style={{
              fontFamily: fontTheme.heading,
              fontSize: '10px',
              letterSpacing: '0.26em',
              textTransform: 'uppercase',
              color: '#9a1b41',
              marginBottom: '2px',
            }}
          >
            Shubh Karyakram
          </p>
          <h2
            style={{
              fontFamily: fontTheme.heading,
              fontSize: 'clamp(1.3rem, 4.6vw, 1.9rem)',
              color: '#711433',
              marginBottom: '12px',
              textAlign: 'center',
            }}
          >
            {showNote ? 'Family Invitation' : 'Ceremonies & Rituals'}
          </h2>

          {/* Switch between Ceremonies & Family Blessing Note */}
          <div
            style={{
              display: 'inline-flex',
              padding: '4px',
              borderRadius: '999px',
              background: 'rgba(201, 147, 47, 0.16)',
              border: '1px solid rgba(201, 147, 47, 0.45)',
              marginBottom: '12px',
              gap: '4px',
            }}
          >
            <button
              type="button"
              onClick={() => setShowNote(false)}
              style={{
                padding: '6px 14px',
                borderRadius: '999px',
                border: 'none',
                background: !showNote ? '#711433' : 'transparent',
                color: !showNote ? '#fbeeb8' : '#711433',
                fontFamily: fontTheme.heading,
                fontSize: '10.5px',
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                cursor: 'pointer',
              }}
            >
              Ceremonies ({opened.size}/{ceremonies.length})
            </button>
            <button
              type="button"
              onClick={() => setShowNote(true)}
              style={{
                padding: '6px 14px',
                borderRadius: '999px',
                border: 'none',
                background: showNote ? '#711433' : 'transparent',
                color: showNote ? '#fbeeb8' : '#711433',
                fontFamily: fontTheme.heading,
                fontSize: '10.5px',
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '5px',
              }}
            >
              <ScrollText size={12} />
              <span>Blessing Note</span>
            </button>
          </div>

          <AnimatePresence mode="wait">
            {!showNote ? (
              <motion.div
                key="ceremonies"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                className="km-scroll-safe"
                style={{
                  width: '100%',
                  maxHeight: '50vh',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '10px',
                }}
              >
                {ceremonies.map((c, idx) => {
                  const isOpen = opened.has(idx);
                  const isSel = selectedIdx === idx;
                  return (
                    <div
                      key={idx}
                      onClick={() => handleTapCard(idx)}
                      style={{
                        background: isSel ? 'rgba(255, 250, 224, 0.94)' : 'rgba(251, 238, 184, 0.78)',
                        border: `1.5px solid ${isSel ? '#c9932f' : 'rgba(201, 147, 47, 0.42)'}`,
                        borderRadius: '18px',
                        padding: '13px 16px',
                        cursor: 'pointer',
                        boxShadow: '0 8px 20px rgba(43, 22, 8, 0.08)',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                          <span
                            style={{
                              width: '28px',
                              height: '28px',
                              borderRadius: '50%',
                              background: '#711433',
                              color: '#fbeeb8',
                              fontFamily: fontTheme.heading,
                              fontSize: '11px',
                              display: 'inline-flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              flexShrink: 0,
                            }}
                          >
                            0{idx + 1}
                          </span>
                          <h3 style={{ fontFamily: fontTheme.heading, fontSize: '1.05rem', color: '#711433' }}>
                            {c.name}
                          </h3>
                        </div>
                        <span style={{ fontSize: '10px', color: '#9a1b41', textTransform: 'uppercase', letterSpacing: '0.14em', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                          <Sparkles size={11} />
                          {isOpen ? 'Opened' : 'Tap'}
                        </span>
                      </div>

                      {isOpen && (
                        <div
                          style={{
                            marginTop: '9px',
                            paddingTop: '9px',
                            borderTop: '1px solid rgba(201, 147, 47, 0.28)',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '4px',
                            fontSize: '13px',
                            color: '#2b1608',
                          }}
                        >
                          <div style={{ display: 'flex', alignItems: 'center', gap: '7px' }}>
                            <Calendar size={13} color="#9a1b41" />
                            <span>{c.time}</span>
                          </div>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '7px' }}>
                            <MapPin size={13} color="#9a1b41" />
                            <span style={{ color: '#3f4a26' }}>{c.venue}</span>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </motion.div>
            ) : (
              <motion.div
                key="note"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                className="km-scroll-safe"
                style={{
                  width: '100%',
                  maxHeight: '50vh',
                  background: 'rgba(255, 250, 224, 0.92)',
                  border: '1.5px solid rgba(201, 147, 47, 0.55)',
                  borderRadius: '20px',
                  padding: '22px 20px',
                  textAlign: 'center',
                  boxShadow: '0 14px 30px rgba(43, 22, 8, 0.12)',
                }}
              >
                <h3
                  style={{
                    fontFamily: fontTheme.script,
                    fontSize: 'clamp(1.5rem, 4.5vw, 2rem)',
                    color: '#9a1b41',
                    marginBottom: '10px',
                    fontWeight: 400,
                  }}
                >
                  {letterHeader}
                </h3>
                {(letterBody || '').split('\n').filter(Boolean).map((line, i) => (
                  <p
                    key={i}
                    style={{
                      fontFamily: fontTheme.serif,
                      fontSize: '1.05rem',
                      lineHeight: 1.6,
                      color: '#2b1608',
                      marginBottom: '8px',
                    }}
                  >
                    {line}
                  </p>
                ))}
              </motion.div>
            )}
          </AnimatePresence>

          <button type="button" onClick={onNextStage} className="km-pill-cta" style={{ marginTop: '16px' }}>
            <span className="km-pill-cta__inner" style={{ fontFamily: fontTheme.heading }}>
              <span>Couple Gallery</span>
              <ArrowRight size={14} />
            </span>
          </button>
        </div>
      </TempleFrame>
    </motion.div>
  );
}
