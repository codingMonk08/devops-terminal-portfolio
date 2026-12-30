import { defineConfig } from 'vite';

// Relative base path ensures clean deployment on GitHub Pages, Vercel, and Netlify
export default defineConfig({
  base: './',
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: false,
  },
});
