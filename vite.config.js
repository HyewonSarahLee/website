import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // Relative paths keep the built asset URLs working on GitHub Pages
  // whether you publish from a repo subpath, a custom domain, or `gh-pages`.
  base: './',
})
