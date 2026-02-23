export default {
  darkMode: 'class', // важно для Color Mode
  content: [
    './app/**/*.{vue,ts,js}',
    './components/**/*.{vue,ts,js}'
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        heading: ['Roboto', 'sans-serif']
      },
    }
  },
  plugins: [],

}