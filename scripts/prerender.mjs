// Runs after `vite build` + `vite build --ssr`. Renders the React app to HTML
// and injects it into dist/index.html so crawlers see the full content.
import { readFile, writeFile, rm } from 'node:fs/promises'
import { pathToFileURL } from 'node:url'
import path from 'node:path'

const root = process.cwd()
const indexPath = path.join(root, 'dist', 'index.html')
const ssrDir = path.join(root, 'dist-ssr')

const { render } = await import(pathToFileURL(path.join(ssrDir, 'entry-server.js')).href)
const html = render()

const template = await readFile(indexPath, 'utf-8')
const marker = '<div id="root"></div>'
if (!template.includes(marker)) {
  throw new Error('prerender: could not find ' + marker + ' in dist/index.html')
}
await writeFile(indexPath, template.replace(marker, '<div id="root">' + html + '</div>'))
await rm(ssrDir, { recursive: true, force: true })
console.log('prerender: injected ' + html.length + ' characters of HTML into dist/index.html')
