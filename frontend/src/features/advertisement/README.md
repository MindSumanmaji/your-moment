# 🌟 Moment Crafter Modular Ads & Promo Package 🌟

This folder is **100% self-contained, portable, and plug-and-play**. You can copy-paste this `adds/` folder into any React project and integrate the premium cinematic animations and the interactive branding overlay instantly.

---

## 🚀 Quick Integration (In 3 Easy Steps)

### Step 1: Copy the Folder
Copy this entire `adds/` folder and paste it inside the **`src/`** directory of your new project:
```
src/
└── adds/
    ├── Add.jsx
    ├── PromoOverlay.jsx
    ├── addConfig.js
    ├── README.md
    └── [image & gif assets...]
```

### Step 2: Install Framer Motion
This package uses `framer-motion` for ultra-premium 60FPS animations. Install it in your new project's terminal:
```bash
npm install framer-motion
```

### Step 3: Mount the Components
Open your main application file (usually `src/App.jsx` or `src/App.js`), import the components, and mount them.

Here is a complete, copy-pasteable example of how to implement it:

```jsx
import React, { useState } from 'react';
import Add from './adds/Add';
import PromoOverlay from './adds/PromoOverlay';

function App() {
  // 🌟 State to toggle the branding promo overlay
  const [showPromo, setShowPromo] = useState(false);

  return (
    <div style={{ position: 'relative', width: '100vw', height: '100vh', overflow: 'hidden' }}>
      
      {/* ── 1. YOUR ORIGINAL TEMPLATE CONTENT GOES HERE ── */}
      <div className="template-content">
        <h1>Happy New Year!</h1>
        {/* ... rest of your template code ... */}
      </div>

      {/* ── 2. MODULAR AD TIMELINE (PANDAS & LOGO) ── */}
      <Add onLogoClick={() => setShowPromo(true)} />
      
      {/* ── 3. PREMIUM PROMO OVERLAY SCREEN ── */}
      {showPromo && <PromoOverlay />}
      
    </div>
  );
}

export default App;
```

---

## 🎨 Customizing Spacings, Timing & Sizes

### How to change positions and scale?
* **Desktop & Laptop viewports:** To customize where the pandas slide out or sit, look inside `src/adds/Add.jsx` at the custom hooks and dynamic styles `leftStyle`, `topStyle`, and `rightContainerStyle`. They are marked with helpful `🎯` tags!
* **Mobile & Tablet viewports:** The layout adapts dynamically using a viewport listener inside `Add.jsx` to categorize the screen width into `mobile`, `tablet`, or `desktop`. You can change offsets easily by editing the responsive properties inside `Add.jsx` and `PromoOverlay.jsx`.

---

Developed with ❤️ by **Moment Crafter Team**. 
Ready to bundle, forward, and deploy!
