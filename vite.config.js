import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  // Sur GitHub Pages, le site est servi depuis /CommunityHub/ (variable définie dans le workflow).
  base: process.env.VITE_BASE_PATH || '/',
  plugins: [react()],
  test: {
    environment: 'jsdom', // simule le navigateur : Vitest s'exécute dans Node.js
    dir: 'src',
    globals: true,
    setupFiles: './src/setUpTests.js',
    css: false,
    // Les tests n'utilisent jamais la vraie clé ni la vraie API.
    env: {
      VITE_API_URL: 'https://api.test',
      VITE_PROJECT_KEY: 'test-project-key',
    },
  },
})
