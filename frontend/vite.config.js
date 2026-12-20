import { defineConfig } from 'vite';
// Development: forward /api and /uploads to the Python backend (override with API_PROXY=http://host:port)
const backend = process.env.API_PROXY || 'http://localhost:8000';
export default defineConfig({
  esbuild: { jsx: 'automatic' },
  server: { proxy: { '/api': backend, '/uploads': backend } },
});
