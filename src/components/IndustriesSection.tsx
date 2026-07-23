import React, { useState } from 'react';
import { 
  Building2, Landmark, Activity, Factory, ShoppingBag, Truck, 
  HardHat, GraduationCap, Radio, Briefcase, CheckCircle2, ArrowRight, Calculator, Sparkles 
} from 'lucide-react';
import { INDUSTRIES_DATA } from '../data/atlasnexData';
import { IndustryItem } from '../types';

interface IndustriesSectionProps {
  onOpenConsultation: () => void;
}

export const IndustriesSection: React.FC<IndustriesSectionProps> = ({ onOpenConsultation }) => {
  const [selectedIndustry, setSelectedIndustry] = useState<IndustryItem>(INDUSTRIES_DATA[0]);
  const [calculatorVolume, setCalculatorVolume] = useState<number>(50); // Scale factor slider

  const renderIcon = (iconName: string, className: string = 'w-5 h-5') => {
    switch (iconName) {
      case 'Building2': return <Building2 className={className} />;
      case 'Landmark': return <Landmark className={className} />;
      case 'Activity': return <Activity className={className} />;
      case 'Factory': return <Factory className={className} />;
      case 'ShoppingBag': return <ShoppingBag className={className} />;
      case 'Truck': return <Truck className={className} />;
      case 'HardHat': return <HardHat className={className} />;
      case 'GraduationCap': return <GraduationCap className={className} />;
      case 'Radio': return <Radio className={className} />;
      case 'Briefcase': return <Briefcase className={className} />;
      default: return <Building2 className={className} />;
    }
  };

  // Estimate calculated impact based on slider
  const estimatedSavings = (calculatorVolume * 85000).toLocaleString();
  const hoursSaved = (calculatorVolume * 1200).toLocaleString();

  return (
    <section id="industries" className="py-24 bg-[#F7F8FA] relative overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col gap-4 mb-16 max-w-3xl">
          <div className="flex items-center gap-3">
            <span className="h-[1px] w-12 bg-[#2563EB]" />
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#2563EB]">
              Sector Specific Solutions
            </span>
          </div>
          <h2 className="font-display font-semibold text-3xl sm:text-4xl md:text-5xl text-[#111827] tracking-[-0.02em]">
            Industry Artificial Intelligence Explorer
          </h2>
          <p className="text-base text-[#6B7280] font-light leading-relaxed">
            Every industry has unique data structures, regulatory constraints, and operational bottlenecks. Explore how ATLASNEX deploys targeted AI models across 10 major vertical sectors.
          </p>
        </div>

        {/* Explorer Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT: Industry Selector List */}
          <div className="lg:col-span-4 bg-white rounded-3xl p-4 border border-[#E5E7EB] shadow-2xs space-y-1.5">
            <div className="px-4 py-3 border-b border-[#E5E7EB] mb-2 flex items-center justify-between">
              <span className="text-xs font-bold text-[#111827] uppercase tracking-wider">
                Select Sector
              </span>
              <span className="text-[10px] font-semibold text-[#2563EB] bg-blue-50 px-2 py-0.5 rounded-full">
                10 Verticals
              </span>
            </div>

            {INDUSTRIES_DATA.map((ind) => {
              const isSelected = selectedIndustry.id === ind.id;
              return (
                <button
                  key={ind.id}
                  onClick={() => setSelectedIndustry(ind)}
                  className={`w-full flex items-center justify-between px-4 py-3.5 rounded-2xl text-xs font-semibold transition-all duration-200 text-left cursor-pointer ${
                    isSelected
                      ? 'bg-[#2563EB] text-white shadow-md shadow-blue-500/20'
                      : 'text-[#6B7280] hover:text-[#111827] hover:bg-[#F7F8FA]'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-xl transition-colors ${
                      isSelected ? 'bg-white/20 text-white' : 'bg-[#F7F8FA] text-[#2563EB]'
                    }`}>
                      {renderIcon(ind.iconName)}
                    </div>
                    <span>{ind.name}</span>
                  </div>

                  <span className={`font-mono text-[10px] ${isSelected ? 'text-white/80' : 'text-gray-400'}`}>
                    {ind.code}
                  </span>
                </button>
              );
            })}
          </div>

          {/* RIGHT: Dynamic Industry Showcase & ROI Calculator */}
          <div className="lg:col-span-8 flex flex-col gap-6">
            
            {/* Main Showcase Panel */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E5E7EB] shadow-xs flex flex-col gap-6">
              
              {/* Header Info */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#E5E7EB]">
                <div className="flex items-center gap-3">
                  <div className="p-3.5 rounded-2xl bg-blue-50 text-[#2563EB] border border-blue-200">
                    {renderIcon(selectedIndustry.iconName, "w-7 h-7")}
                  </div>
                  <div>
                    <span className="text-xs font-extrabold text-[#2563EB] font-mono">{selectedIndustry.code}</span>
                    <h3 className="font-display font-bold text-2xl text-[#111827]">
                      {selectedIndustry.name}
                    </h3>
                  </div>
                </div>

                {/* Key Stat Badge */}
                <div className="bg-[#0E1117] text-white p-4 rounded-2xl flex flex-col items-end shrink-0">
                  <span className="font-display font-extrabold text-2xl text-[#4FD1C5]">
                    {selectedIndustry.statNumber}
                  </span>
                  <span className="text-[10px] text-gray-300 font-medium">{selectedIndustry.statLabel}</span>
                </div>
              </div>

              {/* Headline & Description */}
              <div>
                <h4 className="font-display font-bold text-lg text-[#111827] mb-2">
                  {selectedIndustry.headline}
                </h4>
                <p className="text-sm text-[#6B7280] leading-relaxed">
                  {selectedIndustry.description}
                </p>
              </div>

              {/* Real World AI Use Cases Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {selectedIndustry.useCases.map((uc) => (
                  <div key={uc.title} className="p-5 rounded-2xl bg-[#F7F8FA] border border-[#E5E7EB] flex flex-col gap-2">
                    <span className="text-xs font-bold text-[#111827]">{uc.title}</span>
                    <p className="text-xs text-[#6B7280] leading-relaxed">{uc.description}</p>
                    <div className="mt-2 pt-2 border-t border-[#E5E7EB] flex items-center gap-1.5 text-xs font-bold text-[#2563EB]">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Impact: {uc.impact}</span>
                    </div>
                  </div>
                ))}
              </div>

              {/* ROI & Savings Interactive Slider */}
              <div className="p-6 rounded-2xl bg-gradient-to-br from-blue-50/80 to-cyan-50/50 border border-blue-200 flex flex-col gap-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#2563EB] uppercase">
                    <Calculator className="w-4 h-4" />
                    <span>Sector ROI & Efficiency Simulator</span>
                  </div>
                  <span className="text-xs font-mono font-bold text-[#111827]">
                    Enterprise Scale: {calculatorVolume}%
                  </span>
                </div>

                <input
                  type="range"
                  min="10"
                  max="100"
                  value={calculatorVolume}
                  onChange={(e) => setCalculatorVolume(Number(e.target.value))}
                  className="w-full accent-[#2563EB] cursor-pointer"
                />

                <div className="grid grid-cols-2 gap-4 pt-2 text-center">
                  <div className="bg-white p-3 rounded-xl border border-blue-200 shadow-2xs">
                    <div className="text-[10px] text-gray-500 uppercase font-bold">Estimated Annual Cost Savings</div>
                    <div className="font-display font-extrabold text-lg text-[#2563EB] mt-0.5">
                      ${estimatedSavings} USD
                    </div>
                  </div>
                  <div className="bg-white p-3 rounded-xl border border-blue-200 shadow-2xs">
                    <div className="text-[10px] text-gray-500 uppercase font-bold">Automated Productivity Hours</div>
                    <div className="font-display font-extrabold text-lg text-[#111827] mt-0.5">
                      {hoursSaved} Hours / Year
                    </div>
                  </div>
                </div>
              </div>

              {/* Call to Action Footer */}
              <div className="flex items-center justify-between pt-2">
                <span className="text-xs text-[#6B7280]">
                  Estimated ROI: <strong className="text-[#2563EB]">{selectedIndustry.roiEstimate}</strong>
                </span>

                <button
                  onClick={onOpenConsultation}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-bold text-white bg-[#2563EB] hover:bg-blue-700 rounded-xl transition-colors"
                >
                  <span>Build {selectedIndustry.name} Solution</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
