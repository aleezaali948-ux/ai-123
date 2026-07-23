import React, { useState } from 'react';
import { CheckCircle2, Clock, ArrowRight, Sparkles, ChevronDown, ChevronUp } from 'lucide-react';
import { PROCESS_STEPS } from '../data/atlasnexData';
import aiChatbotImg from '../assets/images/ai-chatbot-interface.png';

interface ProcessSectionProps {
  onOpenConsultation: () => void;
}

export const ProcessSection: React.FC<ProcessSectionProps> = ({ onOpenConsultation }) => {
  const [activeStepIndex, setActiveStepIndex] = useState<number>(0);

  return (
    <section id="process" className="py-24 bg-[#F7F8FA] relative overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-16">
          <div className="lg:col-span-7 flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <span className="h-[1px] w-12 bg-[#2563EB]" />
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#2563EB]">
                Our Methodology
              </span>
            </div>
            <h2 className="font-display font-semibold text-3xl sm:text-4xl md:text-5xl text-[#111827] tracking-[-0.02em]">
              End-to-End Enterprise Journey
            </h2>
            <p className="text-base text-[#6B7280] font-light leading-relaxed">
              Our structured 5-phase execution model transforms high-level business goals into scalable, secure, and production-ready artificial intelligence deployments.
            </p>

            <div className="pt-2">
              <button
                onClick={onOpenConsultation}
                className="px-5 py-2.5 bg-[#2563EB] text-white text-[13px] font-semibold rounded-full shadow-[0_4px_12px_rgba(37,99,235,0.2)] hover:bg-[#1d4ed8] transition-all cursor-pointer inline-flex items-center gap-2 shrink-0"
              >
                <span>Initiate Phase 01 Audit</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <img
              src={aiChatbotImg}
              onError={(e) => {
                e.currentTarget.src = '/images/ai-chatbot-interface.png';
              }}
              alt="Interactive AI Chatbot Methodology Interface"
              className="w-full max-w-xs sm:max-w-sm md:max-w-md h-auto object-contain pointer-events-none transition-transform duration-500 hover:scale-105 filter drop-shadow-md"
            />
          </div>
        </div>

        {/* Horizontal Steps Navigation Progress Line */}
        <div className="relative mb-12 hidden lg:block">
          <div className="absolute top-1/2 left-0 right-0 h-1 bg-[#E5E7EB] -translate-y-1/2 z-0" />
          <div
            className="absolute top-1/2 left-0 h-1 bg-[#2563EB] -translate-y-1/2 z-0 transition-all duration-500"
            style={{ width: `${(activeStepIndex / (PROCESS_STEPS.length - 1)) * 100}%` }}
          />

          <div className="relative z-10 grid grid-cols-5 gap-4 text-center">
            {PROCESS_STEPS.map((step, idx) => {
              const isActive = activeStepIndex === idx;
              const isPast = activeStepIndex > idx;

              return (
                <button
                  key={step.number}
                  onClick={() => setActiveStepIndex(idx)}
                  className="flex flex-col items-center group cursor-pointer"
                >
                  <div
                    className={`w-12 h-12 rounded-2xl flex items-center justify-center font-display font-bold text-sm transition-all duration-300 ${
                      isActive
                        ? 'bg-[#2563EB] text-white ring-4 ring-blue-100 shadow-md scale-110'
                        : isPast
                        ? 'bg-blue-50 text-[#2563EB] border border-blue-200'
                        : 'bg-white text-[#6B7280] border border-[#E5E7EB]'
                    }`}
                  >
                    {step.number}
                  </div>
                  <span className={`text-xs font-bold mt-3 transition-colors ${
                    isActive ? 'text-[#2563EB]' : 'text-[#111827] group-hover:text-[#2563EB]'
                  }`}>
                    {step.title}
                  </span>
                  <span className="text-[10px] text-[#6B7280] font-medium mt-0.5">{step.duration}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Step Showcase Card */}
        {PROCESS_STEPS[activeStepIndex] && (
          <div className="bg-white rounded-3xl p-6 sm:p-10 border border-[#E5E7EB] shadow-xs">
            
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#E5E7EB]">
              <div className="flex items-center gap-4">
                <span className="font-display font-extrabold text-3xl sm:text-4xl text-[#2563EB]">
                  {PROCESS_STEPS[activeStepIndex].number}
                </span>
                <div>
                  <h3 className="font-display font-bold text-2xl text-[#111827]">
                    {PROCESS_STEPS[activeStepIndex].title}
                  </h3>
                  <p className="text-xs font-semibold text-[#2563EB] mt-0.5">
                    {PROCESS_STEPS[activeStepIndex].tagline}
                  </p>
                </div>
              </div>

              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 text-[#2563EB] text-xs font-semibold border border-blue-200">
                <Clock className="w-4 h-4" />
                <span>Target Timeline: {PROCESS_STEPS[activeStepIndex].duration}</span>
              </div>
            </div>

            <p className="text-sm text-[#6B7280] leading-relaxed my-6">
              {PROCESS_STEPS[activeStepIndex].summary}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Deliverables Column */}
              <div className="bg-[#F7F8FA] p-6 rounded-2xl border border-[#E5E7EB]">
                <h4 className="text-xs font-bold text-[#111827] uppercase tracking-wider mb-4">
                  Phase Deliverables & Documentation
                </h4>
                <div className="space-y-2.5">
                  {PROCESS_STEPS[activeStepIndex].deliverables.map((item) => (
                    <div key={item} className="flex items-center gap-2.5 text-xs text-[#111827] font-semibold">
                      <CheckCircle2 className="w-4 h-4 text-[#2563EB] shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Key Activity Column */}
              <div className="bg-[#0E1117] text-white p-6 rounded-2xl border border-gray-800 flex flex-col justify-between">
                <div>
                  <h4 className="text-xs font-bold text-[#4FD1C5] uppercase tracking-wider mb-3">
                    Core Operational Focus
                  </h4>
                  <p className="text-xs text-gray-300 leading-relaxed font-mono">
                    {PROCESS_STEPS[activeStepIndex].keyActivity}
                  </p>
                </div>

                <div className="pt-4 border-t border-gray-800 flex items-center justify-between text-xs text-gray-400">
                  <span>SDN. BHD. Governance Protocol</span>
                  <span className="font-bold text-white">Phase {activeStepIndex + 1} of 5</span>
                </div>
              </div>

            </div>

            {/* Mobile Navigation Buttons */}
            <div className="flex items-center justify-between pt-6 mt-6 border-t border-[#E5E7EB] lg:hidden">
              <button
                disabled={activeStepIndex === 0}
                onClick={() => setActiveStepIndex(Math.max(0, activeStepIndex - 1))}
                className="px-4 py-2 text-xs font-semibold rounded-xl bg-[#F7F8FA] border border-[#E5E7EB] disabled:opacity-40"
              >
                Previous Step
              </button>
              <button
                disabled={activeStepIndex === PROCESS_STEPS.length - 1}
                onClick={() => setActiveStepIndex(Math.min(PROCESS_STEPS.length - 1, activeStepIndex + 1))}
                className="px-4 py-2 text-xs font-semibold rounded-xl bg-[#2563EB] text-white disabled:opacity-40"
              >
                Next Step
              </button>
            </div>

          </div>
        )}

      </div>
    </section>
  );
};
