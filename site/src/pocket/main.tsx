import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '../lib/styles/base.css'
import '../site/global.css'
import Landing from './Landing'
createRoot(document.getElementById('root')!).render(<StrictMode><Landing /></StrictMode>)
