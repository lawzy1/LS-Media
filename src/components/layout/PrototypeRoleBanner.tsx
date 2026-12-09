import React, { useState } from 'react';
import { useMockStore } from '../../data/mockStore';
import { AppRoute, UserRole } from '../../types';
import { Layers, Globe, Briefcase, Users, Wrench, Settings, X, Terminal, Database } from 'lucide-react';

export const PrototypeRoleBanner: React.FC = () => {
  const { currentRole, currentRoute, setCurrentRole, setCurrentRoute, cloudSyncStatus, lastSyncedAt } = useMockStore();
  const [isOpen, setIsOpen] = useState(false);

  const portals: { role: UserRole; route: AppRoute; label: string; icon: React.ReactNode }[] = [
    { role: 'public', route: '/', label: 'Public Website', icon: <Globe className="w-3.5 h-3.5" /> },
    { role: 'client', route: '/khach-hang', label: 'Client Portal', icon: <Briefcase className="w-3.5 h-3.5" /> },
    { role: 'staff', route: '/nhan-vien', label: 'Staff Portal', icon: <Users className="w-3.5 h-3.5" /> },
    { role: 'partner', route: '/doi-tac', label: 'Partner Portal', icon: <Wrench className="w-3.5 h-3.5" /> },
    { role: 'admin', route: '/quan-tri', label: 'Admin Portal', icon: <Settings className="w-3.5 h-3.5" /> },
  ];

  return (
    <div className="no-print">
      {/* Discreet floating developer badge at bottom-right */}
      {!isOpen && (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="fixed bottom-3 right-3 z-50 px-2.5 py-1.5 rounded-full bg-[#193332]/90 hover:bg-[#193332] text-stone-300 hover:text-white text-[11px] font-sans flex items-center gap-1.5 shadow-md border border-stone-700/50 backdrop-blur-xs transition-opacity opacity-60 hover:opacity-100 cursor-pointer"
          title="Developer Switcher (Hidden from client view)"
        >
          <Terminal className="w-3 h-3 text-[#E9653B]" />
          <span>Dev Switcher</span>
        </button>
      )}

      {/* Expanded Dev Drawer */}
      {isOpen && (
        <aside
          aria-label="Developer Workspace Switcher"
          className="fixed bottom-3 right-3 z-50 bg-[#193332] text-stone-200 rounded-lg p-3 shadow-2xl border border-stone-700 text-xs max-w-sm w-full font-sans animate-in fade-in slide-in-from-bottom-2 duration-150"
        >
          <div className="flex items-center justify-between pb-2 border-b border-stone-700/80 mb-2.5">
            <div className="flex items-center gap-1.5 text-stone-300 font-semibold text-[11px]">
              <Layers className="w-3.5 h-3.5 text-[#E9653B]" />
              <span>Developer Switcher</span>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="text-stone-400 hover:text-white p-1 rounded hover:bg-stone-800 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="space-y-1">
            <p className="text-[10px] text-stone-400 mb-1.5">Switch environment / portal:</p>
            <div className="grid grid-cols-1 gap-1">
              {portals.map((portal) => {
                const isActive =
                  currentRoute === portal.route ||
                  (portal.role !== 'public' && currentRole === portal.role && currentRoute.startsWith(portal.route));
                return (
                  <button
                    key={portal.route}
                    type="button"
                    onClick={() => {
                      setCurrentRole(portal.role);
                      setCurrentRoute(portal.route);
                      setIsOpen(false);
                    }}
                    className={`flex items-center justify-between px-2.5 py-1.5 rounded text-xs transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[#E9653B] text-white font-semibold'
                        : 'bg-stone-800/80 hover:bg-stone-700 text-stone-300'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      {portal.icon}
                      <span>{portal.label}</span>
                    </div>
                    {isActive && <span className="text-[10px] uppercase tracking-wider">Active</span>}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-3 pt-2.5 border-t border-stone-700/80 flex items-center justify-between text-[10px] text-stone-400">
            <div className="flex items-center gap-1.5">
              <Database className="w-3 h-3 text-[#E9653B]" />
              <span>Cloud Database:</span>
            </div>
            <div className="flex items-center gap-1">
              {cloudSyncStatus === 'connected' ? (
                <span className="text-emerald-400 flex items-center gap-1 font-mono">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  Synced (Multi-device)
                </span>
              ) : cloudSyncStatus === 'syncing' ? (
                <span className="text-amber-300 font-mono">Syncing...</span>
              ) : (
                <span className="text-stone-400 font-mono">Offline cache</span>
              )}
            </div>
          </div>
        </aside>
      )}
    </div>
  );
};
