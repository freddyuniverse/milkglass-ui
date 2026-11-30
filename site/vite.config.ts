import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'node:path'
export default defineConfig({
  base: process.env.BASE ?? '/',
  plugins: [react()],
  server: { fs: { allow: ['..'] } },
  build: {
    outDir: '../dist', emptyOutDir: true,
    rollupOptions: { input: { main: resolve(__dirname, 'index.html'), pocket: resolve(__dirname, 'pocket-studio/index.html') } },
  },
})
