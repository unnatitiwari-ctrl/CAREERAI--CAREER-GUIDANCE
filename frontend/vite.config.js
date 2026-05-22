import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    proxy: {
      '/auth': 'http://localhost:8000',
      '/chat/': 'http://localhost:8000',
      '/profile': 'http://localhost:8000',
      '/roadmap': 'http://localhost:8000',
      '/jobs': 'http://localhost:8000',
      '/admin/': 'http://localhost:8000',
      '/resume/score': 'http://localhost:8000',
    }
  }
})

