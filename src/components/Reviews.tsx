import React from 'react';
import { Play, ChevronRight, Quote } from 'lucide-react';

const reviews = [
  {
    name: 'Rohit Paul & Shweta',
    location: 'Gurugram',
    text: 'Hats off to the entire team at BC Interior Studio. They finished the project ahead of time.',
    img: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=600'
  },
  {
    name: 'Swati & Gaurav',
    location: 'Bangalore',
    text: 'Our experience with BC Interior Studio was nice thanks to the project managers.',
    img: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=600'
  },
  {
    name: 'Puja Bhatia',
    location: 'Gurugram',
    text: 'We reached out to BC Interior Studio and they designed the house that we really wanted.',
    img: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=600'
  }
];

const Reviews = () => {
  return (
    <section className="py-20 bg-[#f8f8f8]">
      <div className="max-w-[1440px] mx-auto px-8">
        <div className="flex justify-between items-end mb-12">
          <h2 className="text-[28px] font-bold text-[#333]">Check out some of our customer reviews</h2>
          <a href="#" className="text-[#F0B90B] text-[14px] font-bold flex items-center hover:underline">
            View More <ChevronRight size={16} />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <div key={index} className="flex flex-col">
              <div className="relative h-[250px] rounded-t-lg overflow-hidden group cursor-pointer">
                <img 
                  src={review.img} 
                  alt={review.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                  <div className="w-14 h-14 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white border border-white/50 group-hover:scale-110 transition-transform">
                    <Play fill="white" size={24} />
                  </div>
                </div>
                <div className="absolute bottom-4 left-4 text-white">
                  <p className="font-bold text-[14px]">{review.name}</p>
                  <p className="text-[12px] opacity-80">{review.location}</p>
                </div>
              </div>
              <div className="bg-white p-6 rounded-b-lg shadow-sm flex flex-col flex-grow relative overflow-hidden">
                <div className="absolute top-2 right-4 text-gray-100">
                  <Quote size={40} fill="currentColor" />
                </div>
                <p className="text-[#555] text-[13px] italic leading-relaxed z-10">"{review.text}"</p>
                <div className="mt-4 flex justify-end text-[#F0B90B]">
                  <div className="rotate-180 opacity-20">
                    <Quote size={20} fill="currentColor" />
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

export default Reviews;
