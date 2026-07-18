import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// GitHub Pages: https://adrianmanu.github.io/juego-playa/
const ghBase = '/juego-playa/'

export default defineConfig(({ command }) => ({
  plugins: [react(), tailwindcss()],
  base: command === 'serve' ? '/' : ghBase,
  server: {
    host: true,
    port: 5173,
  },
}))
