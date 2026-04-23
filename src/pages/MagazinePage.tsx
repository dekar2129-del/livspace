import React from 'react';
import CTA from '../components/CTA';

const MagazinePage = () => {
    const articles = [
        {
            title: '10 Minimalist Living Room Ideas for a Modern Home',
            category: 'Living Room',
            author: 'Editorial Team',
            date: 'May 15, 2026',
            img: 'https://images.unsplash.com/photo-1618221195710-dd6b41faeaa6?auto=format&fit=crop&q=80&w=800'
        },
        {
            title: 'How to Choose the Perfect Color Palette for Your Bedroom',
            category: 'Bedroom',
            author: 'Bani Shankar',
            date: 'May 12, 2026',
            img: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&q=80&w=800'
        },
        {
            title: 'Sustainable Interior Design Trends to Follow in 2026',
            category: 'Trends',
            author: 'Editorial Team',
            date: 'May 10, 2026',
            img: 'https://images.unsplash.com/photo-1617103996702-96ff29b1c467?auto=format&fit=crop&q=80&w=800'
        },
        {
            title: 'Maximizing Space in Small Indian Apartments',
            category: 'Tips',
            author: 'Interior Expert',
            date: 'May 08, 2026',
            img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800'
        },
        {
            title: 'Modular Kitchen: Everything You Need to Know Before Buying',
            category: 'Kitchen',
            author: 'Kitchen Specialist',
            date: 'May 05, 2026',
            img: 'https://images.unsplash.com/photo-1556911220-e150240ea028?auto=format&fit=crop&q=80&w=800'
        },
        {
            title: 'Lighting Secrets that Transform Your Home Interior',
            category: 'Lighting',
            author: 'Design Guru',
            date: 'May 01, 2026',
            img: 'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&q=80&w=800'
        }
    ];

    return (
        <div className="pt-10">
            <section className="py-16 bg-white">
                <div className="max-w-[1440px] mx-auto px-8">
                    <div className="text-center mb-16">
                        <h1 className="text-[36px] font-bold text-[#333] mb-4">The Interior Magazine</h1>
                        <p className="text-[#666] text-lg max-w-2xl mx-auto">
                            Expert advice, design trends, and home improvement tips from our editorial team.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                        {articles.map((article, index) => (
                            <div key={index} className="flex flex-col group cursor-pointer">
                                <div className="h-[240px] rounded-2xl overflow-hidden mb-6 relative">
                                    <img src={article.img} alt={article.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                                    <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-md text-[10px] font-bold text-[#333] uppercase tracking-widest shadow-sm">
                                        {article.category}
                                    </div>
                                </div>
                                <h3 className="text-xl font-bold text-[#333] leading-snug mb-3 group-hover:text-[#F0B90B] transition-colors">{article.title}</h3>
                                <div className="flex items-center gap-2 text-[#999] text-[12px] font-medium uppercase tracking-wider">
                                    <span>{article.author}</span>
                                    <span>•</span>
                                    <span>{article.date}</span>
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

export default MagazinePage;
