import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Relative base: the same build works on GitHub Pages (/PortfolioWeb/), Vercel, Netlify or any folder,
// because the site uses hash routes (#/work/...) and resolves assets via import.meta.env.BASE_URL.
export default defineConfig({
  base: './',
  plugins: [react()],
})
