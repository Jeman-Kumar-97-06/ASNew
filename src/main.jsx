import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import HumanSidePage from './HumanSide.jsx'
import ServicesPage from './Services.jsx'
import TestimonialsPage from './Testimonials.jsx'
import AboutUsPage from './AboutUs.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
