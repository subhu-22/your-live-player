/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      // colors: {
      //   primary: '#9666b2', // now you can use bg-primary, text-primary, border-primary
      //   secondary: '#BA93C9', // now you can use bg-primary, text-primary, border-primary
      // },
      transitionProperty: {
        'height': 'height', // Add this line if your version of Tailwind doesn't include it by default
      },
    },
  },
  plugins: [],
};
