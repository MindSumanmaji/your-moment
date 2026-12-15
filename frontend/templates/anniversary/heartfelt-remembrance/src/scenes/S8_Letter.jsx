import React, { useState, useEffect } from 'react';
import { CONFIG } from '../config';
import './S8_Letter.css';

// =========================================================================
// PATCH EXPLANATION (For Antigravity / Developer):
// 1. Added `activeStateKey` and `activeSubIndex` to highlight the specific line in the letter being edited.
// 2. Updated the display logic (using `visibleCount` and `timeoutRef`) so that highlighting works seamlessly 
//    even while the text is animating in.
// =========================================================================
export default function S8_Letter({ onNext, finalLetter, activeSubIndex, activeStateKey }) {
  const [visibleCount, setVisibleCount] = useState(0);
  const [showArrow, setShowArrow] = useState(false);
  const lines = finalLetter || CONFIG.finalLetter;
  const timeoutRef = React.useRef(null);

  // Map the 9 lines to the 7 editable inputs
  const getActiveSubIndex = (i) => {
    if (i < 3) return i;
    if (i === 3) return -1;
    if (i < 6) return i - 1;
    if (i === 6) return -1;
    return i - 2;
  };

  useEffect(() => {
    if (visibleCount >= lines.length) {
      if (!showArrow) setShowArrow(true);
      return;
    }

    let current = visibleCount;
    const revealNext = () => {
      if (current >= lines.length) {
        setTimeout(() => setShowArrow(true), 800);
        return;
      }
      setVisibleCount(current + 1);
      const delay = lines[current] === '' ? 600 : 1400;
      current++;
      timeoutRef.current = setTimeout(revealNext, delay);
    };

    timeoutRef.current = setTimeout(revealNext, 600);
    
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [lines]);

  return (
    <div className="s8-scene">
      <div className="bg-base" />
      <div className="bg-dark-overlay" />
      <div className="bg-grain" />

      <div className="s8-letter-container">
        {/* Decorative Torn Paper Behind */}
        <div className="s8-torn-paper" />

        <div className="s8-paper">
          {/* Tape at top */}
          <div className="s8-tape-top" />

          {/* Flower on the left */}
          <div className="s8-flower-dec">
            <img src="/templates/anniversary/heartfelt-remembrance/flower.png" alt="flower" className="s8-flower-img" />
            <div className="s8-flower-tape" />
          </div>

          <div className="s8-paper-inner">
            <div className="s8-paper-top">
              <i className="s8-heart">♥</i>
            </div>

            <div className="s8-letter-body">
              {lines.map((line, i) => {
                const isSpacer = line === '';
                const isVisible = i < visibleCount;
                const isHighlighted = activeStateKey === 'finalLetter' && activeSubIndex !== undefined && activeSubIndex === getActiveSubIndex(i);
                
                return (
                  <p
                    key={i}
                    className={`s8-line ${isSpacer ? 'spacer' : ''} ${isVisible ? 'in' : ''} ${isHighlighted ? 's8-active-highlight' : ''}`}
                  >
                    {line}
                  </p>
                );
              })}
            </div>

            <p className={`s8-sig-text ${showArrow ? 'in' : ''}`}>
              with everything I have ♥
            </p>
          </div>
        </div>

        {/* Circular Next Button below */}
        <div className={`s8-next-wrap ${showArrow ? 'in' : ''}`}>
          <button className="s8-next-btn" onClick={onNext}>
            <span className="s8-arrow-icon">→</span>
          </button>
        </div>
      </div>
    </div>
  );
}
