import fs from 'node:fs'
import path from 'node:path'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { PAGES, seoFor } from './src/data/seo.js'

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

// Writes about.html, contact.html and so on, each with its own title, description and canonical address,
// plus the 404.html that Firebase serves, with a real 404 status, for addresses that do not exist.
function pageFiles() {
  let out
  return {
    name: 'page-files',
    apply: 'build',
    configResolved(c) { out = path.resolve(c.root, c.build.outDir) },
    closeBundle() {
      const shell = fs.readFileSync(path.join(out, 'index.html'), 'utf8')
      const swap = (html, find, to) => {
        if (!find.test(html)) throw new Error(`index.html has no match for ${find}`)
        return html.replace(find, () => to)
      }
      for (const route of [...Object.keys(PAGES), '/404']) {
        const p = seoFor(route)
        const extra = p.hidden ? '<meta name="robots" content="noindex" />' : `<link rel="canonical" href="${p.canonical}" />`
        let html = swap(shell, /<title>.*?<\/title>/s, `<title>${esc(p.title)}</title>\n    ${extra}`)
        html = swap(html, /<meta name="description"[^>]*>/, `<meta name="description" content="${esc(p.description)}" />`)
        fs.writeFileSync(path.join(out, route === '/' ? 'index.html' : `${route.slice(1)}.html`), html)
      }
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), pageFiles()],
})
