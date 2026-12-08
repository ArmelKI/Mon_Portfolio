import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import './crossings.css'
import './universe.css'
import App from './App.jsx'
import { LanguageProvider } from './context/LanguageContext.jsx'
import { getPage } from './data/traversees.js'

const pages = import.meta.glob('./pages/*.jsx', { import: 'default' })
const current = getPage(location.pathname, location.hash)

// Keep the generated HTML present while the matching page and its CSS load.
pages[`./pages/${current.kind}.jsx`]().then(Page => {
  createRoot(document.getElementById('root')).render(
    <StrictMode>
      <LanguageProvider>
        <App current={current} Page={Page} />
      </LanguageProvider>
    </StrictMode>,
  )
}).catch(error => {
  console.error('The interactive page could not be loaded.', error)
})
