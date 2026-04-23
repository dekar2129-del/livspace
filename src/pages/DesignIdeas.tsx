import React from 'react';
import CTA from '../components/CTA';

const DesignIdeas = () => {
  const categories = [
    { title: 'Modular Kitchens', count: '1200+ Designs', img: 'https://images.unsplash.com/photo-1556911220-e150240ea028?auto=format&fit=crop&q=80&w=800' },
    { title: 'Bedroom Designs', count: '850+ Designs', img: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&q=80&w=800' },
    { title: 'Living Room Designs', count: '1000+ Designs', img: 'https://images.unsplash.com/photo-1618221195710-dd6b41faeaa6?auto=format&fit=crop&q=80&w=800' },
    { title: 'Bathroom Designs', count: '400+ Designs', img: 'https://images.unsplash.com/photo-1584622650021-f01e05f7220c?auto=format&fit=crop&q=80&w=800' },
    { title: 'Wardrobe Designs', count: '600+ Designs', img: 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&q=80&w=800' },
    { title: 'Dining Room Designs', count: '300+ Designs', img: 'https://images.unsplash.com/photo-1617806118233-f8e107ad0b65?auto=format&fit=crop&q=80&w=800' }
  ];

  return (
    <div className="pt-10">
      <section className="py-16 bg-[#f8f8f8]">
        <div className="max-w-[1440px] mx-auto px-8">
          <div className="mb-12">
            <h1 className="text-[32px] font-bold text-[#333] mb-4">Interior Design Ideas</h1>
            <p className="text-[#666] text-lg max-w-3xl leading-relaxed">
              Explore thousands of interior design ideas for your home. From modular kitchens to cozy bedrooms, get inspired by our curated collections.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {categories.map((cat, index) => (
              <div key={index} className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all group cursor-pointer border border-gray-100">
                <div className="h-64 overflow-hidden">
                  <img src={cat.img} alt={cat.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-[#333] mb-1">{cat.title}</h3>
                  <p className="text-[#F0B90B] font-bold text-sm tracking-wide">{cat.count}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <CTA />
    </div>
  );
};

export default DesignIdeas;
