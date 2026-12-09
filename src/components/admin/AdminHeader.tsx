import React from 'react';
import { useMockStore } from '../../data/mockStore';
import { Inbox, BarChart2, ExternalLink, LogOut } from 'lucide-react';

interface AdminHeaderProps {
  activeTab: 'inbox' | 'statistics';
  setActiveTab: (tab: 'inbox' | 'statistics') => void;
}

export const AdminHeader: React.FC<AdminHeaderProps> = ({ activeTab, setActiveTab }) => {
  const { inquiries, adminUser, adminSignOut, setCurrentRoute } = useMockStore();

  const needsReplyCount = inquiries.filter((i) => i.status === 'new').length;
  const unreadCount = inquiries.filter((i) => !i.isRead).length;

  return (
    <header className="bg-white border-b border-[#E4DED5] sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-18">
          {/* Left: Brand Logo & Title */}
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => setCurrentRoute('/')}
              className="flex items-end gap-2 text-left cursor-pointer group"
              title="Return to Public Website"
            >
              <img
                src="/logo.svg"
                alt="LS Media Logo"
                className="h-7 w-auto object-contain block translate-y-0.5"
              />
              <span className="font-['Citrica',sans-serif] font-bold text-[18px] tracking-[0.12em] text-[#253331] leading-none mb-0.5">
                LS MEDIA
              </span>
            </button>

            <div className="h-5 w-px bg-[#E4DED5] hidden sm:block" />

            <div className="flex items-center gap-2">
              <span className="font-['Josefin_Sans',sans-serif] font-semibold text-[15px] sm:text-[16px] text-[#253331]">
                Admin Workspace
              </span>
              <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-[#FAF8F4] text-[#3E6665] border border-[#E4DED5] hidden md:inline-block">
                Portal
              </span>
            </div>
          </div>

          {/* Center: Navigation (Inbox & Website Statistics) */}
          <nav className="flex items-center space-x-1 sm:space-x-2">
            <button
              type="button"
              onClick={() => setActiveTab('inbox')}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-[8px] text-[14px] font-semibold transition-colors cursor-pointer ${
                activeTab === 'inbox'
                  ? 'bg-[#253331] text-white shadow-2xs'
                  : 'text-[#5E6461] hover:text-[#253331] hover:bg-[#FAF8F4]'
              }`}
            >
              <Inbox className="w-4 h-4" />
              <span>Inbox</span>
              {needsReplyCount > 0 && (
                <span
                  className={`text-[11px] font-bold px-1.5 py-0.2 rounded-full ${
                    activeTab === 'inbox'
                      ? 'bg-[#E9653B] text-white'
                      : 'bg-[#E9653B]/15 text-[#E9653B]'
                  }`}
                  title={`${needsReplyCount} inquiry needs reply (${unreadCount} unread)`}
                >
                  {needsReplyCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('statistics')}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-[8px] text-[14px] font-semibold transition-colors cursor-pointer ${
                activeTab === 'statistics'
                  ? 'bg-[#253331] text-white shadow-2xs'
                  : 'text-[#5E6461] hover:text-[#253331] hover:bg-[#FAF8F4]'
              }`}
            >
              <BarChart2 className="w-4 h-4" />
              <span>Website Statistics</span>
            </button>
          </nav>

          {/* Right: User info, View website, Sign out */}
          <div className="flex items-center gap-3">
            {adminUser && (
              <div className="hidden lg:flex items-center gap-2 text-right">
                <div className="w-8 h-8 rounded-full bg-[#3E6665]/10 text-[#3E6665] font-semibold text-xs flex items-center justify-center border border-[#3E6665]/20">
                  {adminUser.name.charAt(0)}
                </div>
                <div className="text-left text-xs">
                  <p className="font-semibold text-[#253331] leading-tight">{adminUser.name}</p>
                  <p className="text-[#5E6461] text-[11px]">{adminUser.email}</p>
                </div>
              </div>
            )}

            <button
              type="button"
              onClick={() => setCurrentRoute('/')}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#3E6665] hover:text-[#253331] hover:bg-[#FAF8F4] border border-[#E4DED5] rounded-[6px] transition-colors cursor-pointer"
              title="Open public website"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">View website</span>
            </button>

            <button
              type="button"
              onClick={() => adminSignOut()}
              className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 text-xs font-semibold text-[#8A908D] hover:text-red-700 hover:bg-red-50 border border-transparent hover:border-red-200 rounded-[6px] transition-colors cursor-pointer"
              title="Sign out from admin workspace"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Sign out</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
