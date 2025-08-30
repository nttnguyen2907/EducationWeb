import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// import ReactGA from 'react-ga4'
import App from './App.jsx'
import './index.css'

// Khởi tạo Google Analytics - tạm thời comment để test
// ReactGA.initialize('G-HR6M67VM6P')

if (process.env.NODE_ENV === 'production') {
  console.log = () => { };
  console.debug = () => { };
  console.warn = () => { };
  console.error = () => { };
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
