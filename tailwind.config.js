/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#0d6efd',
          hover: '#0b5ed7',
          light: '#e7f1ff',
        },
        ink: {
          DEFAULT: '#212529',
          muted: '#6c757d',
          subtle: '#adb5bd',
        },
        surface: {
          DEFAULT: '#ffffff',
          muted: '#f8f9fa',
          border: '#dee2e6',
        },
      },
      fontFamily: {
        sans: [
          'system-ui',
          '-apple-system',
          '"Segoe UI"',
          'Roboto',
          '"Helvetica Neue"',
          'Arial',
          'sans-serif',
        ],
      },
      screens: {
        sm: '640px',
        md: '768px',
        lg: '1024px',
        xl: '1280px',
      },
      boxShadow: {
        card: '0 2px 8px rgba(0, 0, 0, 0.06)',
        'card-hover': '0 4px 14px rgba(0, 0, 0, 0.1)',
      },
    },
  },
  plugins: [],
};
