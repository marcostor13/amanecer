/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: '#045F34',   // Verde Bosque
          secondary: '#FEC501', // Amarillo Sol
          accent: '#9DCA31',    // Verde Lima
          neutral: '#6E6E6E',   // Gris
        }
      },
      fontFamily: {
        heading: ['Outfit', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
