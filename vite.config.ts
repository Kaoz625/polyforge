import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  // Neon serverless driver needs these Node.js polyfills excluded
  optimizeDeps: {
    exclude: ['@neondatabase/serverless'],
  },
})
