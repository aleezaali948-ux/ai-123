import React, { useState } from 'react';
import { 
  Compass, Cpu, TrendingUp, Sparkles, Workflow, Eye, BarChart3, Layers, 
  ArrowUpRight, CheckCircle2, ChevronRight, X, Shield, Terminal, Zap 
} from 'lucide-react';
import { SERVICES_DATA } from '../data/atlasnexData';
import { ServiceItem } from '../types';

interface ServicesSectionProps {
  onOpenConsultation: () => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onOpenConsultation }) => {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  // Helper to get Lucide icon component dynamically
  const renderIcon = (iconName: string, className: string = 'w-6 h-6') => {
    switch (iconName) {
      case 'Compass': return <Compass className={className} />;
      case 'Cpu': return <Cpu className={className} />;
      case 'TrendingUp': return <TrendingUp className={className} />;
      case 'Sparkles': return <Sparkles className={className} />;
      case 'Workflow': return <Workflow className={className} />;
      case 'Eye': return <Eye className={className} />;
      case 'BarChart3': return <BarChart3 className={className} />;
      case 'Layers': return <Layers className={className} />;
      default: return <Sparkles className={className} />;
    }
  };

  return (
    <section id="services" className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div className="flex flex-col gap-4 max-w-2xl">
            <div className="flex items-center gap-3">
              <span className="h-[1px] w-12 bg-[#2563EB]" />
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#2563EB]">
                Enterprise AI Services
              </span>
            </div>
            <h2 className="font-display font-semibold text-3xl sm:text-4xl md:text-5xl text-[#111827] tracking-[-0.02em]">
              Intelligent Capabilities Built for Scale
            </h2>
            <p className="text-base text-[#6B7280] font-light leading-relaxed">
              From high-level AI strategy to production-grade LLM deployments and edge computer vision, we engineer custom solutions that give your organization an insurmountable competitive advantage.
            </p>
          </div>

          <button
            onClick={onOpenConsultation}
            className="px-5 py-2.5 bg-[#2563EB] text-white text-[13px] font-semibold rounded-full shadow-[0_4px_12px_rgba(37,99,235,0.2)] hover:bg-[#1d4ed8] transition-all cursor-pointer inline-flex items-center gap-2 shrink-0"
          >
            <span>Request Technical Proposal</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>

        {/* Asymmetrical Masonry Layout Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 items-stretch">
          
          {SERVICES_DATA.map((service, index) => {
            // Asymmetrical span rules per index
            let colSpan = 'lg:col-span-4';
            if (index === 0) colSpan = 'lg:col-span-7'; // Large feature card
            else if (index === 1) colSpan = 'lg:col-span-5'; // Medium companion
            else if (index === 2) colSpan = 'lg:col-span-5'; // Medium
            else if (index === 3) colSpan = 'lg:col-span-7'; // Large Generative AI
            else if (index === 4) colSpan = 'lg:col-span-8'; // Horizontal Automation
            else if (index === 5) colSpan = 'lg:col-span-4'; // Vertical Vision
            else if (index === 6) colSpan = 'lg:col-span-6'; // Analytics
            else if (index === 7) colSpan = 'lg:col-span-6'; // Middleware Integration

            return (
              <div
                key={service.id}
                onClick={() => setSelectedService(service)}
                className={`${colSpan} group relative bg-[#F7F8FA] hover:bg-white rounded-3xl p-7 sm:p-8 border border-[#E5E7EB] hover:border-[#2563EB]/40 shadow-2xs hover:shadow-xl hover:shadow-blue-500/5 transition-all duration-300 flex flex-col justify-between cursor-pointer overflow-hidden`}
              >
                {/* Top Subtle Accent Gradient Glow on Hover */}
                <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-br from-[#2563EB]/10 to-[#4FD1C5]/10 rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                <div>
                  {/* Category & Icon Row */}
                  <div className="flex items-center justify-between gap-4 mb-6">
                    <div className="p-3.5 rounded-2xl bg-white border border-[#E5E7EB] shadow-2xs group-hover:bg-[#2563EB] group-hover:border-[#2563EB] group-hover:text-white transition-all duration-300">
                      {renderIcon(service.iconName, "w-6 h-6 text-[#2563EB] group-hover:text-white transition-colors")}
                    </div>

                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#6B7280] group-hover:text-[#2563EB] transition-colors bg-white px-3 py-1 rounded-full border border-[#E5E7EB]">
                      {service.category}
                    </span>
                  </div>

                  {/* Title & Tagline */}
                  <h3 className="font-display font-bold text-xl sm:text-2xl text-[#111827] group-hover:text-[#2563EB] transition-colors tracking-tight mb-2">
                    {service.title}
                  </h3>
                  <p className="text-xs font-semibold text-[#2563EB] mb-3">
                    {service.tagline}
                  </p>
                  <p className="text-sm text-[#6B7280] leading-relaxed mb-6">
                    {service.description}
                  </p>

                  {/* Service Items List */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-4 border-t border-[#E5E7EB]/80">
                    {service.items.slice(0, 4).map((item) => (
                      <div key={item} className="flex items-center gap-2 text-xs text-[#111827] font-medium">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#2563EB] shrink-0" />
                        <span className="truncate">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Footer Link CTA */}
                <div className="pt-6 mt-6 border-t border-[#E5E7EB]/60 flex items-center justify-between text-xs font-semibold text-[#111827] group-hover:text-[#2563EB]">
                  <span>Inspect Technical Architecture</span>
                  <div className="p-2 rounded-xl bg-white group-hover:bg-[#2563EB] text-[#111827] group-hover:text-white border border-[#E5E7EB] transition-colors">
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </div>

              </div>
            );
          })}

        </div>

      </div>

      {/* Service Detail Modal / Technical Inspection Drawer */}
      {selectedService && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md animate-fade-in">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 border border-[#E5E7EB] shadow-2xl relative max-h-[90vh] overflow-y-auto">
            
            {/* Close Button */}
            <button
              onClick={() => setSelectedService(null)}
              className="absolute top-6 right-6 p-2.5 rounded-full bg-[#F7F8FA] hover:bg-gray-200 text-[#111827] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal Header */}
            <div className="flex items-center gap-4 mb-6">
              <div className="p-4 rounded-2xl bg-blue-50 border border-blue-200 text-[#2563EB]">
                {renderIcon(selectedService.iconName, "w-8 h-8")}
              </div>
              <div>
                <span className="text-xs font-bold text-[#2563EB] uppercase tracking-wider">
                  {selectedService.category}
                </span>
                <h3 className="font-display font-bold text-2xl text-[#111827]">
                  {selectedService.title}
                </h3>
              </div>
            </div>

            <p className="text-sm text-[#6B7280] leading-relaxed mb-6">
              {selectedService.description}
            </p>

            {/* Deliverables & Capabilities */}
            <div className="mb-6">
              <h4 className="text-xs font-bold text-[#111827] uppercase tracking-wider mb-3">
                Full Service Scope & Deliverables
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {selectedService.items.map((item) => (
                  <div key={item} className="flex items-center gap-2 p-2.5 rounded-xl bg-[#F7F8FA] border border-[#E5E7EB] text-xs font-semibold text-[#111827]">
                    <CheckCircle2 className="w-4 h-4 text-[#2563EB] shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Technical Architecture Note */}
            <div className="p-4 rounded-2xl bg-[#0E1117] text-white mb-6 font-mono text-xs space-y-2">
              <div className="flex items-center gap-2 text-[#4FD1C5] font-bold text-[11px]">
                <Terminal className="w-4 h-4" />
                <span>ENTERPRISE TECH SPECIFICATION</span>
              </div>
              <p className="text-gray-300 leading-relaxed text-[11px]">
                {selectedService.architectureNote}
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-3 pt-4 border-t border-[#E5E7EB]">
              <button
                onClick={() => {
                  setSelectedService(null);
                  onOpenConsultation();
                }}
                className="flex-1 py-3 px-5 rounded-xl bg-[#2563EB] hover:bg-blue-700 text-white text-xs font-bold transition-colors text-center"
              >
                Schedule Architecture Review
              </button>
              <button
                onClick={() => setSelectedService(null)}
                className="py-3 px-5 rounded-xl bg-[#F7F8FA] hover:bg-gray-200 text-[#111827] text-xs font-semibold transition-colors"
              >
                Close Window
              </button>
            </div>

          </div>
        </div>
      )}

    </section>
  );
};
