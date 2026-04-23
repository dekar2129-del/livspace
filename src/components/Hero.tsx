import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, MessageCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const slides = [
  {
    image: 'https://d3gq2merok8n5r.cloudfront.net/bumblebee/in/homepage/banner-1714034487-xNaST/home-desktop-1776762070-OcRy1.png',
    title: "Designing For The Way You Live & Work",
    buttonText: 'GET FREE CONSULTATION'
  },
  {
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=2000',
    title: 'Creating Spaces That Reflect You',
    buttonText: 'EXPLORE DESIGNS'
  },
  {
    image: 'https://images.unsplash.com/photo-1600210491892-03d94ac25655?auto=format&fit=crop&q=80&w=2000',
    title: 'Attention To Details & Commitment To Quality',
    buttonText: 'KNOW MORE'
  }
];

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);

  return (
    <section className="relative w-full h-[550px] overflow-hidden group">
      {/* Background Slider */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          className="absolute inset-0 bg-cover bg-center"
          style={{ 
            backgroundImage: `url("${slides[currentSlide].image}")`,
            backgroundPosition: 'center'
          }}
        >
          <div className="absolute inset-0 bg-black/20" />
        </motion.div>
      </AnimatePresence>

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-4">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -20, opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col items-center"
          >
            <h1 className="text-white text-4xl md:text-5xl lg:text-5xl font-bold tracking-tight mb-8 max-w-2xl drop-shadow-lg">
              {slides[currentSlide].title}
            </h1>
            
            <button className="bg-[#F0B90B] text-[#333] px-8 py-3.5 rounded-lg font-bold text-sm tracking-widest hover:bg-[#d9a70a] transition-all transform hover:scale-105 shadow-xl">
              {slides[currentSlide].buttonText}
            </button>
          </motion.div>
        </AnimatePresence>

        {/* Carousel Indicators */}
        <div className="absolute bottom-10 flex gap-2">
          {slides.map((_, index) => (
            <div 
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-2 h-2 rounded-full cursor-pointer transition-all ${
                currentSlide === index ? 'bg-[#F0B90B] w-6' : 'bg-white/50'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Navigation Arrows */}
      <button 
        onClick={prevSlide}
        className="absolute left-6 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-[#F0B90B] hover:text-[#333] transition-all opacity-0 group-hover:opacity-100 z-20"
      >
        <ChevronLeft size={24} />
      </button>
      <button 
        onClick={nextSlide}
        className="absolute right-6 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-[#F0B90B] hover:text-[#333] transition-all opacity-0 group-hover:opacity-100 z-20"
      >
        <ChevronRight size={24} />
      </button>

      {/* Help Chat Widget Placeholder */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3 pointer-events-none">
        <div className="bg-white px-4 py-2 rounded-lg shadow-xl text-[12px] font-medium text-[#333] animate-bounce pointer-events-auto cursor-pointer">
          We're online. How may I assist you?
          <div className="absolute -bottom-1.5 right-6 w-3 h-3 bg-white rotate-45 shadow-sm" />
        </div>
        <div className="w-14 h-14 bg-[#F0B90B] rounded-full shadow-2xl flex items-center justify-center text-[#333] pointer-events-auto cursor-pointer hover:scale-110 transition-transform">
          <MessageCircle size={28} />
        </div>
      </div>

      {/* Floating WhatsApp Placeholder */}
      <div className="fixed bottom-24 right-5 z-40 bg-[#25D366] text-white p-2.5 rounded-full shadow-xl hover:scale-110 transition-transform cursor-pointer">
        <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" className="css-i6dzq1"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 1 1-7.6-10.4 8.38 8.38 0 0 1 3.8.9L21 3.5Z"></path></svg>
      </div>
    </section>
  );
};

export default Hero;
