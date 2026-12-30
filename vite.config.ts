import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'node:url';

// `vite build --mode preview` makes a self-contained private preview:
// relative paths, and a lead module that never writes real leads.
export default defineConfig(({ mode }) => ({
  base: mode === 'preview' ? './' : '/',
  plugins: [react()],
  resolve: {
    alias:
      mode === 'preview'
        ? [
            {
              find: /^(\.\.?\/)+leads$/,
              replacement: fileURLToPath(new URL('./src/leads.preview.ts', import.meta.url)),
            },
          ]
        : [],
  },
  build: {
    ...(mode === 'preview' ? { outDir: 'dist-preview' } : {}),
    rollupOptions: {
      input: {
        main: fileURLToPath(new URL('./index.html', import.meta.url)),
        tow: fileURLToPath(new URL('./tow.html', import.meta.url)),
      },
    },
  },
  server: {
    host: '0.0.0.0',
    port: 3000,
  },
}));
