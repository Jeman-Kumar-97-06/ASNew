// import React from 'react';
// import AssetElixirHeader from './Navbar';
// import i01 from './assets/01.jpg';
// import i02 from './assets/02.jpg';
// import i03 from './assets/03.jpg';
// import i04 from './assets/04.jpg';
// import i05 from './assets/05.jpg';
// import i06 from './assets/06.jpg';
// import i07 from './assets/07.jpg';
// import i08 from './assets/08.jpg';
// import i09 from './assets/09.jpg';
// import i10 from './assets/10.jpg';
// import i11 from './assets/11.jpg';
// import i12 from './assets/12.jpg';

// export default function HumanSidePage() {
//   // Replace these placeholder strings with your actual image imports or asset paths
//   const cardImages = {
//     card1: i01,
//     card2: i02,
//     card3: i03,
//     card4: i04,
//     card5: i05,
//     card6: i06,
//     card7: i07,
//     card8: i08,
//     card9: i09,
//     card10: i10,
//     card11: i11,
//     card12: i12,
//   };

//   return (
//     <div className="min-h-screen bg-white text-black text-xl antialiased w-full overflow-x-hidden">
//       {/* 1. NAVBAR */}
//       <AssetElixirHeader />

//       {/* 2. PAGE HERO HEADER */}
//       <section className="pt-36 sm:pt-40 pb-12 bg-white w-full">
//         <div className="w-full px-4 sm:px-8 lg:px-12 xl:px-16">
//           <button className="bg-[#FACC15] text-black hover:bg-[#EAB308] px-10 py-3 mb-10 rounded-full text-[20px] font-bold transition shadow-sm">
//             Explore the Human Side
//           </button>
//           <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-black notoSerifBold leading-tight mb-4">
//             Behind every <span className="text-[#FACC15]">financial decision</span>, there is a story.
//           </h1>
//           <p className="text-lg sm:text-xl text-black max-w-full georgiaBold leading-relaxed">
//             Money often becomes a reflection of the lives we lead, the responsibilities we carry, and the future we hope to create. These are some of the questions, concerns, and experiences that many people quietly carry through different stages of life.
//           </p>
//         </div>
//       </section>

//       {/* 3. HUMAN SIDE STORIES GRID */}
//       <section className="py-8 pb-24 bg-white border-b-2 border-black w-full">
//         <div className="w-full px-4 sm:px-8 lg:px-12 xl:px-16">
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
            
//             {/* Card 1 */}
//             <div 
//               className="w-full min-h-[380px] rounded-[2rem] bg-cover bg-center relative overflow-hidden flex flex-col justify-end p-6 text-white group cursor-pointer transition-transform duration-300 hover:scale-[1.01]"
//               style={{ backgroundImage: `url(${cardImages.card1})` }}
//             >
//               <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
//               <div className="relative z-10">
//                 <h3 className="text-xl font-black notoSerifBold mb-2 leading-tight">
//                   I Still Regret That Financial Decision. How Do I Move Forward?
//                 </h3>
//                 <p className="text-sm text-white/80 georgiaRegular leading-relaxed">
//                   A bad investment, delayed decisions, or missed opportunities can leave emotional scars that last far longer than the financial loss itself.
//                 </p>
//               </div>
//             </div>

//             {/* Card 2 */}
//             <div 
//               className="w-full min-h-[380px] rounded-[2rem] bg-cover bg-center relative overflow-hidden flex flex-col justify-end p-6 text-white group cursor-pointer transition-transform duration-300 hover:scale-[1.01]"
//               style={{ backgroundImage: `url(${cardImages.card2})` }}
//             >
//               <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
//               <div className="relative z-10">
//                 <h3 className="text-xl font-black notoSerifBold mb-2 leading-tight">
//                   "I Don't Want My Children to Compromise Like I Did."
//                 </h3>
//               </div>
//             </div>

//             {/* Card 3 */}
//             <div 
//               className="w-full min-h-[380px] rounded-[2rem] bg-cover bg-center relative overflow-hidden flex flex-col justify-end p-6 text-white group cursor-pointer transition-transform duration-300 hover:scale-[1.01]"
//               style={{ backgroundImage: `url(${cardImages.card3})` }}
//             >
//               <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
//               <div className="relative z-10">
//                 <h3 className="text-xl font-black notoSerifBold mb-2 leading-tight">
//                   "I Lost Everything Once. Can I Rebuild My Life Again?"
//                 </h3>
//               </div>
//             </div>

//             {/* Card 4 */}
//             <div 
//               className="w-full min-h-[380px] rounded-[2rem] bg-cover bg-center relative overflow-hidden flex flex-col justify-end p-6 text-white group cursor-pointer transition-transform duration-300 hover:scale-[1.01]"
//               style={{ backgroundImage: `url(${cardImages.card4})` }}
//             >
//               <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
//               <div className="relative z-10">
//                 <h3 className="text-xl font-black notoSerifBold mb-2 leading-tight">
//                   "I Earn Well. Why Does Money Still Feel Tight?"
//                 </h3>
//                 <p className="text-sm text-white/80 georgiaRegular leading-relaxed">
//                   Retirement is not only about replacing income. It is about purpose, routine, identity, and learning to live differently after decades of work.
//                 </p>
//               </div>
//             </div>

//             {/* Card 5 */}
//             <div 
//               className="w-full min-h-[380px] rounded-[2rem] bg-cover bg-center relative overflow-hidden flex flex-col justify-end p-6 text-white group cursor-pointer transition-transform duration-300 hover:scale-[1.01]"
//               style={{ backgroundImage: `url(${cardImages.card5})` }}
//             >
//               <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
//               <div className="relative z-10">
//                 <h3 className="text-xl font-black notoSerifBold mb-2 leading-tight">
//                   "I've Always Managed Everything Alone. What Happens If I'm Not There?"
//                 </h3>
//                 <p className="text-sm text-white/80 georgiaRegular leading-relaxed">
//                   Managing finances alone can feel overwhelming. But what happens when there is no one else to take charge?
//                 </p>
//               </div>
//             </div>

//             {/* Card 6 */}
//             <div 
//               className="w-full min-h-[380px] rounded-[2rem] bg-cover bg-center relative overflow-hidden flex flex-col justify-end p-6 text-white group cursor-pointer transition-transform duration-300 hover:scale-[1.01]"
//               style={{ backgroundImage: `url(${cardImages.card6})` }}
//             >
//               <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
//               <div className="relative z-10">
//                 <h3 className="text-xl font-black notoSerifBold mb-2 leading-tight">
//                   "I Have Worked All My Life. Can I Finally Take That Vacation Now?"
//                 </h3>
//                 <p className="text-sm text-white/80 georgiaRegular leading-relaxed">
//                   Retirement is not only about replacing income. It is about purpose, routine, identity, and learning to live differently after decades of work.
//                 </p>
//               </div>
//             </div>

//             {/* Card 7 */}
//             <div 
//               className="w-full min-h-[380px] rounded-[2rem] bg-cover bg-center relative overflow-hidden flex flex-col justify-end p-6 text-white group cursor-pointer transition-transform duration-300 hover:scale-[1.01]"
//               style={{ backgroundImage: `url(${cardImages.card7})` }}
//             >
//               <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
//               <div className="relative z-10">
//                 <h3 className="text-xl font-black notoSerifBold mb-2 leading-tight">
//                   "I Don't Want My Children to Compromise Like I Did."
//                 </h3>
//               </div>
//             </div>

//             {/* Card 8 */}
//             <div 
//               className="w-full min-h-[380px] rounded-[2rem] bg-cover bg-center relative overflow-hidden flex flex-col justify-end p-6 text-white group cursor-pointer transition-transform duration-300 hover:scale-[1.01]"
//               style={{ backgroundImage: `url(${cardImages.card8})` }}
//             >
//               <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
//               <div className="relative z-10">
//                 <h3 className="text-xl font-black notoSerifBold mb-2 leading-tight">
//                   "Everyone Thinks I Am Successful. Then Why Am I So Stressed?"
//                 </h3>
//               </div>
//             </div>

//             {/* Card 9 */}
//             <div 
//               className="w-full min-h-[380px] rounded-[2rem] bg-cover bg-center relative overflow-hidden flex flex-col justify-end p-6 text-white group cursor-pointer transition-transform duration-300 hover:scale-[1.01]"
//               style={{ backgroundImage: `url(${cardImages.card9})` }}
//             >
//               <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
//               <div className="relative z-10">
//                 <h3 className="text-xl font-black notoSerifBold mb-2 leading-tight">
//                   "I Can't Handle This Work Pressure Anymore. Can I Retire?"
//                 </h3>
//                 <p className="text-sm text-white/80 georgiaRegular leading-relaxed">
//                   Retirement is not only about replacing income. It is about purpose, routine, identity, and learning to live differently after decades of work.
//                 </p>
//               </div>
//             </div>

//             {/* Card 10 */}
//             <div 
//               className="w-full min-h-[380px] rounded-[2rem] bg-cover bg-center relative overflow-hidden flex flex-col justify-end p-6 text-white group cursor-pointer transition-transform duration-300 hover:scale-[1.01]"
//               style={{ backgroundImage: `url(${cardImages.card10})` }}
//             >
//               <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
//               <div className="relative z-10">
//                 <h3 className="text-xl font-black notoSerifBold mb-2 leading-tight">
//                   "I Chose Not to Marry. Can I Still Build a Secure Future?"
//                 </h3>
//               </div>
//             </div>

//             {/* Card 11 */}
//             <div 
//               className="w-full min-h-[380px] rounded-[2rem] bg-cover bg-center relative overflow-hidden flex flex-col justify-end p-6 text-white group cursor-pointer transition-transform duration-300 hover:scale-[1.01]"
//               style={{ backgroundImage: `url(${cardImages.card11})` }}
//             >
//               <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
//               <div className="relative z-10">
//                 <h3 className="text-xl font-black notoSerifBold mb-2 leading-tight">
//                   "Work Was My Identity. Who Am I Without It?"
//                 </h3>
//               </div>
//             </div>

//             {/* Card 12 */}
//             <div 
//               className="w-full min-h-[380px] rounded-[2rem] bg-cover bg-center relative overflow-hidden flex flex-col justify-end p-6 text-white group cursor-pointer transition-transform duration-300 hover:scale-[1.01]"
//               style={{ backgroundImage: `url(${cardImages.card12})` }}
//             >
//               <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
//               <div className="relative z-10">
//                 <h3 className="text-xl font-black notoSerifBold mb-2 leading-tight">
//                   "The Day Work Suddenly Stops"
//                 </h3>
//                 <p className="text-sm text-white/80 georgiaRegular leading-relaxed">
//                   Retirement is not only about replacing income. It is about purpose, routine, identity, and learning to live differently after decades of work.
//                 </p>
//               </div>
//             </div>

//           </div>
//         </div>
//       </section>

//       {/* 4. FOOTER */}
//       <footer className="bg-black text-white/60 pt-16 pb-8 w-full">
//         <div className="w-full px-4 sm:px-8 lg:px-12 xl:px-16 grid grid-cols-1 md:grid-cols-12 gap-12 mb-12">
          
//           <div className="md:col-span-4">
//             <span className="text-2xl font-black text-white tracking-tight block mb-2 uppercase">Asset Elixir</span>
//             <p className="text-lg text-yellow-400 font-bold mb-4">With You, Through It All.</p>
//             <p className="text-base text-white/70 leading-relaxed max-w-sm mb-4">
//               Thoughtful financial guidance built around your life, your responsibilities, and the future you are working toward.
//             </p>
//             <span className="inline-block text-xs uppercase font-black tracking-widest text-black bg-yellow-400 px-2.5 py-1 rounded">
//               SEBI Registered Investment Adviser
//             </span>
//           </div>

//           <div className="md:col-span-2">
//             <h5 className="text-sm font-black uppercase tracking-wider text-white mb-4">Links</h5>
//             <ul className="space-y-2 text-sm">
//               <li><a href="#about" className="hover:text-yellow-400 transition">About Us</a></li>
//               <li><a href="#services" className="hover:text-yellow-400 transition">Services</a></li>
//               <li><a href="#insights" className="hover:text-yellow-400 transition">Financial Insights</a></li>
//               <li><a href="#calculators" className="hover:text-yellow-400 transition">Calculators</a></li>
//               <li><a href="#" className="hover:text-yellow-400 transition">Free Portfolio Review</a></li>
//               <li><a href="#" className="hover:text-yellow-400 transition">Book a Free Call</a></li>
//             </ul>
//           </div>

//           <div className="md:col-span-3">
//             <h5 className="text-sm font-black uppercase tracking-wider text-white mb-4">Services</h5>
//             <ul className="space-y-2 text-sm text-white/80">
//               <li>Wealth Planning</li>
//               <li>Investment Strategy</li>
//               <li>Protection Planning</li>
//               <li>Retirement Planning</li>
//               <li>Tax Optimisation</li>
//             </ul>
//           </div>

//           <div className="md:col-span-3">
//             <h5 className="text-sm font-black uppercase tracking-wider text-white mb-4">Contact Info</h5>
//             <ul className="space-y-2 text-sm text-white/80">
//               <li className="font-black text-yellow-400 text-base tracking-wide">+91 70210 89870</li>
//               <li>assetelixir@gmail.com</li>
//               <li className="text-white/60 leading-normal mt-2">
//                 B Wing, Arihant Aura, 201,<br />
//                 Thane - Belapur Rd, Turbhe MIDC,<br />
//                 Turbhe, Navi Mumbai, MH 400703
//               </li>
//             </ul>
//           </div>

//         </div>

//         <div className="w-full px-4 sm:px-8 lg:px-12 xl:px-16 pt-8 border-t border-white/10 text-center md:flex md:justify-between md:items-center text-[10px] uppercase font-bold tracking-wider text-white/40">
//           <p>&copy; 2026 Asset Elixir. All rights reserved.</p>
//           <p className="mt-2 md:mt-0">
//             SEBI Registered Investment Adviser Reg. No. INAXXXXXXXXXX
//           </p>
//         </div>
//       </footer>
//     </div>
//   );
// }

import React from 'react';
import AssetElixirHeader from './Navbar';
import i01 from './assets/01.jpg';
import i02 from './assets/02.jpg';
import i03 from './assets/03.jpg';
import i04 from './assets/04.jpg';
import i05 from './assets/05.jpg';
import i06 from './assets/06.jpg';
import i07 from './assets/07.jpg';
import i08 from './assets/08.jpg';
import i09 from './assets/09.jpg';
import i10 from './assets/10.jpg';
import i11 from './assets/11.jpg';
import i12 from './assets/12.jpg';
import i13 from './assets/image-19.png'
import Footer from './Footer';

export default function HumanSidePage() {
  const cardImages = {
    card1:  i13,
    card2:  i03,
    card3:  i02,
    card4:  i04,
    card5:  i05,
    card6:  i06,
    card7:  i07,
    card8:  i08,
    card9:  i09,
    card10: i10,
    card11: i11,
    card12: i12,
    card13: i01
  };

  return (
    <div className="min-h-screen bg-white text-black text-xl antialiased w-full overflow-x-hidden">
      {/* 1. NAVBAR */}
      <AssetElixirHeader />

      {/* 2. PAGE HERO HEADER (CENTERED MATCHING PDF) */}
      <section className="pt-36 sm:pt-44 pb-12 bg-white w-full text-center">
        <div className="w-full px-4 sm:px-8 lg:px-12 xl:px-16 max-w-full mx-auto flex flex-col items-center">
          <span className="inline-block bg-[#FACC15] text-black font-bold text-sm sm:text-base px-6 py-2 rounded-full mb-6 shadow-xs">
            Explore the Human Side
          </span>
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-black notoSerifBold leading-tight mb-4">
            Behind every <span className="text-[#FACC15]">financial decision</span>, there is a story.
          </h1>
          <p className="text-[24px] sm:text-[24px] text-black georgiaBold max-w-7xl leading-relaxed mb-2">
            Money often becomes a reflection of the lives we lead, the responsibilities we carry, and the future we hope to create. These are some of the questions, concerns, and experiences that many people quietly carry through different stages of life.
          </p>
        </div>
      </section>

      {/* 3. HUMAN SIDE STORIES BESPOKE BENTO GRID */}
      <section className="py-8 pb-24 bg-white border-b-2 border-black w-full">
        <div className="w-full px-4 sm:px-8 lg:px-12 xl:px-16 max-w-full mx-auto space-y-6">
          
          {/* SECTION BLOCK 1: Row 1 & 2 */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Left Column (2 Cols wide on desktop) */}
            <div className="md:col-span-2 flex flex-col gap-6">
              {/* Card 1 (Wide) */}
              <div 
                className="cursor-pointer transition-transform duration-500 ease-out hover:scale-[1.02] w-full h-[460px] sm:h-[480px] rounded-[1.5rem] bg-cover bg-center relative overflow-hidden flex flex-col justify-end p-6 text-white group cursor-pointer shadow-sm"
                style={{ backgroundImage: `url(${cardImages.card1})` }}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
                <div className="relative z-10">
                  <h3 className="text-lg sm:text-3xl notoSerifBold mb-1 leading-tight text-white">
                    "I Still Regret That Financial Decision. How Do I Move Forward?"
                  </h3>
                  <p className="text-[17px] sm:text-[17px] text-white georgiaRegular leading-relaxed">
                    A bad investment, delayed decisions, or missed opportunities can leave emotional scars that last far longer than the financial loss itself.
                  </p>
                </div>
              </div>

              {/* Sub-row: Card 3 & 4 */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Card 3 */}
                <div 
                  className="cursor-pointer transition-transform duration-500 ease-out hover:scale-[1.02] w-full h-[400px] rounded-[1.5rem] bg-cover bg-center relative overflow-hidden flex flex-col justify-end p-5 text-white group cursor-pointer shadow-sm"
                  style={{ backgroundImage: `url(${cardImages.card3})` }}
                >
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
                  <div className="relative z-10">
                    <h3 className="text-3xl sm:text-3xl font-bold notoSerifBold leading-tight text-white">
                      "I Don't Want My Children to Compromise Like I Did."
                    </h3>
                    <p className="text-[17px] sm:text-[17px] text-white georgiaRegular leading-relaxed">
                      Financial losses can take away more than money. They can shake confidence, identity, and hope.
                    </p>
                  </div>
                </div>

                {/* Card 4 */}
                <div 
                  className="cursor-pointer transition-transform duration-500 ease-out hover:scale-[1.02] w-full h-[400px] rounded-[1.5rem] bg-cover bg-center relative overflow-hidden flex flex-col justify-end p-5 text-white group cursor-pointer shadow-sm"
                  style={{ backgroundImage: `url(${cardImages.card4})` }}
                >
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
                  <div className="relative z-10">
                    <h3 className="text-3xl sm:text-3xl font-bold notoSerifBold leading-tight text-white">
                      "I Lost Everything Once. Can I Rebuild My Life Again?"
                    </h3>
                    <p className="text-[17px] sm:text-[17px] text-white georgiaRegular leading-relaxed">
                      Losing it all doesn't just empty a bank account — it can quietly convince a person that starting over is no longer possible for them.  
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Card 2 (Tall spanning 1 column) */}
            <div className="md:col-span-1">
              <div 
                className="cursor-pointer transition-transform duration-500 ease-out hover:scale-[1.02] w-full h-full min-h-[380px] sm:min-h-[506px] rounded-[1.5rem] bg-cover bg-center relative overflow-hidden flex flex-col justify-end p-6 text-white group cursor-pointer shadow-sm"
                style={{ backgroundImage: `url(${cardImages.card2})` }}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
                <div className="relative z-10">
                  <h3 className="text-3xl sm:text-3xl font-bold notoSerifBold mb-2 leading-tight text-white">
                    "I Earn Well. Why Does Money Still Feel Tight?"
                  </h3>
                  <p className="text-[17px] sm:text-[17px] text-white georgiaRegular leading-relaxed">
                    Earning more without a structure in place doesn't solve the problem - it just makes the gap between income and peace feel more confusing.
                  </p>
                </div>
              </div>
            </div>

          </div>

          {/* SECTION BLOCK 2: Row 3 (Card 5 Wide + Card 6 Standard) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Card 5 (2 Cols Wide) */}
            <div className="md:col-span-2">
              <div 
                className="cursor-pointer transition-transform duration-500 ease-out hover:scale-[1.02] w-full h-[460px] sm:h-[460px] rounded-[1.5rem] bg-cover bg-center relative overflow-hidden flex flex-col justify-end p-6 text-white group cursor-pointer shadow-sm"
                style={{ backgroundImage: `url(${cardImages.card5})` }}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
                <div className="relative z-10">
                  <h3 className="text-3xl sm:text-3xl font-bold notoSerifBold mb-2 leading-tight text-white">
                    "I've Always Managed Everything Alone. What Happens If I'm Not There?"
                  </h3>
                  <p className="text-[17px] sm:text-[17px] text-white georgiaRegular leading-relaxed">
                    Being the strong one for everyone else can mean being the one person whose own future was never fully planned for.
                  </p>
                </div>
              </div>
            </div>

            {/* Card 6 (1 Col) */}
            <div className="md:col-span-1">
              <div 
                className="cursor-pointer transition-transform duration-500 ease-out hover:scale-[1.02] w-full h-[460px] sm:h-[460px] rounded-[1.5rem] bg-cover bg-center relative overflow-hidden flex flex-col justify-end p-6 text-white group cursor-pointer shadow-sm"
                style={{ backgroundImage: `url(${cardImages.card6})` }}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
                <div className="relative z-10">
                  <h3 className="text-3xl sm:text-3xl font-bold notoSerifBold mb-2 leading-tight text-white">
                    "I Have Worked All My Life. Can I Finally Take That Vacation Now?"
                  </h3>
                  <p className="text-[17px] sm:text-[17px] text-white georgiaRegular leading-relaxed">
                    Decades of discipline can make spending feel wrong - even when you've already earned the right to enjoy what you built.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* SECTION BLOCK 3: Row 4 & 5 */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Left Column: Card 7 (Tall spanning 1 column) */}
            <div className="md:col-span-1">
              <div 
                className="cursor-pointer transition-transform duration-500 ease-out hover:scale-[1.02] w-full h-full min-h-[1000px] sm:min-h-[1000px] rounded-[1.5rem] bg-cover bg-center relative overflow-hidden flex flex-col justify-end p-6 text-white group cursor-pointer shadow-sm"
                style={{ backgroundImage: `url(${cardImages.card7})` }}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
                <div className="relative z-10">
                  <h3 className="text-3xl sm:text-3xl font-bold notoSerifBold mb-2 leading-tight text-white">
                    "I Can't Handle This Work Pressure Anymore. Can I Retire?"
                  </h3>
                  <p className="text-[17px] sm:text-[17px] text-white georgiaRegular leading-relaxed">
                    A career built on sacrifice can quietly become a prison - and most people don't realise they may already have the key to leave.  
                  </p>
                </div>
              </div>
            </div>

            {/* Right Column (2 Cols: Card 8, 9, 10) */}
            <div className="md:col-span-2 flex flex-col gap-6">
              {/* Row: Card 8 & 9 */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Card 8 */}
                <div 
                  className="cursor-pointer transition-transform duration-500 ease-out hover:scale-[1.02] w-full h-[500px] rounded-[1.5rem] bg-cover bg-center relative overflow-hidden flex flex-col justify-end p-5 text-white group cursor-pointer shadow-sm"
                  style={{ backgroundImage: `url(${cardImages.card8})` }}
                >
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
                  <div className="relative z-10">
                    <h3 className="text-3xl sm:text-3xl font-bold notoSerifBold leading-tight text-white">
                      "I Don't Want My Children to Compromise Like I Did."
                    </h3>
                    <p className="text-[17px] sm:text-[17px] text-white georgiaRegular leading-relaxed">
                      The deepest financial fear of a self-made parent is not poverty - it is watching their children carry the same weight they once carried alone.
                    </p>
                  </div>
                </div>

                {/* Card 9 */}
                <div 
                  className="cursor-pointer transition-transform duration-500 ease-out hover:scale-[1.02] w-full h-[500px] rounded-[1.5rem] bg-cover bg-center relative overflow-hidden flex flex-col justify-end p-5 text-white group cursor-pointer shadow-sm"
                  style={{ backgroundImage: `url(${cardImages.card9})` }}
                >
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
                  <div className="relative z-10">
                    <h3 className="text-3xl sm:text-3xl font-bold notoSerifBold leading-tight text-white">
                      "Everyone Thinks I Am Successful. Then Why Am I So Stressed?"
                    </h3>
                    <p className="text-[17px] sm:text-[17px] text-white georgiaRegular leading-relaxed">
                      A high income with no financial structure doesn't build security - it builds a more expensive version of the same anxiety.
                    </p>
                  </div>
                </div>
              </div>

              {/* Row: Card 10 */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div 
                  className="cursor-pointer transition-transform duration-500 ease-out hover:scale-[1.02] w-full h-[500px] rounded-[1.5rem] bg-cover bg-center relative overflow-hidden flex flex-col justify-end p-5 text-white group cursor-pointer shadow-sm"
                  style={{ backgroundImage: `url(${cardImages.card10})` }}
                >
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
                  <div className="relative z-10">
                    <h3 className="text-3xl sm:text-3xl font-bold notoSerifBold leading-tight text-white">
                      "I Chose Not to Marry. Can I Still Build a Secure Future?"
                    </h3>
                    <p className="text-[17px] sm:text-[17px] text-white georgiaRegular leading-relaxed">
                      Building a financially secure life alone is entirely possible - but it requires a plan designed for one, not a couples plan with a name crossed out.  
                    </p>
                  </div>
                </div>

                <div 
                  className="cursor-pointer transition-transform duration-500 ease-out hover:scale-[1.02] w-full h-[500px] rounded-[1.5rem] bg-cover bg-center relative overflow-hidden flex flex-col justify-end p-5 text-white group cursor-pointer shadow-sm"
                  style={{ backgroundImage: `url(${cardImages.card11})` }}
                >
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
                  <div className="relative z-10">
                    <h3 className="text-3xl sm:text-3xl font-bold notoSerifBold leading-tight text-white">
                      "Work was my identity. Who am I without it?"
                    </h3>
                    <p className="text-[17px] sm:text-[17px] text-white georgiaRegular leading-relaxed">
                      Retirement is not only about replacing income - it is about purpose, routine, identity, and learning to live differently after decades of work.  
                    </p>
                  </div>
                </div>
              </div>
            </div>

          </div>

          {/* SECTION BLOCK 4: Row 6 (Bottom Split 50/50 Cards) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Card 11 */}
            <div 
              className="cursor-pointer transition-transform duration-500 ease-out hover:scale-[1.02] w-full h-[580px] rounded-[1.5rem] bg-cover bg-center relative overflow-hidden flex flex-col justify-end p-6 text-white group cursor-pointer shadow-sm"
              style={{ backgroundImage: `url(${cardImages.card13})` }}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
              <div className="relative z-10">
                <h3 className="text-3xl sm:text-3xl font-bold notoSerifBold mb-2 leading-tight text-white">
                  "The Day Work Suddenly Stops"
                </h3>
                <p className="text-[17px] sm:text-[17px] text-white georgiaRegular leading-relaxed">
                  It doesn't begin with a bank statement. It begins with a morning that looks exactly like every other morning - except everything has changed.  
                </p>
              </div>
            </div>

            {/* Card 12 */}
            <div 
              className="cursor-pointer transition-transform duration-500 ease-out hover:scale-[1.02] w-full h-[580px] rounded-[1.5rem] bg-cover bg-center relative overflow-hidden flex flex-col justify-end p-6 text-white group cursor-pointer shadow-sm"
              style={{ backgroundImage: `url(${cardImages.card12})` }}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
              <div className="relative z-10">
                <h3 className="text-3xl sm:text-3xl font-bold notoSerifBold mb-2 leading-tight text-white">
                  "What Happens to My Family If I Am Not Here Tomorrow?"
                </h3>
                <p className="text-[17px] sm:text-[17px] text-white georgiaRegular leading-relaxed">
                  The people who love you the most are often the least prepared for the day they have to manage without you.  
                </p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 4. FOOTER */}
      <Footer/>
    </div>
  );
}