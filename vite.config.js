import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { routeMeta } from './src/config/routeMeta.js'

function escapeHtml(value) {
  return value.replaceAll('&', '&amp;').replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;').replaceAll('>', '&gt;')
}

function routeMetadata() {
  return {
    name: 'route-metadata',
    apply: 'build',
    generateBundle: {
      order: 'post',
      handler(_, bundle) {
        const index = bundle['index.html']
        if (index?.type !== 'asset' || typeof index.source !== 'string') return

        for (const [path, { title, description }] of Object.entries(routeMeta)) {
          if (path === '/') continue
          const source = index.source
            .replace(/<title>[^<]*<\/title>/, () => `<title>${escapeHtml(title)}</title>`)
            .replace(/(<meta (?:name|property)="(?:og|twitter):title" content=")[^"]*/g,
              (_, opening) => opening + escapeHtml(title))
            .replace(/(<meta (?:name|property)="(?:(?:og|twitter):)?description" content=")[^"]*/g,
              (_, opening) => opening + escapeHtml(description))

          const route = path.slice(1)
          this.emitFile({ type: 'asset', fileName: `${route}.html`, source })
          this.emitFile({ type: 'asset', fileName: `${route}/index.html`, source })
        }
      }
    }
  }
}

export default defineConfig({ plugins: [react(), routeMetadata()] })
