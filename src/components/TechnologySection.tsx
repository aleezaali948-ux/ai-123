import React, { useState } from 'react';
import { Cpu, Terminal, Network, ShieldCheck, Zap, Layers, Sparkles, X, CheckCircle2 } from 'lucide-react';
import { TECH_CATEGORIES } from '../data/atlasnexData';
import { TechCategory } from '../types';

export const TechnologySection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<TechCategory>(TECH_CATEGORIES[0]);
  const [activeNode, setActiveNode] = useState<{ name: string; level: string; description: string; spec: string } | null>(null);

  const allTechNodes = [
    'Artificial Intelligence', 'Machine Learning', 'Deep Learning', 'Predictive Analytics',
    'NLP', 'LLMs', 'Computer Vision', 'Business Intelligence', 'Data Engineering',
    'Workflow Automation', 'AI Agents', 'Cloud Computing', 'API Integration',
    'Enterprise Software', 'MLOps', 'Scalable AI Infrastructure'
  ];

  return (
    <section id="technology" className="py-24 bg-[#0E1117] text-white relative overflow-hidden">
      
      {/* Background ambient lighting effects */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-gradient-to-tr from-[#2563EB]/15 via-[#4FD1C5]/10 to-transparent rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="flex flex-col gap-4 mb-16 max-w-3xl">
          <div className="flex items-center gap-3">
            <span className="h-[1px] w-12 bg-[#2563EB]" />
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#4FD1C5]">
              Enterprise Tech Stack
            </span>
          </div>
          <h2 className="font-display font-semibold text-3xl sm:text-4xl md:text-5xl text-white tracking-[-0.02em]">
            High-Throughput Intelligence Architecture
          </h2>
          <p className="text-base text-gray-400 font-light leading-relaxed">
            Our technological ecosystem is built on modern distributed compute frameworks, GPU-accelerated neural networks, and zero-trust security standards.
          </p>
        </div>

        {/* Floating Technology Ecosystem Pills Bar */}
        <div className="mb-12 p-6 rounded-3xl bg-gray-900/60 border border-gray-800 backdrop-blur-md">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-bold text-gray-400 uppercase tracking-wider flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#4FD1C5]" />
              Core Technological Pillars (16 Modules)
            </span>
            <span className="text-[10px] font-mono text-[#60A5FA]">CLICK NODE TO INSPECT</span>
          </div>

          <div className="flex flex-wrap gap-2.5">
            {allTechNodes.map((tech) => (
              <button
                key={tech}
                onClick={() => {
                  // Find matching spec if available
                  const found = TECH_CATEGORIES.flatMap(c => c.nodes).find(n => n.name.toLowerCase().includes(tech.toLowerCase()) || tech.toLowerCase().includes(n.name.toLowerCase()));
                  setActiveNode(found || {
                    name: tech,
                    level: 'Enterprise Standard',
                    description: `Core enterprise module for ${tech} integrated into ATLASNEX SDN. BHD. pipelines.`,
                    spec: 'Sub-100ms latency profile with high availability failover.'
                  });
                }}
                className="px-4 py-2.5 rounded-2xl bg-gray-800/80 hover:bg-[#2563EB] text-gray-200 hover:text-white border border-gray-700/80 hover:border-[#2563EB] text-xs font-medium transition-all duration-200 hover:scale-105 cursor-pointer shadow-2xs"
              >
                {tech}
              </button>
            ))}
          </div>
        </div>

        {/* Category Selector Tabs */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT: Category Navigation */}
          <div className="lg:col-span-4 flex flex-col gap-3">
            {TECH_CATEGORIES.map((cat) => {
              const isSelected = selectedCategory.id === cat.id;
              return (
                <div
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat)}
                  className={`p-6 rounded-3xl border transition-all duration-300 cursor-pointer ${
                    isSelected
                      ? 'bg-blue-950/60 border-[#2563EB] shadow-lg shadow-blue-600/10'
                      : 'bg-gray-900/40 border-gray-800 hover:border-gray-700'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <h3 className={`font-display font-bold text-lg ${isSelected ? 'text-[#60A5FA]' : 'text-white'}`}>
                      {cat.name}
                    </h3>
                    <div className={`w-2 h-2 rounded-full ${isSelected ? 'bg-[#4FD1C5]' : 'bg-gray-700'}`} />
                  </div>
                  <p className="text-xs text-gray-400 leading-relaxed">
                    {cat.description}
                  </p>
                </div>
              );
            })}
          </div>

          {/* RIGHT: Technology Node Cards Grid */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {selectedCategory.nodes.map((node) => (
              <div
                key={node.name}
                onClick={() => setActiveNode(node)}
                className="bg-gray-900/60 hover:bg-gray-900 border border-gray-800 hover:border-[#2563EB]/60 p-6 rounded-3xl transition-all duration-300 cursor-pointer flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[10px] font-mono font-bold text-[#4FD1C5] bg-emerald-950/60 border border-emerald-800/60 px-2.5 py-0.5 rounded-full">
                      {node.level}
                    </span>
                    <Cpu className="w-5 h-5 text-gray-600 group-hover:text-[#2563EB] transition-colors" />
                  </div>

                  <h4 className="font-display font-bold text-lg text-white group-hover:text-[#60A5FA] transition-colors mb-2">
                    {node.name}
                  </h4>

                  <p className="text-xs text-gray-400 leading-relaxed mb-4">
                    {node.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-gray-800 flex items-center justify-between text-[11px] font-mono text-gray-500 group-hover:text-gray-300">
                  <span>SPEC: {node.spec}</span>
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>

      {/* Node Technical Inspection Modal */}
      {activeNode && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
          <div className="bg-[#0E1117] border border-gray-800 rounded-3xl max-w-lg w-full p-6 sm:p-8 relative shadow-2xl text-white">
            <button
              onClick={() => setActiveNode(null)}
              className="absolute top-6 right-6 p-2 rounded-full bg-gray-800 hover:bg-gray-700 text-gray-300 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 rounded-2xl bg-blue-950 border border-blue-800 text-[#4FD1C5]">
                <Terminal className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[10px] font-mono text-[#4FD1C5] uppercase">{activeNode.level}</span>
                <h3 className="font-display font-bold text-xl text-white">{activeNode.name}</h3>
              </div>
            </div>

            <p className="text-xs text-gray-300 leading-relaxed mb-4">
              {activeNode.description}
            </p>

            <div className="p-4 rounded-2xl bg-gray-900 border border-gray-800 font-mono text-xs text-gray-400 space-y-2 mb-6">
              <div className="text-[10px] text-gray-500 uppercase">Architecture Spec</div>
              <div className="text-white">{activeNode.spec}</div>
            </div>

            <button
              onClick={() => setActiveNode(null)}
              className="w-full py-3 rounded-xl bg-[#2563EB] hover:bg-blue-600 text-white font-bold text-xs transition-colors"
            >
              Close Spec Inspection
            </button>
          </div>
        </div>
      )}

    </section>
  );
};
