/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './pages/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          light: '#3B82F6', // blue-500
          DEFAULT: '#1E3A8A', // blue-900
          dark: '#1E293B', // blue-950
        },
        accent: {
          light: '#67E8F9', // cyan-300
          DEFAULT: '#06B6D4', // cyan-500
          dark: '#164E63', // cyan-900
        },
        brand: {
          light: '#FDBA74', // orange-300
          DEFAULT: '#F97316', // orange-500
          dark: '#C2410C', // orange-800
        },
        surface: '#F3F4F6', // gray-100
        muted: '#94A3B8', // slate-400
        background: '#F8FAFC', // slate-50
        warning: '#FACC15', // yellow-400
        success: '#22C55E', // green-500
        error: '#EF4444', // red-500
      },
      fontFamily: {
        sans: ['Poppins', 'Geist', 'ui-sans-serif', 'system-ui'],
        heading: ['Montserrat', 'ui-sans-serif', 'system-ui'],
      },
      borderRadius: {
        xl: '1.5rem',
        '2xl': '2rem',
      },
    },
  },
  plugins: [],
};
