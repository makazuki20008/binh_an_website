import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/baomoi': {
        target: 'https://baomoi.com',
        changeOrigin: true,
        rewrite: (p) => p.replace(/^\/baomoi/, ''),
      },
    },
  },
})
