import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
  server: {
    proxy: {
      '/login': 'http://localhost:5000',
      '/logout': 'http://localhost:5000',
      '/register': 'http://localhost:5000',
      '/play': 'http://localhost:5000',
      '/puzzle': 'http://localhost:5000',
      '/submit': 'http://localhost:5000',
      '/scores': 'http://localhost:5000',
      '/leaderboard': 'http://localhost:5000',
      '/achievements': 'http://localhost:5000',
      '/tutorial': 'http://localhost:5000',
      '/ping': 'http://localhost:5000',
    }
  }
})
