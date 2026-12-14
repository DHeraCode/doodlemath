import { defineConfig, minimal2023Preset } from '@vite-pwa/assets-generator/config'

// Genera los PNG y el favicon a partir del SVG
export default defineConfig({
  preset: minimal2023Preset,
  images: ['public/icono.svg'],
})
