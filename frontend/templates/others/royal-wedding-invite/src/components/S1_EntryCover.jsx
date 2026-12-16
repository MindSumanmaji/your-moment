import React, { useState } from 'react';
import { motion } from 'framer-motion';

export default function S1_EntryCover({ groomName, brideName, weddingDateLabel, venueCity, onOpen, fontTheme }) {
  const [closing, setClosing] = useState(false);

  const longest = Math.max((groomName || '').length, (brideName || '').length);
  const nameClass = longest > 10 ? 'km-entry__names km-entry__names--long' : 'km-entry__names';

  const handleOpen = () => {
    if (closing) return;
    setClosing(true);
    setTimeout(() => {
      onOpen();
    }, 650);
  };

  return (
    <motion.div
      className="km-entry"
      onClick={handleOpen}
      initial={{ opacity: 1 }}
      animate={{ opacity: closing ? 0 : 1, scale: closing ? 1.05 : 1 }}
      transition={{ duration: 0.65, ease: 'easeInOut' }}
    >
      <div className="km-entry__card">
        <img
          className="km-entry__art"
          src="/templates/others/royal-wedding-invite/entry-card.jpg"
          alt=""
          aria-hidden="true"
        />

        {/* Faint Mandala Backdrop */}
        <img
          className="km-entry__mandala"
          src="/templates/others/royal-wedding-invite/mandala-gold.webp"
          alt=""
          aria-hidden="true"
        />

        {/* Light bloom rising through paper on open */}
        <motion.div
          initial={{ opacity: 0, scale: 0.7 }}
          animate={closing ? { opacity: 1, scale: 1.5 } : { opacity: 0, scale: 0.7 }}
          transition={{ duration: 0.55 }}
          style={{
            position: 'absolute',
            left: '50%',
            top: '44%',
            width: '120vmax',
            height: '120vmax',
            transform: 'translate(-50%, -50%)',
            pointerEvents: 'none',
            background: 'radial-gradient(circle, rgba(255, 249, 224, 0.94) 0%, rgba(251, 235, 179, 0) 62%)',
            zIndex: 3,
          }}
        />

        <div className="km-entry__content">
          <div>
            <p className="km-entry__label" style={{ fontFamily: fontTheme.heading }}>
              The Wedding Of
            </p>
            <h1 className={nameClass} style={{ fontFamily: fontTheme.script }}>
              <span>{groomName}</span>
              <span className="km-entry__amp">&amp;</span>
              <span>{brideName}</span>
            </h1>
          </div>

          <div>
            <p className="km-entry__date" style={{ fontFamily: fontTheme.heading }}>
              {weddingDateLabel}
            </p>
            <p className="km-entry__city" style={{ fontFamily: fontTheme.heading }}>
              {venueCity}
            </p>
          </div>

          <button
            type="button"
            className="km-pill-cta"
            onClick={(e) => {
              e.stopPropagation();
              handleOpen();
            }}
          >
            <span className="km-pill-cta__inner" style={{ fontFamily: fontTheme.heading }}>
              Open Invitation
            </span>
          </button>
        </div>
      </div>
    </motion.div>
  );
}
