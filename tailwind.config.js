/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        'airbnb-coral': '#FF5A5F',
        'airbnb-teal': '#00A699',
        'warm-cream': '#FDFCFB',
        'charcoal': '#222222',
        'warm-gray': '#717171',
      },
      fontFamily: {
        'display': ['Fraunces', 'serif'],
        'body': ['Plus Jakarta Sans', 'sans-serif'],
        'data': ['Space Grotesk', 'sans-serif'],
      },
      borderRadius: {
        'card': '16px',
        'modal': '24px',
      },
      boxShadow: {
        'soft': '0 2px 8px rgba(0,0,0,0.08)',
        'lifted': '0 8px 16px rgba(0,0,0,0.12)',
      },
    },
  },
  plugins: [],
};
