import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource/anton/latin-400.css'
import '@fontsource/poppins/latin-400.css'
import '@fontsource/poppins/latin-500.css'
import '@fontsource/poppins/latin-600.css'
import '@fontsource/poppins/latin-700.css'
import './index.css'
import App from './App.tsx'
import { NaoEncontrada } from './components/NaoEncontrada.tsx'
import { Orcamento } from './components/Orcamento.tsx'

const caminho = window.location.pathname.replace(/\/+$/, '')
const inicio = caminho === '' || caminho === '/index.html'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {inicio ? <App /> : caminho === '/orcamento' ? <Orcamento /> : <NaoEncontrada />}
  </StrictMode>,
)
