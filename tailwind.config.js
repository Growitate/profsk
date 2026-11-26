/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        // Deep Navy & White Palette with Charcoal text and Muted Bronze/Gold accents
        "background": "#FFFFFF",               // Crisp White primary reading background
        "surface": "#F5F7FA",                  // Clean light slate/navy neutral
        "surface-container-lowest": "#FFFFFF", // Crisp elevated white for cards/panels
        "surface-container-low": "#F8FAFC",    // Very light subtle container
        "surface-container": "#F0F4F8",        // Balanced light slate container
        "surface-container-high": "#E4E7EB",   // Defined light stone/slate
        "surface-container-highest": "#D9E2EC",// Clean light border tone
        "surface-dim": "#E4E7EB",
        "surface-bright": "#FFFFFF",
        "surface-variant": "#F0F4F8",
        "surface-tint": "#102A43",
        
        // Charcoal & Deep Navy Contrast Text
        "on-background": "#1F2933",            // Charcoal - primary body text
        "on-surface": "#102A43",               // Deep Navy - headings & titles
        "on-surface-variant": "#486581",       // Refined Slate/Charcoal for body paragraphs & subtitles
        "text-charcoal": "#1F2933",            // Explicit Charcoal body text
        
        // Primary - Deep Navy (#102A43)
        "primary": "#102A43",                  // Deep Navy brand color
        "primary-container": "#102A43",        // Deep Navy for primary buttons & dark accents
        "primary-hover": "#0A1C2E",            // Darker navy for button hover
        "on-primary": "#FFFFFF",               // White text on Deep Navy
        "on-primary-container": "#FFFFFF",     // White text on Deep Navy buttons
        "primary-fixed": "#D9E2EC",
        "primary-fixed-dim": "#BCCCDC",
        "on-primary-fixed": "#102A43",
        "on-primary-fixed-variant": "#243B53",
        
        // Accent - Muted Bronze / Gold (#B28A4A)
        "accent": "#B28A4A",                   // Muted Bronze/Gold accent
        "accent-gold": "#B28A4A",              // Explicit Bronze/Gold token
        "accent-container": "#FBF7F0",         // Very soft gold wash for subtle badge backgrounds
        "on-accent": "#FFFFFF",
        "on-accent-container": "#7D5A1E",
        
        // Secondary - Refined Slate / Charcoal Tint
        "secondary": "#627D98",                // Slate for metadata / secondary labels
        "secondary-container": "#F0F4F8",
        "on-secondary": "#FFFFFF",
        "on-secondary-container": "#102A43",
        
        // Outlines & Borders
        "outline": "#D9E2EC",                  // Definitive light crisp border
        "outline-variant": "#E4E7EB",          // Subtle light divider
        "outline-accent": "rgba(178, 138, 74, 0.35)", // Subtle bronze accent outline
        
        // Inverses (for dark navy sections)
        "inverse-surface": "#102A43",
        "inverse-on-surface": "#FFFFFF",
        "inverse-primary": "#B28A4A",
        
        // Alerts
        "error": "#BA2525",
        "error-container": "#FFE3E3",
        "on-error": "#FFFFFF",
        "on-error-container": "#610404",
      },
      borderRadius: {
        "DEFAULT": "0.25rem",
        "lg": "0.5rem",
        "xl": "0.75rem",
        "2xl": "1rem",
        "full": "9999px"
      },
      spacing: {
        "margin-mobile": "20px",
        "section-gap": "96px",
        "stack-lg": "32px",
        "stack-sm": "8px",
        "gutter": "24px",
        "stack-md": "16px",
        "container-max": "1280px",
        "margin-desktop": "64px"
      },
      fontFamily: {
        "body-lg": ["Inter", "sans-serif"],
        "label-sm": ["JetBrains Mono", "monospace"],
        "headline-lg-mobile": ["Playfair Display", "serif"],
        "headline-lg": ["Playfair Display", "serif"],
        "headline-md": ["Playfair Display", "serif"],
        "display-lg": ["Playfair Display", "serif"],
        "body-md": ["Inter", "sans-serif"]
      },
      fontSize: {
        "body-lg": ["18px", { "lineHeight": "28px", "fontWeight": "400" }],
        "label-sm": ["12px", { "lineHeight": "16px", "letterSpacing": "0.1em", "fontWeight": "500" }],
        "headline-lg-mobile": ["32px", { "lineHeight": "40px", "fontWeight": "600" }],
        "headline-lg": ["46px", { "lineHeight": "54px", "fontWeight": "600" }],
        "headline-md": ["30px", { "lineHeight": "38px", "fontWeight": "600" }],
        "display-lg": ["60px", { "lineHeight": "68px", "letterSpacing": "-0.02em", "fontWeight": "700" }],
        "body-md": ["16px", { "lineHeight": "24px", "fontWeight": "400" }]
      },
      boxShadow: {
        "warm-xs": "0 1px 2px rgba(16, 42, 67, 0.04)",
        "warm-sm": "0 2px 6px rgba(16, 42, 67, 0.06)",
        "warm-md": "0 6px 16px -2px rgba(16, 42, 67, 0.08)",
        "warm-lg": "0 12px 28px -4px rgba(16, 42, 67, 0.10)",
        "warm-xl": "0 20px 36px -6px rgba(16, 42, 67, 0.12)",
      }
    },
  },
  plugins: [],
}
