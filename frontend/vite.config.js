import { defineConfig } from 'vite'
// Temporarily avoid importing optional plugins that may not be installed
// This allows the dev server to start even when plugins are missing.
// https://vite.dev/config/
export default defineConfig({
  plugins: [],
})
