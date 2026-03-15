import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { resolve } from 'path'

// https://vite.dev/config/
export default defineConfig({
  base: '/static/',
  plugins: [react(), tailwindcss()],
  build: {
    manifest: "manifest.json",
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'src/main.jsx'),
      },
    },
  },
  server: {
    host: true,        // Listen on all interfaces (0.0.0.0) so the host can reach it
    strictPort: true,  // Fail if port is already in use
  },
})
