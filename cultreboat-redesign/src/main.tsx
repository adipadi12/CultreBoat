// Browser entry point. Import the live stylesheet here and mount the router in index.html's #root.
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Router from './router'

// Strict Mode reruns effect setup and cleanup in development. This helps catch leaked animations and listeners.
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Router />
  </StrictMode>,
)
