import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: { port: 5173, host: '127.0.0.1', allowedHosts: ['.e2b.app'] },
  preview: { port: 4173, host: '127.0.0.1' },
  build: { chunkSizeWarningLimit: 2500 },
});
