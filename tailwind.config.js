/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'delta-primary': '#00758F', // El azul petróleo/teal del botón "Buscar"
        'delta-bg': '#F3F4F6',      // El fondo gris claro general
        'delta-text': '#374151',    // Gris oscuro para textos
        'sidebar-active': '#E5E7EB' // Gris para el botón activo del menú
      }
    },
  },
  plugins: [],
}