import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomeView } from './components/views/HomeView';
import { SmartServiceFinderView } from './components/views/SmartServiceFinderView';
import { ServicesDirectoryView } from './components/views/ServicesDirectoryView';
import { ServiceDetailView } from './components/views/ServiceDetailView';
import { ApplicationFlowView } from './components/views/ApplicationFlowView';
import { DashboardView } from './components/views/DashboardView';
import { TrackApplicationView } from './components/views/TrackApplicationView';
import { SewaKendraView } from './components/views/SewaKendraView';
import { HelpCenterView } from './components/views/HelpCenterView';
import { AccessibilityModal } from './components/AccessibilityModal';
import { VoiceSearchModal } from './components/VoiceSearchModal';
import { UXCaseStudyModal } from './components/views/UXCaseStudyModal';
import { CertificateModal } from './components/views/CertificateModal';

const MainContent: React.FC = () => {
  const { activeView } = useApp();

  const renderView = () => {
    switch (activeView) {
      case 'home':
        return <HomeView />;
      case 'service_finder':
        return <SmartServiceFinderView />;
      case 'services':
        return <ServicesDirectoryView />;
      case 'service_detail':
        return <ServiceDetailView />;
      case 'application_form':
        return <ApplicationFlowView />;
      case 'dashboard':
      case 'my_applications':
      case 'my_certificates':
      case 'my_documents':
        return <DashboardView />;
      case 'track_application':
        return <TrackApplicationView />;
      case 'sewa_kendra':
        return <SewaKendraView />;
      case 'help_center':
        return <HelpCenterView />;
      default:
        return <HomeView />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#030712] text-slate-100 selection:bg-[#E6AF2E] selection:text-black">
      {/* Universal Sticky Header with Accessibility, Language and Auth */}
      <Header />

      {/* Main Dynamic View Content */}
      <main className="flex-1">
        {renderView()}
      </main>

      {/* Trust & Guarantee Footer */}
      <Footer />

      {/* Modals & Drawers */}
      <AccessibilityModal />
      <VoiceSearchModal />
      <UXCaseStudyModal />
      <CertificateModal />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <MainContent />
    </AppProvider>
  );
}
