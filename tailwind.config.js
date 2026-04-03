/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ods6: {
          light: "#e0f2fe", // Tailwind sky-100
          DEFAULT: "#0284c7", // Tailwind sky-600 - softer and better contrast than the neon cyan
          dark: "#0369a1", // Tailwind sky-700
          accent: "#0d9488", // Tailwind teal-600 for the 'eco' aspect
          deep: "#0c4a6e", // Tailwind sky-900
        }
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out forwards',
        'slide-up': 'slideUp 0.5s ease-out forwards',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}
