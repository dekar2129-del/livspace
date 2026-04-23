import React, { useState } from 'react';
import { ChevronDown, Search, User, X, ShoppingBag, MapPin, PhoneCall } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  const [showCookieNotice, setShowCookieNotice] = useState(true);

  return (
    <header className="w-full font-sans sticky top-0 z-50 bg-white shadow-sm">
      {/* Cookie Notice */}
      <AnimatePresence>
        {showCookieNotice && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="bg-[#333333] text-white text-[12px] py-2 flex justify-center items-center relative"
          >
            <p>Our website uses cookies. <a href="#" className="underline">Learn more</a></p>
            <button 
              onClick={() => setShowCookieNotice(false)}
              className="absolute right-4 p-1 hover:bg-white/10 rounded-full transition-colors"
            >
              <X size={14} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Navbar */}
      <div className="border-b border-gray-100">
        <div className="max-w-[1440px] mx-auto px-4 md:px-8 h-24 flex items-center justify-between">
          <div className="flex items-center gap-10">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2">
              <img 
                src="https://bcinteriorstudio.com/wp-content/uploads/2024/01/1-2-1.png" 
                alt="BC Interior Studio" 
                className="h-18 w-auto"
              />
            </Link>

            {/* Main Links */}
            <nav className="hidden lg:flex items-center gap-6 text-[14px] font-medium text-[#333]">
              <Link to="/design-ideas" className="flex items-center gap-1 hover:text-[#F0B90B] transition-colors">Design Ideas <ChevronDown size={14} /></Link>
              <Link to="/magazine" className="flex items-center gap-1 hover:text-[#F0B90B] transition-colors">Magazine <ChevronDown size={14} /></Link>
              <Link to="/cities" className="flex items-center gap-1 hover:text-[#F0B90B] transition-colors">Cities <ChevronDown size={14} /></Link>
              <Link to="/projects" className="hover:text-[#F0B90B] transition-colors">Projects</Link>
              <Link to="/store-locator" className="hover:text-[#F0B90B] transition-colors">Store Locator</Link>
              <div className="flex items-center gap-1 hover:text-[#F0B90B] transition-colors cursor-pointer">More <ChevronDown size={14} /></div>
            </nav>
          </div>

          <div className="flex items-center gap-6">
            <div className="hidden md:flex items-center gap-2 text-[14px] font-medium text-[#333] group cursor-pointer">
              <span>Shop Furnishings</span>
              <span className="bg-[#b3ff00] text-[10px] px-1.5 py-0.5 rounded font-bold">NEW</span>
            </div>
            <div className="flex items-center gap-4 text-[#333]">
              <button className="flex items-center gap-1 hover:text-[#F0B90B] transition-colors">
                <User size={20} strokeWidth={1.5} />
                <ChevronDown size={14} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Secondary Navbar */}
      <div className="hidden md:block bg-white border-b border-gray-100 py-3">
        <div className="max-w-[1440px] mx-auto px-8 flex items-center justify-between">
          <nav className="flex items-center gap-8 text-[13px] text-[#555] font-normal">
            <a href="#" className="hover:text-[#333] transition-colors">How it works</a>
            <a href="#" className="flex items-center gap-1 hover:text-[#333] transition-colors">Offerings <ChevronDown size={12} /></a>
            <a href="#" className="flex items-center gap-1 hover:text-[#333] transition-colors">Price Calculators <ChevronDown size={12} /></a>
            <a href="#" className="hover:text-[#333] transition-colors">The Modular Journey</a>
            <a href="#" className="hover:text-[#333] transition-colors">Own a franchise</a>
          </nav>
          <button className="bg-[#F0B90B] text-[#333] px-4 py-1.5 rounded-lg text-[12px] font-bold tracking-wide hover:bg-[#d9a70a] transition-colors shadow-sm">
            CONSULT ONLINE NOW
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
