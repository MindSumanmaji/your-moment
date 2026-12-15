import React, { useState, useCallback, useRef, useEffect, useMemo } from 'react';
import { CONFIG } from './config';
import S1_Hook     from './scenes/S1_Hook';
import S2_Quiz     from './scenes/S2_Quiz';
import S4_Timeline from './scenes/S4_Timeline';
import S5_Spin     from './scenes/S5_Spin';
import S7_Peak     from './scenes/S7_Peak';
import S8_Letter   from './scenes/S8_Letter';
import S9_End      from './scenes/S9_End';
import './index.css';

const SCENES = [
  S1_Hook,
  S2_Quiz,
  S4_Timeline,
  S5_Spin,
  S7_Peak,
  S8_Letter,
  S9_End,
];

const fontSets = {
  set1: {
    serif: "'Cormorant Garamond', serif",
    script: "'Dancing Script', cursive",
    ui: "'Outfit', sans-serif"
  },
  set2: {
    serif: "'Playfair Display', serif",
    script: "'Great Vibes', cursive",
    ui: "'Montserrat', sans-serif"
  },
  set3: {
    serif: "'EB Garamond', serif",
    script: "'Alex Brush', cursive",
    ui: "'Poppins', sans-serif"
  },
  set4: {
    serif: "'Libre Baskerville', serif",
    script: "'Petit Formal Script', cursive",
    ui: "'Open Sans', sans-serif"
  }
};

// =========================================================================
// PATCH EXPLANATION (For Antigravity / Developer):
// 1. Cleaned up `getInitialScene` switch cases to strictly use the camelCase keys 
//    (`finalLetter`, `anniversaryDate`) instead of both camelCase and snake_case versions.
// 2. These exact keys must match the ones defined in the `templates.js` schema so that when the 
//    user focuses on the letter or date inputs, the iframe navigates directly to the proper scene.
// =========================================================================
const getInitialScene = () => {
  const hash = window.location.hash.replace('#', '');
  switch (hash) {
    case 'timelineImages':
    case 'memDates':
    case 'memHeadlines':
    case 'memSubtexts':
    case 'memBottomTexts':
    case 'anniversary_memory_timeline':
      return 2;
    case 'finalLetter':
      return 5;
    case 'anniversaryDate':
    case 'moments':
      return 6;
    default:
      return 0;
  }
};

export default function App() {
  const [current, setCurrent]         = useState(getInitialScene);
  const [flashing, setFlashing]       = useState(false);
  const [selectedFontSet, setSelectedFontSet] = useState('set1');
  const [activeSubIndex, setActiveSubIndex]   = useState(0);
  const [activeStateKey, setActiveStateKey]   = useState('');
  // Track if running inside the editor iframe — set to true when editor sends first postMessage
  const [isEditorMode, setIsEditorMode] = useState(false);

  const [partnerName, setPartnerName] = useState(CONFIG.partnerName);
  const [anniversaryDate, setAnniversaryDate] = useState(CONFIG.anniversaryDate);
  const [moments, setMoments] = useState(CONFIG.moments);
  const [timelineImages, setTimelineImages] = useState(() => CONFIG.memories.map(m => m.imagePath));
  const [timelineImagesStyles, setTimelineImagesStyles] = useState(() => Array(3).fill(null));
  const [memDates, setMemDates] = useState(() => CONFIG.memories.map(m => m.date));
  const [memHeadlines, setMemHeadlines] = useState(() => CONFIG.memories.map(m => m.headline));
  const [memSubtexts, setMemSubtexts] = useState(() => CONFIG.memories.map(m => m.subtext));
  const [memBottomTexts, setMemBottomTexts] = useState(() => CONFIG.memories.map(m => m.bottomText));
  const [finalLetterInput, setFinalLetterInput] = useState(() => CONFIG.finalLetter.filter(line => line !== ''));

  const finalLetter = useMemo(() => {
    const lines = [...finalLetterInput];
    lines.splice(3, 0, ''); // Pause after 3rd line
    lines.splice(6, 0, ''); // Pause after 5th line (which is now index 6)
    return lines;
  }, [finalLetterInput]);

  const memories = useMemo(() => {
    return [0, 1, 2].map(i => {
      const styleObj = timelineImagesStyles[i] || null;
      const imageStyle = styleObj ? {
        transform: `scale(${styleObj.scale ?? 1})`,
        objectPosition: `${styleObj.x ?? 50}% ${styleObj.y ?? 30}%`
      } : {};
      return {
        date: memDates[i] || '',
        headline: memHeadlines[i] || '',
        subtext: memSubtexts[i] || '',
        bottomText: memBottomTexts[i] || '',
        hasImage: isEditorMode ? true : !!timelineImages[i],
        imagePath: timelineImages[i] || '',
        imageStyle: imageStyle
      };
    });
  }, [memDates, memHeadlines, memSubtexts, memBottomTexts, timelineImages, timelineImagesStyles, isEditorMode]);
  const audioRef = useRef(null);
  const fadeInterval = useRef(null);

  const fadeAudioIn = () => {
    if (!audioRef.current) return;
    clearInterval(fadeInterval.current);
    const audio = audioRef.current;
    audio.volume = 0;
    audio.play().catch(e => console.log('Autoplay prevented:', e));
    
    let vol = 0;
    fadeInterval.current = setInterval(() => {
      if (vol < 0.6) {
        vol = Math.min(vol + 0.05, 0.6);
        audio.volume = vol;
      } else {
        clearInterval(fadeInterval.current);
      }
    }, 400);
  };

  const fadeAudioDown = () => {
    if (!audioRef.current) return;
    clearInterval(fadeInterval.current);
    const audio = audioRef.current;
    let vol = audio.volume;
    fadeInterval.current = setInterval(() => {
      if (vol > 0.15) {
        vol = Math.max(vol - 0.05, 0.15);
        audio.volume = vol;
      } else {
        clearInterval(fadeInterval.current);
      }
    }, 400);
  };

  useEffect(() => {
    const handleMessage = (e) => {
      if (e.data?.type === 'customize') {
        // Mark as editor mode on first customize message
        if (e.data.isEditorMode) setIsEditorMode(true);
        const {
          selectedFontSet,
          partnerName,
          anniversaryDate,
          moments,
          timelineImages,
          timelineImagesStyles,
          memDates,
          memHeadlines,
          memSubtexts,
          memBottomTexts,
          finalLetter
        } = e.data;

        if (selectedFontSet !== undefined) setSelectedFontSet(selectedFontSet);
        if (partnerName !== undefined) setPartnerName(partnerName);
        if (anniversaryDate !== undefined) setAnniversaryDate(anniversaryDate);
        if (moments !== undefined) setMoments(moments);
        if (timelineImages !== undefined) setTimelineImages(timelineImages);
        if (timelineImagesStyles !== undefined) setTimelineImagesStyles(timelineImagesStyles);
        if (memDates !== undefined) setMemDates(memDates);
        if (memHeadlines !== undefined) setMemHeadlines(memHeadlines);
        if (memSubtexts !== undefined) setMemSubtexts(memSubtexts);
        if (memBottomTexts !== undefined) setMemBottomTexts(memBottomTexts);
        if (finalLetter !== undefined) setFinalLetterInput(finalLetter);
      } else if (e.data?.type === 'activeField') {
        const { stateKey, index, isFocus } = e.data;
        if (isFocus === false) {
          setActiveStateKey(null);
        } else if (stateKey) {
          setActiveStateKey(stateKey);
        }
        let targetSceneIndex = -1;
        switch (stateKey) {
          case 'general':
          case 'selectedFontSet':
            targetSceneIndex = 0; // S1_Hook
            break;
          case 'timelineImages':
          case 'memDates':
          case 'memHeadlines':
          case 'memSubtexts':
          case 'memBottomTexts':
          case 'anniversary_memory_timeline':
            targetSceneIndex = 2; // S4_Timeline
            break;
          case 'finalLetter':
            targetSceneIndex = 5; // S8_Letter
            break;
          case 'anniversaryDate':
          case 'moments':
            targetSceneIndex = 6; // S9_End
            break;
          default:
            break;
        }

        if (targetSceneIndex !== -1) {
          setCurrent(targetSceneIndex);
          if (index !== undefined) {
            setActiveSubIndex(index);
          }
        }
      } else if (e.data?.type === 'toggleMute') {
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
    return () => window.removeEventListener('message', handleMessage);
  }, []);

  useEffect(() => {
    const fonts = fontSets[selectedFontSet] || fontSets.set1;
    document.documentElement.style.setProperty('--font-serif', fonts.serif);
    document.documentElement.style.setProperty('--font-script', fonts.script);
    document.documentElement.style.setProperty('--font-ui', fonts.ui);
  }, [selectedFontSet]);

  useEffect(() => {
    // Listen for hash changes from the parent editor
    const handleHashChange = () => {
      const scene = getInitialScene();
      if (scene !== -1) {
        setCurrent(scene);
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    // Attempt to play music immediately when page loads
    fadeAudioIn();
    
    // Fallback: If browser blocks autoplay, start music on first click anywhere on the page
    const handleFirstClick = () => {
      if (audioRef.current && audioRef.current.paused) {
        fadeAudioIn();
      }
      document.removeEventListener('click', handleFirstClick);
    };
    document.addEventListener('click', handleFirstClick);
    
    return () => document.removeEventListener('click', handleFirstClick);
  }, []);

  const goNext = useCallback(() => {
    if (flashing) return;

    setFlashing(true);
    
    // Change scene at the mid-point of the fade (700ms)
    setTimeout(() => {
      const nextScene = Math.min(current + 1, SCENES.length - 1);
      setCurrent(nextScene);
      
      // Fade down music on the last scene
      if (nextScene === SCENES.length - 1) {
        fadeAudioDown();
      }
    }, 700);

    // Remove the transition overlay after it fully finishes (1400ms)
    setTimeout(() => {
      setFlashing(false);
    }, 1400);
  }, [current, flashing]);

  const restart = useCallback(() => {
    setFlashing(true);
    
    setTimeout(() => {
      setCurrent(0);
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
      }
    }, 700);

    setTimeout(() => {
      setFlashing(false);
    }, 1400);
  }, []);

  const CurrentScene = SCENES[current];

  return (
    <div className="anniversary-app">
      <audio ref={audioRef} src="/templates/anniversary/heartfelt-remembrance/bg-music.mp3" loop />
      <CurrentScene
        onNext={goNext}
        onRestart={restart}
        sceneIndex={current}
        total={SCENES.length}
        partnerName={partnerName}
        anniversaryDate={anniversaryDate}
        moments={moments}
        memories={memories}
        finalLetter={finalLetter}
        activeSubIndex={activeSubIndex}
        activeStateKey={activeStateKey}
      />
      {flashing && <div className="warp-flash" />}
    </div>
  );
}
