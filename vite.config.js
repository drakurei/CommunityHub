import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    dir: 'src',
    globals: true,
    setupFiles: './src/test/setup.js',
    css: false,
    // Les tests n'utilisent jamais la vraie clé ni la vraie API.
    env: {
      VITE_API_URL: 'https://api.test',
      VITE_PROJECT_KEY: 'test-project-key',
    },
  },
})
