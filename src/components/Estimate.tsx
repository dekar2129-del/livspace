import React from 'react';

const Estimate = () => {
  return (
    <section className="py-16 bg-[#f8f8f8]">
      <div className="max-w-[1440px] mx-auto px-8">
        <div className="text-center mb-12">
          <h2 className="text-[28px] font-bold text-[#333]">
            Get the estimate for your <span className="text-[#F0B90B]">Kitchen</span>
          </h2>
          <p className="text-[#666] text-[14px] mt-2">Calculate the approximate cost of doing up your home interiors</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Card 1 */}
          <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-100 flex flex-col hover:shadow-md transition-shadow group">
            <div className="flex justify-between items-start mb-6">
              <div className="w-12 h-12 bg-[#fef9e7] rounded-full flex items-center justify-center text-[#F0B90B]">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>
              </div>
              <div className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center text-gray-300">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><line x1="9" y1="3" x2="9" y2="21"></line><line x1="15" y1="3" x2="15" y2="21"></line><line x1="3" y1="9" x2="21" y2="9"></line><line x1="3" y1="15" x2="21" y2="15"></line></svg>
              </div>
            </div>
            <h3 className="font-bold text-[#333] text-[18px] mb-2">Full Home Interior</h3>
            <p className="text-[#777] text-[13px] mb-8 leading-relaxed">Know the estimate price for your full home interiors</p>
            <button className="mt-auto bg-[#F0B90B] text-[#333] w-full py-3 rounded-lg font-bold text-xs tracking-wider flex items-center justify-center gap-2 hover:bg-[#d9a70a] transition-all group">
              CALCULATE <span className="text-[14px]">›</span>
            </button>
          </div>

          {/* Card 2 */}
          <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-100 flex flex-col hover:shadow-md transition-shadow group">
            <div className="flex justify-between items-start mb-6">
              <div className="w-12 h-12 bg-[#fef9e7] rounded-full flex items-center justify-center text-[#F0B90B]">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path></svg>
              </div>
              <div className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center text-gray-300">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><line x1="9" y1="3" x2="9" y2="21"></line><line x1="15" y1="3" x2="15" y2="21"></line><line x1="3" y1="9" x2="21" y2="9"></line><line x1="3" y1="15" x2="21" y2="15"></line></svg>
              </div>
            </div>
            <h3 className="font-bold text-[#333] text-[18px] mb-2">Kitchen</h3>
            <p className="text-[#777] text-[13px] mb-8 leading-relaxed">Get an approximate costing for your kitchen interior</p>
            <button className="mt-auto bg-[#F0B90B] text-[#333] w-full py-3 rounded-lg font-bold text-xs tracking-wider flex items-center justify-center gap-2 hover:bg-[#d9a70a] transition-all group">
              CALCULATE <span className="text-[14px]">›</span>
            </button>
          </div>

          {/* Card 3 */}
          <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-100 flex flex-col hover:shadow-md transition-shadow group">
            <div className="flex justify-between items-start mb-6">
              <div className="w-12 h-12 bg-[#fef9e7] rounded-full flex items-center justify-center text-[#F0B90B]">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
              </div>
              <div className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center text-gray-300">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><line x1="9" y1="3" x2="9" y2="21"></line><line x1="15" y1="3" x2="15" y2="21"></line><line x1="3" y1="9" x2="21" y2="9"></line><line x1="3" y1="15" x2="21" y2="15"></line></svg>
              </div>
            </div>
            <h3 className="font-bold text-[#333] text-[18px] mb-2">Wardrobe</h3>
            <p className="text-[#777] text-[13px] mb-8 leading-relaxed">Our estimate for your dream wardrobe</p>
            <button className="mt-auto bg-[#F0B90B] text-[#333] w-full py-3 rounded-lg font-bold text-xs tracking-wider flex items-center justify-center gap-2 hover:bg-[#d9a70a] transition-all group">
              CALCULATE <span className="text-[14px]">›</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Estimate;
