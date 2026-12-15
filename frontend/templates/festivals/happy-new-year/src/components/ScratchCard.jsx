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
            position: 'absolute',
            left: rocketX,
            width: '3px',
            height: '56px',
            borderRadius: '999px',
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
                scale: [1, 0],
                opacity: 0,
              }}
              transition={{ duration: 1.45, ease: 'easeOut' }}
              style={{
                position: 'absolute',
                width: i % 5 === 0 ? '6px' : '4px',
                height: i % 5 === 0 ? '6px' : '4px',
                background: i % 3 === 0 ? blastColor : '#fff',
                borderRadius: '50%',
                boxShadow: `0 0 20px ${blastColor}`,
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
};

const ScratchCard = ({ onNext, promiseLine: propPromiseLine, welcomeYear: propWelcomeYear, selectedFontSet, isEditorMode, activeStateKey, isFocused }) => {
  const { welcomeYear: defaultWelcomeYear } = getNewYearContext();
  const welcomeYear = propWelcomeYear || defaultWelcomeYear;
  const promiseLine = propPromiseLine || 'I promise to be the anchor when the waves are high and the lighthouse when the night is dark. Together, we are unstoppable.';
  const [rockets, setRockets] = useState([]);
  const [isScratchedEnough, setIsScratchedEnough] = useState(false);
  const [isRevealed, setIsRevealed] = useState(false);
  const [isDrawing, setIsDrawing] = useState(false);
  const [windowWidth, setWindowWidth] = useState(typeof window !== 'undefined' ? window.innerWidth : 1200);
  const canvasRef = useRef(null);
  const containerRef = useRef(null);

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (isEditorMode) {
      setIsScratchedEnough(true);
      setIsRevealed(true);
    }
  }, [isEditorMode]);

  useEffect(() => {
    const init = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d', { willReadFrequently: true });
      const container = containerRef.current;
      if (!container || container.offsetWidth === 0) return;

      canvas.width = container.offsetWidth;
      canvas.height = container.offsetHeight;

      // Premium Gold Textured Layer
      const grad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
      grad.addColorStop(0, '#B8860B'); // Darker gold
      grad.addColorStop(0.2, '#D4AF37'); // Metallic gold
      grad.addColorStop(0.5, '#F5D060'); // Bright gold
      grad.addColorStop(0.8, '#D4AF37');
      grad.addColorStop(1, '#8B4513'); // Bronze touch
      
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Add "Dust" texture
      for (let i = 0; i < 3000; i++) {
        ctx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.15)' : 'rgba(0,0,0,0.05)';
        ctx.beginPath();
        ctx.arc(Math.random() * canvas.width, Math.random() * canvas.height, Math.random() * 1.2, 0, Math.PI * 2);
        ctx.fill();
      }

      // Add elegant instruction text on the scratch layer
      ctx.globalCompositeOperation = 'source-atop';
      ctx.fillStyle = 'rgba(0,0,0,0.3)';
      let canvasFont = 'Plus Jakarta Sans, sans-serif';
      if (selectedFontSet === 'set2') canvasFont = 'Inter, sans-serif';
      else if (selectedFontSet === 'set3') canvasFont = 'Montserrat, sans-serif';
      ctx.font = `700 12px ${canvasFont}`;
      ctx.textAlign = 'center';
      ctx.letterSpacing = '0.5em';
      ctx.fillText('SCRATCH TO UNVEIL', canvas.width / 2, canvas.height / 2 + 6);
    };

    const timeout = setTimeout(init, 150);
    return () => clearTimeout(timeout);
  }, [windowWidth]);

  const getCoords = (e) => {
    const rect = canvasRef.current.getBoundingClientRect();
    const clientX = (e.touches ? e.touches[0].clientX : e.clientX);
    const clientY = (e.touches ? e.touches[0].clientY : e.clientY);
    return { x: clientX - rect.left, y: clientY - rect.top };
  };

  const scratchCountRef = useRef(0);

  const scratch = (e) => {
    if (!isDrawing || isRevealed) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const { x, y } = getCoords(e);

    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(x, y, windowWidth < 600 ? 35 : 45, 0, Math.PI * 2);
    ctx.fill();

    // Reliable movement counter instead of heavy pixel reading
    scratchCountRef.current += 1;
    
    // Reveal after ~200 scratch movements (simulates roughly 70% of the card being scratched)
    if (scratchCountRef.current > 200 && !isRevealed) {
      setIsScratchedEnough(true);
      setIsRevealed(true);
      triggerCelebration();
      
      // Clear the canvas after a short delay for a perfect reveal
      setTimeout(() => {
        if (canvasRef.current) {
          const ctxFinal = canvasRef.current.getContext('2d');
          if (ctxFinal) ctxFinal.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
        }
      }, 1000);
    }
  };

  const triggerCelebration = () => {
    const end = Date.now() + 1.5 * 1000;
    const colors = ['#D4AF37', '#ffffff', '#F5D060'];

    (function frame() {
      confetti({
        particleCount: 3,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: colors
      });
      confetti({
        particleCount: 3,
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

  const isMobile = windowWidth < 600;

  useEffect(() => {
    // Continuously spawn rockets in the background
    const interval = setInterval(() => {
      if (Math.random() > 0.4) {
        setRockets(prev => [...prev.slice(-15), Date.now()]);
      }
    }, 1200);
    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{
      position: 'fixed', inset: 0, background: '#06070A',
      display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      overflow: 'hidden', padding: '20px',
    }}>
      {/* Background Ambience */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'radial-gradient(circle at 50% 50%, rgba(212,175,55,0.05) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      {/* Render Rockets */}
      {rockets.map((id) => <RocketFirework key={id} />)}

      <motion.div 
        initial={{ opacity: 0, y: 15 }} 
        animate={{ opacity: 1, y: 0 }} 
        transition={{ duration: 1 }}
        style={{ textAlign: 'center', marginBottom: isMobile ? '20px' : '30px', position: 'relative', zIndex: 10, flexShrink: 0 }}
      >
        <p style={{ 
          fontSize: 'clamp(8px, 2vw, 9px)', 
          fontWeight: 700, 
          letterSpacing: '0.6em', 
          textTransform: 'uppercase', 
          color: '#D4AF37', 
          marginBottom: '10px',
          opacity: 0.8
        }}>
          A Silent Vow
        </p>
        <h1 style={{ 
          fontFamily: '"Cormorant Garamond", serif', 
          fontSize: 'clamp(2.4rem, 8vw, 3.5rem)', 
          color: '#fff', 
          letterSpacing: '-0.02em', 
          marginBottom: '8px',
          lineHeight: 1
        }}>
          The <span style={{ color: '#D4AF37', fontStyle: 'italic' }}>Golden</span> Promise
        </h1>
        <p style={{ 
          fontSize: 'clamp(0.85rem, 3vw, 1rem)', 
          color: 'rgba(255,255,255,0.45)', 
          fontWeight: 300, 
          maxWidth: '42ch', 
          margin: '0 auto',
          fontStyle: 'italic',
          lineHeight: 1.6
        }}>
          Gently clear away the dust of yesterday to reveal our promise for tomorrow.
        </p>
      </motion.div>

      {/* Scratch Card Container */}
      <div ref={containerRef}
        onMouseDown={() => setIsDrawing(true)}
        onMouseUp={() => setIsDrawing(false)}
        onMouseLeave={() => setIsDrawing(false)}
        onMouseMove={scratch}
        onTouchStart={() => setIsDrawing(true)}
        onTouchEnd={() => setIsDrawing(false)}
        onTouchMove={scratch}
        style={{
          position: 'relative', 
          width: '100%', 
          maxWidth: isMobile ? '340px' : '480px', 
          borderRadius: '32px', 
          overflow: 'hidden', 
          flexShrink: 0, // Prevents the card from squishing on shorter laptop screens
          cursor: 'url("data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzIiIGhlaWdodD0iMzIiIHZpZXdCb3g9IjAgMCAzMiAzMiIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48Y2lyY2xlIGN4PSIxNiIgY3k9IjE2IiByPSIxNCIgc3Ryb2tlPSIjRDRBRjM3IiBzdHJva2Utd2lkdGg9IjIiLz48Y2lyY2xlIGN4PSIxNiIgY3k9IjE2IiByPSI0IiBmaWxsPSIjRDRBRjM3Ii8+PC9zdmc+"), auto',
          background: 'rgba(255,255,255,0.01)',
          border: '1px solid rgba(212,175,55,0.15)',
          boxShadow: '0 50px 120px rgba(0,0,0,0.9), inset 0 0 40px rgba(212,175,55,0.03)',
          zIndex: 10,
        }}
      >
        {/* Content Layer */}
        <div style={{
          position: 'relative', 
          width: '100%',
          display: 'flex', flexDirection: 'column',
          alignItems: 'center', justifyContent: 'center',
          padding: isMobile ? '30px 20px' : '40px 30px', // Reduced padding to ensure fit on laptops
          textAlign: 'center',
          background: 'linear-gradient(135deg, rgba(20,20,25,0.95), rgba(6,7,10,1))',
        }}>
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }} 
            animate={{ opacity: 1, scale: 1 }} 
            transition={{ duration: 1.2 }}
          >
            <img 
              src="/templates/festivals/happy-new-year/swear-i-swear.webp" 
              alt="Promise"
              style={{
                width: isMobile ? '90px' : '110px', // Slightly smaller image to save vertical space
                height: 'auto',
                objectFit: 'contain',
                margin: '0 auto 16px',
                display: 'block',
                borderRadius: '12px'
              }}
            />
            
            <h2 style={{ 
               fontFamily: '"Cormorant Garamond", serif', 
               fontSize: isMobile ? '1.8rem' : '2.4rem', 
               color: '#fff', 
               marginBottom: '16px',
               lineHeight: 1.1
            }}>
              Our {welcomeYear} Pact
            </h2>
            
            <p 
              className={isEditorMode && isFocused && activeStateKey === 'promiseLine' ? 'editor-highlight' : ''}
              style={{ 
                fontSize: 'clamp(0.95rem, 3.5vw, 1.1rem)', 
                color: 'rgba(255,255,255,0.8)', 
                lineHeight: 1.7, 
                fontStyle: 'italic', 
                maxWidth: '36ch', 
                margin: '0 auto',
                fontFamily: 'var(--font-serif)',
                letterSpacing: '0.01em',
                padding: '10px'
              }}>
              "{promiseLine}"
            </p>
          </motion.div>
        </div>

        {/* Scratch Canvas */}
        <canvas ref={canvasRef}
          style={{
            position: 'absolute', inset: 0,
            opacity: isRevealed ? 0 : 1,
            transform: isRevealed ? 'scale(1.05)' : 'scale(1)',
            filter: isRevealed ? 'blur(10px)' : 'none',
            transition: 'opacity 1.2s cubic-bezier(0.4, 0, 0.2, 1), transform 1.2s ease, filter 1.2s ease',
            pointerEvents: isRevealed ? 'none' : 'auto',
            zIndex: 20
          }}
        />
      </div>

      {/* Footer Controls */}
      <div style={{ position: 'relative', zIndex: 110, marginTop: isMobile ? '20px' : '30px', minHeight: '60px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
        <AnimatePresence mode="wait">
          {isRevealed && (
            <motion.button 
              key="next"
              initial={{ opacity: 0, y: 20 }} 
              animate={{ opacity: 1, y: 0 }} 
              whileHover={{ scale: 1.05, boxShadow: '0 0 40px rgba(139,69,19,0.5)' }} 
              whileTap={{ scale: 0.98 }}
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
                transition: 'all 0.3s ease'
              }}
            >
              Step Into {welcomeYear} →
            </motion.button>
          )}
        </AnimatePresence>
      </div>

      {/* Global Vignette */}
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', boxShadow: 'inset 0 0 250px rgba(0,0,0,0.85)', zIndex: 100 }} />
    </div>
  );
};

export default ScratchCard;
