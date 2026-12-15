import React, { useState, useEffect } from 'react';
import { CONFIG } from '../config';
import './S4_Timeline.css';

// =========================================================================
// PATCH EXPLANATION (For Antigravity / Developer):
// Added `activeStateKey` to the props so that we can highlight the specific input field that is currently being edited.
// Below, we appended `active-edit-highlight` classes conditionally based on `activeStateKey`.
// =========================================================================
export default function S4_Timeline({ onNext, memories, activeSubIndex, activeStateKey }) {
  const [active, setActive] = useState(0);
  const mem = memories || CONFIG.memories;

  useEffect(() => {
    if (activeSubIndex !== undefined && activeSubIndex >= 0 && activeSubIndex < mem.length) {
      setActive(activeSubIndex);
    }
  }, [activeSubIndex, mem.length]);

  const goNext = () => {
    if (active < mem.length - 1) setActive(a => a + 1);
    else onNext();
  };
  const goPrev = () => setActive(a => Math.max(0, a - 1));

  const m = mem[active];

  return (
    <div className={`s4-scene ${m.isDark ? 'dark-variant' : ''}`}>
      <div className="bg-base" />
      <div className="bg-dark-overlay" />
      <div className="bg-grain" />

      <div className="s4-wrapper">

        {/* Scene counter */}
        <div className="s4-counter">
          {mem.map((_, i) => (
            <span key={i} className={`s4-dot ${i === active ? 'active' : ''}`} />
          ))}
        </div>

        {/* Memory card */}
        <div className={`s4-card ${m.isDark ? 'dark' : ''}`} key={active}>
          {/* Top Tape */}
          <div className="s4-top-tape" />

          <div className="s4-card-top">
            <span className={`s4-date ${activeSubIndex !== undefined && activeStateKey === 'memDates' ? 'active-edit-highlight' : ''}`}>{m.date}</span>
            <span className="gold-rule long" />
          </div>

          <h2 className={`s4-headline ${activeSubIndex !== undefined && activeStateKey === 'memHeadlines' ? 'active-edit-highlight' : ''}`}>{m.headline}</h2>

          <p className={`s4-subtext ${activeSubIndex !== undefined && activeStateKey === 'memSubtexts' ? 'active-edit-highlight' : ''}`}>
            {m.subtext.split('\n').map((l, i) => (
              <span key={i}>{l}<br /></span>
            ))}
          </p>

          {/* Image / GIF slot */}
          {m.hasImage && (
            <div className={`s4-img-slot ${activeSubIndex !== undefined && activeStateKey === 'timelineImages' ? 'active-edit-highlight' : ''}`}>
              {m.imagePath
                ? <img src={m.imagePath} alt="memory" className="s4-img" style={m.imageStyle} />
                : <div className="s4-img-placeholder">
                    <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" style={{ opacity: 0.55 }}>
                      <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/>
                      <circle cx="12" cy="13" r="4"/>
                    </svg>
                    <span style={{ fontSize: '0.72rem', letterSpacing: '0.08em', opacity: 0.7, textAlign: 'center', lineHeight: 1.4 }}>Add photo<br/>for memory {active + 1}</span>
                  </div>
              }
            </div>
          )}

          {/* Bottom section with text and arrow */}
          <div className="s4-card-bottom">
            <p className={`s4-bottom-text ${activeSubIndex !== undefined && activeStateKey === 'memBottomTexts' ? 'active-edit-highlight' : ''}`}>
              {m.bottomText ? m.bottomText.split('\n').map((l, i) => <span key={i}>{l}<br/></span>) : null}
            </p>
            <div className="s4-nav-inside">
              {active > 0 && <button className="s4-nav-btn prev" onClick={goPrev}>←</button>}
              <div className="s4-next-wrap">
                <button 
                  className={`s4-nav-btn next round ${active === mem.length - 1 ? 'last-btn' : ''}`} 
                  onClick={goNext}
                >
                  {active === mem.length - 1 && <span className="btn-text">Try Your Luck</span>}
                  <span className="btn-icon">→</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
