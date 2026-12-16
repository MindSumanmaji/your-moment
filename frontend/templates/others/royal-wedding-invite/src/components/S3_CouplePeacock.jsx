import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import TempleFrame from './TempleFrame';

function renderScriptName(name) {
  if (!name || !name.includes('A')) return name;
  return name.split(/(\s+)/).map((part, i) =>
    part.startsWith('A') ? (
      <span key={i}>
        <span style={{ fontStyle: 'italic', fontFamily: 'var(--km-font-serif)', fontSize: '0.92em' }}>A</span>
        {part.slice(1)}
      </span>
    ) : (
      part
    )
  );
}

export default function S3_CouplePeacock({
  groomName,
  brideName,
  groomParents,
  brideParents,
  groomPhoto,
  bridePhoto,
  groomPhotoStyle,
  bridePhotoStyle,
  activeStateKey,
  activeSubIndex,
  onNextStage,
  fontTheme,
}) {
  const [activePerson, setActivePerson] = useState('groom');

  useEffect(() => {
    if (activeStateKey === 'couplePhotos') {
      if (activeSubIndex === 1) setActivePerson('bride');
      else setActivePerson('groom');
    } else if (activeStateKey === 'brideName' || activeStateKey === 'brideParents') {
      setActivePerson('bride');
    } else if (activeStateKey === 'groomName' || activeStateKey === 'groomParents') {
      setActivePerson('groom');
    }
  }, [activeStateKey, activeSubIndex]);

  const people = {
    groom: {
      key: 'groom',
      role: 'The Groom',
      name: groomName,
      label: 'Son of',
      parents: groomParents,
      photo: groomPhoto,
      style: groomPhotoStyle,
      mirror: false,
    },
    bride: {
      key: 'bride',
      role: 'The Bride',
      name: brideName,
      label: 'Daughter of',
      parents: brideParents,
      photo: bridePhoto,
      style: bridePhotoStyle,
      mirror: true,
    },
  };

  const current = people[activePerson];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.45 }}
      style={{ width: '100%', height: '100%' }}
    >
      <TempleFrame>
        <div
          style={{
            width: '100%',
            maxWidth: '640px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            paddingTop: '24px',
          }}
        >
          <h2
            style={{
              fontFamily: fontTheme.heading,
              fontSize: 'clamp(1.35rem, 4.8vw, 2rem)',
              color: '#711433',
              marginBottom: '2px',
            }}
          >
            The Couple
          </h2>
          <p
            style={{
              fontFamily: fontTheme.serif,
              fontSize: 'clamp(0.85rem, 2.8vw, 1rem)',
              color: '#3f4a26',
              marginBottom: '14px',
            }}
          >
            Two families, many blessings, one timeless celebration.
          </p>

          {/* Toggle Pills between Groom & Bride */}
          <div
            style={{
              display: 'inline-flex',
              padding: '4px',
              borderRadius: '999px',
              background: 'rgba(201, 147, 47, 0.16)',
              border: '1px solid rgba(201, 147, 47, 0.45)',
              marginBottom: '14px',
              gap: '4px',
            }}
          >
            {(['groom', 'bride']).map((k) => {
              const selected = activePerson === k;
              return (
                <button
                  key={k}
                  type="button"
                  onClick={() => setActivePerson(k)}
                  style={{
                    padding: '6px 18px',
                    borderRadius: '999px',
                    border: 'none',
                    background: selected ? '#711433' : 'transparent',
                    color: selected ? '#fbeeb8' : '#711433',
                    fontFamily: fontTheme.heading,
                    fontSize: '11px',
                    letterSpacing: '0.16em',
                    textTransform: 'uppercase',
                    cursor: 'pointer',
                    transition: 'all 0.25s ease',
                  }}
                >
                  {k === 'groom' ? 'The Groom' : 'The Bride'}
                </button>
              );
            })}
          </div>

          {/* Peacock-on-Arch Masked Portrait Card */}
          <AnimatePresence mode="wait">
            <motion.div
              key={current.key}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35 }}
              style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}
            >
              <div className={`km-couple__card ${current.mirror ? 'km-couple__card--mirror' : ''}`}>
                <div className="km-couple__halo" aria-hidden="true" />
                <div className="km-couple__photo-window">
                  <img
                    className="km-couple__photo"
                    src={current.photo}
                    alt={current.name}
                    style={current.style}
                  />
                </div>
                <img
                  className="km-couple__ornament"
                  src="/templates/others/royal-wedding-invite/peacock-arch.webp"
                  alt=""
                  aria-hidden="true"
                />
              </div>

              <h3
                style={{
                  fontFamily: fontTheme.script,
                  fontSize: 'clamp(1.65rem, 5.5vw, 2.2rem)',
                  color: '#9a1b41',
                  marginTop: '10px',
                  lineHeight: 1.15,
                  fontWeight: 400,
                }}
              >
                {renderScriptName(current.name)}
              </h3>

              {current.parents && (
                <>
                  <p
                    style={{
                      fontFamily: fontTheme.heading,
                      fontSize: '10px',
                      letterSpacing: '0.2em',
                      textTransform: 'uppercase',
                      color: '#9a1b41',
                      marginTop: '4px',
                    }}
                  >
                    {current.label}
                  </p>
                  <p
                    style={{
                      fontFamily: fontTheme.serif,
                      fontSize: 'clamp(0.88rem, 2.8vw, 1rem)',
                      color: '#3f4a26',
                      maxWidth: '30ch',
                    }}
                  >
                    {current.parents}
                  </p>
                </>
              )}
            </motion.div>
          </AnimatePresence>

          <img
            src="/templates/others/royal-wedding-invite/gold-divider.webp"
            alt=""
            aria-hidden="true"
            style={{ width: 'min(58%, 220px)', height: 'auto', margin: '10px 0 12px', opacity: 0.85 }}
          />

          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', justifyContent: 'center' }}>
            {activePerson === 'groom' && (
              <button
                type="button"
                onClick={() => setActivePerson('bride')}
                style={{
                  padding: '9px 18px',
                  borderRadius: '999px',
                  border: '1px solid rgba(113, 20, 51, 0.35)',
                  background: 'rgba(251, 238, 184, 0.9)',
                  color: '#711433',
                  fontFamily: fontTheme.heading,
                  fontSize: '11px',
                  letterSpacing: '0.16em',
                  textTransform: 'uppercase',
                  cursor: 'pointer',
                }}
              >
                View Bride &rarr;
              </button>
            )}

            <button type="button" onClick={onNextStage} className="km-pill-cta">
              <span className="km-pill-cta__inner" style={{ fontFamily: fontTheme.heading }}>
                <span>Wedding Ceremonies</span>
                <ArrowRight size={14} />
              </span>
            </button>
          </div>
        </div>
      </TempleFrame>
    </motion.div>
  );
}
