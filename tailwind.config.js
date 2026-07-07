const { colors } = require("./src/config/colors");

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      // Brand palette lives in src/config/colors.js (shared with React Native JS)
      colors,
      fontFamily: {
        // Display font - Elegant serif for headlines
        display: ["Fraunces", "Georgia", "serif"],
        // Body font - Modern geometric sans
        sans: ["PlusJakartaSans", "System", "sans-serif"],
        // Mono for numbers
        mono: ["JetBrains Mono", "monospace"],
      },
      fontSize: {
        'display': ['36px', { lineHeight: '44px', fontWeight: '600', letterSpacing: '-0.02em' }],
        'headline': ['28px', { lineHeight: '36px', fontWeight: '600', letterSpacing: '-0.01em' }],
        'title': ['22px', { lineHeight: '30px', fontWeight: '600' }],
        'body-lg': ['17px', { lineHeight: '26px', fontWeight: '400' }],
        'body': ['15px', { lineHeight: '24px', fontWeight: '400' }],
        'caption': ['13px', { lineHeight: '20px', fontWeight: '500' }],
        'micro': ['11px', { lineHeight: '16px', fontWeight: '600', letterSpacing: '0.05em' }],
        // Additional sizes for variety
        'overline': ['10px', { lineHeight: '14px', fontWeight: '700', letterSpacing: '0.1em' }],
      },
      boxShadow: {
        'card': '0 1px 3px rgba(28,25,23,0.06), 0 1px 2px rgba(28,25,23,0.04)',
        'card-hover': '0 4px 12px rgba(28,25,23,0.08), 0 2px 4px rgba(28,25,23,0.04)',
        'elevated': '0 12px 24px rgba(28,25,23,0.1), 0 4px 8px rgba(28,25,23,0.04)',
        'floating': '0 24px 48px rgba(28,25,23,0.12), 0 12px 16px rgba(28,25,23,0.06)',
        // Colored shadows for premium depth
        'primary': '0 8px 24px rgba(45,90,74,0.25)',
        'warm': '0 8px 24px rgba(212,165,116,0.25)',
        'inner-subtle': 'inset 0 1px 2px rgba(28,25,23,0.06)',
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
        '26': '6.5rem',
        '30': '7.5rem',
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
        '4xl': '2rem',
      },
      // Custom animation timing
      transitionTimingFunction: {
        'premium': 'cubic-bezier(0.4, 0.0, 0.2, 1)',
        'bounce-soft': 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
      },
      // Background patterns
      backgroundImage: {
        'noise': "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E\")",
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
      },
    },
  },
  plugins: [],
};
