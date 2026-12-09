import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import EngineeringApp from './EngineeringApp.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <EngineeringApp />
  </StrictMode>,
)
