import React, { useState } from 'react';
import { Phone, Mail, MapPin, Send, Sparkles, CheckCircle2, ArrowRight } from 'lucide-react';
import { COMPANY_INFO } from '../data/atlasnexData';

interface CtaSectionProps {
  onOpenConsultation: () => void;
}

export const CtaSection: React.FC<CtaSectionProps> = ({ onOpenConsultation }) => {
  const [formSent, setFormSent] = useState(false);
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactMessage, setContactMessage] = useState('');

  const handleDirectSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSent(true);
  };

  return (
    <section id="contact" className="py-24 bg-[#0E1117] text-white relative overflow-hidden">
      
      {/* Background ambient lighting */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-to-br from-[#2563EB]/20 via-[#4FD1C5]/10 to-transparent rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* LEFT: Cinematic Typography & Direct Contact Info */}
          <div className="lg:col-span-6 flex flex-col gap-6">
            <div className="flex items-center gap-3">
              <span className="h-[1px] w-12 bg-[#2563EB]" />
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#4FD1C5]">
                Ready to Innovate
              </span>
            </div>

            <h2 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl text-white tracking-tight leading-[1.08]">
              Let's Build Smarter Businesses <br className="hidden sm:inline" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#60A5FA] via-[#2563EB] to-[#4FD1C5]">
                with Artificial Intelligence
              </span>
            </h2>

            <p className="text-base sm:text-lg text-gray-300 leading-relaxed font-normal">
              Whether you're exploring AI for the first time or expanding enterprise-wide capabilities, ATLASNEX provides the expertise, technology and innovation needed to accelerate digital transformation.
            </p>

            {/* Direct Contact Details Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              <a
                href={`tel:${COMPANY_INFO.phone}`}
                className="p-5 rounded-2xl bg-gray-900/80 hover:bg-gray-900 border border-gray-800 hover:border-[#2563EB] transition-all flex items-center gap-4 group"
              >
                <div className="p-3 rounded-xl bg-blue-950 text-[#60A5FA] group-hover:bg-[#2563EB] group-hover:text-white transition-colors">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] text-gray-400 uppercase font-bold block">DIRECT PHONE</span>
                  <span className="font-mono text-sm font-bold text-white group-hover:text-[#60A5FA] transition-colors">
                    {COMPANY_INFO.phone}
                  </span>
                </div>
              </a>

              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="p-5 rounded-2xl bg-gray-900/80 hover:bg-gray-900 border border-gray-800 hover:border-[#2563EB] transition-all flex items-center gap-4 group"
              >
                <div className="p-3 rounded-xl bg-blue-950 text-[#4FD1C5] group-hover:bg-[#2563EB] group-hover:text-white transition-colors">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] text-gray-400 uppercase font-bold block">EMAIL INQUIRIES</span>
                  <span className="font-mono text-sm font-bold text-white group-hover:text-[#4FD1C5] transition-colors">
                    {COMPANY_INFO.email}
                  </span>
                </div>
              </a>
            </div>

            {/* Registered Corporate Address */}
            <div className="p-5 rounded-2xl bg-gray-900/50 border border-gray-800/80 flex items-start gap-4">
              <div className="p-3 rounded-xl bg-gray-800 text-gray-300 shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] text-gray-400 uppercase font-bold block">CORPORATE HEADQUARTERS</span>
                <p className="text-xs text-gray-300 leading-relaxed mt-0.5">
                  {COMPANY_INFO.headquarters}
                </p>
                <p className="text-[10px] text-gray-500 font-mono mt-1">
                  Registration No: {COMPANY_INFO.registration}
                </p>
              </div>
            </div>

          </div>

          {/* RIGHT: High-Converting Contact Form Card */}
          <div className="lg:col-span-6 bg-gray-900/90 rounded-3xl p-6 sm:p-8 border border-gray-800 shadow-2xl backdrop-blur-md">
            
            {!formSent ? (
              <form onSubmit={handleDirectSubmit} className="space-y-4">
                <div className="flex items-center gap-2 mb-2">
                  <Sparkles className="w-5 h-5 text-[#4FD1C5]" />
                  <h3 className="font-display font-bold text-xl text-white">
                    Get in Touch with Our AI Engineers
                  </h3>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-300 mb-1">
                    Your Name *
                  </label>
                  <input
                    required
                    type="text"
                    placeholder="Enter your full name"
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-gray-800/80 border border-gray-700 text-xs font-medium text-white focus:outline-none focus:border-[#2563EB]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-300 mb-1">
                    Corporate Email *
                  </label>
                  <input
                    required
                    type="email"
                    placeholder="you@company.my"
                    value={contactEmail}
                    onChange={(e) => setContactEmail(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-gray-800/80 border border-gray-700 text-xs font-medium text-white focus:outline-none focus:border-[#2563EB]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-300 mb-1">
                    How Can ATLASNEX Assist Your Business? *
                  </label>
                  <textarea
                    required
                    rows={4}
                    placeholder="Briefly describe your enterprise objectives or challenges..."
                    value={contactMessage}
                    onChange={(e) => setContactMessage(e.target.value)}
                    className="w-full p-4 rounded-xl bg-gray-800/80 border border-gray-700 text-xs font-medium text-white focus:outline-none focus:border-[#2563EB]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 rounded-2xl bg-gradient-to-r from-[#2563EB] to-[#1D4ED8] hover:from-blue-600 hover:to-blue-800 text-white font-bold text-xs shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Send className="w-4 h-4 text-[#4FD1C5]" />
                  <span>Send Message to ATLASNEX</span>
                </button>

                <p className="text-[10px] text-center text-gray-500">
                  Guaranteed response within 1 business day.
                </p>

              </form>
            ) : (
              <div className="py-12 text-center flex flex-col items-center gap-4">
                <div className="w-16 h-16 rounded-full bg-emerald-950 text-[#4FD1C5] border border-emerald-800 flex items-center justify-center">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h3 className="font-display font-bold text-2xl text-white">
                  Message Dispatched
                </h3>
                <p className="text-xs text-gray-300 max-w-sm leading-relaxed">
                  Thank you for reaching out to <strong className="text-white">ATLASNEX SDN. BHD.</strong> Our corporate team will review your message and reply promptly.
                </p>
                <button
                  onClick={() => setFormSent(false)}
                  className="mt-2 text-xs font-semibold text-[#60A5FA] underline hover:text-white"
                >
                  Send another message
                </button>
              </div>
            )}

          </div>

        </div>

      </div>
    </section>
  );
};
