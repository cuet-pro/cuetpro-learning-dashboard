import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // quick tunnels (cloudflared) forward a public Host header; allow it in dev
  server: { allowedHosts: true },
  preview: { allowedHosts: true },
})
