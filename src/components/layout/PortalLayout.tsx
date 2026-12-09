import React from 'react';
import { useMockStore } from '../../data/mockStore';
import { UserRole } from '../../types';
import { BrandLogo } from '../ui/BrandLogo';
import { Button } from '../ui/Button';
import {
  ArrowLeft,
  Package,
  Layers,
  FileCheck,
  ShieldCheck,
  CheckCircle2,
  Clock,
  Wrench,
  Settings,
} from 'lucide-react';

interface PortalLayoutProps {
  children: React.ReactNode;
  portalTitle: string;
  portalSubtitle: string;
  portalRole: UserRole;
}

export const PortalLayout: React.FC<PortalLayoutProps> = ({
  children,
  portalTitle,
  portalSubtitle,
  portalRole,
}) => {
  const { setCurrentRoute, orders } = useMockStore();

  const getRoleBadge = () => {
    switch (portalRole) {
      case 'client':
        return { label: 'Client Workspace', color: 'bg-[#FDEEE9] text-[#E9653B] border-[#E9653B]/30' };
      case 'staff':
        return { label: 'Internal Operations & QA', color: 'bg-emerald-50 text-emerald-800 border-emerald-300' };
      case 'partner':
        return { label: 'Production Studio Hub', color: 'bg-[#F4F7F7] text-[#193332] border-[#E2E8E7]' };
      case 'admin':
        return { label: 'System Administration', color: 'bg-[#193332] text-white border-[#3E6665]' };
      default:
        return { label: 'User', color: 'bg-stone-100 text-stone-800 border-stone-200' };
    }
  };

  const badge = getRoleBadge();

  const getSidebarNav = () => {
    switch (portalRole) {
      case 'client':
        return [
          { label: 'My Orders', icon: <Package className="w-4 h-4" />, count: orders.length, active: true },
          { label: 'Place Order', icon: <Layers className="w-4 h-4" />, active: false },
          { label: 'Deliverables Archive', icon: <FileCheck className="w-4 h-4" />, active: false },
        ];
      case 'staff':
        return [
          { label: 'Dispatch Board', icon: <Package className="w-4 h-4" />, count: orders.length, active: true },
          { label: 'QA Inspections', icon: <ShieldCheck className="w-4 h-4" />, count: orders.filter(o => o.status === 'qa_review').length, active: false },
          { label: 'Studio Allocation', icon: <Wrench className="w-4 h-4" />, active: false },
        ];
      case 'partner':
        return [
          { label: 'Assigned Work', icon: <Package className="w-4 h-4" />, count: orders.filter(o => o.status === 'in_production' || o.status === 'qa_review').length, active: true },
          { label: 'Upload Drafts', icon: <Layers className="w-4 h-4" />, active: false },
          { label: 'Technical Guidelines', icon: <FileCheck className="w-4 h-4" />, active: false },
        ];
      case 'admin':
        return [
          { label: 'Service Catalog', icon: <Settings className="w-4 h-4" />, active: true },
          { label: 'All Orders Monitor', icon: <Package className="w-4 h-4" />, count: orders.length, active: false },
          { label: 'Market SLAs & Audit', icon: <Layers className="w-4 h-4" />, active: false },
        ];
      default:
        return [];
    }
  };

  const navItems = getSidebarNav();

  return (
    <div className="min-h-screen bg-[#F4F7F7] flex flex-col font-sans">
      {/* Top Navbar */}
      <header className="bg-white border-b border-[#E2E8E7] sticky top-0 z-30 px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setCurrentRoute('/')}
            leftIcon={<ArrowLeft className="w-3.5 h-3.5" />}
          >
            Public Website
          </Button>
          <div className="h-5 w-px bg-[#E2E8E7]" />
          <div className="flex items-center gap-3">
            <BrandLogo theme="light" size="sm" />
            <span className={`text-[11px] font-semibold px-2 py-0.5 rounded border ${badge.color}`}>
              {badge.label}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#F4F7F7] border border-[#E2E8E7] text-[#3E6665] text-xs">
            <Clock className="w-3.5 h-3.5 text-[#E9653B]" />
            <span className="font-medium">Live Prototype Environment</span>
          </div>
          <div className="w-8 h-8 rounded-full bg-[#193332] text-white flex items-center justify-center text-xs font-bold font-sans">
            {portalRole === 'client' ? 'CL' : portalRole === 'staff' ? 'OP' : portalRole === 'partner' ? 'PT' : 'AD'}
          </div>
        </div>
      </header>

      {/* Main Layout: Sidebar + Content */}
      <div className="flex-1 flex max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 gap-6">
        {/* Sidebar */}
        <aside className="w-64 shrink-0 hidden md:block space-y-4">
          <div className="bg-white rounded-xl border border-[#E2E8E7] p-4 shadow-xs">
            <div className="mb-4 pb-3 border-b border-[#E2E8E7]">
              <span className="text-[10px] uppercase tracking-wider text-[#3E6665] font-bold block">
                Workspace
              </span>
              <h2 className="text-sm font-bold text-[#193332] mt-0.5">{portalTitle}</h2>
            </div>
            <nav className="space-y-1">
              {navItems.map((item, idx) => (
                <div
                  key={idx}
                  className={`flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-medium cursor-default transition-all ${
                    item.active
                      ? 'bg-[#193332] text-white'
                      : 'text-[#3E6665] hover:bg-[#F4F7F7]'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    {item.icon}
                    <span>{item.label}</span>
                  </div>
                  {item.count !== undefined && (
                    <span
                      className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${
                        item.active ? 'bg-[#E9653B] text-white' : 'bg-stone-100 text-[#193332]'
                      }`}
                    >
                      {item.count}
                    </span>
                  )}
                </div>
              ))}
            </nav>
          </div>

          <div className="p-3.5 rounded-xl bg-white border border-[#E2E8E7] text-xs text-[#3E6665] space-y-1.5 shadow-xs">
            <div className="flex items-center gap-1.5 font-semibold text-[#193332]">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#E9653B]" />
              <span>Real-Time State Sync</span>
            </div>
            <p className="text-[11px] leading-relaxed text-[#3E6665]">
              Order and status updates in this portal reflect instantly across all connected views.
            </p>
          </div>
        </aside>

        {/* Content Area */}
        <main className="flex-1 min-w-0">
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-[#193332] tracking-tight">{portalTitle}</h1>
            <p className="text-xs sm:text-sm text-[#3E6665] mt-1">{portalSubtitle}</p>
          </div>
          {children}
        </main>
      </div>
    </div>
  );
};
