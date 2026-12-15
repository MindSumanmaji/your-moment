/**
 * ============================================================================
 * 🌟 MODULAR ADDS COMPONENT (SELF-CONTAINED & PORTABLE) 🌟
 * ============================================================================
 * 
 * 🚀 QUICK INTEGRATION GUIDE:
 * 
 * 1. Install framer-motion:
 *    npm install framer-motion
 * 
 * 2. In your App.jsx (or main component):
 *    import React, { useState } from 'react';
 *    import Add from './adds/Add';
 *    import PromoOverlay from './adds/PromoOverlay';
 * 
 *    function App() {
 *      const [showPromo, setShowPromo] = useState(false);
 * 
 *      return (
 *        <div style={{ position: 'relative', overflow: 'hidden' }}>
 *          
 *          // ... Your original template goes here ...
 * 
 *          <Add onLogoClick={() => setShowPromo(true)} />
 *          {showPromo && <PromoOverlay />}
 *        </div>
 *      );
 *    }
 * 
 * ============================================================================
 */

import React from 'react';
import { motion, useAnimationControls } from 'framer-motion';
import { addImages } from './addConfig';

const Add = ({ onLogoClick }) => {
  const leftControls = useAnimationControls();
  const topControls = useAnimationControls();
  const rightControls = useAnimationControls();
  const logoControls = useAnimationControls();
  const pandaControls = useAnimationControls();
  const clickControls = useAnimationControls();

  const [device, setDevice] = React.useState('desktop');

  React.useEffect(() => {
    const handleResize = () => {
      const w = window.innerWidth;
      if (w < 600) {
        setDevice('mobile');
      } else if (w < 1024) {
        setDevice('tablet');
      } else {
        setDevice('desktop');
      }
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  React.useEffect(() => {
    let isActive = true;

    const runSequence = async () => {
      // 1. First bear slides in slowly
      await leftControls.start({
        // ==========================================
        // 🎯 1ST IMAGE Rest Position (Adjust where it stops horizontally)
        // '0vw' is default. Use positive values (e.g. '10px' or '2vw') to move more to the right.
        // Use negative values (e.g. '-20px' or '-2vw') to keep it more to the left.
        // ==========================================
        x: '0vw', 
        opacity: 1,
        // ==========================================
        // 🎯 1ST IMAGE Final Rotation Angle
        // Change the degree value here (e.g., 15, 30, -5, or 0 for straight).
        // ==========================================
        rotate: 25,
        transition: { duration: 3.5, ease: [0.22, 1, 0.36, 1] },
      });

      // 2. Hold for a brief 300ms (milliseconds)
      await new Promise((resolve) => setTimeout(resolve, 300));
      if (!isActive) return;

      // 3. 1st bear slides back out slowly to the left (starts leaving)
      leftControls.start({
        x: '-120%',
        opacity: 0,
        transition: { duration: 2.5, ease: [0.22, 1, 0.36, 1] },
      });

      if (!isActive) return;

      // 4. 2nd bear immediately slides in slowly from the bottom (overlapping smoothly!)
      await topControls.start({
        // ==========================================
        // 🎯 2ND IMAGE Rest Position (Adjust where it stops vertically)
        // '0%' is default. Use negative values (e.g., '-5%' or '-10%') to move it more upwards.
        // ==========================================
        y: '0%',
        opacity: 1,
        transition: { duration: 3.5, ease: [0.22, 1, 0.36, 1] },
      });

      // 5. Hold for a brief 300ms (milliseconds)
      await new Promise((resolve) => setTimeout(resolve, 300));
      if (!isActive) return;

      // 6. 2nd bear slides back out slowly to the bottom (starts leaving)
      topControls.start({
        y: '120%',
        opacity: 0,
        transition: { duration: 2.5, ease: [0.22, 1, 0.36, 1] },
      });
      if (!isActive) return;

      // 7. 3rd container immediately slides in slowly from the right (overlapping smoothly!)
      await rightControls.start({
        x: '3vw',
        opacity: 1,
        transition: { duration: 4.0, ease: [0.22, 1, 0.36, 1] },
      });
      
      if (!isActive) return;

      // 8. Wait 800ms so the user can see the right panda before it slides out
      await new Promise((resolve) => setTimeout(resolve, 800));
      if (!isActive) return;

      // 9. Right panda slides out slowly to the right (runs away!) AND logo shifts slightly to the right concurrently on mobile!
      await Promise.all([
        pandaControls.start({
          x: '120%',
          transition: { duration: 2.5, ease: 'easeInOut' },
        }),
        logoControls.start({
          x: device === 'mobile' ? '12px' : '0px',
          transition: { duration: 2.5, ease: 'easeInOut' },
        })
      ]);

      if (!isActive) return;
      
      // 10. Click animation starts flashing immediately on the logo
      clickControls.start({
        opacity: [0, 1, 1, 0],
        transition: { duration: 1.5, ease: 'easeInOut', repeat: Infinity, repeatDelay: 0.5 },
      });
    };

    runSequence();

    return () => {
      isActive = false;
      leftControls.stop();
      topControls.stop();
      rightControls.stop();
      logoControls.stop();
      pandaControls.stop();
      clickControls.stop();
    };
  }, [leftControls, topControls, rightControls, logoControls, pandaControls, clickControls]);

  // 📐 Fully responsive styles without touching desktop offsets
  const leftStyle = {
    position: 'absolute',
    left: device === 'mobile' ? -45 : device === 'tablet' ? -65 : -80,
    bottom: device === 'mobile' ? 250 : device === 'tablet' ? 160 : 210,
    width: device === 'mobile' ? 'clamp(95px, 15vw, 135px)' : device === 'tablet' ? 'clamp(75px, 11vw, 120px)' : 'clamp(85px, 12vw, 160px)',
    maxHeight: device === 'mobile' ? '26vh' : device === 'tablet' ? '26vh' : '30vh',
    objectFit: 'contain',
    transformOrigin: 'left bottom',
    pointerEvents: 'none',
    filter: 'drop-shadow(0 16px 28px rgba(0,0,0,0.35))',
    willChange: 'transform',
    WebkitBackfaceVisibility: 'hidden',
    backfaceVisibility: 'hidden',
    transform: 'translate3d(0,0,0)',
  };

  const topStyle = {
    position: 'absolute',
    left: '50%',
    bottom: device === 'mobile' ? 20 : device === 'tablet' ? -60 : -70,
    width: device === 'mobile' ? 'clamp(95px, 16vw, 140px)' : device === 'tablet' ? 'clamp(70px, 12vw, 120px)' : 'clamp(80px, 13vw, 140px)',
    maxHeight: device === 'mobile' ? '25vh' : device === 'tablet' ? '21vh' : '24vh',
    objectFit: 'contain',
    transformOrigin: 'center bottom',
    pointerEvents: 'none',
    filter: 'drop-shadow(0 16px 28px rgba(0,0,0,0.35))',
    willChange: 'transform',
    WebkitBackfaceVisibility: 'hidden',
    backfaceVisibility: 'hidden',
    transform: 'translate3d(0,0,0)',
  };

  const rightContainerStyle = {
    position: 'absolute',
    right: device === 'mobile' ? '-15px' : device === 'tablet' ? '1vw' : 0,
    top: device === 'mobile' ? '5%' : device === 'tablet' ? '-2%' : '-5%',
    width: device === 'mobile' ? 'clamp(175px, 32vw, 225px)' : device === 'tablet' ? 'clamp(130px, 21vw, 190px)' : 'clamp(150px, 20vw, 250px)',
    maxHeight: device === 'mobile' ? '32vh' : device === 'tablet' ? '28vh' : '34vh',
    aspectRatio: '3 / 2',
    transformOrigin: 'right center',
    pointerEvents: 'none',
    filter: 'drop-shadow(0 16px 28px rgba(0,0,0,0.35))',
    willChange: 'transform',
    WebkitBackfaceVisibility: 'hidden',
    backfaceVisibility: 'hidden',
    transformStyle: 'preserve-3d',
  };

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 100,
        overflow: 'hidden',
      }}
    >
      <motion.img
        src={addImages.left}
        alt=""
        // ==========================================
        // 🎯 1ST IMAGE Initial Rotation Angle
        // Set this to match your final rotation angle (e.g. rotate: 25) so it doesn't spin while sliding.
        // ==========================================
        initial={{ x: '-120%', opacity: 0, rotate: 25 }}
        animate={leftControls}
        style={leftStyle}
      />

      <motion.img
        src={addImages.top}
        alt=""
        // ==========================================
        // 🎯 2ND IMAGE Initial Position
        // y: '120%' makes it start fully off-screen below the bottom.
        // ==========================================
        initial={{ y: '120%', opacity: 0 }}
        animate={topControls}
        style={topStyle}
      />

      <motion.div
        initial={{ x: '120%', opacity: 0 }}
        animate={rightControls}
        style={rightContainerStyle}
      >
        <motion.div
          initial={{ x: '0%', opacity: 1 }}
          animate={logoControls}
          style={{
            position: 'absolute',
            // ==========================================
            // 🎯 RIGHT LOGO Offsets (Inside the container)
            // Adjust right/left and top/bottom to position it perfectly relative to the panda.
            // ==========================================
            top: '10%',
            bottom: 0,
            right: '10%',
            left: 0,
            margin: 'auto',
            width: '32%',
            height: 'auto',
            aspectRatio: '1 / 1',
            borderRadius: '50%',
            overflow: 'hidden',
            padding: '1.5px',
            boxShadow: '0 0 15px rgba(217,70,239,0.35)',
            display: 'block',
            zIndex: 2,
            pointerEvents: 'auto',
            cursor: 'pointer',
            willChange: 'transform',
            WebkitBackfaceVisibility: 'hidden',
            backfaceVisibility: 'hidden',
            transform: 'translate3d(0,0,0)',
          }}
          onClick={() => {
            if (typeof onLogoClick === 'function') {
              onLogoClick();
            } else {
              window.open('https://your-ad-link.com', '_blank');
            }
          }}
        >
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
              src={addImages.rightLogo} 
              alt="Moment Crafter" 
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
              }} 
            />
          </div>
        </motion.div>

        <motion.img
          src={addImages.click}
          alt=""
          initial={{ opacity: 0 }}
          animate={clickControls}
          style={{
            position: 'absolute',
            // ==========================================
            // 🎯 CLICK HELPER GIF Offsets
            // Adjust right/bottom to place the "Click" indicator finger precisely.
            // ==========================================
            bottom: '10%',
            right: '28%',
            width: '26%',
            height: '26%',
            objectFit: 'contain',
            display: 'block',
            zIndex: 3,
            pointerEvents: 'auto',
            cursor: 'pointer',
          }}
          onClick={() => {
            if (typeof onLogoClick === 'function') {
              onLogoClick();
            } else {
              window.open('https://your-ad-link.com', '_blank');
            }
          }}
        />

        <motion.img
          src={addImages.rightPanda}
          alt=""
          initial={{ x: 0 }}
          animate={pandaControls}
          style={{
            position: 'absolute',
            // ==========================================
            // 🎯 RIGHT PANDA Offsets (Inside the container)
            // Adjust these to match the RIGHT LOGO offsets perfectly!
            // ==========================================
            top: '0%',
            bottom: 0,
            right: '-11%',
            left: 0,
            margin: 'auto',
            width: '83%',
            height: '83%',
            objectFit: 'contain',
            display: 'block',
            zIndex: 1,
            pointerEvents: 'auto',
            cursor: 'pointer',
            willChange: 'transform',
            WebkitBackfaceVisibility: 'hidden',
            backfaceVisibility: 'hidden',
            transform: 'translate3d(0,0,0)',
          }}
          onClick={() => window.open('https://your-ad-link.com', '_blank')}
        />
      </motion.div>
    </div>
  );
};

export default Add;
