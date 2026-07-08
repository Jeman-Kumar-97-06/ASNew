import React from 'react';
import Logo from './assets/Blacklogo.png';

export default function AssetElixirHeader() {
  return (
    // Changed to fixed positioning, pinned to top, with a high z-index
    <header className="fixed top-0 left-0 right-0 z-50 w-full px-2 sm:px-9 lg:px-15 py-4 border-neutral-100">
      {/* Black Pill Container Navbar */}
      <div className="w-full bg-black rounded-[2.5rem] h-20 px-6 flex items-center justify-between shadow-lg">
        
        {/* Left Side: Logo Area */}
        <div className="flex items-center gap-2 cursor-pointer">
          <div className="flex items-center justify-center bg-black">
            {/* <span className="text-3xl font-serif tracking-tighter lowercase font-black select-none"> */}
              <img src={`${Logo}`} className='h-[55px]'/>
            {/* </span> */}
          </div>
        </div>

        {/* Center: Navigation Links */}
        <nav className="hidden lg:flex items-center gap-10 text-base font-medium text-white/90">
          <a href="#about" className="hover:text-[#FACC15] transition duration-200">About us</a>
          <a href="#calculator" className="hover:text-[#FACC15] transition duration-200">Calculator</a>
          <a href="#testimonials" className="hover:text-[#FACC15] transition duration-200">Testimonial</a>
          <a href="#services" className="hover:text-[#FACC15] transition duration-200">Services</a>
          <a href="#contact" className="hover:text-[#FACC15] transition duration-200">Contact us</a>
        </nav>

        {/* Right Side: CTA Button */}
        <div>
          <button className="bg-[#FACC15] text-black hover:bg-[#EAB308] px-6 py-4 rounded-2xl text-base font-bold tracking-normal transition duration-200 shadow-sm whitespace-nowrap">
            Free Portfolio Check
          </button>
        </div>

      </div>
    </header>
  );
}