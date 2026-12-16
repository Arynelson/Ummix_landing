import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HelmetProvider } from 'react-helmet-async'
import '../../index.css'
import NewsPage from './NewsPage'
import { LocaleProvider } from '../../LocaleProvider.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <HelmetProvider>
      <LocaleProvider>
        <NewsPage />
      </LocaleProvider>
    </HelmetProvider>
  </StrictMode>,
)
