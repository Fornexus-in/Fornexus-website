import { renderToString } from 'react-dom/server'
import App from './App.jsx'

// Used only at build time (see scripts/prerender.mjs) to put the real page
// HTML inside index.html so search engines don't get an empty <div id="root">.
export function render() {
  return renderToString(<App />)
}
