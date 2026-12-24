import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/upload-image': 'http://localhost:3000',
      '/my-images': 'http://localhost:3000',
    },
  },
})
