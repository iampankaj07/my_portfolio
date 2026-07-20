import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (id.includes('react') || id.includes('react-dom')) return 'vendor_react';
            if (id.includes('gsap')) return 'vendor_gsap';
            if (id.includes('@studio-freight') || id.includes('lenis')) return 'vendor_lenis';
            return 'vendor';
          }
        }
      }
    }
  }
});
