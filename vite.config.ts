/// <reference types="vitest" />
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
  // Relative base so the build also works from a sub-folder (GitHub Pages etc.)
  base: './',
  test: {
    environment: 'jsdom',
  },
})
