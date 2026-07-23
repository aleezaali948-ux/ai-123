import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { GlassCubeHero } from './components/GlassCubeHero';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { IndustriesSection } from './components/IndustriesSection';
import { WhyChooseUs } from './components/WhyChooseUs';
import { TechnologySection } from './components/TechnologySection';
import { ProcessSection } from './components/ProcessSection';
import { CtaSection } from './components/CtaSection';
import { Footer } from './components/Footer';
import { ConsultationModal } from './components/ConsultationModal';

export default function App() {
  const [isConsultationOpen, setIsConsultationOpen] = useState(false);

  const handleOpenConsultation = () => {
    setIsConsultationOpen(true);
  };

  const handleCloseConsultation = () => {
    setIsConsultationOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#F7F8FA] text-[#111827] font-sans antialiased selection:bg-[#2563EB] selection:text-white">
      {/* Floating Glass Navbar */}
      <Navbar onOpenConsultation={handleOpenConsultation} />

      {/* Main Storytelling Sections */}
      <main>
        {/* 01. Signature Hero with 3D Transparent Optical Glass AI Cube */}
        <GlassCubeHero onOpenConsultation={handleOpenConsultation} />

        {/* 02. About Section: Architecture Visualization & Company Story */}
        <AboutSection />

        {/* 03. Services: Asymmetrical Masonry Layout with Technical Inspection Drawers */}
        <ServicesSection onOpenConsultation={handleOpenConsultation} />

        {/* 04. Industries: Interactive Sector Explorer & ROI Calculator */}
        <IndustriesSection onOpenConsultation={handleOpenConsultation} />

        {/* 05. Why Choose Us: Side-by-Side Enterprise Audit Matrix */}
        <WhyChooseUs onOpenConsultation={handleOpenConsultation} />

        {/* 06. Technology: Dark Premium Floating Ecosystem & Spec Inspector */}
        <TechnologySection />

        {/* 07. Process: 5-Phase Horizontal Methodology & Deliverables */}
        <ProcessSection onOpenConsultation={handleOpenConsultation} />

        {/* 08. Final CTA: Dark Cinematic Contact Dispatches */}
        <CtaSection onOpenConsultation={handleOpenConsultation} />
      </main>

      {/* 09. Footer: Minimal Enterprise Footprint & SDN. BHD. Metadata */}
      <Footer onOpenConsultation={handleOpenConsultation} />

      {/* Interactive Consultation & ROI Strategy Modal */}
      <ConsultationModal
        isOpen={isConsultationOpen}
        onClose={handleCloseConsultation}
      />
    </div>
  );
}
