import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const CinematicBackground = ({ slide }) => (
  <div style={{ position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none', background: '#06070A', overflow: 'hidden' }}>
    {/* Dynamic Background Image for Memories Section */}
    <AnimatePresence>
      {(slide === 1 || slide === 3) && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.5 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.5 }}
          style={{
            position: 'absolute', inset: 0,
            backgroundImage: 'url("/templates/festivals/happy-new-year/sec.png")',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            zIndex: 1,
          }}
        />
      )}
    </AnimatePresence>

    {/* Deep space fog */}
    <div style={{
      position: 'absolute', inset: 0,
      background: 'radial-gradient(ellipse at 50% 60%, #0B1020 0%, #06070A 70%)',
      opacity: 0.7,
    }} />

    {/* Floating micro particles */}
    {[...Array(25)].map((_, i) => (
      <motion.div key={i}
        style={{
          position: 'absolute',
          width: Math.random() * 2.5 + 0.5 + 'px',
          height: Math.random() * 2.5 + 0.5 + 'px',
          borderRadius: '50%',
          background: 'rgba(255,255,255,0.2)',
          top: Math.random() * 100 + '%',
          left: Math.random() * 100 + '%',
        }}
        animate={{ y: [0, -200, 0], opacity: [0, 0.4, 0] }}
        transition={{
          duration: 12 + Math.random() * 10,
          repeat: Infinity,
          delay: Math.random() * 15,
          ease: 'easeInOut',
        }}
      />
    ))}

    {/* Bottom blue fog */}
    <motion.div
      style={{
        position: 'absolute', bottom: 0, left: 0, right: 0, height: '35%',
        background: 'linear-gradient(to top, rgba(77,163,255,0.04) 0%, transparent 100%)',
        filter: 'blur(40px)',
      }}
      animate={{ opacity: [0.5, 1, 0.5] }}
      transition={{ duration: 8, repeat: Infinity }}
    />
  </div>
);

export default CinematicBackground;
