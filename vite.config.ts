/// <reference types="vitest/config" />
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import previewPlugin from './plugins/previewPlugin.ts'

export default defineConfig({
  plugins: [
    react(),
    previewPlugin()
  ],
  server: {
    allowedHosts: true,
    hmr: {
      clientPort: 443
    }
  },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['@testing-library/jest-dom/vitest'],
    env: {
      NODE_ENV: 'test'
    }
  }
})