import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './shared/styles/global.css'
import { App } from './app/App'
import { env } from './shared/config/env'

// Tells the tabs apart when several environments are open.
if (!env.isProd) document.title = `[${env.name}] ${document.title}`

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
