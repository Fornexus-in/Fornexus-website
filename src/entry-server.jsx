import { renderToString } from 'react-dom/server'
import App from './App.jsx'

export { pages } from './pages.js'
export { structuredData, llmsText } from './seo.js'

// Used only at build time (see scripts/prerender.mjs) to put the real page
// HTML inside each file so search engines don't get an empty <div id="root">.
export function render(pageId) {
  return renderToString(<App pageId={pageId} />)
}
