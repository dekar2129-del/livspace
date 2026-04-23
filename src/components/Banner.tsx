import React from 'react';

const Banner = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-[1440px] mx-auto px-8">
        <div className="relative w-full h-[400px] md:h-[450px] bg-[#fef9e7] rounded-2xl overflow-hidden flex items-center">
          {/* Background Decorative Image */}
          <div className="absolute inset-0 z-0 flex justify-end">
            <img 
              src="https://images.unsplash.com/photo-1618221195710-dd6b41faeaa6?auto=format&fit=crop&q=80&w=1200" 
              className="w-1/2 h-full object-cover opacity-80"
              alt="Living Room Background"
            />
          </div>

          {/* Content */}
          <div className="relative z-10 pl-12 md:pl-20 max-w-xl">
            <div className="mb-6">
               <div className="w-24 h-24 relative mb-6">
                  {/* Circular Badge */}
                  <div className="absolute inset-0 bg-[#F0B90B] rounded-full flex items-center justify-center border-4 border-white shadow-lg animate-pulse">
                     <div className="text-center text-[#333] font-bold leading-none">
                        <div className="text-[10px]">INDIA'S</div>
                        <div className="text-[14px]">FIRST</div>
                        <div className="text-[10px]">LIFETIME</div>
                        <div className="text-[10px]">WARRANTY</div>
                     </div>
                  </div>
               </div>
               
               <h2 className="text-[#333] text-4xl md:text-5xl font-black italic tracking-tighter leading-none mb-4">
                  ONCE YOU <br />
                  BUY, WE NEVER <br />
                  SAY GOODBYE.
               </h2>
               <p className="text-[#333] text-xs font-semibold mt-4">*T&C apply</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Banner;
