import {defineConfig} from 'vite'
import react from '@vitejs/plugin-react'

// Vite serves the app in development and builds it into dist. Set base here for subdirectory hosting.
export default defineConfig({
  plugins: [react()],
  base: '/',
  build: {
    outDir: 'dist',
  },
})