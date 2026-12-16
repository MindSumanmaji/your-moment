import React, { useState, useEffect, useMemo } from 'react';
import { AnimatePresence } from 'framer-motion';
import RoyalBackdrop from './components/RoyalBackdrop';
import S1_WaxSeal from './components/S1_WaxSeal';
import S2_StoryDeck from './components/S2_StoryDeck';
import S3_Ceremonies from './components/S3_Ceremonies';
import S4_InvitationLetter from './components/S4_InvitationLetter';
import S5_GrandFinale from './components/S5_GrandFinale';
import { weddingAudio } from './utils/weddingAudio';

const FONT_THEMES = {
  set1: {
    serif: "'Cormorant Garamond', Georgia, serif",
    script: "'Great Vibes', cursive",
    ui: "'Plus Jakarta Sans', sans-serif",
  },
  set2: {
    serif: "'Playfair Display', Georgia, serif",
    script: "'Alex Brush', cursive",
    ui: "'Montserrat', sans-serif",
  },
  set3: {
    serif: "'Cinzel Decorative', Georgia, serif",
    script: "'Dancing Script', cursive",
    ui: "'Poppins', sans-serif",
  },
  set4: {
    serif: "'Lora', Georgia, serif",
    script: "'Pinyon Script', cursive",
    ui: "'Inter', sans-serif",
  },
};

const FIELD_TO_STAGE = {
  brideName: 0,
  groomName: 0,
  weddingDateLabel: 0,
  storyImages: 1,
  storyTitles: 1,
  storyCaptions: 1,
  ceremonyNames: 2,
  ceremonyTimes: 2,
  ceremonyVenues: 2,
  letterHeader: 3,
  letterBody: 3,
  weddingCountdown: 4,
  mainVenue: 4,
  mapUrl: 4,
};

const DEFAULT_STORY_IMAGES = [
  '/templates/others/royal-wedding-invite/story1.jpg',
  '/templates/others/royal-wedding-invite/story2.jpg',
  '/templates/others/royal-wedding-invite/story3.jpg',
];

export default function App() {
  const [stage, setStage] = useState(0);
  const [config, setConfig] = useState({});
  const [isEditorMode, setIsEditorMode] = useState(false);
  const [activeSubIndex, setActiveSubIndex] = useState(null);
  const [isMuted, setIsMuted] = useState(false);

  // Listen to Moment Crafter studio parent frame
  useEffect(() => {
    const handleMessage = (e) => {
      if (e.data?.type === 'customize') {
        setConfig(e.data.data || e.data || {});
        if (e.data.isEditorMode !== undefined) {
          setIsEditorMode(Boolean(e.data.isEditorMode));
        }
      } else if (e.data?.type === 'activeField') {
        if (e.data.index !== undefined) {
          setActiveSubIndex(e.data.index);
        }
        if (e.data.stateKey && FIELD_TO_STAGE[e.data.stateKey] !== undefined) {
          setStage(FIELD_TO_STAGE[e.data.stateKey]);
        }
      } else if (e.data?.type === 'toggleMute') {
        const nextMuted = Boolean(e.data.isMuted);
        setIsMuted(nextMuted);
        weddingAudio.setMuted(nextMuted);
      }
    };
    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, []);

  // Stop audio cleanly on unmount or when switching to editor mode
  useEffect(() => {
    if (isEditorMode) {
      weddingAudio.stop();
    }
  }, [isEditorMode]);

  useEffect(() => {
    return () => weddingAudio.stop();
  }, []);

  const handleUnseal = () => {
    if (!isEditorMode) {
      weddingAudio.setMuted(isMuted);
      weddingAudio.start();
    }
    setStage(1);
  };

  const handleToggleMute = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    weddingAudio.setMuted(nextMuted);
  };

  const fontTheme = FONT_THEMES[config.selectedFontSet] || FONT_THEMES.set1;
  const brideName = config.brideName || 'Ananya';
  const groomName = config.groomName || 'Aarav';
  const weddingDateLabel = config.weddingDateLabel || 'December 20, 2026';
  const weddingCountdown = config.weddingCountdown || '2026-12-20T19:00:00';
  const mainVenue = config.mainVenue || 'The Taj Lake Palace, Udaipur, Rajasthan';
  const mapUrl = config.mapUrl ?? 'https://maps.google.com/?q=Taj+Lake+Palace+Udaipur';
  const letterHeader = config.letterHeader || 'With the blessings of our families,';
  const letterBody =
    config.letterBody ||
    'Together with our parents, we joyfully invite you to celebrate the beginning of our forever.\n\nYour presence, laughter, and heartfelt blessings will make our wedding celebration truly unforgettable.';

  const stories = useMemo(() => {
    const imgs = config.storyImages || DEFAULT_STORY_IMAGES;
    const styles = config.storyImagesStyles || [];
    const titles = config.storyTitles || [
      'First Glance',
      'She Said Yes',
      'Forever Begins',
    ];
    const captions = config.storyCaptions || [
      'A chance coffee conversation that turned into endless late-night talks.',
      'Under a sky full of fairy lights, we promised a lifetime together.',
      'Now we cannot wait to celebrate our wedding day with you by our side.',
    ];

    return [0, 1, 2].map((i) => {
      const styleObj = styles[i];
      const imageStyle = styleObj
        ? {
            transform: `scale(${styleObj.scale ?? 1})`,
            objectPosition: `${styleObj.x ?? 50}% ${styleObj.y ?? 30}%`,
          }
        : undefined;
      return {
        image: imgs[i] || DEFAULT_STORY_IMAGES[i],
        imageStyle,
        title: titles[i] || `Chapter ${i + 1}`,
        caption: captions[i] || '',
      };
    });
  }, [config.storyImages, config.storyImagesStyles, config.storyTitles, config.storyCaptions]);

  const ceremonies = useMemo(() => {
    const names = config.ceremonyNames || [
      'Haldi & Mehendi',
      'Sangeet Celebration',
      'The Royal Wedding',
    ];
    const times = config.ceremonyTimes || [
      'Dec 19, 2026 • 11:00 AM',
      'Dec 19, 2026 • 7:30 PM',
      'Dec 20, 2026 • 7:00 PM',
    ];
    const venues = config.ceremonyVenues || [
      'Courtyard Lawn, Udaipur',
      'Crystal Ballroom, Udaipur',
      'Grand Mandap, Lake Palace',
    ];
    return [0, 1, 2].map((i) => ({
      name: names[i] || `Ceremony ${i + 1}`,
      time: times[i] || '',
      venue: venues[i] || '',
    }));
  }, [config.ceremonyNames, config.ceremonyTimes, config.ceremonyVenues]);

  return (
    <div style={{ position: 'relative', width: '100vw', height: '100vh', overflow: 'hidden' }}>
      <RoyalBackdrop
        currentStage={stage}
        totalStages={5}
        isMuted={isMuted}
        onToggleMute={handleToggleMute}
        showAudioToggle={stage >= 1 && !isEditorMode}
      />

      <AnimatePresence mode="wait">
        {stage === 0 && (
          <S1_WaxSeal
            key="stage-0"
            brideName={brideName}
            groomName={groomName}
            weddingDateLabel={weddingDateLabel}
            onUnseal={handleUnseal}
            fontTheme={fontTheme}
          />
        )}
        {stage === 1 && (
          <S2_StoryDeck
            key="stage-1"
            stories={stories}
            activeSubIndex={activeSubIndex}
            isEditorMode={isEditorMode}
            onNextStage={() => setStage(2)}
            fontTheme={fontTheme}
          />
        )}
        {stage === 2 && (
          <S3_Ceremonies
            key="stage-2"
            ceremonies={ceremonies}
            activeSubIndex={activeSubIndex}
            isEditorMode={isEditorMode}
            onNextStage={() => setStage(3)}
            fontTheme={fontTheme}
          />
        )}
        {stage === 3 && (
          <S4_InvitationLetter
            key="stage-3"
            letterHeader={letterHeader}
            letterBody={letterBody}
            brideName={brideName}
            groomName={groomName}
            onNextStage={() => setStage(4)}
            fontTheme={fontTheme}
          />
        )}
        {stage === 4 && (
          <S5_GrandFinale
            key="stage-4"
            brideName={brideName}
            groomName={groomName}
            weddingDateLabel={weddingDateLabel}
            weddingCountdown={weddingCountdown}
            mainVenue={mainVenue}
            mapUrl={mapUrl}
            onReplay={() => setStage(0)}
            fontTheme={fontTheme}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
