import AssetElixirLandingPage from "./Home"
import {BrowserRouter, Routes, Route, Navigate} from 'react-router-dom';
import HumanSidePage from './HumanSide.jsx'
import ServicesPage from './Services.jsx'
import TestimonialsPage from './Testimonials.jsx'
import AboutUsPage from './AboutUs.jsx'


function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<AssetElixirLandingPage/>}/>
          <Route path='/human-side' element={<HumanSidePage/>}/>
          <Route path='/services' element={<ServicesPage/>}/>
          <Route path='/testimonials' element={<TestimonialsPage/>}/>
          <Route path='/about-us' element={<AboutUsPage/>}/>
          <Route path='*' element={<Navigate to='/' replace />}/>
        </Routes>
      </BrowserRouter>
      {/* <AssetElixirLandingPage/> */}
    </>
  )
}

export default App
