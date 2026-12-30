import React, { Suspense, lazy, useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProblemSection } from './components/ProblemSection';
import { ServicesSection } from './components/ServicesSection';
import { IndustriesSection } from './components/IndustriesSection';
import { ZipFeedSection } from './components/ZipFeedSection';
import { TowAlertsSection } from './components/TowAlertsSection';
import { ProcessSection } from './components/ProcessSection';
import { AboutSection } from './components/AboutSection';
import { Marquee } from './components/Marquee';
import { ContactFooter } from './components/ContactFooter';
import { AuditModal } from './components/AuditModal';
import { MobileActionBar } from './components/MobileActionBar';
import { IS_PREVIEW } from './config';

// The team lead list loads only when opened, and never in the preview build.
const AdminLeadsModal = IS_PREVIEW
  ? null
  : lazy(() =>
      import('./components/AdminLeadsModal').then((m) => ({ default: m.AdminLeadsModal }))
    );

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
        <ServicesSection onOpenAudit={openAuditModal} />
        <IndustriesSection />
        <ZipFeedSection />
        <TowAlertsSection />
        <ProcessSection />
        <AboutSection />
        <Marquee />
        <ContactFooter
          onOpenAudit={openAuditModal}
          onOpenAdmin={() => setIsAdminModalOpen(true)}
        />
      </div>

      <MobileActionBar />

      <AuditModal isOpen={isAuditModalOpen} onClose={closeAuditModal} />
      {AdminLeadsModal && isAdminModalOpen && (
        <Suspense fallback={null}>
          <AdminLeadsModal isOpen onClose={() => setIsAdminModalOpen(false)} />
        </Suspense>
      )}
    </div>
  );
};

export default App;
