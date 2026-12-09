/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { MockStoreProvider, useMockStore } from './data/mockStore';
import { LanguageProvider } from './context/LanguageContext';
import { PrototypeRoleBanner } from './components/layout/PrototypeRoleBanner';
import { PublicLayout } from './components/layout/PublicLayout';
import { PortalLayout } from './components/layout/PortalLayout';
import { ScrollToTopButton } from './components/ui/ScrollToTopButton';

// Các trang công khai
import { HomePage } from './pages/public/HomePage';
import { ServicesPage } from './pages/public/ServicesPage';
import { ProjectsPage } from './pages/public/ProjectsPage';
import { ProjectDetailPage } from './pages/public/ProjectDetailPage';
import { PricingPage } from './pages/public/PricingPage';
import { BrochurePage } from './pages/public/BrochurePage';
import { CompanyProfilePage } from './pages/public/CompanyProfilePage';
import { AboutPage } from './pages/public/AboutPage';
import { ContactPage } from './pages/public/ContactPage';
import { OrderPage } from './pages/public/OrderPage';
import { OrderCartProvider } from './context/OrderCartContext';

// Các cổng nghiệp vụ
import { ClientPortalPage } from './pages/portals/ClientPortalPage';
import { StaffPortalPage } from './pages/portals/StaffPortalPage';
import { PartnerPortalPage } from './pages/portals/PartnerPortalPage';
import { AdminPortalPage } from './pages/portals/AdminPortalPage';

// Trang kiểm tra hệ thống thiết kế nội bộ (không nằm trong menu công khai)
import { DesignSystemPage } from './pages/internal/DesignSystemPage';
import { CloudflareAnalytics } from './components/analytics/CloudflareAnalytics';
import { PricingQuoteModal } from './components/pricing/PricingQuoteModal';

const AppContent: React.FC = () => {
  const { currentRoute, isQuoteModalOpen, closeQuoteModal, quoteModalService, quoteModalNote } = useMockStore();

  const renderCurrentView = () => {
    // Bỏ tất cả các trang nhánh phụ /dich-vu/... — chuyển hướng về /dich-vu và cuộn xuống mục tương ứng
    if (currentRoute.startsWith('/dich-vu/')) {
      const slug = currentRoute.replace('/dich-vu/', '');
      const slugToSection: Record<string, string> = {
        'photo-video-editing': 'photo-video-editing',
        '3d-rendering': '3d-rendering',
        '3d-architectural-rendering': '3d-rendering',
        'phoi-canh-3d-kien-truc': '3d-rendering',
        'video-editing': 'architectural-animation',
        'architectural-animation': 'architectural-animation',
        'floorplans': 'floor-plans',
        'interior-styling': 'interior-styling',
        'interiorstyling': 'interior-styling',
        'photo-videography': 'photo-videography',
      };
      const sectionId = slugToSection[slug] || 'photo-video-editing';
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 150);
      return (
        <PublicLayout>
          <ServicesPage />
        </PublicLayout>
      );
    }

    // Định tuyến động: Chi tiết dự án
    if (currentRoute.startsWith('/du-an/')) {
      const projectId = currentRoute.replace('/du-an/', '');
      return (
        <PublicLayout>
          <ProjectDetailPage projectId={projectId} />
        </PublicLayout>
      );
    }

    switch (currentRoute) {
      // Trang kiểm tra thiết kế nội bộ
      case '/he-thong-thiet-ke':
        return <DesignSystemPage />;

      // Vùng 1: Website giới thiệu công khai
      case '/':
        return (
          <PublicLayout>
            <HomePage />
          </PublicLayout>
        );
      case '/virtual-tour':
      case '/360-virtual-tour':
        setTimeout(() => {
          const el = document.getElementById('3d-rendering');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }, 150);
        return (
          <PublicLayout>
            <ServicesPage />
          </PublicLayout>
        );
      case '/dich-vu':
      case '/services':
      case '/our-services':
        return (
          <PublicLayout>
            <ServicesPage />
          </PublicLayout>
        );
      case '/du-an':
      case '/portfolio':
      case '/our-work':
        return (
          <PublicLayout>
            <ProjectsPage />
          </PublicLayout>
        );
      case '/bang-gia':
      case '/pricing':
      case '/pricing/price':
        return (
          <PublicLayout>
            <PricingPage />
          </PublicLayout>
        );
      case '/pricing/company-profile':
      case '/company-profile':
      case '/pricing/company-portfolio':
        return (
          <PublicLayout>
            <CompanyProfilePage />
          </PublicLayout>
        );
      case '/order':
      case '/dat-hang':
      case '/build-order':
      case '/build-your-order':
        return (
          <PublicLayout>
            <OrderPage />
          </PublicLayout>
        );
      case '/brochure':
      case '/pricing/brochure':
        return (
          <PublicLayout>
            <BrochurePage />
          </PublicLayout>
        );
      case '/ve-chung-toi':
        return (
          <PublicLayout>
            <AboutPage />
          </PublicLayout>
        );
      case '/lien-he':
        return (
          <PublicLayout>
            <ContactPage />
          </PublicLayout>
        );

      // Vùng 2: Cổng khách hàng
      case '/khach-hang':
        return <ClientPortalPage />;

      // Staff Portal
      case '/nhan-vien':
        return (
          <PortalLayout
            portalTitle="Staff & Operations Portal"
            portalSubtitle="Production queue dispatch, studio allocation, and 2-stage QA compliance."
            portalRole="staff"
          >
            <StaffPortalPage />
          </PortalLayout>
        );

      // Partner Portal
      case '/doi-tac':
        return (
          <PortalLayout
            portalTitle="Partner Studio Workspace"
            portalSubtitle="Assigned CAD/RAW packages, style guide specifications, and draft submissions."
            portalRole="partner"
          >
            <PartnerPortalPage />
          </PortalLayout>
        );

      // Admin Portal (LS Media Admin Workspace)
      case '/quan-tri':
        return <AdminPortalPage />;

      default:
        return (
          <PublicLayout>
            <HomePage />
          </PublicLayout>
        );
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-stone-100 selection:bg-stone-900 selection:text-stone-100">
      {/* Cloudflare Privacy-Preserving Web Analytics for public website */}
      <CloudflareAnalytics />
      {/* Thanh chuyển đổi vai trò thử nghiệm nguyên mẫu */}
      <PrototypeRoleBanner />
      {/* Vùng hiển thị tương ứng theo định tuyến */}
      {renderCurrentView()}
      {/* Nút cuộn về đầu trang hiển thị trên toàn bộ các trang */}
      <ScrollToTopButton />

      {/* Global Pricing Quote Modal */}
      <PricingQuoteModal
        isOpen={isQuoteModalOpen}
        onClose={closeQuoteModal}
        serviceName={quoteModalService}
        initialNote={quoteModalNote}
      />
    </div>
  );
};

export default function App() {
  return (
    <MockStoreProvider>
      <LanguageProvider>
        <OrderCartProvider>
          <AppContent />
        </OrderCartProvider>
      </LanguageProvider>
    </MockStoreProvider>
  );
}
