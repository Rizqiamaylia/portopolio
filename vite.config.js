import { defineConfig } from 'vite';

export default defineConfig({
  server: {
    host: true,
    port: 5173,
  strictPort: true,
  open: false,
  allowedHosts: true,
  hmr: {
      overlay: false,
    },
  },
});
