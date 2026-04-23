import React from 'react';
import { ChevronRight } from 'lucide-react';

const inspirations = [
  { title: 'Living Room', img: 'https://images.unsplash.com/photo-1618221195710-dd6b41faeaa6?auto=format&fit=crop&q=80&w=600' },
  { title: 'Master Bedroom', img: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&q=80&w=600' },
  { title: 'False Ceiling', img: 'https://images.unsplash.com/photo-1523413363574-c3c4445df9b3?auto=format&fit=crop&q=80&w=600' },
  { title: 'Homes by BC Interior Studio', img: 'https://images.unsplash.com/photo-1600607687940-47a0636d074d?auto=format&fit=crop&q=80&w=600' },
  { title: 'Kitchen', img: 'https://images.unsplash.com/photo-1556912176-12bb89db2c11?auto=format&fit=crop&q=80&w=600' },
  { title: 'Wardrobe', img: 'https://images.unsplash.com/photo-1505691938895-1758d7eaa511?auto=format&fit=crop&q=80&w=600' }
];

const Inspiration = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-[1440px] mx-auto px-8">
        <div className="flex justify-between items-end mb-10">
          <div>
            <h2 className="text-[28px] font-bold text-[#333] mb-2">Inspiration for home interior designs</h2>
            <p className="text-[#666] text-[14px]">Give your home a new look with these interior design ideas curated for you</p>
          </div>
          <a href="#" className="text-[#F0B90B] text-[14px] font-bold flex items-center hover:underline">
            View All <ChevronRight size={16} />
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 relative">
          {inspirations.map((item, index) => (
            <div key={index} className="relative h-[300px] overflow-hidden rounded-md group cursor-pointer">
              <img 
                src={item.img} 
                alt={item.title} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/5 group-hover:bg-black/20 transition-colors" />
              <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm px-4 py-1.5 rounded-full text-[12px] font-bold text-[#333]">
                {item.title}
              </div>
            </div>
          ))}

          {/* Navigation Arrow placeholder as seen in screenshot */}
          <button className="absolute -right-5 top-1/2 -translate-y-1/2 w-10 h-10 bg-white shadow-xl rounded-full flex items-center justify-center text-[#333] hover:text-[#F0B90B] transition-colors z-10 border border-gray-100 hidden lg:flex">
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Inspiration;
