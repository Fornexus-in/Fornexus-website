import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import './App.css'
import App from './App.jsx'
import { findPage } from './pages.js'

const root = document.getElementById('root')
const page = findPage(window.location.pathname)
document.title = page.title
const app = (
  <StrictMode>
    <App pageId={page.id} />
  </StrictMode>
)

// Production build ships pre-rendered HTML -> attach to it. Dev server has an empty root.
if (root.hasChildNodes()) {
  hydrateRoot(root, app)
} else {
  createRoot(root).render(app)
}
