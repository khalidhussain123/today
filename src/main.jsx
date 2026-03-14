import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import MyFunction from './myFunction.jsx'

createRoot(document.getElementById('root')).render(
<div>
  <MyFunction a={5} b={6} />
</div>
)
