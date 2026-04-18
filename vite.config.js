import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Change base to '/repo-name/' when deploying to a GitHub project page
// e.g. if your repo is github.com/username/hyewon-website, set base: '/hyewon-website/'
export default defineConfig({
  plugins: [react()],
  base: '/',
})
