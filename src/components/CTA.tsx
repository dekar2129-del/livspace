import React from 'react';

const CTA = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-[1440px] mx-auto px-8 relative overflow-hidden h-[300px] md:h-[400px] bg-[#333] rounded-3xl flex items-center justify-center text-center">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1600607687940-47a0636d074d?auto=format&fit=crop&q=80&w=1440" 
            className="w-full h-full object-cover opacity-40"
            alt="Dream Home Background"
          />
        </div>

        <div className="relative z-10 max-w-xl mx-auto px-4">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-8 tracking-tight">
            Your dream home is just a click away
          </h2>
          <button className="bg-[#F0B90B] text-[#333] px-10 py-4 rounded-xl font-bold text-sm tracking-widest hover:bg-[#d9a70a] transition-all transform hover:scale-105 shadow-xl">
            GET STARTED
          </button>
        </div>
      </div>
    </section>
  );
};

export default CTA;
