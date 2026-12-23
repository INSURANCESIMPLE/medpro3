import React, { useEffect, useState } from 'react';
import { ActiveTab } from './types';
import { isPrivacyPolicyPath } from './privacyPolicyContent';
import { isTermsPath } from './termsContent';
import { isBlogPath, parseBlogPath } from './blogContent';
import { PrivacyPolicyPage } from './components/PrivacyPolicyPage';
import { TermsOfServicePage } from './components/TermsOfServicePage';
import { BlogIndexPage } from './components/BlogIndexPage';
import { BlogPostPage } from './components/BlogPostPage';
import type { BlogRelatedTab } from './data/blogPosts';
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
import { ResourceDownloadModal } from './components/ResourceDownloadModal';
import { Footer } from './components/Footer';

type DocumentPage =
  | { kind: 'privacy' }
  | { kind: 'terms' }
  | { kind: 'blog' }
  | { kind: 'blog-post'; slug: string }
  | { kind: 'blog-missing'; slug: string };

function readDocumentPage(pathname: string): DocumentPage | null {
  if (isPrivacyPolicyPath(pathname)) return { kind: 'privacy' };
  if (isTermsPath(pathname)) return { kind: 'terms' };
  const blogRoute = parseBlogPath(pathname);
  if (!blogRoute) return null;
  if (blogRoute.kind === 'index') return { kind: 'blog' };
  if (blogRoute.kind === 'post') return { kind: 'blog-post', slug: blogRoute.slug };
  return { kind: 'blog-missing', slug: blogRoute.slug };
}

function isStandalonePath(pathname: string): boolean {
  return isPrivacyPolicyPath(pathname) || isTermsPath(pathname) || isBlogPath(pathname);
}

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('home');
  const [documentPage, setDocumentPage] = useState<DocumentPage | null>(() =>
    readDocumentPage(window.location.pathname)
  );
  const [blogDownloadResourceTitle, setBlogDownloadResourceTitle] = useState<string | null>(null);

  useEffect(() => {
    const syncPath = () => {
      setDocumentPage(readDocumentPage(window.location.pathname));
    };
    window.addEventListener('popstate', syncPath);
    return () => window.removeEventListener('popstate', syncPath);
  }, []);

  const navigateToTab = (tab: ActiveTab) => {
    if (isStandalonePath(window.location.pathname)) {
      window.history.pushState(null, '', '/');
      setDocumentPage(null);
      window.scrollTo(0, 0);
    }
    setBlogDownloadResourceTitle(null);
    setActiveTab(tab);
  };

  const navigateToBlog = (slug?: string) => {
    const path = slug ? `/blog/${slug}` : '/blog';
    if (window.location.pathname !== path) {
      window.history.pushState(null, '', path);
    }
    setDocumentPage(readDocumentPage(path));
    setBlogDownloadResourceTitle(null);
    window.scrollTo(0, 0);
  };

  const navigateFromBlogToTab = (tab: BlogRelatedTab) => {
    navigateToTab(tab);
  };

  const [isInsuranceModalOpen, setIsInsuranceModalOpen] = useState(false);
  const [isAdvisorModalOpen, setIsAdvisorModalOpen] = useState(false);
  const [isQRCodeModalOpen, setIsQRCodeModalOpen] = useState(false);
  const [isLeadVaultOpen, setIsLeadVaultOpen] = useState(false);
  const [isMobilePreviewMode, setIsMobilePreviewMode] = useState(false);
  const visibleTab: ActiveTab = documentPage ? 'contact' : activeTab;
  const isBlogActive = documentPage?.kind === 'blog' || documentPage?.kind === 'blog-post' || documentPage?.kind === 'blog-missing';

  return (
    <div className={`min-h-screen bg-slate-100 text-slate-900 font-sans selection:bg-amber-300 selection:text-slate-950 flex flex-col justify-between ${
      isMobilePreviewMode ? 'max-w-[420px] mx-auto my-6 rounded-[40px] shadow-2xl border-[10px] border-slate-900 overflow-hidden ring-1 ring-slate-800' : ''
    }`}>
      
      {/* Top Banner & Header */}
      <Header
        activeTab={visibleTab}
        setActiveTab={navigateToTab}
        isBlogActive={isBlogActive}
        onOpenBlog={() => navigateToBlog()}
        onOpenInsuranceModal={() => setIsInsuranceModalOpen(true)}
        onOpenAdvisorModal={() => setIsAdvisorModalOpen(true)}
        onOpenQRCodeModal={() => setIsQRCodeModalOpen(true)}
        onOpenLeadVault={() => setIsLeadVaultOpen(true)}
        isMobilePreviewMode={isMobilePreviewMode}
        setIsMobilePreviewMode={setIsMobilePreviewMode}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10 pb-24 md:pb-10">
        {documentPage?.kind === 'privacy' ? <PrivacyPolicyPage /> : null}
        {documentPage?.kind === 'terms' ? <TermsOfServicePage /> : null}
        {documentPage?.kind === 'blog' ? (
          <BlogIndexPage onOpenPost={(slug) => navigateToBlog(slug)} />
        ) : null}
        {documentPage?.kind === 'blog-post' || documentPage?.kind === 'blog-missing' ? (
          <BlogPostPage
            slug={documentPage.slug}
            onBackToBlog={() => navigateToBlog()}
            onNavigateTab={navigateFromBlogToTab}
            onOpenResourceDownload={(resourceTitle) => setBlogDownloadResourceTitle(resourceTitle)}
          />
        ) : null}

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
        onOpenBlog={() => navigateToBlog()}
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

      {/* Gated checklist / guide download from blog CTAs */}
      <ResourceDownloadModal
        isOpen={blogDownloadResourceTitle !== null}
        resourceTitle={blogDownloadResourceTitle}
        onClose={() => setBlogDownloadResourceTitle(null)}
      />

    </div>
  );
}
