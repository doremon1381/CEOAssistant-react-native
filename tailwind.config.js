/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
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
