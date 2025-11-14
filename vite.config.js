// vite.config.js - PERBAIKI
import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  base: '/story-catalog/',
  root: resolve(__dirname, 'src'),
  publicDir: resolve(__dirname, 'public'), // Pastikan ini ke public folder di root
  build: {
    outDir: resolve(__dirname, 'dist'),
    emptyOutDir: true,
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'src', 'index.html')
        // HAPUS sw.js dari sini!
      }
    }
  },
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src'),
    },
  },
});