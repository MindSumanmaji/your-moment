import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { getNewYearContext } from '../utils/newYear';
import { LETTER_GREETING } from '../utils/siteText';

const getLetterContent = ({ previousYear, welcomeYear }) => `${LETTER_GREETING}

Thank you for being my greatest blessing in ${previousYear}. Through every storm and every smile, you were my home.

As ${welcomeYear} begins, I wish you endless joy, warm mornings, and every dream you deserve. 🌻

Happy New Year — here's to us, always.

With all my love,`;

const TypewriterLetter = ({ text, onComplete, isEditorMode }) => {
  const [display, setDisplay] = useState('');
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  useEffect(() => {
    if (isEditorMode) {
      setDisplay(text);
      onCompleteRef.current();
      return;
    }

    let i = 0;
    let cancelled = false;

    const interval = setInterval(() => {
      if (cancelled) return;
      i++;
      setDisplay(text.slice(0, i));
      if (i >= text.length) {
        clearInterval(interval);
        setTimeout(() => {
          if (!cancelled) onCompleteRef.current();
        }, 800);
      }
    }, 35);

    return () => {
      cancelled = true;
      clearInterval(interval);
    };
  }, [text, isEditorMode]);

  return <span style={{ whiteSpace: 'pre-wrap' }}>{display}</span>;
};

const PhotoCinema = ({ onNext, previousYear: propPreviousYear, welcomeYear: propWelcomeYear, letterGreeting: propLetterGreeting, letterBody: propLetterBody, isEditorMode, activeStateKey, isFocused }) => {
  const yearContext = getNewYearContext();
  const previousYear = propPreviousYear || yearContext.previousYear;
  const welcomeYear = propWelcomeYear || yearContext.welcomeYear;

  const defaultGreeting = propLetterGreeting || LETTER_GREETING;
  const defaultBody = propLetterBody || `Thank you for being my greatest blessing in {oldYear}. Through every storm and every smile, you were my home.\n\nAs {newYear} begins, I wish you endless joy, warm mornings, and every dream you deserve. 🌻\n\nHappy New Year — here's to us, always.\n\nWith all my love,`;

  const processedBody = defaultBody
    .replaceAll('{oldYear}', previousYear)
    .replaceAll('{newYear}', welcomeYear);

  const fullLetterText = `${defaultGreeting}\n\n${processedBody}`;

  const [isTypingComplete, setIsTypingComplete] = useState(false);
  const [windowWidth, setWindowWidth] = useState(typeof window !== 'undefined' ? window.innerWidth : 1200);

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const isMobile = windowWidth < 600;

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      width: '100vw',
      height: '100vh',
      overflow: 'hidden',
      background: '#000',
    }}>
      {/* Dynamic background based on device */}
      <img
        src={isMobile ? "/templates/festivals/happy-new-year/phletter.png" : "/templates/festivals/happy-new-year/letter.png"}
        alt=""
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition: 'center',
          pointerEvents: 'none',
          zIndex: 0,
          display: 'block',
          transform: isMobile ? 'scale(1.6)' : 'scale(1)',
          transformOrigin: 'center center',
        }}
      />

      {/* Text directly on top of the image */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: isEditorMode ? 0 : 1.2, ease: 'easeOut' }}
        style={{
          position: 'absolute', inset: 0,
          zIndex: 10,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'flex-start',
          padding: 'clamp(60px, 15vh, 140px) clamp(20px, 6vw, 160px)',
          textAlign: 'left',
          overflow: 'hidden',
        }}
      >
        <div style={{ width: '100%', maxWidth: '640px' }}>
          <p 
            className={isEditorMode && isFocused && activeStateKey === 'letterBody' ? 'editor-highlight' : ''}
            style={{
              fontFamily: '"Cormorant Garamond", serif',
              fontSize: 'clamp(0.9rem, 4.5vw, 1.4rem)',
              color: '#2C1A0E',
              lineHeight: 1.9,
              fontStyle: 'italic',
              fontWeight: 500,
              whiteSpace: 'pre-wrap',
              paddingBottom: '20px',
              padding: '10px'
            }}
          >
            <TypewriterLetter text={fullLetterText} onComplete={() => setIsTypingComplete(true)} isEditorMode={isEditorMode} />
            <motion.span
              animate={{ opacity: [0, 1, 0] }}
              transition={{ duration: 0.8, repeat: Infinity }}
              style={{
                display: 'inline-block',
                width: '2px', height: '1.1em',
                background: '#8B4513',
                marginLeft: '4px',
                verticalAlign: 'text-bottom',
                borderRadius: '1px',
                opacity: (isTypingComplete && !isEditorMode) ? 1 : 0
              }}
            />
          </p>

          <AnimatePresence>
            {(isTypingComplete || isEditorMode) && (
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: isEditorMode ? 0 : 0.9, delay: isEditorMode ? 0 : 0.4 }}
                style={{ marginTop: '20px', textAlign: 'center', paddingBottom: '40px' }}
              >
                <button
                  onClick={onNext}
                  style={{
                    padding: 'clamp(12px, 3vw, 16px) clamp(30px, 8vw, 60px)',
                    background: 'linear-gradient(135deg, #8B4513, #D4AF37)',
                    color: '#fff',
                    border: 'none',
                    borderRadius: '999px',
                    fontSize: 'clamp(9px, 2.5vw, 11px)',
                    fontWeight: 900,
                    letterSpacing: '0.22em',
                    textTransform: 'uppercase',
                    cursor: 'pointer',
                    boxShadow: '0 8px 28px rgba(139,69,19,0.35)',
                  }}
                >
                  Make A Promise →
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
};

export default PhotoCinema;
