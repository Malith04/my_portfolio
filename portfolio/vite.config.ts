import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  build: {
    target: 'es2020',
    cssCodeSplit: true,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes('node_modules')) return
          if (id.includes('framer-motion')) return 'vendor-motion'
          if (id.includes('gsap') || id.includes('@gsap')) return 'vendor-gsap'
          if (id.includes('three') || id.includes('@react-three')) return 'vendor-three'
          if (id.includes('lucide-react') || id.includes('lenis')) return 'vendor-ui'
          if (id.includes('react-dom') || id.includes('/react/')) return 'vendor-react'
        }
      }
    }
  }
})
