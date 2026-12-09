import React, { useState } from 'react';
import { useMockStore } from '../../data/mockStore';
import { AdminHeader } from '../../components/admin/AdminHeader';
import { AdminInbox } from '../../components/admin/AdminInbox';
import { AdminWebsiteStatistics } from '../../components/admin/AdminWebsiteStatistics';
import { AdminSignIn } from '../../components/admin/AdminSignIn';

export const AdminPortalPage: React.FC = () => {
  const { adminUser } = useMockStore();
  const [activeTab, setActiveTab] = useState<'inbox' | 'statistics'>('inbox');

  // Require admin sign-in
  if (!adminUser || !adminUser.isAuthenticated) {
    return <AdminSignIn />;
  }

  return (
    <div className="min-h-screen bg-[#FAF8F4] flex flex-col font-sans text-[#253331]">
      {/* Compact Header with LS Media logo, Inbox, Website Statistics, View Website, Sign out */}
      <AdminHeader activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Workspace: Inbox by default, or Website Statistics */}
      <main className="flex-1 flex flex-col">
        {activeTab === 'inbox' ? <AdminInbox /> : <AdminWebsiteStatistics />}
      </main>
    </div>
  );
};
