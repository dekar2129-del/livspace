import React from 'react';
import CTA from '../components/CTA';

const ProjectsPage = () => {
    const projects = [
        { title: 'Modern Penthouse', location: 'Whitefield, Bangalore', img: 'https://images.unsplash.com/photo-1600607687940-47a0636d074d?auto=format&fit=crop&q=80&w=800' },
        { title: 'Contemporary 3BHK', location: 'Gurgaon, Sector 65', img: 'https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&q=80&w=800' },
        { title: 'Luxury Villa', location: 'Jubilee Hills, Hyderabad', img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800' },
        { title: 'Urban Studio', location: 'Bandra, Mumbai', img: 'https://images.unsplash.com/photo-1618221195710-dd6b41faeaa6?auto=format&fit=crop&q=80&w=800' },
        { title: 'Classic Flat', location: 'Salt Lake, Kolkata', img: 'https://images.unsplash.com/photo-1616489953149-8032cd66720d?auto=format&fit=crop&q=80&w=800' },
        { title: 'Minimalist Duplex', location: 'Indiranagar, Bangalore', img: 'https://images.unsplash.com/photo-1617806118233-f8e107ad0b65?auto=format&fit=crop&q=80&w=800' }
    ];

    return (
        <div className="pt-10">
            <section className="py-16 bg-[#f8f8f8]">
                <div className="max-w-[1440px] mx-auto px-8">
                    <div className="mb-12">
                        <h1 className="text-[32px] font-bold text-[#333] mb-4">Our Projects</h1>
                        <p className="text-[#666] text-lg max-w-3xl leading-relaxed">
                            Take a look at some of our recently completed homes. Each project is a testimony to our commitment to quality and customer satisfaction.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {projects.map((project, index) => (
                            <div key={index} className="relative h-[450px] rounded-2xl overflow-hidden cursor-pointer group">
                                <img src={project.img} alt={project.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                                <div className="absolute bottom-10 left-10 text-white">
                                    <h3 className="text-2xl font-bold mb-1">{project.title}</h3>
                                    <p className="text-white/80 text-sm font-medium tracking-wide uppercase">{project.location}</p>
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

export default ProjectsPage;
