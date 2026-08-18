import React from 'react';
import AssetElixirHeader from './Navbar';

export default function AboutUsPage() {
  const principles = [
    {
      title: 'We Listen Before We Recommend',
    },
    {
      title: 'Purpose Before Performance',
    },
    {
      title: 'Relationships Over Transactions',
    },
  ];

  const differentiators = [
    {
      title: 'We Start With Questions, Not Products',
      desc: "Every meaningful financial journey begins with understanding. Before offering advice, we take the time to learn about your goals, responsibilities and the life you're working towards.",
    },
    {
      title: 'We Measure Success Differently',
      desc: "Success isn't measured only by returns. It's measured by confidence, peace of mind and the freedom to enjoy the life you're building.",
    },
    {
      title: 'We Focus On Clarity',
      desc: 'Financial decisions shouldn’t feel overwhelming. We simplify complexity into clear, practical guidance, helping you move forward with confidence.',
    },
    {
      title: 'Every Solution Has A Purpose',
      desc: 'Every recommendation should solve a genuine need, support what matters most to you and contribute to your bigger financial picture.',
    },
    {
      title: 'We Think Long Term',
      desc: 'Life changes. Markets change. We believe the best decisions are those that continue to support you through every stage of your journey.',
    },
    {
      title: 'Built Around Your Life',
      desc: 'No two lives are the same. That’s why every solution is thoughtfully shaped around your goals, your responsibilities and your aspirations.',
    },
  ];

  const processSteps = [
    {
      step: '01',
      title: 'UNDERSTANDING BEFORE ADVISING',
      desc: 'Every relationship begins with listening. Before offering guidance, we take the time to understand where you are today, what matters most and where you’d like to go.',
    },
    {
      step: '02',
      title: 'THOUGHTFUL SOLUTIONS',
      desc: 'Once we understand your needs, we bring everything together into practical, easy-to-understand solutions that help make financial decisions simpler and more confident.',
    },
    {
      step: '03',
      title: 'GUIDANCE THAT CONTINUES',
      desc: 'Life doesn’t stand still, and neither should financial guidance. As your circumstances evolve, we’ll continue helping you navigate important decisions with confidence.',
    },
  ];

  return (
    <div className="min-h-screen bg-white text-black text-xl antialiased w-full overflow-x-hidden">
      {/* 1. NAVBAR */}
      <AssetElixirHeader />

      {/* 2. HERO SECTION */}
      <section className="pt-36 sm:pt-44 pb-16 bg-white w-full">
        <div className="w-full px-4 sm:px-8 lg:px-12 xl:px-16 max-w-full mx-auto">
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black text-black notoSerifBold leading-tight max-w-5xl">
            We Don't Begin with Your Portfolio. <br />
            We Begin with You.
          </h1>
        </div>
      </section>

      {/* 3. PRINCIPLES THAT GUIDE US */}
      <section className="py-16 bg-[#FAF5EF] border-y border-black/10 w-full">
        <div className="w-full px-4 sm:px-8 lg:px-12 xl:px-16 max-w-full mx-auto">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-black notoSerifBold mb-10">
            The Principles That Guide Us
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {principles.map((item, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl p-8 sm:p-10 border border-black/5 shadow-xs flex items-center justify-center text-center min-h-[160px]"
              >
                <h3 className="text-xl sm:text-2xl text-black notoSerifRegular font-normal leading-snug">
                  {item.title}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. WHAT SETS US APART
      <section className="py-20 bg-white w-full border-b border-black/10">
        <div className="w-full px-4 sm:px-8 lg:px-12 xl:px-16 max-w-full mx-auto">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-black notoSerifBold mb-14">
            What Sets Us Apart
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {differentiators.map((item, idx) => (
              <div
                key={idx}
                className="bg-[#FAF5EF] rounded-2xl p-8 flex flex-col justify-between border border-black/5 shadow-xs hover:shadow-sm transition"
              >
                <div>
                  <h3 className="text-xl sm:text-2xl font-black text-black notoSerifBold mb-4 leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-base text-black/80 georgiaRegular leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section> */}
      {/* 4. WHAT SETS US APART (RADIAL CONNECTED MIND-MAP LAYOUT) */}
      {/* 4. WHAT SETS US APART (3-COLUMN EXACT RADIAL LAYOUT) */}
<section className="py-24 bg-white w-full overflow-hidden">
  <div className="w-full px-4 sm:px-8 lg:px-12 xl:px-16 max-w-7xl mx-auto">
    
    <h2 className="text-4xl sm:text-6xl font-black text-black text-center notoSerifBold mb-24">
      What Sets Us Apart
    </h2>

    <div className="w-full max-w-6xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
        
        {/* LEFT COLUMN: 3 CARDS */}
        <div className="lg:col-span-5 flex flex-col gap-16">
          
          {/* Card 1: Top Left */}
          <div className="relative bg-white rounded-3xl p-8 border-2 border-black text-center shadow-xs">
            <h3 className="text-2xl font-bold text-[#FA9632] mb-3 notoSerifBold">
              We Start With Questions, <br /> Not Products
            </h3>
            <p className="text-sm sm:text-base text-black/85 georgiaRegular leading-relaxed">
              Every meaningful financial journey begins with understanding. Before offering advice, we take the time to learn about your goals, responsibilities and the life you're working towards.
            </p>
            {/* Branch Line to Center */}
            <div className="hidden lg:block absolute top-1/2 -right-12 w-12 h-[2px] bg-black translate-y-[-50%]" />
          </div>

          {/* Card 2: Middle Left */}
          <div className="relative bg-white rounded-3xl p-8 border-2 border-black text-center shadow-xs">
            <h3 className="text-2xl font-bold text-[#FA9632] mb-3 notoSerifBold">
              We Focus On Clarity
            </h3>
            <p className="text-sm sm:text-base text-black/85 georgiaRegular leading-relaxed">
              Financial decisions shouldn't feel overwhelming. We simplify complexity into clear, practical guidance, helping you move forward with confidence.
            </p>
            {/* Branch Line to Center */}
            <div className="hidden lg:block absolute top-1/2 -right-12 w-12 h-[2px] bg-black translate-y-[-50%]" />
          </div>

          {/* Card 3: Bottom Left */}
          <div className="relative bg-white rounded-3xl p-8 border-2 border-black text-center shadow-xs">
            <h3 className="text-2xl font-bold text-[#FA9632] mb-3 notoSerifBold">
              We Think Long Term
            </h3>
            <p className="text-sm sm:text-base text-black/85 georgiaRegular leading-relaxed">
              Life changes. Markets change. We believe the best decisions are those that continue to support you through every stage of your journey.
            </p>
            {/* Branch Line to Center */}
            <div className="hidden lg:block absolute top-1/2 -right-12 w-12 h-[2px] bg-black translate-y-[-50%]" />
          </div>

        </div>

        {/* MIDDLE COLUMN: VERTICAL SPINE & CENTER CIRCLE */}
        <div className="hidden lg:flex lg:col-span-2 flex-col items-center justify-between h-full py-8 relative">
          {/* Top Vertical Line */}
          <div className="w-[2px] bg-black flex-1" />
          
          {/* Center Circular Lighthouse Image */}
          <div className="w-48 h-48 sm:w-56 sm:h-56 rounded-full border-4 border-black overflow-hidden bg-white shrink-0 my-4 z-10 shadow-md">
            <img
              src="PLACEHOLDER_LIGHTHOUSE_IMAGE"
              alt="Lighthouse"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Bottom Vertical Line */}
          <div className="w-[2px] bg-black flex-1" />
        </div>

        {/* RIGHT COLUMN: 3 CARDS */}
        <div className="lg:col-span-5 flex flex-col gap-16">
          
          {/* Card 4: Top Right */}
          <div className="relative bg-white rounded-3xl p-8 border-2 border-black text-center shadow-xs">
            {/* Branch Line to Center */}
            <div className="hidden lg:block absolute top-1/2 -left-12 w-12 h-[2px] bg-black translate-y-[-50%]" />
            <h3 className="text-2xl font-bold text-[#FA9632] mb-3 notoSerifBold">
              We Measure Success <br /> Differently
            </h3>
            <p className="text-sm sm:text-base text-black/85 georgiaRegular leading-relaxed">
              Success isn't measured only by returns. It's measured by confidence, peace of mind and the freedom to enjoy the life you're building.
            </p>
          </div>

          {/* Card 5: Middle Right */}
          <div className="relative bg-white rounded-3xl p-8 border-2 border-black text-center shadow-xs">
            {/* Branch Line to Center */}
            <div className="hidden lg:block absolute top-1/2 -left-12 w-12 h-[2px] bg-black translate-y-[-50%]" />
            <h3 className="text-2xl font-bold text-[#FA9632] mb-3 notoSerifBold">
              Every Solution Has A <br /> Purpose
            </h3>
            <p className="text-sm sm:text-base text-black/85 georgiaRegular leading-relaxed">
              Every recommendation should solve a genuine need, support what matters most to you and contribute to your bigger financial picture.
            </p>
          </div>

          {/* Card 6: Bottom Right */}
          <div className="relative bg-white rounded-3xl p-8 border-2 border-black text-center shadow-xs">
            {/* Branch Line to Center */}
            <div className="hidden lg:block absolute top-1/2 -left-12 w-12 h-[2px] bg-black translate-y-[-50%]" />
            <h3 className="text-2xl font-bold text-[#FA9632] mb-3 notoSerifBold">
              Built Around Your Life
            </h3>
            <p className="text-sm sm:text-base text-black/85 georgiaRegular leading-relaxed">
              No two lives are the same. That's why every solution is thoughtfully shaped around your goals, your responsibilities and your aspirations.
            </p>
          </div>

        </div>

      </div>
    </div>

  </div>
</section>

      {/* 5. OUR PROCESS */}
      <section className="py-20 bg-[#FAF5EF] border-b border-black/10 w-full">
        <div className="w-full px-4 sm:px-8 lg:px-12 xl:px-16 max-w-full mx-auto">
          <div className="mb-14">
            <span className="text-[#FA9632] text-xl block mb-2 notoSerifBold">
              Our Process
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-black notoSerifBold">
              What Working Together Looks Like
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {processSteps.map((step) => (
              <div
                key={step.step}
                className="bg-white rounded-2xl p-8 sm:p-10 border border-black/5 shadow-xs flex flex-col justify-between"
              >
                <div>
                  <span className="text-4xl sm:text-5xl font-black text-[#FA9632] block mb-6 notoSerifBold">
                    {step.step}
                  </span>
                  <h3 className="text-lg sm:text-xl font-black text-black tracking-wide notoSerifBold mb-4 uppercase">
                    {step.title}
                  </h3>
                </div>
                <p className="text-base text-black/80 georgiaRegular leading-relaxed mt-4">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. BOTTOM CTA SECTION */}
      <section className="py-20 bg-white border-b border-black w-full">
        <div className="w-full px-4 sm:px-8 lg:px-12 xl:px-16 max-w-full mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6 mb-12">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-black leading-tight max-w-2xl notoSerifBold">
              Let's Start With What <br />
              Matters To You!
            </h2>
            <div className="shrink-0">
              <button className="bg-[#FACC15] text-black hover:bg-[#EAB308] px-8 py-4 rounded-2xl text-lg font-bold tracking-normal transition duration-200 shadow-sm whitespace-nowrap">
                Book a Free Consultation
              </button>
            </div>
          </div>

          <div className="space-y-6 text-base sm:text-lg lg:text-xl font-medium text-black/90 max-w-6xl leading-relaxed georgiaRegular">
            <p>
              Financial planning has never been just about investments. It's about having someone who understands your goals, helps you navigate life's important financial decisions and gives you the confidence to move forward - whatever stage of life you're in.
            </p>
            <p>
              That's the relationship we strive to build with every client. If you're looking for thoughtful guidance built around your life, we'd love to start with a conversation.
            </p>
          </div>
        </div>
      </section>

      {/* 7. FOOTER */}
      <footer className="bg-black text-white/60 pt-16 pb-8 w-full">
        <div className="w-full px-4 sm:px-8 lg:px-12 xl:px-16 grid grid-cols-1 md:grid-cols-12 gap-12 mb-12 max-w-full mx-auto">
          
          <div className="md:col-span-4">
            <span className="text-2xl font-black text-white tracking-tight block mb-2 uppercase">Asset Elixir</span>
            <p className="text-lg text-yellow-400 font-bold mb-4">With You, Through It All.</p>
            <p className="text-base text-white/70 leading-relaxed max-w-sm mb-4">
              Thoughtful financial guidance built around your life, your responsibilities, and the future you are working toward.
            </p>
            <span className="inline-block text-xs uppercase font-black tracking-widest text-black bg-yellow-400 px-2.5 py-1 rounded">
              SEBI Registered Investment Adviser
            </span>
          </div>

          <div className="md:col-span-2">
            <h5 className="text-sm font-black uppercase tracking-wider text-white mb-4">Links</h5>
            <ul className="space-y-2 text-sm">
              <li><a href="#about" className="hover:text-yellow-400 transition">About Us</a></li>
              <li><a href="#services" className="hover:text-yellow-400 transition">Services</a></li>
              <li><a href="#insights" className="hover:text-yellow-400 transition">Financial Insights</a></li>
              <li><a href="#calculators" className="hover:text-yellow-400 transition">Calculators</a></li>
              <li><a href="#" className="hover:text-yellow-400 transition">Free Portfolio Review</a></li>
              <li><a href="#" className="hover:text-yellow-400 transition">Book a Free Call</a></li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h5 className="text-sm font-black uppercase tracking-wider text-white mb-4">Services</h5>
            <ul className="space-y-2 text-sm text-white/80">
              <li>Wealth Planning</li>
              <li>Investment Strategy</li>
              <li>Protection Planning</li>
              <li>Retirement Planning</li>
              <li>Tax Optimisation</li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h5 className="text-sm font-black uppercase tracking-wider text-white mb-4">Contact Info</h5>
            <ul className="space-y-2 text-sm text-white/80">
              <li className="font-black text-yellow-400 text-base tracking-wide">+91 70210 89870</li>
              <li>assetelixir@gmail.com</li>
              <li className="text-white/60 leading-normal mt-2">
                B Wing, Arihant Aura, 201,<br />
                Thane - Belapur Rd, Turbhe MIDC,<br />
                Turbhe, Navi Mumbai, MH 400703
              </li>
            </ul>
          </div>

        </div>

        <div className="w-full px-4 sm:px-8 lg:px-12 xl:px-16 pt-8 border-t border-white/10 text-center md:flex md:justify-between md:items-center text-[10px] uppercase font-bold tracking-wider text-white/40 max-w-full mx-auto">
          <p>&copy; 2026 Asset Elixir. All rights reserved.</p>
          <p className="mt-2 md:mt-0">
            SEBI Registered Investment Adviser Reg. No. INAXXXXXXXXXX
          </p>
        </div>
      </footer>
    </div>
  );
}