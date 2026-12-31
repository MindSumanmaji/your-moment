import React, { useState, useRef, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import CinematicBackground from './components/CinematicBackground';
import Preloader from './components/Preloader';
import MemoryTimeline from './components/MemoryTimeline';
import ScratchCard from './components/ScratchCard';
import PhotoCinema from './components/PhotoCinema';
import FinalYearChange from './components/FinalYearChange';

const SLIDES = [Preloader, MemoryTimeline, PhotoCinema, ScratchCard, FinalYearChange];

const FIELD_TO_STAGE = {
  memoryMonths: 1,
  memoryImages: 1,
  memoryCaptions: 1,
  letterBody: 2,
  promiseLine: 3,
  oldYear: 4,
  newYear: 0,
  recipientLabel: 0,
};

const App = () => {
  const [slide, setSlide] = useState(0);
  const [config, setConfig] = useState({});
  
  // Editor States
  const [isEditorMode, setIsEditorMode] = useState(false);
  const [activeStateKey, setActiveStateKey] = useState(null);
  const [activeSubIndex, setActiveSubIndex] = useState(null);
  const [isFocused, setIsFocused] = useState(false);

  const next = () => setSlide(p => Math.min(p + 1, SLIDES.length - 1));
  const restart = () => setSlide(1);
  const memoriesMusicRef = useRef(null);

  // Sync real-time edits from Moment Maker studio parent frame
  useEffect(() => {
    const handleMessage = (e) => {
      if (e.data && e.data.type === 'customize') {
        setConfig(e.data.data || e.data || {});
        if (e.data.isEditorMode !== undefined) setIsEditorMode(e.data.isEditorMode);
      } else if (e.data && e.data.type === 'activeField') {
        if (e.data.stateKey !== undefined) setActiveStateKey(e.data.stateKey);
        if (e.data.index !== undefined) setActiveSubIndex(e.data.index);
        if (e.data.isFocus !== undefined) setIsFocused(e.data.isFocus);

        if (e.data.stateKey && FIELD_TO_STAGE[e.data.stateKey] !== undefined) {
          setSlide(FIELD_TO_STAGE[e.data.stateKey]);
        }
      } else if (e.data?.type === 'toggleMute') {
        if (memoriesMusicRef.current) {
          memoriesMusicRef.current.muted = e.data.isMuted;
          if (e.data.isMuted) {
            memoriesMusicRef.current.pause();
          } else if (slide >= 1) { // ensure we only play if we are past preloader
            memoriesMusicRef.current.play().catch(err => console.log(err));
          }
        }
      }
    };
    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, [slide]);

  // Manage memories background music from slide 1 onward
  useEffect(() => {
    if (slide >= 1 && !isEditorMode) {
      if (!memoriesMusicRef.current) {
        const music = new Audio('/templates/festivals/happy-new-year/memories-music.mp3');
        music.loop = true;
        music.volume = 0;
        music.play().then(() => {
          // Gentle fade-in to 0.4 volume
          let vol = 0;
          const fadeIn = setInterval(() => {
            vol = Math.min(vol + 0.01, 0.4);
            music.volume = vol;
            if (vol >= 0.4) clearInterval(fadeIn);
          }, 60);
        }).catch(() => {});
        memoriesMusicRef.current = music;
      }
    } else {
      // Slide 0 (Preloader) or Editor Mode - pause memories music
      if (memoriesMusicRef.current) {
        memoriesMusicRef.current.pause();
        memoriesMusicRef.current = null;
      }
    }
  }, [slide, isEditorMode]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (memoriesMusicRef.current) {
        memoriesMusicRef.current.pause();
        memoriesMusicRef.current = null;
      }
    };
  }, []);

  // Map incoming customize settings (or load standard fallback defaults)
  const selectedFontSet = config.selectedFontSet || 'set1';
  const newYear         = config.newYear || '2026';
  const oldYear         = config.oldYear || (isNaN(Number(newYear)) ? '2025' : String(Number(newYear) - 1));
  const recipientLabel  = config.recipientLabel || 'My Beloved Family';
  const letterGreeting  = `My dearest ${recipientLabel} 🌻`;
  const letterBody      = config.letterBody || 'Thank you for being my greatest blessing in {oldYear}. Through every storm and every smile, you were my home.\n\nAs {newYear} begins, I wish you endless joy, warm mornings, and every dream you deserve. 🌻\n\nHappy New Year — here\'s to us, always.\n\nWith all my love,';
  const promiseLine     = config.promiseLine || 'I promise to be the anchor when the waves are high and the lighthouse when the night is dark. Together, we are unstoppable.';

  const memoryMonths    = config.memoryMonths || ['FEB', 'MAY', 'AUG', 'NOV', 'DEC', 'EVE', 'COLLAGE', 'FOREVER'];
  const memoryImages    = config.memoryImages || [
    '/templates/festivals/happy-new-year/memory1.png',
    '/templates/festivals/happy-new-year/memory2.png',
    '/templates/festivals/happy-new-year/memory3.png',
    '/templates/festivals/happy-new-year/memory4.png',
    '/templates/festivals/happy-new-year/memory5.jpg',
    '/templates/festivals/happy-new-year/memory6.jpg',
    '/templates/festivals/happy-new-year/memory7.jpg',
    '/templates/festivals/happy-new-year/memory8.jpg'
  ];
  const memoryCaptions  = config.memoryCaptions || [
    'The year started with quiet promises and cold mornings.',
    'The best conversations always happened after 2 AM.',
    'A weekend that felt like a lifetime in the best way.',
    'And the best is yet to come...',
    'Rainy cafe windows, steaming cups, and effortless laughter.',
    'Sparklers under golden rooftop skies as the city lights woke up.',
    'Four favorite snapshots woven into one unforgettable year.',
    'Standing beneath midnight fireworks, ready for every tomorrow.'
  ];

  const SlideComponent = SLIDES[slide];
  const isFinalSlide = slide === SLIDES.length - 1;
  const props = isFinalSlide
    ? { onNext: restart, onComplete: restart }
    : { onComplete: next, onNext: next };

  // Dynamically feed dynamic variables down to children props
  let slideProps = { 
    ...props, 
    isEditorMode, 
    activeStateKey, 
    activeSubIndex, 
    isFocused,
    config
  };

  if (slide === 0) {
    slideProps = { ...slideProps, welcomeYear: newYear, recipientLabel };
  } else if (slide === 1) {
    slideProps = { ...slideProps, previousYear: oldYear, months: memoryMonths, images: memoryImages, captions: memoryCaptions };
  } else if (slide === 2) {
    slideProps = { ...slideProps, previousYear: oldYear, welcomeYear: newYear, letterGreeting, letterBody };
  } else if (slide === 3) {
    slideProps = { ...slideProps, welcomeYear: newYear, promiseLine, selectedFontSet };
  } else if (slide === 4) {
    slideProps = { ...slideProps, previousYear: oldYear, welcomeYear: newYear };
  }

  return (
    <div className={`theme-${selectedFontSet}`} style={{ width: '100%', height: '100vh', position: 'relative', overflow: 'hidden', background: '#06070A' }}>
      {/* Only show bg on non-game/scroll slides */}
      <CinematicBackground slide={slide} />

      <AnimatePresence mode="wait">
        <motion.div
          key={slide}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.75, ease: [0.25, 0.46, 0.45, 0.94] }}
          style={{ position: 'absolute', inset: 0, zIndex: 10, willChange: 'opacity, transform' }}
        >
          <SlideComponent {...slideProps} />
        </motion.div>
      </AnimatePresence>

      {/* Global cinematic vignette */}
      <div style={{
        position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 200,
        boxShadow: 'inset 0 0 200px rgba(0,0,0,0.5)',
      }} />
    </div>
  );
};

export default App;
