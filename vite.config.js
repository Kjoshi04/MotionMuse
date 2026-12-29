import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { resolve } from 'node:path';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: { rollupOptions: { input: { main: resolve(process.cwd(), 'index.html'), work: resolve(process.cwd(), 'work.html'), about: resolve(process.cwd(), 'about.html') } } },
});
