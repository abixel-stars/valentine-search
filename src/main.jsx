import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/base.css'
import './styles/glass.css'
import './styles/book.css'
import './styles/pages.css'
import './styles/pages-b.css'
import './styles/pages-c.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
