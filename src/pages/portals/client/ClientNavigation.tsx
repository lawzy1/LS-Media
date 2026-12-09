import React from 'react';
import { useMockStore } from '../../../data/mockStore';
import {
  LayoutDashboard,
  Package,
  FolderGit2,
  FileText,
  Image as ImageIcon,
  Palette,
  CreditCard,
  Users,
  Settings,
  Plus,
  Building2,
  X,
  ArrowLeft,
  Database,
  RefreshCw,
} from 'lucide-react';
import { CLIENT_ORGANIZATIONS } from '../../../data/clientPortalData';

export type ClientTab =
  | 'overview'
  | 'orders'
  | 'projects'
  | 'quotes'
  | 'deliverables'
  | 'style-guide'
  | 'billing'
  | 'members'
  | 'settings';

interface ClientNavigationProps {
  currentTab: ClientTab;
  onSelectTab: (tab: ClientTab) => void;
  activeOrgId: string;
  onSelectOrg: (id: string) => void;
  userPermissions: {
    canOrder: boolean;
    canApprove: boolean;
    canViewBilling: boolean;
    role: 'owner' | 'manager' | 'contributor' | 'finance';
    name: string;
    email: string;
  };
  onOpenCreateOrder: () => void;
  mobileOpen: boolean;
  onToggleMobile: () => void;
  actionRequiredCount: number;
}

export const ClientNavigation: React.FC<ClientNavigationProps> = ({
  currentTab,
  onSelectTab,
  activeOrgId,
  onSelectOrg,
  userPermissions,
  onOpenCreateOrder,
  mobileOpen,
  onToggleMobile,
  actionRequiredCount,
}) => {
  const { setCurrentRoute, cloudSyncStatus, lastSyncedAt } = useMockStore();
  const currentOrg =
    CLIENT_ORGANIZATIONS.find((o) => o.id === activeOrgId) || CLIENT_ORGANIZATIONS[0];

  const NAV_ITEMS: {
    id: ClientTab;
    label: string;
    icon: React.ReactNode;
    badge?: number;
    permissionAllowed: boolean;
  }[] = [
    {
      id: 'overview',
      label: 'Overview',
      icon: <LayoutDashboard className="w-4 h-4" />,
      badge: actionRequiredCount > 0 ? actionRequiredCount : undefined,
      permissionAllowed: true,
    },
    {
      id: 'orders',
      label: 'Orders',
      icon: <Package className="w-4 h-4" />,
      permissionAllowed: true,
    },
    {
      id: 'projects',
      label: 'Projects',
      icon: <FolderGit2 className="w-4 h-4" />,
      permissionAllowed: true,
    },
    {
      id: 'quotes',
      label: 'Quotes',
      icon: <FileText className="w-4 h-4" />,
      permissionAllowed: true,
    },
    {
      id: 'deliverables',
      label: 'Deliverables',
      icon: <ImageIcon className="w-4 h-4" />,
      permissionAllowed: true,
    },
    {
      id: 'style-guide',
      label: 'Style Guide',
      icon: <Palette className="w-4 h-4" />,
      permissionAllowed: true,
    },
    {
      id: 'billing',
      label: 'Billing & Invoices',
      icon: <CreditCard className="w-4 h-4" />,
      permissionAllowed: userPermissions.canViewBilling,
    },
    {
      id: 'members',
      label: 'Team Members',
      icon: <Users className="w-4 h-4" />,
      permissionAllowed: true,
    },
    {
      id: 'settings',
      label: 'Settings',
      icon: <Settings className="w-4 h-4" />,
      permissionAllowed: true,
    },
  ];

  const renderNavContent = () => (
    <div className="flex flex-col h-full bg-[#193332] text-stone-200 border-r border-[#264846]">
      {/* 1. Header & Org Selector */}
      <div className="p-4 border-b border-[#264846] space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded bg-[#264846] flex items-center justify-center">
              <span className="font-bold text-[#E9653B] text-xs">LS</span>
            </div>
            <div>
              <span className="font-bold text-xs tracking-wider text-white block">
                CLIENT PORTAL
              </span>
              <span className="text-[10px] text-stone-300 block">Production Workspace</span>
            </div>
          </div>
          <button
            onClick={onToggleMobile}
            className="lg:hidden p-1 text-stone-400 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Selected Org */}
        <div className="bg-[#132726] rounded-md p-2.5 border border-[#264846] space-y-1">
          <div className="flex items-center justify-between text-[10px] text-stone-300">
            <span className="flex items-center gap-1">
              <Building2 className="w-3 h-3 text-[#E9653B]" /> Organization:
            </span>
            <span className="text-[#E9653B] text-[9px] uppercase font-bold">Active</span>
          </div>
          <select
            value={activeOrgId}
            onChange={(e) => onSelectOrg(e.target.value)}
            className="w-full bg-transparent text-xs font-semibold text-white focus:outline-none cursor-pointer"
          >
            {CLIENT_ORGANIZATIONS.map((org) => (
              <option key={org.id} value={org.id} className="bg-[#193332] text-white">
                {org.name}
              </option>
            ))}
          </select>
          <span className="text-[10px] text-stone-400 block truncate">{currentOrg.branch}</span>
        </div>

        {/* Primary CTA: New Order */}
        {userPermissions.canOrder && (
          <button
            type="button"
            onClick={() => {
              onOpenCreateOrder();
              if (mobileOpen) onToggleMobile();
            }}
            className="w-full py-2.5 px-3 rounded-md bg-[#E9653B] hover:bg-[#d6572f] text-white font-bold text-xs flex items-center justify-center gap-1.5 active:scale-[0.99] transition-all shadow-xs cursor-pointer"
          >
            <Plus className="w-4 h-4 text-white" />
            <span>New Order</span>
          </button>
        )}
      </div>

      {/* 2. Menu Navigation Items */}
      <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
        {NAV_ITEMS.map((item) => {
          const isActive = currentTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => {
                onSelectTab(item.id);
                if (mobileOpen) onToggleMobile();
              }}
              className={`w-full flex items-center justify-between px-3 py-2 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                isActive
                  ? 'bg-[#264846] text-white border-l-2 border-[#E9653B]'
                  : 'text-stone-300 hover:text-white hover:bg-[#264846]/40'
              }`}
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <span className={isActive ? 'text-[#E9653B]' : 'text-stone-300'}>
                  {item.icon}
                </span>
                <span className="truncate">{item.label}</span>
              </div>
              {item.badge && (
                <span className="px-1.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-[#E9653B] text-white">
                  {item.badge}
                </span>
              )}
              {!item.permissionAllowed && (
                <span className="text-[9px] text-stone-400 bg-stone-800 px-1 rounded">
                  Locked
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Cloud Database Sync Status */}
      <div className="px-3.5 py-2 border-t border-[#264846] bg-[#112322] flex items-center justify-between text-[10px]">
        <div className="flex items-center gap-1.5 text-stone-300">
          <Database className="w-3 h-3 text-[#E9653B]" />
          <span className="font-medium">Cloud Database:</span>
        </div>
        <div className="flex items-center gap-1">
          {cloudSyncStatus === 'connected' ? (
            <span className="inline-flex items-center gap-1 text-emerald-400 font-mono">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Synced
            </span>
          ) : cloudSyncStatus === 'syncing' ? (
            <span className="inline-flex items-center gap-1 text-amber-300 font-mono">
              <RefreshCw className="w-2.5 h-2.5 animate-spin" />
              Syncing
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 text-stone-400 font-mono">
              Offline cache
            </span>
          )}
        </div>
      </div>

      {/* 3. User & Back Link */}
      <div className="p-3.5 border-t border-[#264846] bg-[#132726] space-y-3">
        <div className="flex items-center justify-between">
          <div className="min-w-0">
            <p className="text-xs font-bold text-white truncate">{userPermissions.name}</p>
            <p className="text-[10px] text-stone-300 truncate">{userPermissions.email}</p>
          </div>
          <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-[#264846] text-stone-200 uppercase">
            {userPermissions.role}
          </span>
        </div>

        <button
          type="button"
          onClick={() => setCurrentRoute('/')}
          className="w-full py-1.5 px-2.5 rounded bg-[#264846]/80 hover:bg-[#264846] text-stone-200 text-[11px] flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Website</span>
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 h-[calc(100vh-4rem)] sticky top-16 shrink-0">
        {renderNavContent()}
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div className="fixed inset-0 bg-black/60 backdrop-blur-xs" onClick={onToggleMobile} />
          <div className="relative w-72 max-w-[85vw] h-full z-10">
            {renderNavContent()}
          </div>
        </div>
      )}
    </>
  );
};
