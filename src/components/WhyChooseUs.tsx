import React, { useState } from 'react';
import { ShieldCheck, Check, X, Sparkles, ArrowRight, Lock, Clock, Zap } from 'lucide-react';
import { COMPARISON_POINTS } from '../data/atlasnexData';

interface WhyChooseUsProps {
  onOpenConsultation: () => void;
}

export const WhyChooseUs: React.FC<WhyChooseUsProps> = ({ onOpenConsultation }) => {
  const [activeHighlight, setActiveHighlight] = useState<number>(0);

  const coreDifferentiators = [
    { title: 'AI-First Approach', desc: 'Engineered natively for deep learning, transformers, and neural workflow automation.' },
    { title: 'Tailor-Made Solutions', desc: 'Proprietary architectures customized specifically to your unique business logic.' },
    { title: 'Enterprise-Ready Tech', desc: 'Bank-grade ISO27001 security, zero data leakage, and 99.9% uptime SLA.' },
    { title: 'End-to-End Delivery', desc: 'From initial audit and data cleaning to model fine-tuning, cloud deployment, and MLOps.' },
    { title: 'Business-Focused Innovation', desc: 'Every model parameter is optimized directly for tangible revenue growth or cost savings.' }
  ];

  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col gap-4 mb-16 max-w-3xl">
          <div className="flex items-center gap-3">
            <span className="h-[1px] w-12 bg-[#2563EB]" />
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#2563EB]">
              The ATLASNEX Advantage
            </span>
          </div>
          <h2 className="font-display font-semibold text-3xl sm:text-4xl md:text-5xl text-[#111827] tracking-[-0.02em]">
            Why Enterprise Leaders Choose ATLASNEX
          </h2>
          <p className="text-base text-[#6B7280] font-light leading-relaxed">
            Unlike traditional legacy vendors offering black-box templates or generic SaaS apps, ATLASNEX engineers high-performance, private AI infrastructure designed for long-term ROI.
          </p>
        </div>

        {/* Differentiators Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-16">
          {coreDifferentiators.map((diff, idx) => (
            <div
              key={diff.title}
              onClick={() => setActiveHighlight(idx)}
              className={`p-6 rounded-3xl border transition-all duration-300 cursor-pointer flex flex-col justify-between ${
                activeHighlight === idx
                  ? 'bg-[#2563EB] text-white border-[#2563EB] shadow-xl shadow-blue-500/15'
                  : 'bg-[#F7F8FA] hover:bg-white text-[#111827] border-[#E5E7EB]'
              }`}
            >
              <div>
                <div className={`w-8 h-8 rounded-xl flex items-center justify-center font-bold text-xs mb-4 ${
                  activeHighlight === idx ? 'bg-white/20 text-white' : 'bg-blue-50 text-[#2563EB]'
                }`}>
                  0{idx + 1}
                </div>
                <h3 className="font-display font-bold text-base mb-2">
                  {diff.title}
                </h3>
                <p className={`text-xs leading-relaxed ${activeHighlight === idx ? 'text-white/80' : 'text-[#6B7280]'}`}>
                  {diff.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Side-by-Side Enterprise Comparison Matrix */}
        <div className="bg-[#0E1117] text-white rounded-3xl p-6 sm:p-10 border border-gray-800 shadow-2xl relative overflow-hidden">
          
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-8 border-b border-gray-800">
            <div>
              <span className="text-xs font-bold text-[#4FD1C5] uppercase tracking-wider">
                COMPREHENSIVE AUDIT
              </span>
              <h3 className="font-display font-bold text-2xl text-white">
                ATLASNEX vs. Traditional AI Vendors
              </h3>
            </div>

            <button
              onClick={onOpenConsultation}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-bold text-white bg-[#2563EB] hover:bg-blue-600 rounded-xl transition-colors"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#4FD1C5]" />
              <span>Schedule Vendor Evaluation</span>
            </button>
          </div>

          {/* Comparison Rows */}
          <div className="divide-y divide-gray-800/80 pt-4">
            {COMPARISON_POINTS.map((item) => (
              <div key={item.feature} className="py-5 grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
                
                {/* Feature Label */}
                <div className="md:col-span-3 text-xs font-bold text-gray-400 uppercase tracking-wider">
                  {item.feature}
                </div>

                {/* ATLASNEX Advantage */}
                <div className="md:col-span-5 bg-blue-950/40 border border-blue-500/30 p-4 rounded-2xl flex items-start gap-3">
                  <div className="p-1 rounded-full bg-[#2563EB] text-white shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-[#60A5FA] block mb-0.5">ATLASNEX SDN. BHD.</span>
                    <p className="text-xs text-gray-200 leading-relaxed">{item.atlasnex}</p>
                  </div>
                </div>

                {/* Traditional Vendor Limitation */}
                <div className="md:col-span-4 bg-gray-900/50 border border-gray-800 p-4 rounded-2xl flex items-start gap-3">
                  <div className="p-1 rounded-full bg-gray-800 text-gray-400 shrink-0 mt-0.5">
                    <X className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-gray-400 block mb-0.5">Traditional Vendors</span>
                    <p className="text-xs text-gray-400 leading-relaxed">{item.traditional}</p>
                  </div>
                </div>

              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
};
