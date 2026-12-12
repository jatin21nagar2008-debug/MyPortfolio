import fs from 'node:fs'
import path from 'node:path'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

/**
 * Serves app.html during `vite` dev mode while letting root `index.html`
 * hold the compiled static bundle for direct GitHub Pages (`main`) hosting.
 */
function dualEntryPlugin() {
  return {
    name: 'dual-entry-plugin',
    configureServer(server) {
      server.middlewares.use((req, _res, next) => {
        if (req.url === '/' || req.url === '/index.html') {
          req.url = '/app.html'
        }
        next()
      })
    },
    closeBundle() {
      const distDir = path.resolve(process.cwd(), 'dist')
      const appHtml = path.join(distDir, 'app.html')
      const indexHtml = path.join(distDir, 'index.html')
      if (fs.existsSync(appHtml)) {
        fs.copyFileSync(appHtml, indexHtml)
      }
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss(), dualEntryPlugin()],
  build: {
    rollupOptions: {
      input: 'app.html',
    },
  },
})
