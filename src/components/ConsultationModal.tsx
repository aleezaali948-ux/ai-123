import React, { useState } from 'react';
import { X, Sparkles, CheckCircle2, ArrowRight, ShieldCheck, Building2, Mail, Phone, User, Send } from 'lucide-react';
import { ConsultationFormData } from '../types';
import { AtlasnexLogo } from './AtlasnexLogo';

interface ConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ConsultationModal: React.FC<ConsultationModalProps> = ({ isOpen, onClose }) => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState<ConsultationFormData>({
    fullName: '',
    email: '',
    companyName: '',
    phone: '',
    industry: 'Financial Services',
    primaryGoal: 'Generative AI Applications & Knowledge RAG',
    timeline: '1 - 3 Months',
    budgetRange: '$50,000 - $150,000 USD',
    notes: ''
  });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md animate-fade-in">
      <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-10 border border-[#E5E7EB] shadow-2xl relative max-h-[92vh] overflow-y-auto">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2.5 rounded-full bg-[#F7F8FA] hover:bg-gray-200 text-[#111827] transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {!submitted ? (
          <div>
            {/* Header */}
            <div className="flex flex-col gap-2 mb-6">
              <AtlasnexLogo size={36} textClassName="text-[#111827] text-xl" />
              <h3 className="font-display font-bold text-2xl text-[#111827]">
                Book Enterprise AI Consultation
              </h3>
            </div>

            <p className="text-sm text-[#6B7280] mb-6">
              Schedule a technical strategy review with our Senior AI Architects. We evaluate your data readiness, security compliance, and draft a high-ROI implementation roadmap.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#111827] mb-1.5">
                    Full Name *
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      required
                      type="text"
                      placeholder="e.g. Alexander Tan"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#F7F8FA] border border-[#E5E7EB] text-xs font-medium text-[#111827] focus:outline-none focus:border-[#2563EB]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#111827] mb-1.5">
                    Work Email *
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      required
                      type="email"
                      placeholder="alexander@company.my"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#F7F8FA] border border-[#E5E7EB] text-xs font-medium text-[#111827] focus:outline-none focus:border-[#2563EB]"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#111827] mb-1.5">
                    Company / Organization *
                  </label>
                  <div className="relative">
                    <Building2 className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      required
                      type="text"
                      placeholder="e.g. Enterprise Group Berhad"
                      value={formData.companyName}
                      onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                      className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#F7F8FA] border border-[#E5E7EB] text-xs font-medium text-[#111827] focus:outline-none focus:border-[#2563EB]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#111827] mb-1.5">
                    Phone Number
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="tel"
                      placeholder="+60 17-381 4799"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#F7F8FA] border border-[#E5E7EB] text-xs font-medium text-[#111827] focus:outline-none focus:border-[#2563EB]"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#111827] mb-1.5">
                    Industry Sector
                  </label>
                  <select
                    value={formData.industry}
                    onChange={(e) => setFormData({ ...formData, industry: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-[#F7F8FA] border border-[#E5E7EB] text-xs font-medium text-[#111827] focus:outline-none focus:border-[#2563EB]"
                  >
                    <option>Government & Public Sector</option>
                    <option>Financial Services & Banking</option>
                    <option>Healthcare & Life Sciences</option>
                    <option>Manufacturing & Industry 4.0</option>
                    <option>Retail & E-Commerce</option>
                    <option>Logistics & Supply Chain</option>
                    <option>Construction & Real Estate</option>
                    <option>Education & EdTech</option>
                    <option>Telecommunications</option>
                    <option>Professional Services & Legal</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#111827] mb-1.5">
                    Primary Goal / Objective
                  </label>
                  <select
                    value={formData.primaryGoal}
                    onChange={(e) => setFormData({ ...formData, primaryGoal: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-[#F7F8FA] border border-[#E5E7EB] text-xs font-medium text-[#111827] focus:outline-none focus:border-[#2563EB]"
                  >
                    <option>AI Strategy & Feasibility Audit</option>
                    <option>Custom Enterprise Software Development</option>
                    <option>Generative AI & LLM RAG Systems</option>
                    <option>Intelligent Workflow Automation</option>
                    <option>Edge Computer Vision & Quality Control</option>
                    <option>Legacy ERP/CRM AI Integration</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#111827] mb-1.5">
                  Project Context / Specific Requirements
                </label>
                <textarea
                  rows={3}
                  placeholder="Tell us about your current technology stack, data volume, or target deployment timeline..."
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  className="w-full p-4 rounded-xl bg-[#F7F8FA] border border-[#E5E7EB] text-xs font-medium text-[#111827] focus:outline-none focus:border-[#2563EB]"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-4 rounded-2xl bg-gradient-to-r from-[#2563EB] to-[#0E1117] text-white font-bold text-xs shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Send className="w-4 h-4 text-[#4FD1C5]" />
                  <span>Submit Enterprise Strategy Request</span>
                </button>
              </div>

              <p className="text-[10px] text-center text-[#6B7280]">
                Strict ISO 27001 NDA Protected. Your corporate data remains 100% confidential.
              </p>

            </form>
          </div>
        ) : (
          <div className="py-8 text-center flex flex-col items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <h3 className="font-display font-bold text-2xl text-[#111827]">
              Strategy Request Received
            </h3>

            <p className="text-sm text-[#6B7280] max-w-md leading-relaxed">
              Thank you, <strong className="text-[#111827]">{formData.fullName}</strong>. Senior AI Solutions Architects from <strong className="text-[#2563EB]">ATLASNEX SDN. BHD.</strong> will review your submission and contact you within 24 business hours at <strong className="text-[#111827]">{formData.email}</strong>.
            </p>

            <button
              onClick={() => {
                setSubmitted(false);
                onClose();
              }}
              className="mt-4 px-8 py-3 rounded-xl bg-[#2563EB] text-white font-bold text-xs"
            >
              Return to Website
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
