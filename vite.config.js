import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// base './' permite desplegar en GitHub Pages, Netlify o Vercel sin cambiar rutas
export default defineConfig({
  base: './',
  plugins: [vue()],
})
