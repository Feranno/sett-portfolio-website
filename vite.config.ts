import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'

// The site has two routes (/ and /portfolio). Static hosts answer unknown paths with 404.html
// (GitHub Pages) or _redirects (Netlify), so both serve the same index.html shell.
function routeFallback(): Plugin {
  return {
    name: 'route-fallback',
    apply: 'build',
    enforce: 'post',
    generateBundle: {
      order: 'post',
      handler(_options, bundle) {
        const index = bundle['index.html']
        if (index && index.type === 'asset') {
          this.emitFile({ type: 'asset', fileName: '404.html', source: index.source })
        }
      },
    },
  }
}

export default defineConfig({
  plugins: [react(), routeFallback()],
})
