import React from 'react';
import { Facebook, Twitter, Instagram, Youtube, Linkedin, ChevronDown } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-[#3b2e3a] text-white pt-20 pb-10">
      <div className="max-w-[1440px] mx-auto px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-20">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <div className="mb-6 flex items-center">
              <img 
                src="https://bcinteriorstudio.com/wp-content/uploads/2024/01/1-2-1.png" 
                alt="BC Interior Studio" 
                className="h-20 w-auto brightness-0 invert" 
              />
            </div>
            <div className="flex gap-4 mb-8">
              <a href="#" className="hover:text-[#F0B90B] transition-colors"><Facebook size={18} /></a>
              <a href="#" className="hover:text-[#F0B90B] transition-colors"><Twitter size={18} /></a>
              <a href="#" className="hover:text-[#F0B90B] transition-colors"><Instagram size={18} /></a>
              <a href="#" className="hover:text-[#F0B90B] transition-colors"><Youtube size={18} /></a>
              <a href="#" className="hover:text-[#F0B90B] transition-colors"><Linkedin size={18} /></a>
            </div>
            <div className="space-y-4">
               <p className="text-[10px] opacity-70 uppercase tracking-widest font-bold">Download our app</p>
               <div className="flex flex-col gap-2">
                  <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/7/78/Google_Play_Store_badge_EN.svg/2560px-Google_Play_Store_badge_EN.svg.png" className="h-8 w-auto object-contain bg-white/5 p-1 rounded" alt="Google Play" />
                  <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/3/3c/Download_on_the_App_Store_Badge.svg/2560px-Download_on_the_App_Store_Badge.svg.png" className="h-8 w-auto object-contain bg-white/5 p-1 rounded" alt="App Store" />
               </div>
            </div>
          </div>

          {/* Links Columns */}
          <div>
            <h4 className="text-[11px] font-bold uppercase tracking-widest mb-6 opacity-60">Offerings</h4>
            <ul className="space-y-3">
              <li><a href="#" className="flex items-center justify-between text-[13px] hover:text-[#F0B90B] transition-colors">Interiors <ChevronDown size={14} /></a></li>
              <li><a href="#" className="flex items-center justify-between text-[13px] hover:text-[#F0B90B] transition-colors">Furnishings</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-[11px] font-bold uppercase tracking-widest mb-6 opacity-60">Get Inspired</h4>
            <ul className="space-y-3">
              <li><a href="#" className="flex items-center justify-between text-[13px] hover:text-[#F0B90B] transition-colors">Design Ideas <ChevronDown size={14} /></a></li>
              <li><a href="#" className="flex items-center justify-between text-[13px] hover:text-[#F0B90B] transition-colors">Magazine <ChevronDown size={14} /></a></li>
              <li><a href="#" className="flex items-center justify-between text-[13px] hover:text-[#F0B90B] transition-colors">BC Interior Studio TV <ChevronDown size={14} /></a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-[11px] font-bold uppercase tracking-widest mb-6 opacity-60">Company</h4>
            <ul className="space-y-3 text-[13px] text-white/80">
              <li><a href="#" className="hover:text-white transition-colors">Refer a friend</a></li>
              <li><a href="#" className="hover:text-white transition-colors">How it works</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Policies</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Terms and conditions</a></li>
              <li><a href="#" className="hover:text-white transition-colors">About us</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Store Locator</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Contact us</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Privacy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Own a franchise</a></li>
              <li><a href="#" className="hover:text-white transition-colors">BC Interior Studio Reviews</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Interior Designer</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Our locations</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Unsubscribe</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-[11px] font-bold uppercase tracking-widest mb-6 opacity-60">Contact Us</h4>
            <div className="space-y-6 text-[13px]">
               <div>
                  <p className="opacity-60 mb-1">Call us</p>
                  <p className="font-bold">1800-309-0930</p>
               </div>
               <div>
                  <p className="opacity-60 mb-1">Email us</p>
                  <p className="font-bold">info@bcinteriorstudio.com</p>
               </div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-10 flex flex-col md:flex-row justify-between items-center text-[11px] opacity-60">
          <p>© 2026 bcinteriorstudio.com All Rights Reserved</p>
          <div className="mt-4 md:mt-0 flex gap-6">
            <p>*For full scope, please visit www.bcinteriorstudio.com</p>
            <p>^For kitchen, wardrobes and storage</p>
          </div>
        </div>

        <div className="mt-10 pt-10 border-t border-white/10">
           <h5 className="text-[12px] font-bold mb-4 opacity-80">Discover Top Interior Designers with BC Interior Studio</h5>
           <p className="text-[10px] leading-relaxed opacity-50">
              BC Interior Studio (Bani's Creation & Interior) is your premier destination for high-end residential and commercial design. We champion creativity and passion in every project, ensuring that your space—whether it be a home, office, or storefront—reflects your unique personality and lifestyle. From initial consultation to final execution, our expert team provides end-to-end solutions including exterior design, civil work, and decor styling.
           </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
