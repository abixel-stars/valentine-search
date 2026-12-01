import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Satu halaman, tanpa router. Base '/' untuk Vercel. Untuk GitHub Pages di sub-path:
//   VITE_BASE=/nama-repo/ npm run build
export default defineConfig({
  base: process.env.VITE_BASE || '/',
  plugins: [react(), tailwindcss()],
})
