import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { ExternalLink, MapPin, RotateCcw } from 'lucide-react';
import TempleFrame from './TempleFrame';

function computeTimeLeft(targetDateStr) {
  const parsed = Date.parse(targetDateStr);
  if (Number.isNaN(parsed)) {
    return { valid: false, days: 0, hours: 0, minutes: 0, seconds: 0, past: false };
  }
  const diff = parsed - Date.now();
  if (diff <= 0) {
    return { valid: true, days: 0, hours: 0, minutes: 0, seconds: 0, past: true };
  }
  return {
    valid: true,
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    past: false,
  };
}

export default function S6_GrandFinale({
  groomName,
  brideName,
  weddingDateLabel,
  weddingCountdown,
  mainVenue,
  mapUrl,
  onReplay,
  fontTheme,
}) {
  const [timeLeft, setTimeLeft] = useState(() => computeTimeLeft(weddingCountdown));

  useEffect(() => {
    setTimeLeft(computeTimeLeft(weddingCountdown));
    const timer = setInterval(() => {
      setTimeLeft(computeTimeLeft(weddingCountdown));
    }, 1000);
    return () => clearInterval(timer);
  }, [weddingCountdown]);

  useEffect(() => {
    confetti({
      particleCount: 40,
      spread: 65,
      origin: { y: 0.72 },
      colors: ['#c9932f', '#9a1b41', '#fbeeb8'],
    });
  }, []);

  const safeMapUrl = /^https?:\/\//i.test((mapUrl || '').trim()) ? mapUrl.trim() : '';

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.45 }}
      style={{ width: '100%', height: '100%' }}
    >
      <TempleFrame showScenery>
        <div
          style={{
            width: '100%',
            maxWidth: '480px',
            background: 'rgba(255, 250, 224, 0.92)',
            border: '1.5px solid rgba(201, 147, 47, 0.58)',
            borderRadius: '26px',
            padding: '26px 20px',
            textAlign: 'center',
            boxShadow: '0 22px 48px rgba(43, 22, 8, 0.18)',
          }}
        >
          <p
            style={{
              fontFamily: fontTheme.heading,
              fontSize: '10px',
              letterSpacing: '0.28em',
              textTransform: 'uppercase',
              color: '#9a1b41',
              marginBottom: '6px',
            }}
          >
            Our Muhurtham In
          </p>

          <h2
            style={{
              fontFamily: fontTheme.script,
              fontSize: 'clamp(1.9rem, 6vw, 2.6rem)',
              color: '#711433',
              lineHeight: 1.15,
              fontWeight: 400,
              marginBottom: '4px',
            }}
          >
            {groomName} &amp; {brideName}
          </h2>

          <p
            style={{
              fontFamily: fontTheme.heading,
              fontSize: '12px',
              letterSpacing: '0.16em',
              textTransform: 'uppercase',
              color: '#3f4a26',
              marginBottom: '18px',
            }}
          >
            {weddingDateLabel}
          </p>

          {/* Chiseled Temple Wall Countdown Niches */}
          {timeLeft.valid && !timeLeft.past ? (
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(4, 1fr)',
                gap: '8px',
                marginBottom: '18px',
              }}
            >
              {[
                { label: 'Days', val: timeLeft.days },
                { label: 'Hours', val: timeLeft.hours },
                { label: 'Mins', val: timeLeft.minutes },
                { label: 'Secs', val: timeLeft.seconds },
              ].map((u) => (
                <div
                  key={u.label}
                  style={{
                    background: 'linear-gradient(180deg, #f3dc9a 0%, #e4bd72 100%)',
                    border: '1px solid rgba(116, 49, 4, 0.35)',
                    borderRadius: '18px 18px 10px 10px',
                    padding: '10px 4px',
                    boxShadow: 'inset 0 2px 6px rgba(116, 49, 4, 0.16)',
                  }}
                >
                  <div
                    style={{
                      fontFamily: "'Cinzel', serif",
                      fontWeight: 700,
                      fontSize: 'clamp(1.2rem, 4.5vw, 1.75rem)',
                      color: '#743104',
                      textShadow: '0 1px 0 rgba(255, 240, 200, 0.75)',
                      lineHeight: 1.1,
                      fontVariantNumeric: 'tabular-nums',
                    }}
                  >
                    {String(u.val).padStart(2, '0')}
                  </div>
                  <div
                    style={{
                      fontFamily: fontTheme.heading,
                      fontSize: '8.5px',
                      letterSpacing: '0.16em',
                      textTransform: 'uppercase',
                      color: '#743104',
                      marginTop: '4px',
                    }}
                  >
                    {u.label}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div
              style={{
                padding: '10px 14px',
                borderRadius: '14px',
                background: 'rgba(201, 147, 47, 0.16)',
                border: '1px solid rgba(201, 147, 47, 0.45)',
                color: '#743104',
                fontFamily: fontTheme.heading,
                fontSize: '14px',
                marginBottom: '18px',
              }}
            >
              {timeLeft.past ? 'The Celebration Has Begun!' : 'Counting down to our auspicious day'}
            </div>
          )}

          {/* Venue Plinth */}
          <div
            style={{
              padding: '12px 14px',
              borderRadius: '14px',
              background: 'rgba(251, 238, 184, 0.72)',
              border: '1px solid rgba(201, 147, 47, 0.36)',
              marginBottom: '18px',
            }}
          >
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '5px',
                color: '#9a1b41',
                fontFamily: fontTheme.heading,
                fontSize: '10px',
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                marginBottom: '4px',
              }}
            >
              <MapPin size={12} />
              <span>Mandapam Venue</span>
            </div>
            <p style={{ fontFamily: fontTheme.serif, fontSize: '1.05rem', color: '#2b1608', lineHeight: 1.4 }}>
              {mainVenue}
            </p>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', justifyContent: 'center' }}>
            {safeMapUrl && (
              <a
                href={safeMapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="km-pill-cta"
                style={{ textDecoration: 'none' }}
              >
                <span className="km-pill-cta__inner" style={{ fontFamily: fontTheme.heading }}>
                  <span>View Map</span>
                  <ExternalLink size={13} />
                </span>
              </a>
            )}

            <button
              type="button"
              onClick={onReplay}
              style={{
                padding: '10px 18px',
                borderRadius: '999px',
                border: '1.5px solid rgba(113, 20, 51, 0.4)',
                background: 'rgba(251, 238, 184, 0.9)',
                color: '#711433',
                fontFamily: fontTheme.heading,
                fontSize: '11px',
                letterSpacing: '0.16em',
                textTransform: 'uppercase',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                cursor: 'pointer',
              }}
            >
              <RotateCcw size={13} />
              <span>Replay Card</span>
            </button>
          </div>
        </div>
      </TempleFrame>
    </motion.div>
  );
}
