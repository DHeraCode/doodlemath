import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// Fuentes incluidas en la app (funcionan sin conexión)
import '@fontsource/caveat/700.css'
import '@fontsource/nunito/400.css'
import '@fontsource/nunito/700.css'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
