import React from 'react';
import { ChevronRight, ChevronLeft } from 'lucide-react';

const projects = [
  { 
    title: 'Modern 4 BHK Penthouse, Bangalore', 
    img: 'https://images.unsplash.com/photo-1618221195710-dd6b41faeaa6?auto=format&fit=crop&q=80&w=600' 
  },
  { 
    title: 'Contemporary 4 BHK penthouse, Noida', 
    img: 'https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&q=80&w=600' 
  },
  { 
    title: 'Elegant 2 BHK flat, Mumbai', 
    img: 'https://images.unsplash.com/photo-1617806118233-f8e107ad0b65?auto=format&fit=crop&q=80&w=600' 
  }
];

const Projects = () => {
  return (
    <section className="py-20 bg-white overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-8">
        <div className="flex justify-between items-center mb-10">
          <div>
            <h2 className="text-[28px] font-bold text-[#333]">Get a glimpse of BC Interior Studio homes</h2>
            <p className="text-[#666] text-[14px] mt-1">Latest dream home interiors delivered the hassle-free way</p>
          </div>
          <button className="bg-[#F0B90B] text-[#333] px-6 py-2 rounded-lg text-[12px] font-bold tracking-wider hover:bg-[#d9a70a] transition-colors">
            GET FREE QUOTE
          </button>
        </div>

        <div className="relative group">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {projects.map((project, index) => (
              <div key={index} className="relative h-[350px] rounded-lg overflow-hidden cursor-pointer">
                <img 
                  src={project.img} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-6 left-6 text-white">
                  <h3 className="font-bold text-[16px]">{project.title}</h3>
                </div>
              </div>
            ))}
          </div>

          {/* Navigation Arrows */}
          <button className="absolute -left-5 top-1/2 -translate-y-1/2 w-10 h-10 bg-white shadow-xl rounded-full flex items-center justify-center text-[#333] hover:text-[#F0B90B] transition-colors z-10 border border-gray-100 hidden md:flex">
            <ChevronLeft size={20} />
          </button>
          <button className="absolute -right-5 top-1/2 -translate-y-1/2 w-10 h-10 bg-white shadow-xl rounded-full flex items-center justify-center text-[#333] hover:text-[#F0B90B] transition-colors z-10 border border-gray-100 hidden md:flex">
            <ChevronRight size={20} />
          </button>
        </div>

        {/* Carousel indicator line */}
        <div className="flex justify-center mt-10">
           <div className="w-1/2 h-1 bg-gray-100 rounded-full relative">
              <div className="absolute left-0 top-0 w-1/3 h-full bg-[#333] rounded-full" />
           </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
