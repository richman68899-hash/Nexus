import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// GitHub Pages publishes this project under /Nexus/.
export default defineConfig({
  base: '/Nexus/',
  plugins: [react(), tailwindcss()],
  server: {
    port: 5173,
  },
});
