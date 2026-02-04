import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './components/css/index.css'
import Navbar from './components/jsx/Navbar.jsx'
import App from './components/jsx/App.jsx'
import Photos from './components/jsx/Photos.jsx'
import Recent from './components/jsx/Recent.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/photos" element={<Photos />} />
        <Route path="/recent" element={<Recent />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
