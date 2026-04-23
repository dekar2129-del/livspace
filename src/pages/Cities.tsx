import React from 'react';
import CTA from '../components/CTA';

const Cities = () => {
    const cities = [
        { name: 'Bangalore', img: 'https://images.unsplash.com/photo-1596402184320-417d7178b2cd?auto=format&fit=crop&q=80&w=800' },
        { name: 'Mumbai', img: 'https://images.unsplash.com/photo-1529253355930-ddbe423a2ac7?auto=format&fit=crop&q=80&w=800' },
        { name: 'Delhi', img: 'https://images.unsplash.com/photo-1587474260584-1f3c8b44379f?auto=format&fit=crop&q=80&w=800' },
        { name: 'Hyderabad', img: 'https://images.unsplash.com/photo-1574431011036-701386624976?auto=format&fit=crop&q=80&w=800' },
        { name: 'Pune', img: 'https://images.unsplash.com/photo-1558431382-27e39cbef4bc?auto=format&fit=crop&q=80&w=800' },
        { name: 'Chennai', img: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&q=80&w=800' }
    ];

    return (
        <div className="pt-10">
            <section className="py-20 bg-white">
                <div className="max-w-[1440px] mx-auto px-8">
                    <div className="text-center mb-16">
                        <h1 className="text-[36px] font-bold text-[#333] mb-4">Cities we serve</h1>
                        <p className="text-[#666] text-lg max-w-2xl mx-auto">
                            We are bringing dream home interiors to your city. Find us in your neighborhood and start your design journey today.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                        {cities.map((city, index) => (
                            <div key={index} className="relative h-[280px] rounded-2xl overflow-hidden cursor-pointer group">
                                <img src={city.img} alt={city.name} className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105" />
                                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-colors" />
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <h3 className="text-white text-3xl font-bold tracking-tight drop-shadow-md">{city.name}</h3>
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

export default Cities;
