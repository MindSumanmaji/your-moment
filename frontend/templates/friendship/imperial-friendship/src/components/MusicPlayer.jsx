import React, { useEffect, useRef } from 'react';

const MusicPlayer = ({ shouldPlay }) => {
  const audioRef = useRef(null);

  useEffect(() => {
    if (shouldPlay && audioRef.current) {
      audioRef.current.volume = 0.8;
      audioRef.current.play().catch(console.log);
    }
  }, [shouldPlay]);

  useEffect(() => {
    const handleMessage = (e) => {
      if (e.data?.type === 'toggleMute' && audioRef.current) {
        audioRef.current.muted = e.data.isMuted;
        if (e.data.isMuted) {
          audioRef.current.pause();
        } else if (shouldPlay) {
          audioRef.current.play().catch(console.log);
        }
      }
    };
    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, []);

  return (
    <audio ref={audioRef} loop preload="auto">
      <source src="audio/bg.mp3" type="audio/mpeg" />
    </audio>
  );
};

export default MusicPlayer;
