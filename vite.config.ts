import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// GitHub Pages serves project sites from /<repo-name>/, so production builds
// need that base path. The dev server keeps serving from the root.
export default defineConfig(({ command }) => ({
  base: command === 'build' ? '/xmas-card-4-aly/' : '/',
  plugins: [react()],
  server: {
    host: '127.0.0.1',
    port: 5173,
  },
}));
