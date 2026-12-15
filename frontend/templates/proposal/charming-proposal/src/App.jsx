import React, { useState, useRef, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import Background from './components/Background';
import Loader from './components/Loader';
import Greeting from './components/Greeting';
import PhotosLetter from './components/PhotosLetter';
import Letter from './components/Letter';
import Question from './components/Question';
import Final from './components/Final';

// Map editor stateKeys → template stages
const FIELD_TO_STAGE = {
  selectedFontSet: 'loader',   // General settings — jump to initial loader screen
  images:          'gallery',
  letterHeader:    'letter',
  letterBody:      'letter',
  locationName:    'final',    // Final stage is where locationName is displayed
};

function App() {
  const [stage, setStage] = useState('loader');
  const [activeIndex, setActiveIndex] = useState(0);
  const [activeStateKey, setActiveStateKey] = useState(null);
  const [focusSignal, setFocusSignal] = useState(0);
  const audioRef = useRef(null);
  const [isEditorMode, setIsEditorMode] = useState(false);

  // Customization State
  const [selectedFontSet, setSelectedFontSet] = useState('set1');
  const [letterHeader, setLetterHeader] = useState('My Dearest,');
  const [letterBody, setLetterBody] = useState("In your smile, I find my home. You are the first thing I think of when I wake up and the last before I fall asleep. You are my peace, my joy, and the soul I always searched for.\n\nEvery moment with you is a gift I promise to never take for granted. Thank you for being my safe place and the best part of my world. I will cherish you, always.");
  const [locationName, setLocationName] = useState('Taj Hotel');
  const [images, setImages] = useState([
    '/templates/proposal/charming-proposal/images/memory1.png',
    '/templates/proposal/charming-proposal/images/memory2.png',
    '/templates/proposal/charming-proposal/images/memory3.png',
    '/templates/proposal/charming-proposal/images/memory4.png'
  ]);

  useEffect(() => {
    audioRef.current = new Audio('music/bgm.mp3');
    audioRef.current.loop = true;
    
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
      }
    };
  }, []);

  useEffect(() => {
    const handleMessage = (e) => {
      // ── Customization data ──────────────────────────────────────────
      if (e.data?.type === 'customize') {
        const { selectedFontSet, letterHeader, letterBody, locationName, images, isEditorMode: editorMode } = e.data;
        if (selectedFontSet !== undefined) setSelectedFontSet(selectedFontSet);
        if (letterHeader  !== undefined) setLetterHeader(letterHeader);
        if (letterBody    !== undefined) setLetterBody(letterBody);
        if (locationName  !== undefined) setLocationName(locationName);
        if (images !== undefined && Array.isArray(images)) setImages(images);
        if (editorMode !== undefined) setIsEditorMode(editorMode);
      }

      // ── Active field → jump to matching stage ──────────────────────
      if (e.data?.type === 'activeField') {
        const { stateKey, isFocus, index } = e.data;
        const targetStage = FIELD_TO_STAGE[stateKey];

        // Jump on both field focus (click) AND step navigation
        if (targetStage) {
          setStage(targetStage);
          setActiveStateKey(stateKey);
          
          if (index !== undefined) {
            setActiveIndex(index);
          }
          if (isFocus) {
            setFocusSignal(prev => prev + 1);
          }
        }
      }

      // ── Mute toggle ────────────────────────────────────────────────
      if (e.data?.type === 'toggleMute') {
        if (audioRef.current) {
          audioRef.current.muted = e.data.isMuted;
          if (e.data.isMuted) {
            audioRef.current.pause();
          } else {
            audioRef.current.play().catch(err => console.log(err));
          }
        }
      }
    };

    window.addEventListener('message', handleMessage);

    // Notify editor that template is ready
    window.parent.postMessage({ type: 'TEMPLATE_MOUNTED' }, '*');

    return () => window.removeEventListener('message', handleMessage);
  }, []);

  const handleStart = () => {
    if (audioRef.current) {
      audioRef.current.volume = 0.5;
      audioRef.current.play().catch(e => console.log("Audio autoplay prevented", e));
    }
    setStage('greeting');
  };

  const themeClass = `theme-${selectedFontSet.replace('set', '') === '1' ? 'classic' : selectedFontSet.replace('set', '') === '2' ? 'modern' : selectedFontSet.replace('set', '') === '3' ? 'whimsical' : 'royal'}`;

  return (
    <div className={`min-h-screen w-screen relative overflow-hidden ${themeClass}`}>
      <Background />

      <div className="relative z-10 h-full w-full">
        <AnimatePresence mode="wait">
          {stage === 'loader'   && <Loader key="loader" onComplete={handleStart} />}
          {stage === 'greeting' && <Greeting key="greeting" isEditorMode={isEditorMode} onNext={() => setStage('gallery')} />}
          {stage === 'gallery'  && <PhotosLetter key="gallery" images={images} activeIndex={activeIndex} focusSignal={focusSignal} activeStateKey={activeStateKey} isEditorMode={isEditorMode} onNext={() => setStage('letter')} />}
          {stage === 'letter'   && <Letter key="letter" header={letterHeader} body={letterBody} activeStateKey={activeStateKey} isEditorMode={isEditorMode} onNext={() => setStage('buildup')} />}
          {stage === 'buildup'  && <Question key="buildup" isEditorMode={isEditorMode} onNext={() => setStage('final')} />}
          {stage === 'final'    && <Final key="final" locationName={locationName} activeStateKey={activeStateKey} isEditorMode={isEditorMode} />}
        </AnimatePresence>
      </div>
    </div>
  );
}

export default App;
