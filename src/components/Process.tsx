import React from 'react';
import { ClipboardList, Layout, CheckCircle } from 'lucide-react';

const steps = [
  {
    title: 'Consultation & Assessment',
    desc: 'We start by understanding your needs, style preferences, and budget to create a tailored design plan.',
    icon: <ClipboardList size={32} />
  },
  {
    title: 'Design Concept & Development',
    desc: 'Our team develops comprehensive design concepts, including layouts, mood boards, and 3D visualizations.',
    icon: <Layout size={32} />
  },
  {
    title: 'Implementation & Execution',
    desc: 'We handle the entire execution process, ensuring high-quality craftsmanship and timely delivery of your dream space.',
    icon: <CheckCircle size={32} />
  }
];

const Process = () => {
  return (
    <section className="py-20 bg-white" id="how-it-works">
      <div className="max-w-[1440px] mx-auto px-8">
        <div className="text-center mb-16">
          <h2 className="text-[32px] font-bold text-[#333] mb-4">Our Design Journey</h2>
          <p className="text-[#666] text-lg max-w-2xl mx-auto leading-relaxed">
            From initial concept to final execution, we follow a streamlined process to ensure a hassle-free experience.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
          {/* Connecting Line for Desktop */}
          <div className="hidden md:block absolute top-[60px] left-[15%] right-[15%] h-[2px] bg-gray-100 z-0" />
          
          {steps.map((step, index) => (
            <div key={index} className="relative z-10 flex flex-col items-center text-center group">
              <div className="w-20 h-20 bg-white border-4 border-gray-50 rounded-full flex items-center justify-center text-[#F0B90B] shadow-lg group-hover:scale-110 transition-transform duration-300 mb-6 bg-white">
                {step.icon}
              </div>
              <div className="flex flex-col items-center">
                <span className="text-[12px] font-bold text-[#F0B90B] uppercase tracking-widest mb-2">Step {index + 1}</span>
                <h3 className="text-xl font-bold text-[#333] mb-4">{step.title}</h3>
                <p className="text-[#666] text-[14px] leading-relaxed max-w-[280px]">
                  {step.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Process;
