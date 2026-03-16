import { createElement, StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Forms from './Forms.jsx'

createRoot(document.getElementById('form')).render(
  <Forms />
)
createRoot(document.getElementById('reviews')).render(
  <App />
)
