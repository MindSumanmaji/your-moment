import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { getNewYearContext } from '../utils/newYear';

const rand = (a, b) => Math.random() * (b - a) + a;

const RocketFirework = () => {
  const [stage, setStage] = useState('rocket');
  const rocketX = useRef(`${rand(10, 90)}%`).current;
  const blastY = useRef(`${rand(15, 40)}vh`).current;
  const colors = ['#D4AF37', '#ffffff', '#FFD700', '#4DA3FF', '#FF4444', '#00FF00', '#FF00FF'];
  const blastColor = useRef(colors[Math.floor(Math.random() * colors.length)]).current;

  useEffect(() => {
    const timer = setTimeout(() => {
      if (stage === 'rocket') setStage('blast');
      if (stage === 'blast') setTimeout(() => setStage('hidden'), 1700);
    }, 1100);
    return () => clearTimeout(timer);
  }, [stage]);

  if (stage === 'hidden') return null;

  return (
    <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 5 }}>
      {stage === 'rocket' && (
        <motion.div
          initial={{ y: '100vh', opacity: 0 }}
          animate={{ y: blastY, opacity: [0, 1, 0.85] }}
          transition={{ duration: 1.1, ease: 'easeOut' }}
          style={{
            position: 'absolute', left: rocketX, width: '3px', height: '56px', borderRadius: '999px',
            background: `linear-gradient(to top, transparent, ${blastColor}, #fff)`,
            boxShadow: `0 0 24px ${blastColor}`,
          }}
        />
      )}
      {stage === 'blast' && (
        <div style={{ position: 'absolute', top: blastY, left: rocketX }}>
          {Array.from({ length: 44 }, (_, i) => (
            <motion.div
              key={i}
              initial={{ scale: 0, x: 0, y: 0, opacity: 1 }}
              animate={{
                x: Math.cos(i * (Math.PI * 2 / 50)) * rand(120, 250),
                y: Math.sin(i * (Math.PI * 2 / 50)) * rand(120, 250),
                scale: [1, 0], opacity: 0,
              }}
              transition={{ duration: 1.45, ease: 'easeOut' }}
              style={{
                position: 'absolute', width: i % 5 === 0 ? '6px' : '4px', height: i % 5 === 0 ? '6px' : '4px',
                background: i % 3 === 0 ? blastColor : '#fff', borderRadius: '50%', boxShadow: `0 0 20px ${blastColor}`,
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
};

const FinalYearChange = ({ onNext, previousYear: propPreviousYear, welcomeYear: propWelcomeYear, isEditorMode, activeStateKey, isFocused }) => {
  const yearContext = getNewYearContext();
  const previousYear = propPreviousYear || yearContext.previousYear;
  const welcomeYear = propWelcomeYear || yearContext.welcomeYear;

  const previousYearText = String(previousYear);
  const welcomeYearText = String(welcomeYear);
  const sharedYearPrefix = previousYearText.slice(0, -1) === welcomeYearText.slice(0, -1);
  const yearPrefix = sharedYearPrefix ? previousYearText.slice(0, -1) : '';
  const previousYearTail = sharedYearPrefix ? previousYearText.slice(-1) : previousYearText;
  const welcomeYearTail = sharedYearPrefix ? welcomeYearText.slice(-1) : welcomeYearText;
  const [phase, setPhase] = useState(0);
  const [rockets, setRockets] = useState([]);
  const [windowWidth, setWindowWidth] = useState(typeof window !== 'undefined' ? window.innerWidth : 1200);

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const isMobile = windowWidth < 600;

  useEffect(() => {
    // High frequency rocket spawning when phase reaches 5 (Happy New Year)
    if (phase >= 5) {
      const interval = setInterval(() => {
        setRockets(prev => [...prev.slice(-40), Math.random()]);
        // 50% chance to spawn a second rocket simultaneously for extra density
        if (Math.random() > 0.5) {
          setRockets(prev => [...prev.slice(-40), Math.random()]);
        }
      }, 500); // Fast interval
      return () => clearInterval(interval);
    }
  }, [phase]);

  useEffect(() => {
    // Signal template complete immediately when the final slide mounts (arrives)
    try {
      window.parent.postMessage({ type: 'TEMPLATE_COMPLETED' }, '*');
    } catch (e) {}
  }, []);

  useEffect(() => {
    if (isEditorMode) {
      setPhase(5);
      return;
    }
    // Sequence the playful animation phases
    const timeouts = [
      setTimeout(() => setPhase(1), 1000), // Show initial year
      setTimeout(() => setPhase(2), 3000), // Balloon 1 comes to lift 5
      setTimeout(() => setPhase(3), 5000), // Balloon 2 brings 6
      setTimeout(() => setPhase(4), 7000), // Balloon 2 leaves, 6 stays
      setTimeout(() => {
        setPhase(5); // Show final Happy New Year
        fireworks();
        // Signal template complete again as a backup when animation settles
        try {
          window.parent.postMessage({ type: 'TEMPLATE_COMPLETED' }, '*');
        } catch (e) {}
      }, 8500)
    ];
    return () => timeouts.forEach(clearTimeout);
  }, [isEditorMode]);

  const fireworks = () => {
    const end = Date.now() + 3 * 1000;
    const colors = ['#D4AF37', '#ffffff', '#FFD700', '#FF4444', '#4DA3FF'];

    (function frame() {
      confetti({
        particleCount: 5,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: colors
      });
      confetti({
        particleCount: 5,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: colors
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    }());
  };

  return (
    <div style={{
      position: 'fixed', inset: 0, background: '#06070A',
      display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      overflow: 'hidden'
    }}>
      {/* Background Image */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: 'url("/templates/festivals/happy-new-year/remain.png")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        opacity: 1, // Full brightness, no dark shade
        transition: 'opacity 2s ease'
      }} />

      {/* Global Vignette Removed */}
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 1 }} />

      {/* Render Rockets */}
      {rockets.map((id) => <RocketFirework key={id} />)}

      {/* Main Container */}
      <div style={{ position: 'relative', zIndex: 10, textAlign: 'center', width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        
        {/* The story continues text */}
        <AnimatePresence>
          {phase > 0 && phase < 5 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 1.2, filter: 'blur(10px)' }}
              transition={{ duration: 1 }}
              style={{
                position: 'absolute', // Absolute positioning ensures it centers properly
                fontFamily: '"Cormorant Garamond", serif',
                fontSize: 'clamp(1.8rem, 5vw, 3.5rem)',
                color: '#fff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '4px'
              }}
            >
              <span>The story continues in {yearPrefix}</span>
              
              <div style={{
                position: 'relative',
                width: sharedYearPrefix ? 'clamp(1.8rem, 5vw, 3.5rem)' : 'clamp(7.2rem, 20vw, 14rem)',
                height: 'clamp(2.5rem, 6vw, 4.5rem)'
              }}>
                {/* Previous year tail */}
                <AnimatePresence>
                  {phase < 3 && (
                    <motion.div
                      key="previous-year-tail"
                      initial={{ opacity: 0 }}
                      animate={
                        phase === 2 
                        ? { 
                            y: [0, 10, -800], // Slight dip (tug) before flying up
                            x: [0, 0, 30, -20, 40], // Swaying side to side like a balloon
                            rotate: [0, 0, 15, -10, 20], // Tilting with the wind
                            opacity: [1, 1, 1, 0] 
                          } 
                        : { opacity: 1, y: 0 }
                      }
                      transition={phase === 2 ? { duration: 2.2, times: [0, 0.15, 1], ease: "easeInOut" } : { duration: 0.5 }}
                      style={{ position: 'absolute', inset: 0, color: '#D4AF37', display: 'flex', alignItems: 'center', justifyContent: 'center', transformOrigin: 'bottom center' }}
                    >
                      {previousYearTail}
                      {/* Balloon 1 attached to previous year */}
                      <AnimatePresence>
                        {phase === 2 && (
                          <motion.div
                            initial={{ y: 300, opacity: 0, scale: 0.5 }}
                            animate={{ y: [-50, -35, -50], opacity: 1, scale: 1 }} // Pops up, hits the 5 and bounces slightly
                            transition={{ duration: 0.6, type: 'spring', bounce: 0.6 }}
                            style={{
                              position: 'absolute', bottom: '60%', left: '50%', transform: 'translateX(-50%)',
                              fontSize: 'clamp(3rem, 7vw, 5rem)', zIndex: -1
                            }}
                          >
                            🎈
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Welcome year tail */}
                <AnimatePresence>
                  {phase >= 3 && (
                    <motion.div
                      key="welcome-year-tail"
                      initial={{ y: -800, opacity: 0, rotate: -20 }}
                      animate={
                        phase === 3 
                        ? { 
                            y: [-800, 20, 0], // Drops fast, goes past baseline, bounces up to 0
                            rotate: [-20, 15, -5, 0], // Pendulum swinging effect as it drops
                            opacity: 1 
                          } 
                        : { y: 0, opacity: 1, color: '#D4AF37', scale: [1, 1.4, 1] } // Final pop when it settles
                      }
                      transition={phase === 3 ? { duration: 1.6, type: "spring", bounce: 0.5 } : { duration: 0.6 }}
                      style={{ position: 'absolute', inset: 0, color: phase >= 4 ? '#D4AF37' : '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', transformOrigin: 'top center' }}
                    >
                      {welcomeYearTail}
                      
                      {/* Balloon 2 holding welcome year */}
                      <AnimatePresence>
                        {phase === 3 && (
                          <motion.div
                            initial={{ opacity: 1, y: -50 }}
                            exit={{ 
                              y: -800, 
                              x: [0, -40, 30, -50], // Sways as it flies away empty
                              rotate: [0, 20, -10, 25], 
                              opacity: 0 
                            }} 
                            transition={{ duration: 2, ease: "easeInOut" }}
                            style={{
                              position: 'absolute', bottom: '60%', left: '50%', transform: 'translateX(-50%)',
                              fontSize: 'clamp(3rem, 7vw, 5rem)', zIndex: -1
                            }}
                          >
                            🎈
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Final Celebration Text */}
        <AnimatePresence>
          {phase >= 5 && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8, filter: 'blur(10px)' }}
              animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
              transition={{ duration: 1.5, type: 'spring', stiffness: 50 }}
              style={{
                position: 'absolute', // Absolute to ensure perfect centering
                display: 'flex', flexDirection: 'column', alignItems: 'center',
                zIndex: 20,
                marginTop: isMobile ? '-15vh' : '0' // Moves the text up on mobile
              }}
            >
              <div style={{
                fontFamily: '"Mrs Saint Delafield", cursive',
                fontSize: 'clamp(2.5rem, 6vw, 4rem)',
                color: '#D4AF37',
                marginBottom: '-10px',
                transform: 'rotate(-5deg)'
              }}>
                Again
              </div>
              <h1 style={{
                fontFamily: '"Cormorant Garamond", serif',
                fontSize: 'clamp(3.8rem, 15vw, 9rem)', // Increased size
                lineHeight: 0.9,
                fontWeight: 700,
                background: 'linear-gradient(135deg, #ffffff 0%, #F5D060 40%, #D4AF37 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                marginBottom: '15px'
              }}>
                HAPPY
                <br />
                NEW YEAR
              </h1>
              <div 
                className={isEditorMode && isFocused && (activeStateKey === 'newYear' || activeStateKey === 'oldYear' || activeStateKey === 'recipientLabel') ? 'editor-highlight' : ''}
                style={{
                  fontSize: 'clamp(2.5rem, 10vw, 5rem)', // Increased size
                  fontWeight: 800,
                  color: '#D4AF37',
                  letterSpacing: '0.2em',
                  textShadow: '0 0 20px rgba(212,175,55,0.5)'
                }}
              >
                {welcomeYear}
              </div>

              {/* === LAST GIF POSITIONING === */}
              {/* Note: Change the 'bottom', 'right', and 'width' values below to adjust position! */}
              {/* isMobile controls phone size. The second value controls Laptop size. */}
              <motion.img 
                src="/templates/festivals/happy-new-year/last.gif" 
                alt="Celebration"
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1, duration: 1, type: 'spring' }}
                style={{
                  position: 'fixed', // Fixed to place it relative to the whole screen
                  bottom: isMobile ? '-110%' : '-30%', // Example: 10% from bottom on phone, 15% on laptop
                  right: isMobile ? '-10%' : '-50%',   // Example: 5% from right on phone, 10% on laptop
                  width: isMobile ? '160px' : '320px', // Size of the GIF
                  height: 'auto',
                  zIndex: 30,
                  pointerEvents: 'none' // Ensures it doesn't block clicks
                }}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default FinalYearChange;
