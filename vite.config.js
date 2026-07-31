import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'path';

export default defineConfig({
  plugins: [react()],
  base: '/portfolio-modern/',      // <-- nom du repo GitHub
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src')
    }
  }
});