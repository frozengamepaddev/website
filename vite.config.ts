import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

const srcPath = decodeURIComponent(
  new URL('./src', import.meta.url).pathname,
).replace(/^\/([A-Za-z]:)/, '$1');

/**
 * GitHub Pages deployment base path:
 * Repo: https://github.com/frozengamepaddev/website.git
 * Live URL: https://frozengamepaddev.github.io/website/
 *
 * If you attach a custom domain later, change `base` to `'/'`.
 */
export default defineConfig(({ command }) => ({
  base: command === 'serve' ? '/' : '/website/',
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': srcPath,
    },
  },
  build: {
    target: 'es2022',
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks: {
          react: ['react', 'react-dom'],
          icons: ['lucide-react'],
        },
      },
    },
  },
}));
