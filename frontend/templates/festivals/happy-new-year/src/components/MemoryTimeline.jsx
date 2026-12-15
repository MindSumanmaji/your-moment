import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { getNewYearContext } from '../utils/newYear';

const Typewriter = ({ text, isActive }) => {
  const [display, setDisplay] = useState('');
  
  useEffect(() => {
    if (!isActive) { setDisplay(''); return; }
    let i = 0;
    const interval = setInterval(() => {
      setDisplay(text.slice(0, i + 1));
      i++;
      if (i === text.length) clearInterval(interval);
    }, 100);
    return () => clearInterval(interval);
  }, [text, isActive]);

  return <span>{display}</span>;
};

const MemoryTimeline = ({ onNext, previousYear: propPreviousYear, months, images, captions, isEditorMode, activeStateKey, activeSubIndex, isFocused, config }) => {
  const { previousYear: defaultPreviousYear } = getNewYearContext();
  const previousYear = propPreviousYear || defaultPreviousYear;

  const defaultLabels = ['First Spark', 'Spring Bloom', 'Summer Heat', 'Autumn Soul'];
  const defaultTitles = ['Winter Vows', 'Midnight Coffee', 'Summer Peak', 'Golden Hour'];

  const memories = Array.from({ length: 4 }).map((_, i) => {
    const defaultMonths = ['FEB', 'MAY', 'AUG', 'NOV'];
    const defaultImages = [
      '/templates/festivals/happy-new-year/memory1.png',
      '/templates/festivals/happy-new-year/memory2.png',
      '/templates/festivals/happy-new-year/memory3.png',
      '/templates/festivals/happy-new-year/memory4.png'
    ];
    const defaultCaptions = [
      'The year started with quiet promises and cold mornings.',
      'The best conversations always happened after 2 AM.',
      'A weekend that felt like a lifetime in the best way.',
      'And the best is yet to come...'
    ];

    return {
      id: i + 1,
      month: (months && months[i] !== undefined) ? months[i] : defaultMonths[i],
      media: (images && images[i] !== undefined) ? images[i] : defaultImages[i],
      content: (captions && captions[i] !== undefined) ? captions[i] : defaultCaptions[i],
      label: defaultLabels[i],
      title: defaultTitles[i]
    };
  });

  const [activeIdx, setActiveIdx] = useState(0); // Start with the first item in center
  const [selected, setSelected] = useState(null);

  // Auto-scroll timeline to active item when editing
  useEffect(() => {
    if (isEditorMode) {
      if ((activeStateKey === 'memoryMonths' || activeStateKey === 'memoryImages' || activeStateKey === 'memoryCaptions') && activeSubIndex !== undefined && activeSubIndex !== null) {
        setActiveIdx(activeSubIndex);
        if (activeStateKey === 'memoryCaptions' && isFocused) {
          // Find the corresponding memory based on index
          const activeMemory = Array.from({ length: 4 }).map((_, i) => ({
             id: i + 1,
             media: (images && images[i] !== undefined) ? images[i] : '',
             content: (captions && captions[i] !== undefined) ? captions[i] : ''
          }))[activeSubIndex];
          setSelected(activeMemory);
        } else {
          setSelected(null);
        }
      }
    }
  }, [isEditorMode, isFocused, activeStateKey, activeSubIndex, images, captions]);

  const ITEM_WIDTH = 280; // Slightly more gap for larger scale

  return (
    <div style={{
      width: '100%', height: '100vh', display: 'flex', flexDirection: 'column', 
      justifyContent: 'center', background: 'transparent',
      overflow: 'hidden', position: 'relative'
    }}>
      {/* Background Particles */}
      {Array.from({ length: 15 }).map((_, i) => (
        <motion.div
          key={i}
          style={{
            position: 'absolute',
            width: Math.random() * 3 + 'px', height: Math.random() * 3 + 'px',
            background: i % 2 === 0 ? '#D4AF37' : '#fff',
            top: Math.random() * 100 + '%', left: Math.random() * 100 + '%',
            filter: 'blur(1px)', opacity: 0.3,
          }}
          animate={{ y: [0, -40, 0], opacity: [0.1, 0.4, 0.1] }}
          transition={{ duration: 5 + Math.random() * 5, repeat: Infinity }}
        />
      ))}

      {/* Title Section */}
      <motion.div 
        initial={{ opacity: 0, y: 16 }} 
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: isEditorMode ? 0 : 0.9, ease: [0.25, 0.46, 0.45, 0.94], delay: isEditorMode ? 0 : 0.2 }}
        style={{ textAlign: 'center', marginBottom: '120px', marginTop: '40px', position: 'relative', zIndex: 10 }}>
        <p style={{ fontSize: '9px', fontWeight: 600, letterSpacing: '0.6em', textTransform: 'uppercase', color: 'rgba(212, 175, 55, 0.6)', marginBottom: '1.5rem' }}>
          Chapters of {previousYear}
        </p>
        <h1 style={{ 
          fontFamily: '"Cormorant Garamond", serif',
          fontSize: 'clamp(2.5rem, 6vw, 4.5rem)', 
          color: '#fff', letterSpacing: '-0.01em', marginBottom: '1rem'
        }}>
          Moments We{' '}
          <span style={{ color: '#D4AF37' }}>Lived</span>
        </h1>
      </motion.div>

      {/* Carousel Container */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: isEditorMode ? 0 : 1.2, delay: isEditorMode ? 0 : 0.3, ease: 'easeOut' }}
        style={{ position: 'relative', width: '100%', height: '450px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}
      >
        <motion.div 
          animate={{ x: (memories.length * ITEM_WIDTH) / 2 - (activeIdx * ITEM_WIDTH) - ITEM_WIDTH / 2 }}
          transition={isEditorMode ? { duration: 0.2 } : { type: 'spring', stiffness: 180, damping: 28 }}
          style={{ display: 'flex', gap: '0', alignItems: 'center', position: 'relative', zIndex: 10 }}
        >
          {memories.map((m, i) => {
            const isActive = activeIdx === i;
            const isEditingImage = isEditorMode && isFocused && activeStateKey === 'memoryImages' && activeSubIndex === i;
            const isEditingMonth = isEditorMode && isFocused && activeStateKey === 'memoryMonths' && activeSubIndex === i;
            const customImgStyle = config?.memoryImagesStyles?.[i] || config?.imagesStyles?.[i] || {};

            return (
              <motion.div key={m.id}
                initial={{ opacity: 0, y: 40, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: isEditorMode ? 0 : 0.8, delay: isEditorMode ? 0 : 0.4 + i * 0.15, ease: [0.25, 0.46, 0.45, 0.94] }}
                onClick={() => setActiveIdx(i)}
                style={{ 
                  width: ITEM_WIDTH + 'px',
                  display: 'flex', flexDirection: 'column', alignItems: 'center',
                  cursor: 'pointer',
                  position: 'relative'
                }}
              >
                <div style={{ position: 'relative' }}>
                  {/* Month Label Overlay */}
                  <AnimatePresence>
                    {isActive && (
                      <motion.div
                        initial={{ opacity: 0, x: -20, rotate: -10 }}
                        animate={{ 
                          opacity: 1, 
                          x: -60, 
                          y: -180,
                          rotate: -10 
                        }}
                        exit={{ opacity: 0 }}
                        className={isEditingMonth ? 'editor-highlight month-highlight-fix' : ''}
                        style={{
                          position: 'absolute', top: '0', left: '0',
                          background: 'rgba(212,175,55,0.9)', color: '#000',
                          padding: '6px 20px', borderRadius: '4px',
                          fontFamily: '"Cormorant Garamond", serif', fontWeight: 800,
                          fontSize: '22px', letterSpacing: '0.05em',
                          boxShadow: '0 10px 30px rgba(0,0,0,0.4)',
                          zIndex: 1100
                        }}
                      >
                        <Typewriter text={m.month} isActive={isActive} />
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <motion.div
                    animate={{ 
                      scale: isActive ? 1.8 : 0.7,
                      y: isActive ? -110 : 0,
                      opacity: isActive ? 1 : 0.4,
                      zIndex: isActive ? 20 : 10,
                    }}
                    transition={{ duration: 0.6 }}
                    className={isEditingImage ? 'active-edit-highlight' : ''}
                    style={{
                      width: '160px',
                      height: '160px',
                      borderRadius: '50%',
                      background: 'rgba(255,255,255,0.05)',
                      border: isActive ? '2px solid #D4AF37' : '1px solid rgba(255,255,255,0.1)',
                      position: 'relative', overflow: 'hidden',
                      boxShadow: isActive ? '0 40px 80px rgba(0,0,0,0.7), 0 0 50px rgba(212,175,55,0.3)' : 'none',
                    }}
                  >
                    {m.media ? (
                      <img src={m.media} alt={m.month} style={{ width: '100%', height: '100%', objectFit: 'cover', ...customImgStyle }} />
                    ) : (
                      <div className="skeleton-placeholder" style={{ width: '100%', height: '100%', ...customImgStyle }}>
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'rgba(212, 175, 55, 0.25)' }}>
                          <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                          <circle cx="8.5" cy="8.5" r="1.5"></circle>
                          <polyline points="21 15 16 10 5 21"></polyline>
                        </svg>
                      </div>
                    )}
                    <div style={{ position: 'absolute', inset: 0, background: isActive ? 'transparent' : 'rgba(0,0,0,0.4)' }} />
                  </motion.div>
                </div>

                {/* Navigation Controls Only for Active Item */}
                <motion.div 
                  animate={{ opacity: isActive ? 1 : 0, y: isActive ? -20 : 20 }}
                  style={{ textAlign: 'center', marginTop: '30px', pointerEvents: isActive ? 'auto' : 'none' }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '20px' }}>
                    {/* Only show navigation if NOT the last item of the entire section or if we want specific behavior */}
                    {!(activeIdx === memories.length - 1) ? (
                      <>
                        <button 
                          onClick={(e) => { e.stopPropagation(); setActiveIdx(p => Math.max(0, p - 1)); }}
                          disabled={activeIdx === 0}
                          style={{
                            width: '40px', height: '40px', borderRadius: '50%',
                            background: 'rgba(212,175,55,0.15)', border: '1px solid rgba(212,175,55,0.5)',
                            color: '#fff', cursor: activeIdx === 0 ? 'default' : 'pointer',
                            opacity: activeIdx === 0 ? 0.2 : 1, transition: 'all 0.3s ease',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            fontSize: '16px'
                          }}
                        >
                          ←
                        </button>

                        <button 
                          onClick={(e) => { e.stopPropagation(); setSelected(m); }}
                          style={{
                            padding: '10px 24px', background: 'rgba(212,175,55,0.2)',
                            border: '1px solid #D4AF37', borderRadius: '100px',
                            color: '#fff', fontSize: '10px', fontWeight: 700, letterSpacing: '0.15em',
                            cursor: 'pointer', backdropFilter: 'blur(10px)', textTransform: 'uppercase'
                          }}
                        >
                          View Story
                        </button>

                        <button 
                          onClick={(e) => { e.stopPropagation(); setActiveIdx(p => Math.min(memories.length - 1, p + 1)); }}
                          style={{
                            width: '40px', height: '40px', borderRadius: '50%',
                            background: 'rgba(212,175,55,0.15)', border: '1px solid rgba(212,175,55,0.5)',
                            color: '#fff', cursor: 'pointer',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            fontSize: '16px'
                          }}
                        >
                          →
                        </button>
                      </>
                    ) : (
                      <motion.button
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        whileHover={{ scale: 1.05, background: 'rgba(212,175,55,0.3)' }}
                        whileTap={{ scale: 0.95 }}
                        onClick={onNext}
                        style={{
                          padding: '14px 40px',
                          background: 'rgba(212,175,55,0.2)',
                          backdropFilter: 'blur(20px)',
                          border: '2px solid #D4AF37',
                          borderRadius: '100px',
                          color: '#fff',
                          fontSize: '12px', fontWeight: 700,
                          letterSpacing: '0.2em',
                          cursor: 'pointer',
                          display: 'flex', alignItems: 'center', gap: '12px',
                          boxShadow: '0 0 40px rgba(212,175,55,0.3)',
                          textTransform: 'uppercase'
                        }}
                      >
                        Read My Letter <span>→</span>
                      </motion.button>
                    )}
                  </div>
                </motion.div>
              </motion.div>
            );
          })}
        </motion.div>
      </motion.div>

      {/* Cinematic Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            style={{
              position: 'fixed', inset: 0, zIndex: 120,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              padding: '24px', background: 'rgba(0,0,0,0.9)', backdropFilter: 'blur(40px)',
            }}>
            <motion.div initial={{ scale: 0.95, y: 30 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.95, y: 30 }}
              style={{
                maxWidth: '700px', width: '100%', background: 'rgba(255,255,255,0.02)',
                border: '1px solid rgba(255,255,255,0.1)', borderRadius: '24px', padding: '40px',
                position: 'relative', boxShadow: '0 50px 100px rgba(0,0,0,0.8)'
              }}>
              <button onClick={() => setSelected(null)} style={{ position: 'absolute', top: '24px', right: '24px', background: 'none', border: 'none', color: '#fff', cursor: 'pointer', fontSize: '20px' }}>✕</button>
              {selected.media && (
                <img src={selected.media} alt="" style={{ width: '100%', height: '300px', objectFit: 'cover', borderRadius: '16px', marginBottom: '24px' }} />
              )}
              <p 
                className={isEditorMode && isFocused && activeStateKey === 'memoryCaptions' && activeSubIndex === (selected.id - 1) ? 'editor-highlight' : ''}
                style={{ color: 'rgba(255,255,255,0.5)', lineHeight: 1.8, padding: '10px' }}
              >
                {selected.content}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Vignette removed for bright background */}
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 5 }} />
    </div>
  );
};

export default MemoryTimeline;
