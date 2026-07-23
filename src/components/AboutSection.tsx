import React, { useState } from 'react';
import { Cpu, ShieldCheck, Database, Zap, Layers, Network, CheckCircle2, ArrowRight, BarChart2, Activity, Server, Lock } from 'lucide-react';
import { COMPANY_INFO } from '../data/atlasnexData';
import aiRobotImg from '../assets/images/ai-robot.png';

export const AboutSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'architecture' | 'inference' | 'governance'>('architecture');
  const [simulatedLoad, setSimulatedLoad] = useState(84);
  const [activeTimeline, setActiveTimeline] = useState<number>(0);

  const capabilities = [
    'Artificial Intelligence',
    'Machine Learning',
    'Large Language Models (LLMs)',
    'Computer Vision',
    'Data Analytics',
    'Intelligent Automation'
  ];

  const timelineEvents = [
    {
      year: 'Phase 01',
      title: 'Foundation & Research',
      description: 'Established ATLASNEX SDN. BHD. with core focus on high-throughput enterprise LLM fine-tuning and computer vision architectures.'
    },
    {
      year: 'Phase 02',
      title: 'Enterprise Deployment Matrix',
      description: 'Expanded deployment pipelines across Financial Services, Healthcare, Government, and Industrial Manufacturing verticals.'
    },
    {
      year: 'Phase 03',
      title: 'Autonomous AI Orchestration',
      description: 'Launched multi-agent orchestration frameworks and zero-retention private cloud sovereign AI infrastructure.'
    }
  ];

  return (
    <section id="about" className="py-24 bg-[#F7F8FA] relative overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-start gap-4 mb-16 max-w-3xl">
          <div className="flex items-center gap-3">
            <span className="h-[1px] w-12 bg-[#2563EB]" />
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#2563EB]">
              About ATLASNEX SDN. BHD.
            </span>
          </div>
          <h2 className="font-display font-semibold text-3xl sm:text-4xl md:text-5xl text-[#111827] tracking-[-0.02em]">
            Building the Future with Artificial Intelligence
          </h2>
          <p className="text-base sm:text-lg text-[#6B7280] font-light leading-relaxed">
            Artificial Intelligence is reshaping the way businesses operate, compete, and grow. ATLASNEX helps organizations unlock the full potential of AI through innovative, scalable, and enterprise-ready solutions.
          </p>
        </div>

        {/* Asymmetrical Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* LEFT: Enterprise AI Architecture Interactive Visualization */}
          <div className="lg:col-span-6 bg-white rounded-3xl p-6 sm:p-8 border border-[#E5E7EB] shadow-xs hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between pb-6 border-b border-[#E5E7EB]">
              <div>
                <h3 className="font-display font-bold text-xl text-[#111827]">
                  Enterprise Architecture
                </h3>
                <p className="text-xs text-[#6B7280] mt-0.5">
                  Live System Workflow & Model Inference Telemetry
                </p>
              </div>

              {/* Selector Tabs */}
              <div className="flex items-center gap-1 bg-[#F7F8FA] p-1 rounded-xl border border-[#E5E7EB]">
                <button
                  onClick={() => setActiveTab('architecture')}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all ${
                    activeTab === 'architecture'
                      ? 'bg-white text-[#2563EB] shadow-xs'
                      : 'text-[#6B7280] hover:text-[#111827]'
                  }`}
                >
                  Workflow
                </button>
                <button
                  onClick={() => setActiveTab('inference')}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all ${
                    activeTab === 'inference'
                      ? 'bg-white text-[#2563EB] shadow-xs'
                      : 'text-[#6B7280] hover:text-[#111827]'
                  }`}
                >
                  Inference
                </button>
                <button
                  onClick={() => setActiveTab('governance')}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all ${
                    activeTab === 'governance'
                      ? 'bg-white text-[#2563EB] shadow-xs'
                      : 'text-[#6B7280] hover:text-[#111827]'
                  }`}
                >
                  Security
                </button>
              </div>
            </div>

            {/* TAB CONTENT 1: System Workflow */}
            {activeTab === 'architecture' && (
              <div className="py-6 flex flex-col gap-6">
                <div className="grid grid-cols-3 gap-3 text-center">
                  <div className="p-4 rounded-2xl bg-[#F7F8FA] border border-[#E5E7EB] flex flex-col items-center gap-2">
                    <Database className="w-6 h-6 text-[#2563EB]" />
                    <span className="text-xs font-bold text-[#111827]">01 Data Sources</span>
                    <span className="text-[10px] text-[#6B7280]">ERP, CRM, Streams</span>
                  </div>
                  <div className="p-4 rounded-2xl bg-blue-50/60 border border-blue-200 flex flex-col items-center gap-2">
                    <Cpu className="w-6 h-6 text-[#2563EB] animate-pulse" />
                    <span className="text-xs font-bold text-[#2563EB]">02 Core Engine</span>
                    <span className="text-[10px] text-[#2563EB]/80">Fine-Tuned LLMs & Vision</span>
                  </div>
                  <div className="p-4 rounded-2xl bg-[#F7F8FA] border border-[#E5E7EB] flex flex-col items-center gap-2">
                    <Zap className="w-6 h-6 text-[#4FD1C5]" />
                    <span className="text-xs font-bold text-[#111827]">03 Automation</span>
                    <span className="text-[10px] text-[#6B7280]">Sub-100ms Action</span>
                  </div>
                </div>

                {/* Animated Stream Visualizer */}
                <div className="bg-[#0E1117] rounded-2xl p-5 text-white flex flex-col gap-3 font-mono text-xs">
                  <div className="flex items-center justify-between border-b border-gray-800 pb-2">
                    <span className="text-gray-400 text-[10px] uppercase">Telemetry Log</span>
                    <span className="text-[#4FD1C5] text-[10px]">STATUS: OK</span>
                  </div>
                  <div className="space-y-1 text-[11px] text-gray-300">
                    <p className="flex items-center gap-2">
                      <span className="text-blue-400">&gt;</span> [Data Ingest] Processing 12,400 events/sec from ERP
                    </p>
                    <p className="flex items-center gap-2">
                      <span className="text-[#4FD1C5]">&gt;</span> [LLM RAG] Vector search index query latency: 1.12ms
                    </p>
                    <p className="flex items-center gap-2">
                      <span className="text-blue-400">&gt;</span> [Agent Routing] Executing autonomous approval workflow
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* TAB CONTENT 2: Model Inference Telemetry */}
            {activeTab === 'inference' && (
              <div className="py-6 flex flex-col gap-5">
                <div className="flex items-center justify-between text-xs text-[#6B7280]">
                  <span>Cluster Load: {simulatedLoad}%</span>
                  <button
                    onClick={() => setSimulatedLoad(Math.floor(Math.random() * 20) + 75)}
                    className="text-[#2563EB] hover:underline font-semibold"
                  >
                    Refresh Load
                  </button>
                </div>
                <div className="w-full bg-[#E5E7EB] h-2.5 rounded-full overflow-hidden">
                  <div
                    className="bg-gradient-to-r from-[#2563EB] to-[#4FD1C5] h-full transition-all duration-500 rounded-full"
                    style={{ width: `${simulatedLoad}%` }}
                  />
                </div>

                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className="p-3 rounded-xl bg-[#F7F8FA] border border-[#E5E7EB]">
                    <div className="text-gray-400 text-[10px] uppercase font-bold">GPU Cluster Memory</div>
                    <div className="font-mono font-bold text-[#111827] text-base mt-1">94.2 / 128 GB VRAM</div>
                  </div>
                  <div className="p-3 rounded-xl bg-[#F7F8FA] border border-[#E5E7EB]">
                    <div className="text-gray-400 text-[10px] uppercase font-bold">Token Generation Speed</div>
                    <div className="font-mono font-bold text-[#2563EB] text-base mt-1">182 Tokens / sec</div>
                  </div>
                </div>
              </div>
            )}

            {/* TAB CONTENT 3: Security & Governance */}
            {activeTab === 'governance' && (
              <div className="py-6 flex flex-col gap-4">
                <div className="p-4 rounded-2xl bg-blue-50/50 border border-blue-200 flex items-start gap-3">
                  <Lock className="w-5 h-5 text-[#2563EB] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-xs font-bold text-[#111827]">Zero Data Leakage Assurance</h4>
                    <p className="text-xs text-[#6B7280] mt-1 leading-relaxed">
                      Your proprietary corporate data never trains public base models. All inference requests are encrypted in isolated private VPC clusters.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="flex items-center gap-2 p-2.5 rounded-xl border border-[#E5E7EB]">
                    <CheckCircle2 className="w-4 h-4 text-[#2563EB]" />
                    <span className="font-semibold text-[#111827]">ISO 27001 Certified</span>
                  </div>
                  <div className="flex items-center gap-2 p-2.5 rounded-xl border border-[#E5E7EB]">
                    <CheckCircle2 className="w-4 h-4 text-[#2563EB]" />
                    <span className="font-semibold text-[#111827]">SOC 2 Type II Audited</span>
                  </div>
                  <div className="flex items-center gap-2 p-2.5 rounded-xl border border-[#E5E7EB]">
                    <CheckCircle2 className="w-4 h-4 text-[#2563EB]" />
                    <span className="font-semibold text-[#111827]">GDPR & HIPAA Compliant</span>
                  </div>
                  <div className="flex items-center gap-2 p-2.5 rounded-xl border border-[#E5E7EB]">
                    <CheckCircle2 className="w-4 h-4 text-[#2563EB]" />
                    <span className="font-semibold text-[#111827]">On-Prem Air-Gapped</span>
                  </div>
                </div>
              </div>
            )}

            {/* Architecture Highlights Footer */}
            <div className="pt-4 border-t border-[#E5E7EB] flex items-center justify-between text-xs text-[#6B7280]">
              <span>SDN. BHD. Corporate Tech Stack</span>
              <span className="font-semibold text-[#2563EB]">100% Guaranteed Uptime SLA</span>
            </div>

          </div>

          {/* RIGHT: Company Story & Interactive Capability Matrix */}
          <div className="lg:col-span-6 flex flex-col gap-6">
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
              <img
                src={aiRobotImg}
                onError={(e) => {
                  e.currentTarget.src = '/images/ai-robot.png';
                }}
                alt="ATLASNEX AI Robot Assistant"
                className="w-44 h-44 sm:w-52 sm:h-52 md:w-60 md:h-60 object-contain shrink-0 pointer-events-none transition-transform duration-500 hover:scale-105 filter drop-shadow-md"
              />
              <div className="flex flex-col gap-4">
                <h3 className="font-display font-bold text-2xl sm:text-3xl text-[#111827] leading-tight">
                  Partnering Across Your Entire AI Transformation Journey
                </h3>
                <p className="text-base text-[#6B7280] leading-relaxed">
                  We partner with businesses throughout their AI transformation journey—from strategy and development to deployment and optimization. By combining world-class machine learning models with domain-specific engineering, ATLASNEX delivers tangible, measurable business outcomes.
                </p>
              </div>
            </div>

            {/* Core Expertise Chips */}
            <div>
              <h4 className="text-xs font-bold text-[#111827] uppercase tracking-wider mb-3">
                Core Domains of Expertise
              </h4>
              <div className="flex flex-wrap gap-2">
                {capabilities.map((cap) => (
                  <span
                    key={cap}
                    className="px-3.5 py-2 text-xs font-semibold text-[#111827] bg-white border border-[#E5E7EB] rounded-xl shadow-2xs hover:border-[#2563EB] hover:text-[#2563EB] transition-colors"
                  >
                    {cap}
                  </span>
                ))}
              </div>
            </div>

            {/* Interactive Timeline Tabs */}
            <div className="bg-white rounded-2xl p-6 border border-[#E5E7EB]">
              <h4 className="text-xs font-bold text-[#111827] uppercase tracking-wider mb-4">
                Enterprise Roadmap Framework
              </h4>
              <div className="flex flex-col gap-3">
                {timelineEvents.map((evt, idx) => (
                  <div
                    key={evt.year}
                    onClick={() => setActiveTimeline(idx)}
                    className={`p-4 rounded-xl border transition-all cursor-pointer ${
                      activeTimeline === idx
                        ? 'bg-blue-50/50 border-[#2563EB] shadow-2xs'
                        : 'bg-[#F7F8FA] border-transparent hover:border-[#E5E7EB]'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-extrabold text-[#2563EB]">{evt.year}</span>
                      <span className="text-xs font-bold text-[#111827]">{evt.title}</span>
                    </div>
                    {activeTimeline === idx && (
                      <p className="text-xs text-[#6B7280] mt-2 pt-2 border-t border-blue-200/50 leading-relaxed">
                        {evt.description}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
