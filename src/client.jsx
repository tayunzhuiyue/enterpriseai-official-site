import React from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import App from './main.jsx'

const root = document.getElementById('root')
const site = <App />

if (root.hasChildNodes()) {
  hydrateRoot(root, site)
} else {
  createRoot(root).render(site)
}
