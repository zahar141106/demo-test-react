import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  base: '/demo-test-react/',
  devtools: {
    apply: 'serve',
  },
  plugins: [
    react(),
    tailwindcss(),
  ],
})