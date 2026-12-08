import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import './crossings.css'
import './universe.css'
import App from './App.jsx'
import { LanguageProvider } from './context/LanguageContext.jsx'
import { getPage } from './data/traversees.js'
import { languageForPath } from './data/language-routes.js'

const pages = import.meta.glob('./pages/*.jsx', { import: 'default' })
const { pathname, hash } = location
const current = getPage(pathname, hash)
const language = languageForPath(pathname)

// Keep the generated HTML present while the matching page and its CSS load.
pages[`./pages/${current.kind}.jsx`]().then(Page => {
  const root = document.getElementById('root')
  const prerendered = root.dataset.prerendered === current.kind && document.documentElement.lang === language && !current.redirect
  document.documentElement.lang = language
  const app = (
    <StrictMode>
      <LanguageProvider language={language}>
        <App current={current} Page={Page} pathname={pathname} restoreFragment={!prerendered} />
      </LanguageProvider>
    </StrictMode>
  )
  if (prerendered) hydrateRoot(root, app)
  else createRoot(root).render(app)
}).catch(error => {
  console.error('The interactive page could not be loaded.', error)
})
