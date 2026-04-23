import React from 'react';
import { ChevronRight, ChevronLeft } from 'lucide-react';

const awards = [
  { 
    name: "India's Most Trusted Brand", 
    logo: "https://upload.wikimedia.org/wikipedia/commons/e/e4/Trusted_Brands_Logo.png" 
  },
  { 
    name: "Best Interior Design Solutions Brand", 
    logo: "https://upload.wikimedia.org/wikipedia/en/thumb/e/e4/Elle_Deco_logo.svg/2560px-Elle_Deco_logo.svg.png" 
  },
  { 
    name: "Innovative Start-up", 
    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c2/Entrepreneur_India_logo.svg/1200px-Entrepreneur_India_logo.svg.png" 
  },
  { 
    name: "World's Most Innovative Company", 
    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ef/Fast_Company_logo.svg/1024px-Fast_Company_logo.svg.png" 
  }
];

const Awards = () => {
  return (
    <div className="bg-[#f8f8f8]">
      <section className="py-20 max-w-[1440px] mx-auto px-8">
        <h2 className="text-[28px] font-bold text-[#333] mb-12">Our trophy cabinet</h2>
        
        <div className="relative group">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {awards.map((award, index) => (
              <div key={index} className="bg-white p-6 rounded-md border border-gray-100 flex flex-col items-center justify-center text-center h-40 shadow-sm hover:shadow-md transition-shadow">
                <img src={award.logo} alt={award.name} className="h-12 object-contain grayscale mb-4 group-hover:grayscale-0 transition-all opacity-60" />
                <p className="text-[12px] font-bold text-[#555] uppercase tracking-tighter">{award.name}</p>
              </div>
            ))}
          </div>
          
          <button className="absolute -right-4 top-1/2 -translate-y-1/2 w-8 h-8 bg-white border border-gray-100 rounded-full flex items-center justify-center shadow-lg text-[#333] hidden lg:flex">
             <ChevronRight size={16} />
          </button>
        </div>
        
        <div className="flex justify-center mt-6">
           <div className="flex gap-1.5">
              <div className="w-6 h-1 bg-[#333] rounded-full" />
              <div className="w-1.5 h-1 bg-gray-200 rounded-full" />
           </div>
        </div>
      </section>

      <section className="py-16 bg-white border-t border-gray-100">
        <div className="max-w-[1440px] mx-auto px-8">
           <h2 className="text-[28px] font-bold text-[#333] mb-12">In the news</h2>
           <div className="flex flex-wrap items-center justify-center gap-12 md:gap-24 opacity-60">
              <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/53/Bloomberg_Businessweek_logo.svg/2560px-Bloomberg_Businessweek_logo.svg.png" className="h-6 object-contain" alt="Bloomberg" />
              <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/0/0b/Forbes_logo.svg/2560px-Forbes_logo.svg.png" className="h-6 object-contain" alt="Forbes" />
              <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/3/36/Architectural_Digest_logo.svg/2560px-Architectural_Digest_logo.svg.png" className="h-4 object-contain" alt="Architectural Digest" />
              <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/c/cd/Vogue_logo.svg/2560px-Vogue_logo.svg.png" className="h-6 object-contain" alt="Vogue" />
           </div>
        </div>
      </section>
    </div>
  );
};

export default Awards;
