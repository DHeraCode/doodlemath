import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      registerType: 'autoUpdate', // el service worker se actualiza solo
      manifestFilename: 'manifest.json',
      includeAssets: ['favicon.ico', 'apple-touch-icon-180x180.png', 'icono.svg'],
      manifest: {
        name: 'DoodleMath',
        short_name: 'DoodleMath',
        description: 'Calculadora de porcentajes, descuentos y propinas',
        lang: 'es',
        start_url: '/',
        display: 'standalone',
        theme_color: '#ffe680',
        background_color: '#fffaf0',
        icons: [
          { src: 'pwa-192x192.png', sizes: '192x192', type: 'image/png' },
          { src: 'pwa-512x512.png', sizes: '512x512', type: 'image/png' },
          { src: 'maskable-icon-512x512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      // Archivos que se guardan para usar la app sin conexión
      workbox: { globPatterns: ['**/*.{js,css,html,svg,png,ico,woff,woff2}'] },
    }),
  ],
})
