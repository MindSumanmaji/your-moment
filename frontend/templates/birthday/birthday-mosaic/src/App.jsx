/* eslint-disable react-hooks/set-state-in-effect */
import { useState, useEffect } from 'react';
import BirthdayLanding from './components/BirthdayLanding.jsx';
import CarouselStage from './components/CarouselStage.jsx';
import { CustomizationProvider, useCustomization } from './context/CustomizationContext.jsx';

const fontSets = {
  set1: {
    main: "'Archivo', sans-serif",
    display: "'Pacifico', cursive"
  },
  set2: {
    main: "'Inter', sans-serif",
    display: "'Outfit', sans-serif"
  },
  set3: {
    main: "'Comfortaa', sans-serif",
    display: "'Shantell Sans', sans-serif"
  },
  set4: {
    main: "'Lora', serif",
    display: "'Playfair Display', serif"
  }
};

function MainApp() {
  const { activeStateKey, recipientName, selectedFontSet } = useCustomization();
  const [stage, setStage] = useState('landing');
  const [name, setName]   = useState(recipientName || '');

  useEffect(() => {
    const fonts = fontSets[selectedFontSet] || fontSets.set1;
    document.documentElement.style.setProperty('--font-main', fonts.main);
    document.documentElement.style.setProperty('--font-display', fonts.display);
  }, [selectedFontSet]);

  // Automatically sync stage based on activeStateKey focused in the editor
  useEffect(() => {
    if (activeStateKey === 'images') {
      setStage('carousel');
    } else {
      setStage('landing');
    }
  }, [activeStateKey]);

  const handleComplete = (enteredName) => {
    setName(enteredName);
    setStage('carousel');
  };

  return (
    <>
      {stage === 'landing' && (
        <BirthdayLanding onComplete={handleComplete} />
      )}
      {stage === 'carousel' && <CarouselStage name={name} />}
    </>
  );
}

export default function App() {
  return (
    <CustomizationProvider>
      <MainApp />
    </CustomizationProvider>
  );
}
