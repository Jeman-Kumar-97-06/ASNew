import React, { useState, useEffect, useRef } from 'react';
import ServicesAccordionSection from './Accordian';
import AssetElixirHeader from './Navbar';
import Profile from './assets/Profile_pic.png';
import Help from './assets/image-18.png';
import Thinking from './assets/image-19.png'
import Oldwoman from './assets/oldwomanmug.png'
import ManH from './assets/manheadache.png'
import WomanH from './assets/WomanHeadache.png'
import Man from './assets/manlooking.png'
import Invest from './assets/DIYinvestment.png'
import PlannRe from './assets/PlanningRetirment.png'
import Kohli from './assets/ViratKohli.png'
import vid from './assets/HelpingHand.webm'
import StatsIndicatorBar from './StatsHome';

export default function AssetElixirLandingPage() {
  const [scrollProgress, setScrollProgress] = useState(0);
  // State tracking progress specifically for the profile section scroll lift
  const [profileScrollProgress, setProfileScrollProgress] = useState(0);
  
  const sectionRef = useRef(null);
  const profileSectionRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      // 1. Parallel Cards Track Scroll Calculation
      if (sectionRef.current) {
        const rect = sectionRef.current.getBoundingClientRect();
        const windowHeight = window.innerHeight;
        const totalScrollArea = rect.height;
        const currentScrollPos = -rect.top + (windowHeight * 0.15);
        const linearProgress = Math.min(Math.max(currentScrollPos / (totalScrollArea - windowHeight), 0), 1);
        const smoothProgress = linearProgress * linearProgress * (3 - 2 * linearProgress);
        setScrollProgress(smoothProgress);
      }

      // 2. Profile Section Quote Slip Up Calculation
      if (profileSectionRef.current) {
        const rect = profileSectionRef.current.getBoundingClientRect();
        const windowHeight = window.innerHeight;
        
        // Starts tracking as soon as the top of the profile section enters the viewport baseline
        const startTarget = windowHeight * 0.2;
        const endTarget = 0;
        
        const currentProgress = (startTarget - rect.top) / (startTarget - endTarget);
        const clampedProgress = Math.min(Math.max(currentProgress, 0), 1);
        
        // Smooth out the progress tracking interpolation frame
        const smoothProfileProgress = clampedProgress * clampedProgress * (3 - 2 * clampedProgress);
        // const smoothProfileProgress = Math.pow(clampedProgress, 3);
        setProfileScrollProgress(smoothProfileProgress);
        // setProfileScrollProgress(clampedProgress)
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const testimonials = [1, 2, 3, 4, 5, 6, 7, 8];

  return (
    <div className="min-h-screen bg-white text-black text-xl antialiased w-full overflow-x-hidden">
      
      {/* 1. NAVBAR */}
      <AssetElixirHeader/>

      {/* 2. HERO SECTION */}
      <section className="relative bg-white pt-40 w-full">
        <div className="w-full px-4 sm:px-12 lg:px-20 xl:px-32 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-6 flex flex-col justify-center">
            <span className="text-s tracking-widest notoSerifBold text-black mb-4 bg-yellow-400 rounded-[2rem] inline-block p-3 self-start">
              Your Personal Financial Planner
            </span>
            <h1 className="text-[50px] sm:text-xl lg:text-[90px] xl:text-[100px] font-black tracking-tight text-black leading-none mb-6">
              With You, <br />
              <span className=" rounded-[2rem] text-[#FA9632] my-1 inline-block">Through <span className='text-black'>It All.</span></span>
            </h1>
            <p className="text-base text-xl sm:text-lg text-black max-w-xl mb-8 leading-relaxed">
              Financial advice is easy to find. What is rare is someone who first takes the time to understand your story, your responsibilities, your life, and the future you are trying to build. That is where every conversation at Asset Elixir begins<br />
              <strong className="text-black block mt-4 font-bold  tracking-wide"></strong>
            </p>
            <div className="flex flex-col sm:flex-row gap-4 items-start">
              <button className="rounded-[2rem] bg-yellow-400 text-black font-bold uppercase tracking-wider p-4 transition w-full sm:w-auto text-center">
                Book a Consultation
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 relative flex justify-center w-full">
            <div className="w-full aspect-[4/2.9] overflow-hidden relative bg-black rounded-[2rem]">
              <video
                src={`${vid}`}
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover absolute inset-0"
              />
              <div className="absolute inset-0 bg-black/5 pointer-events-none" />
            </div>
          </div>

        </div>

        {/* Featured In Bar */}
        <div className="w-full bg-[#fcf5ee] mt-20 py-12 left-0 right-0">
          <div className="w-full px-4 sm:px-12 lg:px-20 xl:px-32">
            <p className="text-xs font-black text-black/40 uppercase tracking-widest text-center mb-6">
              Featured In:
            </p>
            <div className="flex flex-wrap justify-center items-center gap-8 sm:gap-16 font-black uppercase text-lg text-black">
              <span className="border-b-2 border-black pb-1">ET Money </span>
              <span className="bg-black text-white px-2 py-0.5">The Economic Times</span>
              <span className="italic">mint</span>
              <span className="border-2 border-black px-2">moneycontrol</span>
            </div>
          </div>
        </div>
      </section>

      {/* 3. FOUNDER PROFILE SECTION */}
      <section ref={profileSectionRef} id="about" className="bg-white border-b-2 border-black w-full p-0 overflow-hidden">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-0 items-stretch">
          
          <div className="lg:col-span-7 w-full relative h-[600px] lg:h-auto min-h-[550px]">
            <img 
              src={Profile} 
              alt="Shivam Pathak - The person behind Asset Elixir"
              className="w-full h-full object-cover object-center absolute inset-0"
            />
            <div className="absolute bottom-8 left-8 sm:left-12 lg:left-20 xl:left-32 z-10 hidden sm:block pointer-events-none">
              <p className="text-white text-[60px] lg:text-[60px] font-light tracking-wide drop-shadow-md notoSerifRegular">The person behind</p>
              <h3 className="text-[#FACC15] text-[90px] lg:text-[120px] font-black uppercase tracking-tight drop-shadow-md mbb">Asset Elixir</h3>
            </div>
          </div>

          <div className="lg:col-span-5 text-black flex flex-col justify-between pt-20 pb-0 px-4 sm:pl-16 sm:pr-12 lg:pl-16 lg:pr-16 xl:pl-20 xl:pr-24">
            
            <div className="space-y-6 text-2xl sm:text-2xl leading-relaxed pt-2 text-black georgiaRegular mb-8">
              <p>
                Over the past decade, I have had the opportunity to work closely with individuals and families at different stages of life, helping them make financial decisions that fit the life they want to build. 
              </p>
              <p className="tracking-wide text-black bg-yellow-400/30 px-1 inline-block">
                One thing I have realised is that these conversations are rarely just about money.
              </p>
              <p>
                They are about family, responsibilities, future plans, and the desire to do the right things for the people who matter most.
              </p>
              <p>
                That is why I have always believed in understanding the person first, because no two lives are the same, and no two financial plans should be either.
              </p>
            </div>

            {/* Quote Card: Animated with dynamic translateY to smoothly slip up into frame on scroll */}
            <div 
              className="w-full mt-auto transition-transform duration-75 ease-out"
              style={{
                transform: `translateY(calc(180px * (1 - ${profileScrollProgress})))`,
              }}
            >
              <blockquote className="georgiaItalic text-5xl text-black bg-[#FACC15] p-10 pt-12 pb-12 rounded-t-[2.5rem] rounded-b-none relative overflow-hidden">
                <span className="absolute top-4 left-6 text-white text-[120px] font-serif opacity-90 leading-none pointer-events-none">“</span>
                <span className="absolute bottom-16 right-8 text-white text-[120px] font-serif opacity-90 leading-none pointer-events-none">”</span>
                
                <div className="relative z-10 pl-6 pr-6">
                  <p className="mb-8 leading-tight text-black font-medium">
                    The Richest People I Know Are Not The Highest Earners.
                  </p>
                  <footer className="not-italic">
                    <span className="notoSerifBold text-3xl block text-black">Shivam Pathak</span>
                    <span className="notoSerifRegular text-2xl text-black/70 block mt-1">Founder, AssetElixir <span className="text-xl font-sans font-bold text-black/50 ml-1">CFP®</span></span>
                  </footer>
                </div>
              </blockquote>
            </div>

          </div>
          
        </div>
      </section>

      {/* Trust Indicators / Stats Bar */}
      <StatsIndicatorBar/>
      
      {/* 4. SERVICES SECTION */}
      <section id="services" className="py-24 bg-white border-b-2 border-black w-full">
        <div className="w-full px-4 sm:px-12 lg:px-20 xl:px-32">
          
          <div className="mb-16 max-w-4xl">
            <span className="text-[#FA9632] notoSerifRegular inline-block rounded-[2rem] py-2 font-bold text-m tracking-wide mb-4">
              What we offer
            </span>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-black tracking-tight leading-none font-serif">
              Planning for every part of your life.
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-4 xl:col-span-3">
              <p className="text-black text-3xl sm:text-xl leading-relaxed font-serif">
                Financial decisions are connected to every part of life: your family, your 
                responsibilities, your future, and the goals you are working hard to 
                achieve. That is why our approach to financial planning is personal, 
                thoughtful, and built around what truly matters to you.
              </p>
            </div>

            <div className="lg:col-span-8 xl:col-span-9 w-full">
              <ServicesAccordionSection />
            </div>
          </div>

        </div>
      </section>

      {/* 5. PARALLEL SCROLL-DRIVEN CARD TRACK */}
      <section ref={sectionRef} className="relative w-full bg-white border-b-2 border-black h-[110vh]">
        <div className="sticky top-0 h-screen w-full flex flex-col justify-center overflow-hidden px-3 sm:px-12 lg:px-20 xl:px-32 py-12">
          
          {/* Header */}
          <div className="mb-9 max-w-4xl z-10 bg-white/90 backdrop-blur-xs py-2 rounded-xl">
            <span className="text-xl inline-block rounded-[2rem] font-black tracking-widest text-[#FA9632] block mb-2">
              Perspectives on Money & Life
            </span>
            <h2 className="text-3xl sm:text-2xl lg:text-4xl font-black text-black tracking-tight mb-1">
              Queries Handel Published on ET- Checkout
            </h2>
            <p className="text-base sm:text-xl text-black font-medium leading-relaxed">
              Thoughtful perspectives on money, markets, planning, and the decisions that shape long-term financial well-being.
            </p>
          </div>

          {/* Parallel Splitting Canvas Track */}
          <div className="relative flex items-center justify-center w-full h-[500px] mt-2">
            
            {/* Card 1: Financial Planning */}
            <div 
              className="absolute w-[310px] sm:w-[350px] h-[570px] border-4 border-black flex flex-col overflow-hidden transition-transform duration-75 ease-out bg-cover bg-center"
              style={{
                backgroundImage: `url(${Invest})`,
                transform: `translateX(calc(-115% * ${scrollProgress}))`,
                zIndex: 30,
              }}
            >
              <div className="w-full h-full bg-neutral-900/60 backdrop-blur-xs p-8 flex flex-col justify-between text-white">
                <div>
                  <h3 className="text-2xl font-black uppercase border-b border-white/20 pb-4 mb-6">Financial Planning</h3>
                  <h4 className="text-lg font-bold leading-snug mb-4">
                    Retiring with a large EPF corpus? Here's how to allocate money across fixed income and mutual funds
                  </h4>
                </div>
                <p className="text-sm text-neutral-300 leading-relaxed">
                  A thoughtful financial roadmap that brings together your income, savings, investments, responsibilities, and long-term goals into one clear direction.
                </p>
              </div>
            </div>

            {/* Card 2: Retirement Planning */}
            <div 
              className="absolute w-[310px] sm:w-[350px] h-[570px] border-4 border-black flex flex-col overflow-hidden bg-cover bg-center"
              style={{
                backgroundImage: `url(${Kohli})`,
                zIndex: 20,
              }}
            >
              <div className="w-full h-full bg-[#FACC15]/60 backdrop-blur-xs p-8 flex flex-col justify-between text-black">
                <div>
                  <h3 className="text-2xl font-black uppercase border-b border-black/20 pb-4 mb-6">Retirement Planning</h3>
                  <h4 className="text-lg font-black leading-snug mb-4">
                    What Virat Kohli's Test career teaches us about winning in personal finance?
                  </h4>
                </div>
                <p className="text-sm text-black/80 font-bold leading-relaxed">
                  We help you build a retirement strategy that supports the lifestyle, peace of mind, and financial freedom you want for the years ahead.
                </p>
              </div>
            </div>

            {/* Card 3: Wealth Planning */}
            <div 
              className="absolute w-[310px] sm:w-[350px] h-[570px] border-4 border-black flex flex-col overflow-hidden transition-transform duration-75 ease-out bg-cover bg-center"
              style={{
                backgroundImage: `url(${PlannRe})`,
                transform: `translateX(calc(115% * ${scrollProgress}))`,
                zIndex: 10,
              }}
            >
              <div className="w-full h-full bg-[#FCF5EE] backdrop-blur-xs p-8 flex flex-col justify-between text-black">
                <div>
                  <h3 className="text-2xl font-black uppercase border-b border-black/20 pb-4 mb-6">Wealth Planning</h3>
                  <h4 className="text-lg font-black leading-snug mb-4">
                    DIY investing is rising — but you still need help with your money
                  </h4>
                </div>
                <p className="text-sm text-black/80 font-bold leading-relaxed">
                  A thoughtful approach to growing and managing wealth through decisions that align with your responsibilities, future goals, and the life you want to create for yourself and your family.
                </p>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* NEW: BENTO STORY LAYOUT */}
      <section id="human-side" className="py-24 bg-[#FAF5EF] border-b-2 border-black w-full">
        <div className="w-full px-4 sm:px-12 lg:px-20 xl:px-32">
          
          <div className="mb-12 max-w-4xl">
            <span className="text-['#FA9632'] font-black tracking-widest text-xl block mb-2 notoSerifRegular">
              Human Side
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-black tracking-tight notoSerifRegular leading-tight">
              Behind every financial decision, there is a story.
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            <div className="lg:col-span-8 flex flex-col gap-6">
              
              <div 
                className="w-full h-[360px] sm:h-[400px] rounded-[2rem] bg-cover bg-center relative overflow-hidden border-2 border-black/10 shadow-[4px_4px_0px_0px_rgba(0,0,0,0.05)] flex flex-col justify-end p-6 sm:p-10 text-white group cursor-pointer transition-transform duration-500 ease-out hover:scale-[1.03]"
                style={{ backgroundImage: `url(${Thinking})` }}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                <div className="relative z-10 max-w-2xl">
                  <h3 className="text-2xl font-black font-serif mb-2 tracking-wide">The Day Work Suddenly Stops</h3>
                  <p className="text-sm text-white/80 leading-relaxed font-sans">
                    Retirement is not only about replacing income. It is about purpose, routine, identity, and learning to live differently after decades of work.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                
                <div 
                  className="w-full h-[300px] rounded-[2rem] bg-cover bg-center relative overflow-hidden border-2 border-black/10 flex flex-col justify-end p-6 text-white group cursor-pointer transition-transform duration-500 ease-out hover:scale-[1.03]"
                  style={{ backgroundImage: `url(${Man})` }}
                >
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
                  <div className="relative z-10">
                    <h3 className="text-lg font-black font-serif mb-1 tracking-wide">The Day Work Suddenly Stops</h3>
                    <p className="text-xs text-white/70 leading-normal font-sans line-clamp-3">
                      Retirement is not only about replacing income. It is about purpose, routine, identity, and learning to live differently after decades of work.
                    </p>
                  </div>
                </div>

                <div 
                  className="w-full h-[300px] rounded-[2rem] bg-cover bg-center relative overflow-hidden border-2 border-black/10 flex flex-col justify-end p-6 text-white group cursor-pointer transition-transform duration-500 ease-out hover:scale-[1.03]"
                  style={{ backgroundImage: `url(${Oldwoman})` }}
                >
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
                  <div className="relative z-10">
                    <h3 className="text-lg font-black font-serif mb-1 tracking-wide">The Day Work Suddenly Stops</h3>
                    <p className="text-xs text-white/70 leading-normal font-sans line-clamp-3">
                      Retirement is not only about replacing income. It is about purpose, routine, identity, and learning to live differently after decades of work.
                    </p>
                  </div>
                </div>

              </div>

            </div>

            <div className="lg:col-span-4 flex flex-col sm:grid sm:grid-cols-2 lg:flex lg:flex-col gap-6">
              
              <div 
                className="w-full h-[330px] lg:h-[340px] rounded-[2rem] bg-cover bg-center relative overflow-hidden border-2 border-black/10 flex flex-col justify-end p-6 text-white group cursor-pointer transition-transform duration-500 ease-out hover:scale-[1.03]"
                style={{ backgroundImage: `url(${WomanH})` }}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
                <div className="relative z-10">
                  <h3 className="text-lg font-black font-serif mb-1 tracking-wide">The Day Work Suddenly Stops</h3>
                  <p className="text-xs text-white/70 leading-normal font-sans line-clamp-4">
                    Retirement is not only about replacing income. It is about purpose, routine, identity, and learning to live differently after decades of work.
                  </p>
                </div>
              </div>

              <div 
                className="w-full h-[330px] lg:h-[340px] rounded-[2rem] bg-cover bg-center relative overflow-hidden border-2 border-black/10 flex flex-col justify-end p-6 text-white group cursor-pointer transition-transform duration-500 ease-out hover:scale-[1.03]"
                style={{ backgroundImage: `url(${ManH})`}}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
                <div className="relative z-10">
                  <h3 className="text-lg font-black font-serif mb-1 tracking-wide">The Day Work Suddenly Stops</h3>
                  <p className="text-xs text-white/70 leading-normal font-sans line-clamp-4">
                    Retirement is not only about replacing income. It is about purpose, routine, identity, and learning to live differently after decades of work.
                  </p>
                </div>
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* 6. PERSPECTIVES / INSIGHTS SECTION */}
      <section id="insights" className="py-24 bg-white border-b-2 border-black w-full">
        <div className="w-full px-4 sm:px-12 lg:px-20 xl:px-32">
          
          <div className="mb-12">
            <div>
              <span className="text-xl tracking-widest text-[#FA9632] rounded-[2rem] block mb-2 self-start max-w-max notoSerifRegular">Perspectives on Money & Life</span>
              <h2 className="text-3xl font-black mb-1 text-black tracking-tight notoSerifRegular">Thoughtful Perspectives</h2>
            </div>
            <p className="text-black text-m font-medium max-w-full mt-4 md:mt-0 georgiaRegular">
              Thoughtful perspectives on money, markets, planning, and the decisions that shape long-term financial well-being.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <article className="rounded-[1.25rem] group cursor-pointer border-2 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
              <div className="aspect-[16/10] w-full bg-black/5 border border-black mb-4 relative">
                <div className="absolute top-3 left-3 bg-black text-white px-2 py-0.5 text-[10px] font-black uppercase tracking-wider">Retirement Planning</div>
              </div>
              <h3 className="text-base font-black uppercase text-black group-hover:bg-yellow-400 transition line-clamp-2">
                Retiring with a large EPF corpus? Here's how to allocate money across fixed Income and mutual funds
              </h3>
            </article>

            <article className="rounded-[1.25rem] group cursor-pointer border-2 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
              <div className="aspect-[16/10] w-full bg-black/5 border border-black mb-4 relative">
                <div className="absolute top-3 left-3 bg-black text-white px-2 py-0.5 text-[10px] font-black uppercase tracking-wider">Wealth Planning</div>
              </div>
              <h3 className="text-base font-black uppercase text-black group-hover:bg-yellow-400 transition line-clamp-2">
                What Virat Kohli's Test career teaches us about winning in personal finance?
              </h3>
            </article>

            <article className="rounded-[1.25rem] group cursor-pointer border-2 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
              <div className="aspect-[16/10] w-full bg-black/5 border border-black mb-4 relative">
                <div className="absolute top-3 left-3 bg-black text-white px-2 py-0.5 text-[10px] font-black uppercase tracking-wider">Financial Planning</div>
              </div>
              <h3 className="text-base font-black uppercase text-black group-hover:bg-yellow-400 transition line-clamp-2">
                DIY investing is rising—but you still need help with your money
              </h3>
            </article>
          </div>
        </div>
      </section>

      {/* 7. TESTIMONIALS */}
      <section id="testimonials" className="py-24 bg-white text-white w-full overflow-hidden">
        <div className="w-full px-4 sm:px-12 lg:px-20 xl:px-32 mb-16">
          <div className="max-w-3xl">
            <span className="text-xl font-black tracking-widest text-[#FA9632] block mb-2">What Clients Say</span>
            <h2 className="text-3xl font-black text-black notoSerifRegular tracking-tight sm:text-4xl">People we have had the privilege of working with.</h2>
            <p className="text-black mt-4 text-xl sm:text-xl leading-relaxed">
              Our measure of success is simple—whether the people we work with feel more confident, more prepared, and more at ease about the future they are building. The relationships we build are long-term.
            </p>
          </div>
        </div>

        <div className="relative flex w-full overflow-x-hidden ">
          <div className="flex gap-8 animate-ticker-reverse whitespace-nowrap min-w-full px-4">
            {testimonials.concat(testimonials).map((item, index) => (
              <div 
                key={`track1-${index}`} 
                className="w-[350px] sm:w-[400px] shrink-0 rounded-[1.25rem] bg-black border-2 border-white/20 p-8 flex flex-col justify-between whitespace-normal group hover:scale-[1.02] transition-transform duration-300"
              >
                <p className="text-white leading-relaxed mb-8 text-sm sm:text-base">
                  "As a busy surgeon, financial planning and saving were always at the bottom of my priority list due to time constraints. Although I wanted to save, I could never find the time to organize my finances."
                </p>
                <div>
                  <p className="text-m font-bold bg-black tracking-wider max-w-max rounded">Surgeon</p>
                  <h4 className="font-black text-white text-sm tracking-wide mt-2">Kharghar, Navi Mumbai</h4>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. BOTTOM CTA SECTION */}
      <section id="contact" className="py-24 bg-white border-t border-black w-full">
        <div className="w-full px-4 sm:px-12 lg:px-20 xl:px-32">
          
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6 mb-12">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-black leading-tight max-w-2xl">
              Ready to find your <br />Financial elixir?
            </h2>
            <div className="shrink-0">
              <button className="bg-[#FACC15] text-black hover:bg-[#EAB308] px-8 py-4 rounded-[1.25rem] text-lg font-bold tracking-normal transition duration-200 shadow-sm whitespace-nowrap">
                Book a Free Consultation
              </button>
            </div>
          </div>

          <div className="space-y-6 text-base sm:text-lg lg:text-xl font-medium text-black/90 max-w-6xl leading-relaxed">
            <p>
              Wherever you are in life, a thoughtful conversation about your goals, your responsibilities, and the future you want to build is always a good place to start. We would love to be part of that journey with you.
            </p>
            <p>
              If you are looking for guidance that feels personal, honest, and built around your life, we would be glad to connect.
            </p>
          </div>

        </div>
      </section>

      {/* 9. FOOTER */}
      <footer className="bg-black text-white/60 pt-16 pb-8 w-full">
        <div className="w-full px-4 sm:px-12 lg:px-20 xl:px-32 grid grid-cols-1 md:grid-cols-12 gap-12 mb-12">
          
          <div className="md:col-span-4">
            <span className="text-xl font-black text-white tracking-tight block mb-3 uppercase">Asset Elixir</span>
            <p className="text-xl text-white/70 leading-relaxed max-w-sm mb-4">
              Thoughtful financial guidance built around your life, your responsibilities, and the future you are working toward.
            </p>
            <span className="inline-block text-xs uppercase font-black tracking-widest text-black bg-yellow-400 px-2.5 py-1 rounded">
              SEBI Registered Investment Adviser
            </span>
          </div>

          <div className="md:col-span-2">
            <h5 className="text-m font-black uppercase tracking-wider text-white mb-4">Links</h5>
            <ul className="space-y-2 text-m">
              <li><a href="#about" className="hover:text-yellow-400 transition">About Us</a></li>
              <li><a href="#services" className="hover:text-yellow-400 transition">Services</a></li>
              <li><a href="#insights" className="hover:text-yellow-400 transition">Financial Insights</a></li>
              <li><a href="#" className="hover:text-yellow-400 transition">Free Portfolio Review</a></li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h5 className="text-m font-black uppercase tracking-wider text-white mb-4">Services Matrix</h5>
            <ul className="space-y-2 text-m">
              <li>Wealth Planning</li>
              <li>Investment Strategy</li>
              <li>Protection Planning</li>
              <li>Retirement Planning</li>
              <li>Tax Optimisation</li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h5 className="text-m font-black uppercase tracking-wider text-white mb-4">Contact Info</h5>
            <ul className="space-y-2 text-m text-white/80">
              <li className="font-black text-yellow-400 text-m tracking-wide">+91 70210 89870</li>
              <li>assetelixir@gmail.com </li>
              <li className="text-white/60 leading-normal mt-2">
                B Wing, Arihant Aura, 201<br />
                Thane - Belapur Rd, Turbhe MIDC,<br />
                Turbhe, Navi Mumbai, MH 400703
              </li>
            </ul>
          </div>

        </div>

        <div className="w-full px-4 sm:px-12 lg:px-20 xl:px-32 pt-8 border-t border-white/10 text-center md:flex md:justify-between md:items-center text-[10px] uppercase font-bold tracking-wider text-white/40">
          <p>&copy; {new Date().getFullYear()} Asset Elixir. All rights reserved.</p>
          <p className="mt-2 md:mt-0">
            SEBI Reg. No. INAXXXXXXXXXX &bull; Fiduciary Standard Advisory
          </p>
        </div>
      </footer>

      {/* Global CSS Injection for Ticker Animations */}
      <style>{`
        @keyframes ticker-reverse {
          0% { transform: translateX(-50%); }
          100% { transform: translateX(0%); }
        }
        .animate-ticker-reverse {
          animation: ticker-reverse 45s linear infinite;
        }
        .animate-ticker-reverse:hover {
          animation-play-state: paused;
        }
        .mask-gradient {
          mask-image: linear-gradient(to right, transparent, white 15%, white 85%, transparent);
          -webkit-mask-image: linear-gradient(to right, transparent, white 15%, white 85%, transparent);
        }
      `}</style>

    </div>
  );
}