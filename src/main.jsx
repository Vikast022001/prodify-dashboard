import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import './Styles/global.css'  // ← Import global styles here

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>       {/* ← WRAP App in BrowserRouter */}
      <App />
    </BrowserRouter>
  </React.StrictMode>,
)