// Runs after `vite build` + `vite build --ssr`. Makes one HTML file for each page
// in src/pages.js, with the full content and its own title and description, so
// crawlers see the real page.
import { readFile, writeFile, rm } from 'node:fs/promises'
import { pathToFileURL } from 'node:url'
import path from 'node:path'

const root = process.cwd()
const dist = path.join(root, 'dist')
const ssrDir = path.join(root, 'dist-ssr')
const site = 'https://fornexus.in'

const { render, pages, structuredData, llmsText } = await import(pathToFileURL(path.join(ssrDir, 'entry-server.js')).href)
const template = await readFile(path.join(dist, 'index.html'), 'utf-8')

const escape = (text) => text.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;')

/** Replaces, and stops the build when there is nothing to replace. */
function swap(html, pattern, value) {
  if (!pattern.test(html)) throw new Error('prerender: could not find ' + pattern + ' in dist/index.html')
  return html.replace(pattern, () => value)
}

for (const page of pages) {
  const title = escape(page.title)
  const description = escape(page.description)
  const url = site + page.path
  let html = template
  html = swap(html, /<title>.*?<\/title>/, `<title>${title}</title>`)
  html = swap(html, /<meta name="description"[^>]*>/, `<meta name="description" content="${description}" />`)
  html = swap(html, /<link rel="canonical"[^>]*>/, `<link rel="canonical" href="${url}" />`)
  for (const [kind, key] of [['property', 'og'], ['name', 'twitter']]) {
    html = swap(html, new RegExp(`<meta ${kind}="${key}:title"[^>]*>`), `<meta ${kind}="${key}:title" content="${title}" />`)
    html = swap(html, new RegExp(`<meta ${kind}="${key}:description"[^>]*>`), `<meta ${kind}="${key}:description" content="${description}" />`)
    html = swap(html, new RegExp(`<meta ${kind}="${key}:url"[^>]*>`), `<meta ${kind}="${key}:url" content="${url}" />`)
  }
  const data = JSON.stringify(structuredData(page)).replaceAll('<', '\\u003c')
  html = swap(html, /<!--structured-data-->/, `<script type="application/ld+json">${data}</script>`)

  const content = render(page.id)
  html = swap(html, /<div id="root"><\/div>/, `<div id="root">${content}</div>`)
  await writeFile(path.join(dist, page.file), html)
  console.log(`prerender: ${page.file}, ${content.length} characters of HTML`)
}

await writeFile(path.join(dist, 'llms.txt'), llmsText())

await rm(ssrDir, { recursive: true, force: true })
