import AssetElixirLandingPage from "./Home"
import {BrowserRouter, Routes, Route, Navigate} from 'react-router-dom';
import HumanSidePage from './HumanSide.jsx'
import ServicesPage from './Services.jsx'
import TestimonialsPage from './Testimonials.jsx'
import AboutUsPage from './AboutUs.jsx'
import HumanSideX from "./HumanSideX.jsx";
import ScrollToTop from "./ScrollToTop.jsx";


function App() {
  return (
    <>
      <BrowserRouter>
        <ScrollToTop/>
        <Routes>
          <Route path='/' element={<AssetElixirLandingPage/>}/>
          <Route path='/humanside' element={<HumanSidePage/>}/>
          <Route path='/services' element={<ServicesPage/>}/>
          <Route path='/testimonials' element={<TestimonialsPage/>}/>
          <Route path='/about-us' element={<AboutUsPage/>}/>
          {/* <Route path='*' element={<Navigate to='/' replace />}/> */}
          <Route path="/human-side/:id" element={<HumanSideX />} />
        </Routes>
      </BrowserRouter>
      {/* <AssetElixirLandingPage/> */}
    </>
  )
}

export default App
