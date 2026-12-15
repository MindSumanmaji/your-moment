import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { getNewYearContext } from '../utils/newYear';
import { RECIPIENT_LABEL } from '../utils/siteText';

const rand = (a, b) => Math.random() * (b - a) + a;
const CELEBRATION_MARKS = ['\uD83C\uDF86', '\u2728', '\uD83C\uDF87'];

const floatingLights = Array.from({ length: 44 }, (_, i) => ({
  id: i,
  left: rand(4, 96),
  top: rand(5, 88),
  size: rand(1.4, 4),
  delay: rand(0, 5),
  duration: rand(3, 8),
  color: i % 3 === 0 ? '#D4AF37' : i % 3 === 1 ? '#ffffff' : '#4DA3FF',
}));

const RocketFirework = () => {
  const [stage, setStage] = useState('rocket');
  const rocketX = useRef(`${rand(12, 88)}%`).current;
  const blastY = useRef(`${rand(15, 30)}vh`).current;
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
    <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 8 }}>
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
                x: Math.cos(i * (Math.PI * 2 / 50)) * rand(120, 250), // larger blast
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

const Preloader = ({ onComplete, welcomeYear: propWelcomeYear, recipientLabel: propRecipientLabel, isEditorMode, activeStateKey, isFocused }) => {
  const { welcomeYear: defaultWelcomeYear } = getNewYearContext();
  const welcomeYear = propWelcomeYear || defaultWelcomeYear;
  const recipientLabel = propRecipientLabel || RECIPIENT_LABEL;
  const [time, setTime] = useState({ h: 23, m: 59, s: 50 });
  const [isComplete, setIsComplete] = useState(false);
  const [rockets, setRockets] = useState([]);
  const audioContext = useRef(null);
  const celebrationStarted = useRef(false);
  const bgMusicRef = useRef(null);

  useEffect(() => {
    if (isEditorMode) {
      setTime({ h: 0, m: 0, s: 0 });
      setIsComplete(true);
    }
  }, [isEditorMode]);

  // Cleanup music on unmount
  useEffect(() => {
    const handleMessage = (e) => {
      if (e.data?.type === 'toggleMute' && bgMusicRef.current) {
        bgMusicRef.current.muted = e.data.isMuted;
        if (e.data.isMuted) {
          bgMusicRef.current.pause();
        } else {
          bgMusicRef.current.play().catch(err => console.log(err));
        }
      }
    };
    window.addEventListener('message', handleMessage);
    return () => {
      window.removeEventListener('message', handleMessage);
      if (bgMusicRef.current) {
        bgMusicRef.current.pause();
        bgMusicRef.current = null;
      }
    };
  }, []);

  const playTick = () => {
    try {
      if (!audioContext.current) audioContext.current = new (window.AudioContext || window.webkitAudioContext)();
      const osc = audioContext.current.createOscillator();
      const gain = audioContext.current.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(450, audioContext.current.currentTime);
      gain.gain.setValueAtTime(0.018, audioContext.current.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioContext.current.currentTime + 0.05);
      osc.connect(gain);
      gain.connect(audioContext.current.destination);
      osc.start();
      osc.stop(audioContext.current.currentTime + 0.05);
    } catch (e) {}
  };

  useEffect(() => {
    if (isComplete || isEditorMode) return;

    const timer = setInterval(() => {
      setTime((prev) => {
        let { h, m, s } = prev;
        s += 1;
        if (s === 60) { s = 0; m += 1; }
        if (m === 60) { m = 0; h += 1; }

        if (h === 24) {
          clearInterval(timer);
          setIsComplete(true);
          return { h: 0, m: 0, s: 0 };
        }

        playTick();
        if (Math.random() > 0.64) setRockets((prevRockets) => [...prevRockets.slice(-8), Date.now()]);
        return { h, m, s };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isComplete, isEditorMode]);

  useEffect(() => {
    if (!isComplete || celebrationStarted.current) return;
    celebrationStarted.current = true;

    setRockets((prev) => [...prev, Date.now(), Date.now() + 1, Date.now() + 2, Date.now() + 3]);

    // Start background music with a gentle fade-in
    try {
      const music = new Audio('/templates/festivals/happy-new-year/happy-new-year-music.mp3');
      music.volume = 0;
      music.loop = true;
      music.play().then(() => {
        // Fade in from 0 to 0.35 over 2 seconds
        let vol = 0;
        const fadeIn = setInterval(() => {
          vol = Math.min(vol + 0.01, 0.35);
          music.volume = vol;
          if (vol >= 0.35) clearInterval(fadeIn);
        }, 60);
      }).catch(() => {}); // Ignore autoplay policy errors silently
      bgMusicRef.current = music;
    } catch(e) {}

    const fire = () => {
      confetti({
        particleCount: 95,
        spread: rand(70, 95),
        startVelocity: rand(34, 48),
        origin: { x: rand(0.12, 0.88), y: rand(0.12, 0.38) },
        colors: ['#D4AF37', '#ffffff', '#FFD700', '#4DA3FF', '#F5D060'],
        gravity: 0.72,
        scalar: rand(0.82, 1.15),
      });
    };

    fire();
    const interval = setInterval(() => {
      // Fire confetti and background rockets continuously
      fire();
      setRockets((prev) => [...prev.slice(-12), Date.now()]);
    }, 800);

    return () => clearInterval(interval);
  }, [isComplete]);

  const fmt = (v) => v.toString().padStart(2, '0');

  return (
    <motion.div
      exit={{ opacity: 0 }}
      transition={{ duration: 1.1 }}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 100,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        padding: 'clamp(18px, 4vw, 56px)',
        background: '#06070A',
      }}
    >
      <div style={{
        position: 'absolute',
        inset: 0,
        backgroundImage: 'url("/templates/festivals/happy-new-year/welcome-bg.png")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        opacity: isComplete ? 0.48 : 0.58,
        transform: isComplete ? 'scale(1.04)' : 'scale(1)',
        transition: 'opacity 1.2s ease, transform 5s ease',
      }} />

      <div style={{
        position: 'absolute',
        inset: 0,
        background: 'linear-gradient(180deg, rgba(6,7,10,0.28), rgba(6,7,10,0.9))',
        zIndex: 1,
      }} />

      <motion.div
        animate={{ opacity: [0.45, 0.9, 0.45] }}
        transition={{ duration: 5, repeat: Infinity }}
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(circle at 50% 42%, rgba(212,175,55,0.16) 0%, transparent 62%)',
          pointerEvents: 'none',
          zIndex: 2,
        }}
      />

      {rockets.map((id) => <RocketFirework key={id} />)}

      {floatingLights.map((light) => (
        <motion.div
          key={light.id}
          animate={{ opacity: [0, 0.8, 0], scale: [0.5, 1.25, 0.5], y: [0, -34, 0] }}
          transition={{ duration: light.duration, repeat: Infinity, delay: light.delay, ease: 'easeInOut' }}
          style={{
            position: 'absolute',
            left: `${light.left}%`,
            top: `${light.top}%`,
            width: `${light.size}px`,
            height: `${light.size}px`,
            borderRadius: '50%',
            background: light.color,
            boxShadow: `0 0 18px ${light.color}`,
            zIndex: 3,
          }}
        />
      ))}

      <AnimatePresence mode="wait">
        {!isComplete ? (
          <motion.section
            key="timer"
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 1.08, filter: 'blur(18px)' }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            style={{
              position: 'relative',
              zIndex: 20,
              width: 'min(520px, 88vw, 72vh)',
              aspectRatio: '1',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              textAlign: 'center',
            }}
          >
            <div style={{
              position: 'absolute',
              inset: 0,
              borderRadius: '50%',
              background: 'repeating-conic-gradient(from 0deg, rgba(212,175,55,0.55) 0deg 1.5deg, transparent 1.5deg 6deg)',
              mask: 'radial-gradient(circle, transparent 66%, #000 67%)',
              WebkitMask: 'radial-gradient(circle, transparent 66%, #000 67%)',
              opacity: 0.55,
            }} />
            <div style={{
              position: 'absolute',
              inset: '7%',
              borderRadius: '50%',
              border: '1px solid rgba(212,175,55,0.28)',
              boxShadow: 'inset 0 0 45px rgba(212,175,55,0.08), 0 0 60px rgba(0,0,0,0.45)',
            }} />

            <div style={{ position: 'relative', zIndex: 2, padding: 'clamp(24px, 5vw, 44px)' }}>
              <p style={{
                fontSize: '10px',
                letterSpacing: '0.52em',
                color: 'rgba(212,175,55,0.68)',
                textTransform: 'uppercase',
                marginBottom: '10px',
                fontWeight: 800,
              }}>
                Countdown To
              </p>
              <h3 style={{
                fontSize: 'clamp(0.72rem, 1.5vw, 0.92rem)',
                letterSpacing: '0.28em',
                color: '#fff',
                textTransform: 'uppercase',
                marginBottom: 'clamp(1.4rem, 5vw, 2.4rem)',
                fontWeight: 700,
              }}>
                A New Beginning
              </h3>

              <div style={{
                fontFamily: '"Cormorant Garamond", serif',
                fontSize: 'clamp(2.6rem, 9vw, 5.7rem)',
                background: 'linear-gradient(135deg, #fff 0%, #D4AF37 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                filter: 'drop-shadow(0 0 24px rgba(212,175,55,0.34))',
                lineHeight: 1,
                whiteSpace: 'nowrap',
              }}>
                {fmt(time.h)}:{fmt(time.m)}:{fmt(time.s)}
              </div>

              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 1fr)',
                gap: 'clamp(12px, 4vw, 34px)',
                marginTop: '14px',
                color: 'rgba(212,175,55,0.48)',
                fontSize: '9px',
                fontWeight: 700,
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
              }}>
                <span>Hours</span>
                <span>Minutes</span>
                <span>Seconds</span>
              </div>

              <p style={{
                fontSize: '9px',
                letterSpacing: '0.28em',
                color: 'rgba(255,255,255,0.42)',
                textTransform: 'uppercase',
                marginTop: 'clamp(1.7rem, 5vw, 2.7rem)',
              }}>
                Synchronizing Moments
              </p>
            </div>
          </motion.section>
        ) : (
          <motion.section
            key="complete"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.0, ease: "easeOut" }}
            style={{
              position: 'relative',
              zIndex: 20,
              width: 'min(820px, 100%)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              textAlign: 'center',
              padding: 'clamp(16px, 5vw, 44px)',
              willChange: 'opacity',
            }}
          >
            {/* GIF Icon - Centered */}
            <img
              src="/templates/festivals/happy-new-year/new-year-celebrate.webp"
              alt="Celebrate"
              style={{
                height: 'clamp(100px, 20vw, 120px)',
                marginBottom: '10px',
                objectFit: 'contain',
                alignSelf: 'center',
                transform: 'translateY(-10px)',
              }}
            />

            {/* Eyebrow Label */}
            <p style={{
              fontSize: 'clamp(9px, 2vw, 10px)',
              fontWeight: 800,
              letterSpacing: '0.6em',
              color: 'rgba(212,175,55,0.65)',
              textTransform: 'uppercase',
              marginBottom: '14px',
              paddingLeft: '0.6em',
            }}>
              ✦ &nbsp; Welcoming <span className={isEditorMode && isFocused && (activeStateKey === 'newYear' || activeStateKey === 'oldYear') ? 'editor-highlight' : ''} style={{ display: 'inline-block' }}>{welcomeYear}</span> &nbsp; ✦
            </p>

            {/* Main Title */}
            <h1 style={{
              fontFamily: '"Cormorant Garamond", serif',
              fontSize: 'clamp(2.8rem, 13vw, 7.5rem)',
              lineHeight: 0.95,
              fontWeight: 700,
              background: 'linear-gradient(135deg, #ffffff 0%, #F5D060 40%, #D4AF37 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              marginBottom: '18px',
              letterSpacing: '-0.01em',
              maxWidth: '12ch',
            }}>
              Happy New Year
            </h1>

            {/* Golden Divider */}
            <div style={{
              width: 'clamp(50px, 15vw, 120px)',
              height: '1px',
              background: 'linear-gradient(90deg, transparent, #D4AF37, transparent)',
              marginBottom: '18px',
            }} />

            {/* Recipient Name */}
            <h2 style={{
              fontFamily: '"Cormorant Garamond", serif',
              fontSize: 'clamp(1.6rem, 5vw, 2.8rem)',
              fontWeight: 400,
              fontStyle: 'italic',
              color: 'rgba(255,255,255,0.95)',
              letterSpacing: '0.02em',
              marginBottom: '10px',
            }}>
              To <span className={isEditorMode && isFocused && activeStateKey === 'recipientLabel' ? 'editor-highlight' : ''} style={{ display: 'inline-block' }}>{recipientLabel}</span>
            </h2>

            {/* Wish Text */}
            <p style={{
              maxWidth: '42ch',
              margin: '0 auto 28px',
              color: 'rgba(255,255,255,0.7)',
              fontSize: 'clamp(1rem, 4vw, 1.15rem)',
              lineHeight: 1.6,
              fontStyle: 'italic',
              letterSpacing: '0.01em',
              padding: '0 15px',
            }}>
              May this year bring you endless joy, peaceful mornings,
              warm laughter, and every dream you've quietly been holding onto.
            </p>

            {/* CTA Button */}
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: '0 0 80px rgba(212,175,55,0.5)' }}
              whileTap={{ scale: 0.97 }}
              onClick={onComplete}
              style={{
                padding: 'clamp(14px, 2vw, 19px) clamp(30px, 6vw, 60px)',
                borderRadius: '999px',
                border: 'none',
                background: 'linear-gradient(135deg, #D4AF37, #F5D060)',
                color: '#0a0800',
                cursor: 'pointer',
                fontSize: 'clamp(0.6rem, 1.3vw, 0.75rem)',
                fontWeight: 900,
                letterSpacing: '0.22em',
                textTransform: 'uppercase',
                boxShadow: '0 4px 40px rgba(212,175,55,0.35)',
                transition: 'all 0.3s ease',
              }}
            >
              Relive Our Memories &nbsp;→
            </motion.button>
          </motion.section>
        )}
      </AnimatePresence>

      <div style={{
        position: 'absolute',
        left: 0,
        right: 0,
        bottom: '18px',
        height: '38px',
        overflow: 'hidden',
        display: 'flex',
        justifyContent: 'center',
        gap: 'clamp(18px, 5vw, 46px)',
        zIndex: 4,
      }}>
        {Array.from({ length: 7 }, (_, i) => (
          <motion.div
            key={i}
            style={{ width: '42px', height: '2px', background: 'rgba(212,175,55,0.22)', borderRadius: '2px', filter: 'blur(2px)' }}
            animate={{ scaleX: [1, 1.55, 1], opacity: [0.18, 0.55, 0.18] }}
            transition={{ duration: 2.2, repeat: Infinity, delay: i * 0.25 }}
          />
        ))}
      </div>

      <AnimatePresence>
        {isComplete && (
          <motion.img 
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.85 }}
            transition={{ duration: 1.5 }}
            src="/templates/festivals/happy-new-year/diwali-sparkles-fire-works.webp" 
            alt="Sparkles Right" 
            style={{ 
              position: 'absolute', bottom: '50px', right: '10px', 
              width: 'clamp(120px, 20vw, 220px)',
              pointerEvents: 'none', zIndex: 10, mixBlendMode: 'screen',
              transform: 'scaleX(-1)' // Flips to point inwards
            }} 
          />
        )}
      </AnimatePresence>

      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', boxShadow: 'inset 0 0 230px rgba(0,0,0,0.82)', zIndex: 30 }} />
    </motion.div>
  );
};

export default Preloader;
