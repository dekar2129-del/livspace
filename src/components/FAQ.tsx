import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

const faqItems = [
  {
    question: "What types of projects do you specialize in?",
    answer: "We specialize in a wide range of projects, including residential design (homes, villas, apartments), commercial design (offices, retails), exterior design, civil work, and decor & styling."
  },
  {
    question: "What is your pricing structure?",
    answer: "Our pricing varies based on the scope, complexity, and specific requirements of each project. We offer flexible pricing models suited to different scales of work."
  },
  {
     question: "Can you work within my budget?",
     answer: "Yes, we pride ourselves on our ability to create beautiful spaces while respecting our clients' budgets. We offer smart material selection and design optimizations to maximize value."
  },
  {
    question: "How do I get started with BC Interior Studio?",
    answer: "Getting started is easy! You can send us your queries through our website, call us, or visit our studio for an initial consultation where we discuss your vision and requirements."
  }
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="py-20 bg-[#f8f8f8]">
      <div className="max-w-[1440px] mx-auto px-8">
        <h2 className="text-[28px] font-bold text-[#333] mb-10">FAQs About Home Interior Design</h2>
        
        <div className="space-y-4">
          {faqItems.map((item, index) => (
            <div 
              key={index} 
              className="bg-white border-b border-gray-100 overflow-hidden transition-all duration-300"
            >
              <button 
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full py-5 px-6 flex items-center justify-between text-left hover:bg-gray-50 transition-colors"
              >
                <span className="text-[13px] font-bold text-[#444]">{index + 1}. {item.question}</span>
                {openIndex === index ? (
                  <Minus size={16} className="text-[#F0B90B]" />
                ) : (
                  <Plus size={16} className="text-gray-400 group-hover:text-[#F0B90B]" />
                )}
              </button>
              
              {openIndex === index && (
                <div className="px-6 pb-6 animate-in fade-in slide-in-from-top-2 duration-300">
                  <p className="text-[#666] text-[13px] leading-relaxed">
                    {item.answer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
