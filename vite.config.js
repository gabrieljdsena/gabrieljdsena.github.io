import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Relative base: works at username.github.io and at username.github.io/repo/
export default defineConfig({
  base: './',
  plugins: [react()],
})
