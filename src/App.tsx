import React, { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProblemSection } from './components/ProblemSection';
import { ServicesSection } from './components/ServicesSection';
import { IndustriesSection } from './components/IndustriesSection';
import { ProcessSection } from './components/ProcessSection';
import { AboutSection } from './components/AboutSection';
import { Marquee } from './components/Marquee';
import { ContactFooter } from './components/ContactFooter';
import { AuditModal } from './components/AuditModal';
import { AdminLeadsModal } from './components/AdminLeadsModal';

export const App: React.FC = () => {
  const [isAuditModalOpen, setIsAuditModalOpen] = useState(false);
  const [isAdminModalOpen, setIsAdminModalOpen] = useState(false);

  const openAuditModal = () => setIsAuditModalOpen(true);
  const closeAuditModal = () => setIsAuditModalOpen(false);

  return (
    <div className="page-wrapper">
      <Header />
      <Hero onOpenAudit={openAuditModal} />

      <div className="ed-main">
        <ProblemSection />
        <ServicesSection />
        <IndustriesSection />
        <ProcessSection />
        <AboutSection />
        <Marquee />
        <ContactFooter
          onOpenAudit={openAuditModal}
          onOpenAdmin={() => setIsAdminModalOpen(true)}
        />
      </div>

      <AuditModal isOpen={isAuditModalOpen} onClose={closeAuditModal} />
      <AdminLeadsModal
        isOpen={isAdminModalOpen}
        onClose={() => setIsAdminModalOpen(false)}
      />
    </div>
  );
};

export default App;
