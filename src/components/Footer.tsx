import React, { useState } from 'react';
import { Sparkles, Phone, Mail, MapPin, ArrowUpRight, Shield, X } from 'lucide-react';
import { COMPANY_INFO } from '../data/atlasnexData';
import { AtlasnexLogo } from './AtlasnexLogo';

interface FooterProps {
  onOpenConsultation: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenConsultation }) => {
  const [activeLegalModal, setActiveLegalModal] = useState<'privacy' | 'terms' | null>(null);

  return (
    <footer className="bg-[#0B0D12] text-gray-400 pt-16 pb-12 border-t border-gray-800 relative">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-16 border-b border-gray-800">
          
          {/* Brand & Corporate Overview */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            <a href="#home" className="flex items-center gap-3 group">
              <AtlasnexLogo
                size={34}
                textClassName="text-white text-lg"
                badgeClassName="text-[#4FD1C5] bg-blue-950/60 border-blue-800/80"
              />
            </a>
            <span className="text-[10px] font-mono tracking-widest text-gray-500 uppercase -mt-2">
              SDN. BHD. ({COMPANY_INFO.registration})
            </span>

            <p className="text-xs text-gray-400 leading-relaxed max-w-sm font-normal">
              An Enterprise Artificial Intelligence Solutions Company. We partner with organizations to design, build, and deploy high-performance AI systems that drive operational efficiency and sustainable growth.
            </p>

            <div className="flex items-center gap-2 pt-2">
              <span className="w-2 h-2 rounded-full bg-[#4FD1C5]" />
              <span className="text-[11px] font-mono text-gray-300">
                Operating Hours: {COMPANY_INFO.operatingHours}
              </span>
            </div>
          </div>

          {/* Core Navigation Links */}
          <div className="lg:col-span-2 flex flex-col gap-3">
            <span className="text-xs font-bold text-white uppercase tracking-wider">
              Navigation
            </span>
            <ul className="space-y-2 text-xs">
              <li><a href="#home" className="hover:text-white transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-white transition-colors">About Us</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Services</a></li>
              <li><a href="#industries" className="hover:text-white transition-colors">Industries</a></li>
              <li><a href="#technology" className="hover:text-white transition-colors">Technology Stack</a></li>
              <li><a href="#process" className="hover:text-white transition-colors">Methodology</a></li>
              <li><a href="#contact" className="hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* AI Services List */}
          <div className="lg:col-span-2 flex flex-col gap-3">
            <span className="text-xs font-bold text-white uppercase tracking-wider">
              Core Capabilities
            </span>
            <ul className="space-y-2 text-xs">
              <li><a href="#services" className="hover:text-white transition-colors">AI Strategy & Advisory</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Custom AI Development</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Machine Learning Models</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Generative AI & LLMs</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Intelligent Automation</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Computer Vision Systems</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">AI Enterprise Integration</a></li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="lg:col-span-3 flex flex-col gap-3">
            <span className="text-xs font-bold text-white uppercase tracking-wider">
              Headquarters
            </span>
            <div className="space-y-2.5 text-xs">
              <p className="flex items-start gap-2 text-gray-300 leading-relaxed">
                <MapPin className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" />
                <span>{COMPANY_INFO.headquarters}</span>
              </p>
              <p className="flex items-center gap-2 text-gray-300">
                <Phone className="w-4 h-4 text-[#2563EB] shrink-0" />
                <a href={`tel:${COMPANY_INFO.phone}`} className="hover:text-white font-mono">{COMPANY_INFO.phone}</a>
              </p>
              <p className="flex items-center gap-2 text-gray-300">
                <Mail className="w-4 h-4 text-[#4FD1C5] shrink-0" />
                <a href={`mailto:${COMPANY_INFO.email}`} className="hover:text-white font-mono">{COMPANY_INFO.email}</a>
              </p>
            </div>

            <button
              onClick={onOpenConsultation}
              className="mt-2 inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-bold text-white bg-[#2563EB] hover:bg-blue-600 rounded-xl transition-colors cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#4FD1C5]" />
              <span>Book Architecture Review</span>
            </button>
          </div>

        </div>

        {/* Bottom Bar & Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <div>
            © {new Date().getFullYear()} <strong className="text-gray-300">ATLASNEX SDN. BHD.</strong> All rights reserved.
          </div>

          <div className="flex items-center gap-6">
            <button
              onClick={() => setActiveLegalModal('privacy')}
              className="hover:text-gray-300 transition-colors"
            >
              Privacy Policy
            </button>
            <button
              onClick={() => setActiveLegalModal('terms')}
              className="hover:text-gray-300 transition-colors"
            >
              Terms of Governance
            </button>
            <span className="text-gray-600">ISO 27001 Certified</span>
          </div>
        </div>

      </div>

      {/* Legal Modals */}
      {activeLegalModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in text-white">
          <div className="bg-[#0E1117] border border-gray-800 rounded-3xl max-w-xl w-full p-6 sm:p-8 relative max-h-[85vh] overflow-y-auto">
            <button
              onClick={() => setActiveLegalModal(null)}
              className="absolute top-6 right-6 p-2 rounded-full bg-gray-800 hover:bg-gray-700 text-gray-300 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="font-display font-bold text-xl text-white mb-4">
              {activeLegalModal === 'privacy' ? 'Data Privacy & Sovereignty Governance' : 'Terms of Enterprise Governance'}
            </h3>

            <div className="text-xs text-gray-300 space-y-3 leading-relaxed">
              <p>
                ATLASNEX SDN. BHD. adheres to international data protection protocols (GDPR, ISO 27001, SOC 2 Type II). All client data processed for model training or inference remains 100% owned by the enterprise client.
              </p>
              <p>
                We enforce strict zero-retention policies on external model calls and maintain private VPC air-gapped options for sensitive government, healthcare, and financial workloads.
              </p>
            </div>

            <button
              onClick={() => setActiveLegalModal(null)}
              className="mt-6 w-full py-3 rounded-xl bg-[#2563EB] hover:bg-blue-600 text-white font-bold text-xs"
            >
              Understood
            </button>
          </div>
        </div>
      )}

    </footer>
  );
};
