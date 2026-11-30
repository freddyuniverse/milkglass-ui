import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './lib/styles/base.css'
import './site/global.css'
import App from './App'
createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>)
