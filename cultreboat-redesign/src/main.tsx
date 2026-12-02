import { createRoot } from 'react-dom/client'
import './styles/base.css'
import Router from './router.tsx'
import React from 'react'

createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <Router />
  </React.StrictMode>
)