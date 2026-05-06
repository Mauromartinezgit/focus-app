/**
 * main.jsx — Entry point de la aplicación
 *
 * React 18 usa createRoot en lugar de ReactDOM.render (deprecated).
 * StrictMode activa advertencias extra en desarrollo — no afecta producción.
 * Es buena práctica siempre tenerlo activado.
 */

import React       from 'react'
import ReactDOM    from 'react-dom/client'
import App         from './App.jsx'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
