import React from 'react';
import { ChevronRight } from 'lucide-react';

const magazineArticles = [
  {
    title: '50+ Bedroom Colours: Single Shades and Bedroom Colour Combinations for Every Style',
    author: 'Harsha Shankar',
    date: 'April 14, 2026',
    img: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&q=80&w=600'
  },
  {
    title: '15+ Marble Pooja Room Designs That Can Add a WOW Factor To Your Home',
    author: 'BC Interior Studio Editorial Team',
    date: 'April 10, 2026',
    img: 'https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&q=80&w=600'
  },
  {
    title: 'PVC Kitchen Cabinets 2026: Moisture-Resistant, Termite-Proof & Modular',
    author: 'BC Interior Studio Editorial Team',
    date: 'March 06, 2026',
    img: 'https://images.unsplash.com/photo-1584622650021-f01e05f7220c?auto=format&fit=crop&q=80&w=600'
  }
];

const Magazine = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-[1440px] mx-auto px-8">
        <div className="flex justify-between items-end mb-10">
          <div>
            <h2 className="text-[28px] font-bold text-[#333]">Stay updated with trending home interior designs!</h2>
            <p className="text-[#666] text-[14px]">Find everything from design fixes to expert tips on BC Interior Studio magazine</p>
          </div>
          <a href="#" className="text-[#F0B90B] text-[14px] font-bold flex items-center hover:underline">
            See more <ChevronRight size={16} />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {magazineArticles.map((article, index) => (
            <div key={index} className="flex flex-col group cursor-pointer">
              <div className="h-[220px] rounded-lg overflow-hidden mb-4 relative">
                 <img 
                   src={article.img} 
                   alt={article.title} 
                   className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                 />
                 {index === 2 && (
                    <div className="absolute top-4 left-4 bg-white/90 px-3 py-1 text-[10px] font-bold tracking-widest text-[#333]">
                       PVC KITCHEN CABINETS IN 2026: A GUIDE
                    </div>
                 )}
              </div>
              <h3 className="font-bold text-[#333] text-[15px] leading-snug mb-3 group-hover:text-[#F0B90B] transition-colors">
                {article.title}
              </h3>
              <p className="text-[#999] text-[11px] font-medium uppercase tracking-wider">
                {article.author} | {article.date}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Magazine;
