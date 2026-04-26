import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: '/gokturk-construction/',
  plugins: [react()],
})
