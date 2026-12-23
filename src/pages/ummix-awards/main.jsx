import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '../../index.css'
import './awards.css'
import AwardsLanding from './AwardsLanding.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AwardsLanding initialHash={window.location.hash} />
  </StrictMode>,
)
