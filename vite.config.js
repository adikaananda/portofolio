import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import fs from 'node:fs'
import path from 'node:path'
import process from 'node:process'

// Lists the pictures inside /public so the site knows which ones exist.
// Drop a file in, and it shows up. Missing pictures never appear as broken images.
function media() {
  const id = 'virtual:media', robot = 'virtual:robot'
  const root = path.resolve('public')
  const walk = (dir) =>
    fs.existsSync(dir)
      ? fs.readdirSync(dir, { withFileTypes: true }).flatMap((f) => {
          const p = path.join(dir, f.name)
          return f.isDirectory() ? walk(p) : [p]
        })
      : []
  return {
    name: 'media',
    resolveId: (s) => (s === id || s === robot ? '\0' + s : null),
    load(s) {
      // The Spline player is only bundled when the scene is there.
      if (s === '\0' + robot) {
        return fs.existsSync(path.join(root, 'scene-robot.splinecode'))
          ? "export const loadSpline = () => import('@splinetool/runtime')"
          : 'export const loadSpline = null'
      }
      if (s !== '\0' + id) return null
      const files = walk(root)
        .filter((f) => /\.(png|jpe?g|webp|avif|splinecode)$/i.test(f))
        .map((f) => '/' + path.relative(root, f).split(path.sep).join('/'))
      // INLINE=1 embeds the pictures, only used to make a single-file preview.
      const url = (f) => process.env.INLINE && !f.endsWith('.splinecode')
        ? `data:image/${path.extname(f).slice(1).replace('jpg', 'jpeg')};base64,${fs.readFileSync(path.join(root, f)).toString('base64')}`
        : encodeURI(f)
      return `export default ${JSON.stringify(files.map((f) => [f, url(f)]))}`
    },
    configureServer(server) {
      const refresh = (f) => {
        if (!f.startsWith(root)) return
        for (const v of [id, robot]) {
          const mod = server.moduleGraph.getModuleById('\0' + v)
          if (mod) server.moduleGraph.invalidateModule(mod)
        }
        server.ws.send({ type: 'full-reload' })
      }
      server.watcher.on('add', refresh).on('unlink', refresh)
    },
  }
}

// Share images and the canonical link need a full address.
// Vercel and Netlify provide it during the build. Elsewhere, run: SITE_URL=https://yourdomain.com npm run build
function siteUrl() {
  const host = process.env.SITE_URL || process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.URL
  const site = host ? (/^https?:/.test(host) ? host : `https://${host}`).replace(/\/$/, '') : ''
  return {
    name: 'site-url',
    transformIndexHtml: (html) => site
      ? html.replaceAll('content="/og.jpg"', `content="${site}/og.jpg"`)
        .replace('</head>', `  <link rel="canonical" href="${site}/" />\n    <meta property="og:url" content="${site}/" />\n  </head>`)
      : html,
  }
}

export default defineConfig({
  plugins: [react(), media(), siteUrl()],
  build: {
    chunkSizeWarningLimit: 1200, // the Spline player, loaded after the page
    rollupOptions: process.env.INLINE ? { output: { inlineDynamicImports: true } } : {},
  },
})
