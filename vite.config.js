import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    host: '0.0.0.0',
    port: 3098,
    strictPort: true,
    allowedHosts: [
      'profskdemo.cyberpunk.co.in',
      '.cyberpunk.co.in',
      'profsk.growithcp.live',
      '.growithcp.live',
      'localhost',
      '127.0.0.1',
      'all'
    ]
  }
})

