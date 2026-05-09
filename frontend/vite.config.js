import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    // Proxy API requests to the gateway (avoids CORS issues in dev)
    proxy: {
      '/auth': 'http://localhost:8080',
      '/inventory': 'http://localhost:8080',
      '/orders': 'http://localhost:8080',
    }
  }
})
