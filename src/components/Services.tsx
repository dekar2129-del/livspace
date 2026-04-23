import React from 'react';
import { ChevronRight } from 'lucide-react';

const services = [
  {
    title: 'Residential Design',
    desc: 'Creating homes that are a perfect reflection of your personality.',
    img: 'https://images.unsplash.com/photo-1618221195710-dd6b41faeaa6?auto=format&fit=crop&q=80&w=600'
  },
  {
    title: 'Commercial Design',
    desc: 'Designing productive and inspiring workspaces for modern businesses.',
    img: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=600'
  },
  {
    title: 'Exterior Design',
    desc: 'Transforming the outer appearance with aesthetic and functional solutions.',
    img: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=600'
  },
  {
    title: 'Decor & Styling',
    desc: 'Adding the finishing touches that bring character to your spaces.',
    img: 'https://images.unsplash.com/photo-1616489953149-8032cd66720d?auto=format&fit=crop&q=80&w=600'
  }
];

const Services = () => {
  return (
    <section className="py-16 bg-[#f8f8f8]">
      <div className="max-w-[1440px] mx-auto px-8">
        <div className="text-center mb-12">
          <h2 className="text-[28px] font-bold text-[#333] mb-3">One-stop shop for all things interiors</h2>
          <p className="text-[#666] text-[14px] max-w-2xl mx-auto leading-relaxed">
            Be it end-to-end interiors, renovation or modular solutions, we have it all for your home or office. With a wide range of furniture & decor, we have your back from start to finish.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <div key={index} className="bg-white rounded-md overflow-hidden shadow-sm hover:shadow-md transition-shadow group cursor-pointer">
              <div className="h-48 overflow-hidden">
                <img 
                  src={service.img} 
                  alt={service.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="p-6 text-center">
                <h3 className="font-bold text-[#333] text-[16px] mb-2">{service.title}</h3>
                <p className="text-[#777] text-[12px] mb-6 leading-tight h-8">{service.desc}</p>
                <div className="flex justify-center">
                  <div className="bg-gray-100 p-1.5 rounded-full text-[#333] group-hover:bg-[#F0B90B] group-hover:text-[#333] transition-colors">
                    <ChevronRight size={14} />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
