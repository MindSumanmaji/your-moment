import React, { useState, useEffect, useMemo } from 'react';
import { AnimatePresence } from 'framer-motion';
import FloatingBell from './components/FloatingBell';
import S1_EntryCover from './components/S1_EntryCover';
import S2_HeroMandapam from './components/S2_HeroMandapam';
import S3_CouplePeacock from './components/S3_CouplePeacock';
import S4_EventsMandapam from './components/S4_EventsMandapam';
import S5_GalleryDeck from './components/S5_GalleryDeck';
import S6_GrandFinale from './components/S6_GrandFinale';
import { weddingAudio } from './utils/weddingAudio';

const FONT_THEMES = {
  set1: {
    heading: "'Marcellus', serif",
    script: "'Great Vibes', cursive",
    serif: "'Cormorant Garamond', Georgia, serif",
  },
  set2: {
    heading: "'Playfair Display', Georgia, serif",
    script: "'Alex Brush', cursive",
    serif: "'Montserrat', sans-serif",
  },
  set3: {
    heading: "'Cinzel', Georgia, serif",
    script: "'Dancing Script', cursive",
    serif: "'Lora', Georgia, serif",
  },
  set4: {
    heading: "'Lora', Georgia, serif",
    script: "'Pinyon Script', cursive",
    serif: "'Poppins', sans-serif",
  },
};

const FIELD_TO_STAGE = {
  groomName: 0,
  brideName: 0,
  weddingDateLabel: 0,
  venueCity: 1,
  couplePhotos: 2,
  groomParents: 2,
  brideParents: 2,
  ceremonyNames: 3,
  ceremonyTimes: 3,
  ceremonyVenues: 3,
  letterHeader: 3,
  letterBody: 3,
  storyImages: 4,
  storyTitles: 4,
  storyCaptions: 4,
  weddingCountdown: 5,
  mainVenue: 5,
  mapUrl: 5,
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
  const [activeStateKey, setActiveStateKey] = useState(null);
  const [activeSubIndex, setActiveSubIndex] = useState(null);
  const [isMuted, setIsMuted] = useState(false);

  useEffect(() => {
    const handleMessage = (e) => {
      if (e.data?.type === 'customize') {
        setConfig(e.data.data || e.data || {});
        if (e.data.isEditorMode !== undefined) {
          setIsEditorMode(Boolean(e.data.isEditorMode));
        }
      } else if (e.data?.type === 'activeField') {
        if (e.data.stateKey !== undefined) {
          setActiveStateKey(e.data.stateKey);
        }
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

  useEffect(() => {
    if (isEditorMode) {
      weddingAudio.stop();
    }
  }, [isEditorMode]);

  useEffect(() => {
    return () => weddingAudio.stop();
  }, []);

  const handleOpen = () => {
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
  const groomName = config.groomName || 'Aarav';
  const brideName = config.brideName || 'Ananya';
  const weddingDateLabel = config.weddingDateLabel || '20 December 2026';
  const venueCity = config.venueCity || 'Udaipur, Rajasthan';
  const weddingCountdown = config.weddingCountdown || '2026-12-20T19:00:00';
  const mainVenue = config.mainVenue || 'The Taj Lake Palace, Udaipur, Rajasthan';
  const mapUrl = config.mapUrl ?? 'https://maps.google.com/?q=Taj+Lake+Palace+Udaipur';

  const groomParents = config.groomParents || 'Sri Rajeshwar Sharma & Smt. Sunita Sharma';
  const brideParents = config.brideParents || 'Sri Devendra Verma & Smt. Meenakshi Verma';
  const groomPhoto = config.couplePhotos?.[0] || config.groomPhoto || '/templates/others/royal-wedding-invite/groom.jpg';
  const bridePhoto = config.couplePhotos?.[1] || config.bridePhoto || '/templates/others/royal-wedding-invite/bride.jpg';
  const groomStyle = config.couplePhotosStyles?.[0] || config.groomPhotoStyle;
  const brideStyle = config.couplePhotosStyles?.[1] || config.bridePhotoStyle;

  const makeCropStyle = (styleObj) =>
    styleObj
      ? {
          transform: `scale(${styleObj.scale ?? 1})`,
          objectPosition: `${styleObj.x ?? 50}% ${styleObj.y ?? 25}%`,
        }
      : undefined;

  const letterHeader = config.letterHeader || 'With the blessings of our families,';
  const letterBody =
    config.letterBody ||
    'Together with our parents, we joyfully invite you to grace our sacred wedding celebrations with your presence and blessings.\n\nYour warmth and wishes will make this auspicious union truly unforgettable.';

  const stories = useMemo(() => {
    const imgs = config.storyImages || DEFAULT_STORY_IMAGES;
    const styles = config.storyImagesStyles || [];
    const titles = config.storyTitles || ['First Glance', 'The Promise', 'Forever Begins'];
    const captions = config.storyCaptions || [
      'A quiet evening conversation that felt like we had known each other for lifetimes.',
      'Surrounded by warm lights and family smiles, we said yes to forever.',
      'Counting down the days until we walk around the sacred fire together.',
    ];
    return [0, 1, 2].map((i) => ({
      image: imgs[i] || DEFAULT_STORY_IMAGES[i],
      imageStyle: makeCropStyle(styles[i]),
      title: titles[i] || `Moment ${i + 1}`,
      caption: captions[i] || '',
    }));
  }, [config.storyImages, config.storyImagesStyles, config.storyTitles, config.storyCaptions]);

  const ceremonies = useMemo(() => {
    const names = config.ceremonyNames || ['Haldi & Mehendi', 'Sangeet Celebration', 'Shubh Muhurtham'];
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
      <FloatingBell
        currentStage={stage}
        totalStages={6}
        isMuted={isMuted}
        onToggleMute={handleToggleMute}
        showAudioToggle={stage >= 1 && !isEditorMode}
      />

      <AnimatePresence mode="wait">
        {stage === 0 && (
          <S1_EntryCover
            key="stage-0"
            groomName={groomName}
            brideName={brideName}
            weddingDateLabel={weddingDateLabel}
            venueCity={venueCity}
            onOpen={handleOpen}
            fontTheme={fontTheme}
          />
        )}
        {stage === 1 && (
          <S2_HeroMandapam
            key="stage-1"
            groomName={groomName}
            brideName={brideName}
            weddingDateLabel={weddingDateLabel}
            venueCity={venueCity}
            onNextStage={() => setStage(2)}
            fontTheme={fontTheme}
          />
        )}
        {stage === 2 && (
          <S3_CouplePeacock
            key="stage-2"
            groomName={groomName}
            brideName={brideName}
            groomParents={groomParents}
            brideParents={brideParents}
            groomPhoto={groomPhoto}
            bridePhoto={bridePhoto}
            groomPhotoStyle={makeCropStyle(groomStyle)}
            bridePhotoStyle={makeCropStyle(brideStyle)}
            activeStateKey={activeStateKey}
            activeSubIndex={activeSubIndex}
            onNextStage={() => setStage(3)}
            fontTheme={fontTheme}
          />
        )}
        {stage === 3 && (
          <S4_EventsMandapam
            key="stage-3"
            ceremonies={ceremonies}
            letterHeader={letterHeader}
            letterBody={letterBody}
            activeSubIndex={activeSubIndex}
            activeStateKey={activeStateKey}
            onNextStage={() => setStage(4)}
            fontTheme={fontTheme}
          />
        )}
        {stage === 4 && (
          <S5_GalleryDeck
            key="stage-4"
            stories={stories}
            activeSubIndex={activeSubIndex}
            onNextStage={() => setStage(5)}
            fontTheme={fontTheme}
          />
        )}
        {stage === 5 && (
          <S6_GrandFinale
            key="stage-5"
            groomName={groomName}
            brideName={brideName}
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
