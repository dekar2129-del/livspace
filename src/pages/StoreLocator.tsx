import React from 'react';
import { MapPin, Phone, Clock } from 'lucide-react';

const StoreLocator = () => {
    const stores = [
        {
            city: 'Bangalore',
            name: 'HSR Layout Studio',
            address: '102, 27th Main Rd, Sector 2, HSR Layout, Bengaluru, Karnataka 560102',
            phone: '+91 80 4567 8901',
            hours: '10:00 AM - 8:00 PM'
        },
        {
            city: 'Mumbai',
            name: 'Andheri West Experience Center',
            address: 'Ground Floor, Crystal Plaza, Link Rd, Andheri West, Mumbai, Maharashtra 400053',
            phone: '+91 22 4567 8902',
            hours: '10:30 AM - 8:30 PM'
        },
        {
            city: 'Delhi',
            name: 'Okhla Design Center',
            address: 'B-142, Okhla Phase III, Okhla Industrial Estate, New Delhi, Delhi 110020',
            phone: '+91 11 4567 8903',
            hours: '10:00 AM - 7:30 PM'
        }
    ];

    return (
        <div className="pt-10">
            <section className="py-16 bg-white min-h-[600px]">
                <div className="max-w-[1440px] mx-auto px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                        <div>
                            <h1 className="text-[32px] font-bold text-[#333] mb-8">Our Studios</h1>
                            <div className="space-y-8">
                                {stores.map((store, index) => (
                                    <div key={index} className="p-8 bg-[#f8f8f8] rounded-2xl hover:shadow-lg transition-shadow border border-gray-100">
                                        <div className="flex items-center gap-2 mb-4">
                                            <span className="bg-[#F0B90B] text-[#333] text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-widest">{store.city}</span>
                                            <h3 className="text-xl font-bold text-[#333]">{store.name}</h3>
                                        </div>
                                        <div className="space-y-4 text-[#555] text-[14px]">
                                            <p className="flex gap-3"><MapPin size={18} className="text-[#F0B90B] shrink-0" /> {store.address}</p>
                                            <p className="flex gap-3"><Phone size={18} className="text-[#F0B90B] shrink-0" /> {store.phone}</p>
                                            <p className="flex gap-3"><Clock size={18} className="text-[#F0B90B] shrink-0" /> {store.hours}</p>
                                        </div>
                                        <button className="mt-8 w-full border border-[#F0B90B] text-[#F0B90B] py-3 rounded-lg font-bold text-xs tracking-widest hover:bg-[#F0B90B] hover:text-[#333] transition-all">
                                            VIEW ON MAP
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="h-full min-h-[400px] bg-gray-100 rounded-3xl overflow-hidden shadow-inner relative">
                           {/* Placeholder for map */}
                           <div className="absolute inset-0 flex items-center justify-center text-[#999] font-medium italic">
                               Interactive Map Integration
                           </div>
                           <img src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&q=80&w=1200" className="w-full h-full object-cover opacity-20" alt="Map background" />
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default StoreLocator;
