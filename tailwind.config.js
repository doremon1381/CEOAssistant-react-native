/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      // ============================================
      // TYPOGRAPHY SCALE (Mobile-First Design System)
      // ============================================
      // Based on Material Design & iOS HIG guidelines
      // Minimum readable size: 12px (text-xs)
      // Scale: 10, 12, 14, 16, 18, 20, 24, 30
      fontSize: {
        // Micro text - badges, counters (minimum accessible size)
        'micro': ['10px', { lineHeight: '14px', letterSpacing: '0.02em' }],
        // Extra small - captions, timestamps, meta
        'xs': ['12px', { lineHeight: '16px', letterSpacing: '0.01em' }],
        // Small - body secondary, labels
        'sm': ['14px', { lineHeight: '20px', letterSpacing: '0' }],
        // Base - body primary, default
        'base': ['16px', { lineHeight: '24px', letterSpacing: '0' }],
        // Large - emphasis, subheadings
        'lg': ['18px', { lineHeight: '26px', letterSpacing: '-0.01em' }],
        // Extra large - section titles
        'xl': ['20px', { lineHeight: '28px', letterSpacing: '-0.01em' }],
        // 2XL - page titles, major headings
        '2xl': ['24px', { lineHeight: '32px', letterSpacing: '-0.02em' }],
        // 3XL - hero text, display
        '3xl': ['30px', { lineHeight: '38px', letterSpacing: '-0.02em' }],
      },
      // ============================================
      // FONT WEIGHTS
      // ============================================
      fontWeight: {
        normal: '400',
        medium: '500',
        semibold: '600',
        bold: '700',
      },
      // ============================================
      // LINE HEIGHTS (for fine-tuning)
      // ============================================
      lineHeight: {
        'tight': '1.2',
        'snug': '1.375',
        'normal': '1.5',
        'relaxed': '1.625',
        'loose': '2',
      },
      // ============================================
      // COLORS
      // ============================================
      colors: {
        background: '#f0f4f8',
        foreground: '#1f2937',
        primary: { DEFAULT: '#011f4b', foreground: '#ffffff' },
        secondary: '#0353a4',
        card: '#ffffff',
        accent: '#fbbf24',
        destructive: '#dc2626',
        muted: '#e0e7ef',
        border: 'rgba(1, 31, 75, 0.12)',
        sidebar: {
          DEFAULT: '#ffffff',
          primary: '#011f4b',
          foreground: '#1f2937',
        },
        // Text colors for typography hierarchy
        text: {
          primary: '#1f2937',   // gray-800 - headings, important text
          secondary: '#4b5563', // gray-600 - body text
          tertiary: '#6b7280',  // gray-500 - captions, meta
          muted: '#9ca3af',     // gray-400 - placeholders, disabled
          inverse: '#ffffff',   // white - on dark backgrounds
        }
      },
      borderRadius: {
        DEFAULT: '0.625rem',
        lg: '0.75rem',
        full: '9999px',
      },
    },
  },
  plugins: [],
};
