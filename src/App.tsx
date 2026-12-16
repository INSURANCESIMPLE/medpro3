import React, { useEffect, useState } from 'react';
import { ActiveTab } from './types';
import { isPrivacyPolicyPath } from './privacyPolicyContent';
import { isTermsPath } from './termsContent';
import { PrivacyPolicyPage } from './components/PrivacyPolicyPage';
import { TermsOfServicePage } from './components/TermsOfServicePage';
import { Header } from './components/Header';
import { MobileBottomNav } from './components/MobileBottomNav';
import { Hero } from './components/Hero';
import { ResourceHub } from './components/ResourceHub';
import { PlanFinder } from './components/PlanFinder';
import { TimelineCalculator } from './components/TimelineCalculator';
import { AboutPage } from './components/AboutPage';
import { Schedule } from './components/Schedule';
import { InsuranceSimplifiedBanner } from './components/InsuranceSimplifiedBanner';
import { InsuranceSimplifiedModal } from './components/InsuranceSimplifiedModal';
import { AdvisorModal } from './components/AdvisorModal';
import { QRCodeModal } from './components/QRCodeModal';
import { AdvisorLeadVaultModal } from './components/AdvisorLeadVaultModal';
import { Footer } from './components/Footer';

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('home');
  const [documentPage, setDocumentPage] = useState<'privacy' | 'terms' | null>(() => {
    if (isPrivacyPolicyPath(window.location.pathname)) return 'privacy';
    if (isTermsPath(window.location.pathname)) return 'terms';
    return null;
  });

  useEffect(() => {
    const syncPath = () => {
      if (isPrivacyPolicyPath(window.location.pathname)) setDocumentPage('privacy');
      else if (isTermsPath(window.location.pathname)) setDocumentPage('terms');
      else setDocumentPage(null);
    };
    window.addEventListener('popstate', syncPath);
    return () => window.removeEventListener('popstate', syncPath);
  }, []);

  const navigateToTab = (tab: ActiveTab) => {
    if (isPrivacyPolicyPath(window.location.pathname) || isTermsPath(window.location.pathname)) {
      window.history.pushState(null, '', '/');
      setDocumentPage(null);
      window.scrollTo(0, 0);
    }
    setActiveTab(tab);
  };

  const [isInsuranceModalOpen, setIsInsuranceModalOpen] = useState(false);
  const [isAdvisorModalOpen, setIsAdvisorModalOpen] = useState(false);
  const [isQRCodeModalOpen, setIsQRCodeModalOpen] = useState(false);
  const [isLeadVaultOpen, setIsLeadVaultOpen] = useState(false);
  const [isMobilePreviewMode, setIsMobilePreviewMode] = useState(false);
  const visibleTab: ActiveTab = documentPage ? 'contact' : activeTab;

  return (
    <div className={`min-h-screen bg-slate-100 text-slate-900 font-sans selection:bg-amber-300 selection:text-slate-950 flex flex-col justify-between ${
      isMobilePreviewMode ? 'max-w-[420px] mx-auto my-6 rounded-[40px] shadow-2xl border-[10px] border-slate-900 overflow-hidden ring-1 ring-slate-800' : ''
    }`}>
      
      {/* Top Banner & Header */}
      <Header
        activeTab={visibleTab}
        setActiveTab={navigateToTab}
        onOpenInsuranceModal={() => setIsInsuranceModalOpen(true)}
        onOpenAdvisorModal={() => setIsAdvisorModalOpen(true)}
        onOpenQRCodeModal={() => setIsQRCodeModalOpen(true)}
        onOpenLeadVault={() => setIsLeadVaultOpen(true)}
        isMobilePreviewMode={isMobilePreviewMode}
        setIsMobilePreviewMode={setIsMobilePreviewMode}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10">
        {documentPage === 'privacy' ? <PrivacyPolicyPage /> : null}
        {documentPage === 'terms' ? <TermsOfServicePage /> : null}

        {!documentPage && activeTab === 'home' && (
          <div className="space-y-8 sm:space-y-12">
            <Hero
              setActiveTab={navigateToTab}
              onOpenInsuranceModal={() => setIsInsuranceModalOpen(true)}
              onOpenAdvisorModal={() => setIsAdvisorModalOpen(true)}
            />

            {/* Insurance Simplified Prominent Banner */}
            <InsuranceSimplifiedBanner
              onOpenModal={() => setIsInsuranceModalOpen(true)}
            />
          </div>
        )}

        {!documentPage && activeTab === 'resources' && (
          <div className="space-y-8">
            <ResourceHub
              onOpenInsuranceModal={() => setIsInsuranceModalOpen(true)}
              onOpenAdvisorModal={() => setIsAdvisorModalOpen(true)}
            />

            <InsuranceSimplifiedBanner
              onOpenModal={() => setIsInsuranceModalOpen(true)}
            />
          </div>
        )}

        {!documentPage && activeTab === 'plans' && (
          <PlanFinder
            onOpenInsuranceModal={() => setIsInsuranceModalOpen(true)}
            onOpenAdvisorModal={() => setIsAdvisorModalOpen(true)}
          />
        )}

        {!documentPage && activeTab === 'schedule' && (
          <Schedule
            onOpenAdvisorModal={() => setIsAdvisorModalOpen(true)}
          />
        )}

        {!documentPage && activeTab === 'timeline' && (
          <TimelineCalculator
            onOpenAdvisorModal={() => setIsAdvisorModalOpen(true)}
          />
        )}

        {!documentPage && activeTab === 'about' && (
          <AboutPage
            onOpenAdvisorModal={() => setIsAdvisorModalOpen(true)}
            onOpenInsuranceModal={() => setIsInsuranceModalOpen(true)}
          />
        )}

      </main>

      {/* Footer */}
      <Footer
        setActiveTab={navigateToTab}
        onOpenInsuranceModal={() => setIsInsuranceModalOpen(true)}
        onOpenAdvisorModal={() => setIsAdvisorModalOpen(true)}
        onOpenQRCodeModal={() => setIsQRCodeModalOpen(true)}
        onOpenLeadVault={() => setIsLeadVaultOpen(true)}
      />

      {/* Mobile Fixed Bottom Navigation Bar (Resource & Insurance Quick Touch Target) */}
      <MobileBottomNav
        activeTab={visibleTab}
        setActiveTab={navigateToTab}
        onOpenInsuranceModal={() => setIsInsuranceModalOpen(true)}
        onOpenAdvisorModal={() => setIsAdvisorModalOpen(true)}
      />

      {/* Insurance Simplified Partner Modal */}
      <InsuranceSimplifiedModal
        isOpen={isInsuranceModalOpen}
        onClose={() => setIsInsuranceModalOpen(false)}
        onOpenAdvisorModal={() => setIsAdvisorModalOpen(true)}
      />

      {/* Advisor Consultation Callback Modal */}
      <AdvisorModal
        isOpen={isAdvisorModalOpen}
        onClose={() => setIsAdvisorModalOpen(false)}
      />

      {/* Mobile QR Code Modal */}
      <QRCodeModal
        isOpen={isQRCodeModalOpen}
        onClose={() => setIsQRCodeModalOpen(false)}
      />

      {/* Advisor Lead Vault Modal */}
      <AdvisorLeadVaultModal
        isOpen={isLeadVaultOpen}
        onClose={() => setIsLeadVaultOpen(false)}
      />

    </div>
  );
}
