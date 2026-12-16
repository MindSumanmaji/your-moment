export const getFontThemeVariables = (templateId, fontSetId) => {
    const mappings = {
        'birthday-mosaic': {
            set1: { heading: "'Pacifico', cursive", body: "'Archivo', sans-serif" },
            set2: { heading: "'Outfit', sans-serif", body: "'Inter', sans-serif" },
            set3: { heading: "'Shantell Sans', sans-serif", body: "'Comfortaa', sans-serif" },
            set4: { heading: "'Playfair Display', serif", body: "'Lora', serif" }
        },
        'chic-compliment': {
            set1: { heading: "'Dancing Script', cursive", body: "'Inter', sans-serif" },
            set2: { heading: "'Satisfy', cursive", body: "'Quicksand', sans-serif" },
            set3: { heading: "'Pinyon Script', cursive", body: "'Montserrat', sans-serif" }
        },
        'pearl-glow-birthday': {
            set1: { heading: "'Shantell Sans', sans-serif", body: "'Comfortaa', sans-serif" },
            set2: { heading: "'Outfit', sans-serif", body: "'Inter', sans-serif" },
            set3: { heading: "'Playfair Display', serif", body: "'Lora', serif" },
            set4: { heading: "'Quicksand', sans-serif", body: "'Patrick Hand', cursive" }
        },
        'charming-proposal': {
            set1: { heading: "'Georgia', 'Times New Roman', serif", body: "'Georgia', 'Times New Roman', serif" },
            set2: { heading: "'Playfair Display', serif", body: "'Montserrat', sans-serif" },
            set3: { heading: "'Dancing Script', cursive", body: "'Quicksand', sans-serif" },
            set4: { heading: "'Cinzel Decorative', serif", body: "'Cormorant Garamond', serif" }
        },
        'cherry-blossom-proposal': {
            set1: { heading: "'Cormorant Garamond', serif", body: "'Poppins', sans-serif" },
            set2: { heading: "'Playfair Display', serif", body: "'Inter', sans-serif" },
            set3: { heading: "'DM Serif Display', serif", body: "'Nunito', sans-serif" }
        },
        'imperial-friendship': {
            set1: { heading: "'Outfit', sans-serif", body: "'Outfit', sans-serif" },
            set2: { heading: "'Playfair Display', serif", body: "'Playfair Display', serif" },
            set3: { heading: "'Caveat', cursive", body: "'Caveat', cursive" },
            set4: { heading: "'Space Mono', monospace", body: "'Space Mono', monospace" }
        },
        'heartfelt-remembrance': {
            set1: { heading: "'Cormorant Garamond', serif", body: "'Outfit', sans-serif" },
            set2: { heading: "'Playfair Display', serif", body: "'Montserrat', sans-serif" },
            set3: { heading: "'EB Garamond', serif", body: "'Poppins', sans-serif" },
            set4: { heading: "'Libre Baskerville', serif", body: "'Open Sans', sans-serif" }
        },
        'happy-new-year': {
            set1: { heading: "'Cormorant Garamond', serif", body: "'Plus Jakarta Sans', sans-serif" },
            set2: { heading: "'Playfair Display', serif", body: "'Inter', sans-serif" },
            set3: { heading: "'Lora', serif", body: "'Montserrat', sans-serif" }
        },
        'missing-motif': {
            set1: { heading: "'Cormorant Garamond', serif", body: "'Outfit', sans-serif" },
            set2: { heading: "'Playfair Display', serif", body: "'Inter', sans-serif" },
            set3: { heading: "'Shantell Sans', sans-serif", body: "'Comfortaa', sans-serif" }
        },
        'royal-wedding-invite': {
            set1: { heading: "'Cormorant Garamond', serif", body: "'Plus Jakarta Sans', sans-serif" },
            set2: { heading: "'Playfair Display', serif", body: "'Montserrat', sans-serif" },
            set3: { heading: "'Cinzel Decorative', serif", body: "'Poppins', sans-serif" },
            set4: { heading: "'Lora', serif", body: "'Inter', sans-serif" }
        }
    };

    const templateFonts = mappings[templateId];
    if (templateFonts) {
        const fontSet = templateFonts[fontSetId] || templateFonts['set1'];
        if (fontSet) {
            return {
                '--intro-font-heading': fontSet.heading,
                '--intro-font-body': fontSet.body
            };
        }
    }
    
    // Default fallback
    return {
        '--intro-font-heading': "'Playfair Display', serif",
        '--intro-font-body': "'Inter', sans-serif"
    };
};
