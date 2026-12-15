import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import rightLogoImg from '../../assets/logo.png';

/* ── Elegant Floating Star ── */
const StarDot = ({ left, top, size, dur, delay }) => (
  <motion.div
    animate={{ opacity: [0.0, 0.6, 0.0], scale: [0.8, 1.2, 0.8] }}
    transition={{ duration: dur, repeat: Infinity, delay, ease: 'easeInOut' }}
    style={{
      position: 'absolute', left, top,
      width: size, height: size,
      borderRadius: '50%', background: '#ffffff',
      pointerEvents: 'none',
      boxShadow: `0 0 ${parseFloat(size)*4}px rgba(255,255,255,0.8)`
    }}
  />
);

const rand = (a, b) => Math.random() * (b - a) + a;
const STARS = Array.from({ length: 40 }, () => ({
  left: `${rand(2, 98)}%`, top: `${rand(2, 98)}%`,
  size: `${rand(1, 2.5)}px`, dur: rand(3, 6), delay: rand(0, 4),
}));

const PromoOverlay = () => {
  const [show, setShow] = useState(false);
  const [hoveredCTA, setHoveredCTA] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 900);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 900);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const t = setTimeout(() => setShow(true), 150);
    return () => clearTimeout(t);
  }, []);

  const handleVisit = () => {
    window.open('https://yourmomentcrafter.web.app', '_blank', 'noopener,noreferrer');
  };

  const fadeUp = (delay) => ({
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] },
  });

  const steps = [
    { n: '01', title: 'Choose a Template', desc: 'Browse our curated collection of cinematic 3D experiences for any occasion.' },
    { n: '02', title: 'Make it Yours', desc: 'Add your own photos, heartfelt messages, and perfect background music.' },
    { n: '03', title: 'Share the Magic', desc: 'Send a unique web link that they will cherish and remember forever.' }
  ];

  // 📐 Premium precise responsive styles
  const paddingMain = isMobile ? '60px 20px 40px 20px' : '12vh 5vw 8vh 5vw';
  
  const headlineStyle = {
    fontFamily: "'Playfair Display', 'Cormorant Garamond', serif",
    fontSize: isMobile ? 'clamp(2.6rem, 11vw, 3.5rem)' : 'clamp(2.8rem, 6vw, 5.5rem)',
    fontWeight: 800,
    lineHeight: 1.1,
    letterSpacing: '-0.02em',
    color: '#fff',
    marginBottom: isMobile ? '20px' : '24px',
    fontStyle: 'italic',
    textShadow: '0 10px 30px rgba(0,0,0,0.5)',
    textAlign: 'left',
  };

  const subtextStyle = {
    fontSize: isMobile ? '15px' : 'clamp(0.95rem, 1.8vw, 1.2rem)',
    color: 'rgba(255,255,255,0.7)',
    lineHeight: 1.6,
    fontWeight: 400,
    maxWidth: '460px',
    margin: isMobile ? '0 0 32px 0' : '0 0 48px 0',
    letterSpacing: '0.01em',
    textAlign: 'left',
  };



  const ctaStyle = {
    position: 'relative',
    padding: isMobile ? '16px 32px' : '18px 48px',
    background: hoveredCTA ? 'transparent' : 'rgba(255,255,255,0.03)',
    backdropFilter: 'blur(20px)',
    border: `1px solid ${hoveredCTA ? 'rgba(255,255,255,0.9)' : 'rgba(255,215,0,0.4)'}`,
    color: hoveredCTA ? '#fff' : '#FFD700',
    fontFamily: "'Inter', sans-serif",
    fontWeight: 800,
    textTransform: 'uppercase',
    letterSpacing: isMobile ? '0.15em' : '0.25em',
    fontSize: isMobile ? '11px' : '11px',
    cursor: 'pointer',
    overflow: 'hidden',
    borderRadius: isMobile ? '8px' : '4px',
    boxShadow: hoveredCTA ? '0 0 40px rgba(255,215,0,0.3)' : '0 10px 30px rgba(0,0,0,0.5)',
    transition: 'all 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
    width: 'auto',
    maxWidth: 'none',
    margin: '0',
    whiteSpace: 'nowrap',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center'
  };

  const cardPadding = isMobile ? '20px 24px' : '24px 30px';
  const cardGap = isMobile ? '16px' : '20px';
  const stepNumberSize = isMobile ? '1.8rem' : '2rem';
  const stepTitleSize = isMobile ? '1rem' : '1.1rem';
  const stepDescSize = isMobile ? '0.85rem' : '0.85rem';

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="promo-overlay-premium"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
          style={{
            position: 'fixed', inset: 0, zIndex: 9999,
            background: '#030305', /* Deepest space */
            fontFamily: "'Inter', sans-serif",
            height: '100vh', width: '100vw',
            overflowY: 'auto', // Allow scrolling natively on mobile when vertical space is constrained!
            overflowX: 'hidden',
            display: 'flex', 
            alignItems: 'flex-start',
            justifyContent: 'center'
          }}
        >
          {/* ── 1. BACKGROUND LAYERS ── */}
          
          {/* Noise Mesh */}
          <div style={{
            position: 'absolute', inset: '-50%', width: '200%', height: '200%',
            opacity: 0.04, pointerEvents: 'none', zIndex: 1,
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
            backgroundRepeat: 'repeat', backgroundSize: '256px 256px',
          }} />

          {/* Starfield */}
          <div style={{ position: 'absolute', inset: 0, zIndex: 2, pointerEvents: 'none' }}>
            {STARS.map((s, i) => <StarDot key={i} {...s} />)}
          </div>

          {/* Glowing Orbs (Moment Crafter Theme) */}
          <div style={{
            position: 'absolute', top: '-10%', left: '-5%', width: '50vw', height: '50vw',
            background: 'radial-gradient(circle, rgba(168,85,247,0.15) 0%, transparent 60%)',
            filter: 'blur(80px)', pointerEvents: 'none', zIndex: 1
          }} />
          <div style={{
            position: 'absolute', bottom: '-15%', right: '-10%', width: '60vw', height: '60vw',
            background: 'radial-gradient(circle, rgba(244,114,182,0.12) 0%, transparent 60%)',
            filter: 'blur(100px)', pointerEvents: 'none', zIndex: 1
          }} />
          <div style={{
            position: 'absolute', top: '40%', right: '30%', width: '40vw', height: '40vw',
            background: 'radial-gradient(circle, rgba(255,215,0,0.05) 0%, transparent 60%)',
            filter: 'blur(90px)', pointerEvents: 'none', zIndex: 1
          }} />

          {/* ── 2. MAIN CONTENT GRID ── */}
          <div style={{
            position: 'relative', zIndex: 10,
            width: '100%', maxWidth: '1400px',
            minHeight: isMobile ? 'auto' : '100vh',
            boxSizing: 'border-box',
            padding: paddingMain,
            margin: 'auto',
            display: 'flex',
            flexDirection: isMobile ? 'column' : 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: isMobile ? '40px' : '8vw',
          }}>

            {/* LEFT COLUMN: Hero Text & CTA */}
            <div style={{
              flex: '1 1 50%',
              display: 'flex', flexDirection: 'column',
              alignItems: 'flex-start',
              textAlign: 'left',
              paddingTop: '0',
              width: '100%'
            }}>
              
              {/* Brand Logo & Badge */}
              <motion.div {...fadeUp(0.1)} style={{ 
                display: 'flex', 
                flexDirection: 'row', 
                alignItems: 'center', 
                gap: isMobile ? '12px' : '16px', 
                marginBottom: isMobile ? '20px' : '12px', 
                justifyContent: 'flex-start',
                flexWrap: 'wrap'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  {/* Rotating Logo with Pink/Orange Gradient Border */}
                  <div style={{
                    position: 'relative',
                    width: isMobile ? '50px' : '60px',
                    height: isMobile ? '50px' : '60px',
                    borderRadius: '50%',
                    overflow: 'hidden',
                    padding: '1.5px',
                    boxShadow: '0 0 15px rgba(217,70,239,0.3)',
                    flexShrink: 0,
                  }}>
                    {/* Rotating Gradient Layer */}
                    <div 
                      className="animate-spin-slow"
                      style={{
                        position: 'absolute',
                        inset: '-100%',
                        background: 'linear-gradient(to bottom right, #d946ef, #f472b6, #fb923c)',
                      }} 
                    />
                    
                    {/* Inner Container to keep Logo static */}
                    <div style={{
                      position: 'absolute',
                      inset: '1.5px',
                      borderRadius: '50%',
                      background: '#050508',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      overflow: 'hidden',
                      zIndex: 10,
                    }}>
                      <img 
                        src={rightLogoImg} 
                        alt="Moment Crafter" 
                        style={{
                          width: '100%',
                          height: '100%',
                          objectFit: 'cover',
                        }} 
                      />
                    </div>
                  </div>
                  {/* Text Logo */}
                  <h2 style={{
                    fontWeight: 900, fontSize: isMobile ? '1.4rem' : 'clamp(1.2rem, 2vw, 1.5rem)',
                    letterSpacing: '-0.02em', textTransform: 'uppercase', margin: 0,
                    display: 'flex', flexDirection: 'column', lineHeight: 0.9,
                    paddingTop: '3px',
                    position: 'relative', zIndex: 2
                  }}>
                    <span style={{ color: '#ffffff' }}>Moment</span>
                    <span style={{ color: 'transparent', WebkitTextStroke: '1px #FFD700', marginTop: '2px' }}>Crafter</span>
                  </h2>
                </div>
                {!isMobile && <div style={{ width: '1px', height: '24px', background: 'rgba(255,255,255,0.2)' }} />}
                <span style={{
                  display: 'inline-flex', alignItems: 'center', gap: '6px',
                  padding: isMobile ? '4px 12px' : '4px 12px', 
                  borderRadius: '999px',
                  background: 'rgba(255,215,0,0.05)', border: '1px solid rgba(255,215,0,0.2)',
                  fontSize: '9px', fontWeight: 700, letterSpacing: '0.2em',
                  textTransform: 'uppercase', color: '#FFD700'
                }}>
                  Premium Experience
                </span>
              </motion.div>

              {/* Ultra-Premium Headline */}
              <motion.h1 {...fadeUp(0.3)} style={headlineStyle}>
                Make someone feel<br />
                <span style={{
                  background: 'linear-gradient(135deg, #FFD700 0%, #f472b6 50%, #a855f7 100%)',
                  WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
                  paddingRight: '10px'
                }}>exactly this special.</span>
              </motion.h1>

              {/* Subtext */}
              <motion.p {...fadeUp(0.4)} style={subtextStyle}>
                What you just experienced isn't just an animation — it's a memory. 
                With Moment Crafter, you can design a stunning, cinematic wish like this in minutes, for free.
              </motion.p>

              {/* CTA Button */}
              <motion.div {...fadeUp(0.5)} style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '16px', width: '100%' }}>
                <button
                  onMouseEnter={() => setHoveredCTA(true)}
                  onMouseLeave={() => setHoveredCTA(false)}
                  onClick={handleVisit}
                  style={ctaStyle}
                >
                  <div style={{
                    position: 'absolute', inset: 0,
                    background: 'linear-gradient(to right, #d946ef, #a855f7)',
                    transform: hoveredCTA ? 'translateY(0)' : 'translateY(100%)',
                    transition: 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)', zIndex: 0,
                  }} />
                  <span style={{ position: 'relative', zIndex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px' }}>
                    Explore Moment Crafter 
                    <motion.span animate={{ x: hoveredCTA ? 5 : 0 }} transition={{ duration: 0.3 }}>→</motion.span>
                  </span>
                </button>
              </motion.div>

            </div>

            {/* RIGHT COLUMN: Feature Cards */}
            <div style={{
              flex: '1 1 50%',
              display: 'flex', flexDirection: 'column', gap: isMobile ? '16px' : '16px',
              maxWidth: '500px', width: '100%',
              paddingBottom: '0',
              alignItems: isMobile ? 'stretch' : 'flex-start'
            }}>
              {steps.map((step, idx) => (
                <motion.div
                  key={step.n}
                  initial={{ opacity: 0, x: isMobile ? 0 : 40, y: isMobile ? 30 : 0 }}
                  animate={{ opacity: 1, x: 0, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.5 + (idx * 0.15), ease: [0.16, 1, 0.3, 1] }}
                  style={{ 
                    transform: isMobile ? 'none' : `translateX(${idx * -15}px)`,
                    width: '100%'
                  }}
                >
                  <motion.div
                    animate={{ y: [0, -5, 0] }}
                    transition={{ duration: 6 + idx, repeat: Infinity, ease: 'easeInOut' }}
                    style={{
                      willChange: 'transform',
                      position: 'relative',
                      padding: cardPadding,
                      background: 'linear-gradient(145deg, rgba(255,255,255,0.03) 0%, rgba(255,255,255,0.01) 100%)',
                      border: '1px solid rgba(255,255,255,0.06)',
                      borderRadius: '16px',
                      backdropFilter: 'blur(24px)',
                      WebkitBackdropFilter: 'blur(24px)',
                      boxShadow: '0 20px 40px rgba(0,0,0,0.3)',
                      overflow: 'hidden',
                      display: 'flex', gap: cardGap, alignItems: 'flex-start',
                    }}
                  >
                    {/* Glass highlight */}
                    <div style={{ position: 'absolute', top: 0, left: 0, width: '40%', height: '1px', background: 'linear-gradient(90deg, rgba(255,255,255,0.3), transparent)' }} />
                    
                    {/* Step Number */}
                    <div style={{
                      fontFamily: "'Playfair Display', serif", fontStyle: 'italic',
                      fontSize: stepNumberSize, fontWeight: 800, color: 'rgba(255,215,0,0.3)',
                      lineHeight: 1
                    }}>
                      {step.n}
                    </div>
                    
                    {/* Step Text */}
                    <div>
                      <h3 style={{ fontSize: stepTitleSize, fontWeight: 700, color: '#fff', marginBottom: '6px', letterSpacing: '0.02em' }}>
                        {step.title}
                      </h3>
                      <p style={{ fontSize: stepDescSize, color: 'rgba(255,255,255,0.5)', lineHeight: 1.6, margin: 0 }}>
                        {step.desc}
                      </p>
                    </div>
                  </motion.div>
                </motion.div>
              ))}
            </div>

          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default PromoOverlay;
