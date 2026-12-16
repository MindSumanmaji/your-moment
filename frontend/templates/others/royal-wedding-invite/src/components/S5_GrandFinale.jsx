import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { MapPin, RotateCcw, ExternalLink, CalendarHeart } from 'lucide-react';

function computeTimeLeft(targetDateStr) {
  const parsed = Date.parse(targetDateStr);
  if (Number.isNaN(parsed)) {
    return { valid: false, days: 0, hours: 0, minutes: 0, seconds: 0, past: false };
  }
  const diff = parsed - Date.now();
  if (diff <= 0) {
    return { valid: true, days: 0, hours: 0, minutes: 0, seconds: 0, past: true };
  }
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { valid: true, days, hours, minutes, seconds, past: false };
}

export default function S5_GrandFinale({
  brideName,
  groomName,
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
      particleCount: 45,
      spread: 65,
      origin: { y: 0.7 },
      colors: ['#d4af37', '#f6e2a5', '#f472b6'],
    });
  }, []);

  const safeMapUrl = (() => {
    const trimmed = (mapUrl || '').trim();
    if (/^https?:\/\//i.test(trimmed)) return trimmed;
    return '';
  })();

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      style={{
        position: 'relative',
        zIndex: 10,
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '60px 18px 24px',
      }}
    >
      <div
        className="gold-border-card"
        style={{
          width: '100%',
          maxWidth: '470px',
          borderRadius: '28px',
          padding: '30px 24px',
          textAlign: 'center',
        }}
      >
        <p style={{ fontSize: '10px', letterSpacing: '0.3em', textTransform: 'uppercase', color: '#d4af37', marginBottom: '8px' }}>
          Save The Date
        </p>

        <h2
          className="gold-gradient-text"
          style={{
            fontFamily: fontTheme.script,
            fontSize: 'clamp(2rem, 6vw, 2.75rem)',
            fontWeight: 400,
            lineHeight: 1.2,
            marginBottom: '6px',
          }}
        >
          {brideName} &amp; {groomName}
        </h2>

        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            color: '#f6e2a5',
            fontFamily: fontTheme.serif,
            fontSize: '15px',
            marginBottom: '20px',
          }}
        >
          <CalendarHeart size={15} color="#d4af37" />
          <span>{weddingDateLabel}</span>
        </div>

        {/* Live Countdown Boxes */}
        {timeLeft.valid && !timeLeft.past ? (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4, 1fr)',
              gap: '8px',
              marginBottom: '22px',
            }}
          >
            {[
              { label: 'Days', val: timeLeft.days },
              { label: 'Hours', val: timeLeft.hours },
              { label: 'Mins', val: timeLeft.minutes },
              { label: 'Secs', val: timeLeft.seconds },
            ].map((item) => (
              <div
                key={item.label}
                style={{
                  background: 'rgba(18, 4, 8, 0.72)',
                  border: '1px solid rgba(212, 175, 55, 0.3)',
                  borderRadius: '14px',
                  padding: '10px 4px',
                }}
              >
                <div
                  className="gold-gradient-text"
                  style={{ fontFamily: fontTheme.serif, fontSize: '1.5rem', fontWeight: 700, lineHeight: 1.1 }}
                >
                  {String(item.val).padStart(2, '0')}
                </div>
                <div style={{ fontSize: '9px', letterSpacing: '0.16em', textTransform: 'uppercase', color: 'rgba(251,244,230,0.6)', marginTop: '4px' }}>
                  {item.label}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div
            style={{
              padding: '12px 16px',
              borderRadius: '14px',
              background: 'rgba(212, 175, 55, 0.12)',
              border: '1px solid rgba(212, 175, 55, 0.35)',
              color: '#f6e2a5',
              fontFamily: fontTheme.serif,
              fontSize: '16px',
              marginBottom: '20px',
            }}
          >
            {timeLeft.past ? 'The Celebration Has Begun!' : 'Counting down to forever'}
          </div>
        )}

        {/* Main Venue */}
        <div
          style={{
            padding: '14px 16px',
            borderRadius: '16px',
            background: 'rgba(255, 255, 255, 0.03)',
            border: '1px solid rgba(212, 175, 55, 0.2)',
            marginBottom: '20px',
          }}
        >
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: '#d4af37', fontSize: '11px', letterSpacing: '0.16em', textTransform: 'uppercase', marginBottom: '4px' }}>
            <MapPin size={13} />
            <span>Wedding Venue</span>
          </div>
          <p style={{ fontFamily: fontTheme.serif, fontSize: '1.08rem', color: '#fbf4e6', lineHeight: 1.45 }}>
            {mainVenue}
          </p>
        </div>

        {/* Action Buttons */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', justifyContent: 'center' }}>
          {safeMapUrl && (
            <a
              href={safeMapUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                padding: '11px 20px',
                borderRadius: '999px',
                background: 'linear-gradient(135deg, #e7c66c 0%, #b58529 100%)',
                color: '#1f080f',
                fontWeight: 600,
                fontSize: '13px',
                textDecoration: 'none',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '7px',
              }}
            >
              <span>Open Google Maps</span>
              <ExternalLink size={14} />
            </a>
          )}

          <button
            type="button"
            onClick={onReplay}
            style={{
              padding: '11px 18px',
              borderRadius: '999px',
              border: '1px solid rgba(212, 175, 55, 0.45)',
              background: 'rgba(46, 12, 22, 0.85)',
              color: '#f6e2a5',
              fontWeight: 600,
              fontSize: '13px',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '7px',
              cursor: 'pointer',
            }}
          >
            <RotateCcw size={14} />
            <span>Replay Invitation</span>
          </button>
        </div>
      </div>
    </motion.div>
  );
}
