/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'senior-bg': '#FDFCF0',    // Soft Ivory (Base background)
        'senior-green': '#4A6741', // Warm Garden Green (Primary)
        'senior-green-light': '#6B8E61', // Lighter Green (Hover)
        'senior-orange': '#E68A5C', // Soft Orange (Accent)
        'senior-text': '#333333',  // Dark Gray (Text)
        'senior-gray': '#718096',  // Muted Gray (Secondary Text)
      },
      fontSize: {
        // Enlarge base font sizes for readability
        'base': ['1.125rem', { lineHeight: '1.75rem' }],   // 18px (Standard Body)
        'lg': ['1.25rem', { lineHeight: '1.75rem' }],      // 20px
        'xl': ['1.5rem', { lineHeight: '2rem' }],          // 24px (Large Button Text)
        '2xl': ['1.875rem', { lineHeight: '2.25rem' }],    // 30px (Subtitles)
        '3xl': ['2.25rem', { lineHeight: '2.5rem' }],      // 36px (Titles)
        '4xl': ['3rem', { lineHeight: '1' }],               // 48px (Hero Titles)
      },
      borderRadius: {
        'xl': '1rem',
        '2xl': '1.5rem',
        '3xl': '2rem', // Softer, rounder corners
      },
      boxShadow: {
        'soft': '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
        'button': '0 10px 15px -3px rgba(74, 103, 65, 0.3), 0 4px 6px -2px rgba(74, 103, 65, 0.1)', // Green shadow
      }
    },
  },
  plugins: [],
}
