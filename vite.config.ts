import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// `base: './'` keeps asset paths relative, so the same build works on
// Vercel (root domain) and GitHub Pages (sub-path like /pablo-adventure/).
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
})
