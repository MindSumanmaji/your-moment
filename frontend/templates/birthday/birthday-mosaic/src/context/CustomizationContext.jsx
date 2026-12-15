/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState, useEffect } from 'react';

const CustomizationContext = createContext(null);

const DEFAULT_CUSTOMIZATION = {
  recipientName: 'Rashmii',
  personalMessage: 'Remember, you deserve every happiness in the world. Celebrate big and enjoy every moment!',
  selectedFontSet: 'set1',
  images: [
    './images/r1.png', 
    './images/r2.png', 
    './images/r3.png', 
    './images/r4.png', 
    './images/r5.jpg'
  ],
  imagesStyles: Array(5).fill(null)
};

export function CustomizationProvider({ children }) {
  const [customization, setCustomization] = useState(DEFAULT_CUSTOMIZATION);
  const [activeStateKey, setActiveStateKey] = useState(null);
  const [activeSubIndex, setActiveSubIndex] = useState(null);
  const [isFocused, setIsFocused] = useState(false);

  useEffect(() => {
    // =========================================================================
    // PATCH EXPLANATION (For Antigravity / Developer):
    // Listens for `activeField` events from the editor (via postMessage) to set 
    // `activeStateKey`, `activeSubIndex`, and `isFocused` for highlighting without reloading the iframe.
    // =========================================================================
    const handleMessage = (e) => {
      if (e.data?.type === 'customize') {
        setCustomization(prev => ({
          ...prev,
          ...(e.data.recipientName !== undefined && { recipientName: e.data.recipientName }),
          ...(e.data.personalMessage !== undefined && { personalMessage: e.data.personalMessage }),
          ...(e.data.selectedFontSet !== undefined && { selectedFontSet: e.data.selectedFontSet }),
          ...(e.data.images !== undefined && { images: e.data.images }),
          ...(e.data.imagesStyles !== undefined && { imagesStyles: e.data.imagesStyles }),
        }));
      } else if (e.data?.type === 'activeField') {
        let { stateKey, index, isFocus } = e.data;
        if (stateKey === 'recipient_name') stateKey = 'recipientName';
        if (stateKey === 'birthday_message') stateKey = 'personalMessage';
        if (stateKey === 'mosaic_photos') stateKey = 'images';
        if (stateKey === 'font_set') stateKey = 'selectedFontSet';

        setActiveStateKey(stateKey || null);
        setActiveSubIndex(index !== undefined ? index : null);
        setIsFocused(isFocus === true);
      }
    };

    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, []);

  return (
    <CustomizationContext.Provider value={{ ...customization, activeStateKey, activeSubIndex, isFocused }}>
      {children}
    </CustomizationContext.Provider>
  );
}

export function useCustomization() {
  return useContext(CustomizationContext);
}
