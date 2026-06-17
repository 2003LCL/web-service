import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// 部署到 GitHub Pages 的 https://2003lcl.github.io/web-service/
export default defineConfig({
  base: '/web-service/',
  plugins: [react()],
  server: {
    port: 5174,
    open: true,
  },
})
