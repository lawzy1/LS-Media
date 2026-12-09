import React, { useState } from 'react';
import { useMockStore } from '../../data/mockStore';
import { Order, ClientProject } from '../../types';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Modal } from '../../components/ui/Modal';
import { UploadProgress } from '../../components/ui/UploadProgress';
import { Menu, Plus, UploadCloud, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { ClientNavigation, ClientTab } from './client/ClientNavigation';
import { OverviewTab } from './client/OverviewTab';
import { OrdersTab } from './client/OrdersTab';
import { ProjectsTab } from './client/ProjectsTab';
import { QuotesTab } from './client/QuotesTab';
import { DeliverablesTab } from './client/DeliverablesTab';
import { StyleGuideTab } from './client/StyleGuideTab';
import { BillingTab } from './client/BillingTab';
import { MembersTab } from './client/MembersTab';
import { SettingsTab } from './client/SettingsTab';

export const ClientPortalPage: React.FC = () => {
  const {
    orders,
    projects,
    quotes,
    styleGuide,
    members,
    invoices,
    activeOrgId,
    userPermissions,
    services,
    addNewMockOrder,
    reorderMockOrder,
    setActiveOrgId,
    setUserPermissions,
    updateQuoteStatus,
    updateStyleGuide,
    inviteMember,
    revokeMember,
    resendInvite,
    addNewProject,
  } = useMockStore();

  const [currentTab, setCurrentTab] = useState<ClientTab>('overview');
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [orderFilterStatus, setOrderFilterStatus] = useState<string>('all');

  // Quick Order Creation Modal
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newProjectName, setNewProjectName] = useState('');
  const [selectedProjectId, setSelectedProjectId] = useState<string>(projects[0]?.id || 'prj-01');
  const [selectedServiceId, setSelectedServiceId] = useState('srv-3d-artist');
  const [selectedFileName, setSelectedFileName] = useState<string | null>(null);
  const [uploadPercent, setUploadPercent] = useState<number | null>(null);

  // Calculate Action Required Count
  const pendingQuotesCount = quotes.filter((q) => q.status === 'pending_approval').length;
  const reviewPreviewsCount = orders.filter((o) => o.actionRequired === 'review_previews').length;
  const unpaidCount = orders.filter((o) => o.paymentStatus === 'unpaid').length;
  const actionRequiredCount = pendingQuotesCount + reviewPreviewsCount + unpaidCount;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const fileName = e.target.files[0].name;
      setSelectedFileName(fileName);
      setUploadPercent(35);
      setTimeout(() => setUploadPercent(75), 250);
      setTimeout(() => setUploadPercent(100), 500);
    }
  };

  const handleCreateOrder = (e: React.FormEvent) => {
    e.preventDefault();
    addNewMockOrder({
      projectName: newProjectName || 'New Property Order',
      projectId: selectedProjectId,
      targetMarket: 'NL',
      serviceIds: [selectedServiceId],
      internalNote: selectedFileName
        ? `Uploaded file: ${selectedFileName}. Style guide version: ${styleGuide.version}.`
        : `Quick order created. Style guide version: ${styleGuide.version}.`,
    });

    setShowCreateModal(false);
    setNewProjectName('');
    setSelectedFileName(null);
    setUploadPercent(null);
    setCurrentTab('orders');
  };

  return (
    <div className="min-h-screen bg-[#F4F7F7] text-[#193332] flex flex-col font-sans">
      {/* 1. Mobile Topbar */}
      <div className="lg:hidden bg-[#193332] text-white px-4 py-3 border-b border-[#264846] flex items-center justify-between sticky top-16 z-30">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setMobileNavOpen(true)}
            className="p-1.5 rounded bg-[#132726] text-stone-200 hover:text-white"
          >
            <Menu className="w-5 h-5" />
          </button>
          <span className="font-bold text-xs tracking-wider text-white">
            CLIENT PORTAL
          </span>
        </div>

        {userPermissions.canOrder && (
          <Button
            variant="primary"
            size="xs"
            onClick={() => setShowCreateModal(true)}
            leftIcon={<Plus className="w-3 h-3" />}
          >
            New Order
          </Button>
        )}
      </div>

      {/* 2. Main Body: Sidebar (Left) & Workspace Content (Right) */}
      <div className="flex-1 flex w-full max-w-[1600px] mx-auto">
        <ClientNavigation
          currentTab={currentTab}
          onSelectTab={(tab) => setCurrentTab(tab)}
          activeOrgId={activeOrgId}
          onSelectOrg={(id) => setActiveOrgId(id)}
          userPermissions={userPermissions}
          onOpenCreateOrder={() => setShowCreateModal(true)}
          mobileOpen={mobileNavOpen}
          onToggleMobile={() => setMobileNavOpen(!mobileNavOpen)}
          actionRequiredCount={actionRequiredCount}
        />

        <main className="flex-1 p-4 sm:p-8 min-w-0 overflow-y-auto bg-[#F4F7F7]">
          {currentTab === 'overview' && (
            <OverviewTab
              orders={orders}
              quotes={quotes}
              activeOrgId={activeOrgId}
              userPermissions={userPermissions}
              onNavigateTab={(tab) => setCurrentTab(tab)}
              onSelectOrder={(ord) => {
                setSelectedOrder(ord);
                setCurrentTab('orders');
              }}
              onFilterStatus={(status) => {
                setOrderFilterStatus(status);
                setCurrentTab('orders');
              }}
            />
          )}

          {currentTab === 'orders' && (
            <OrdersTab
              orders={orders}
              projects={projects}
              services={services}
              initialFilterStatus={orderFilterStatus}
              selectedOrder={selectedOrder}
              onSelectOrder={(ord) => setSelectedOrder(ord)}
              onReorder={(sourceOrder, file) => reorderMockOrder(sourceOrder, file)}
            />
          )}

          {currentTab === 'projects' && (
            <ProjectsTab
              projects={projects}
              orders={orders}
              onAddNewProject={(p) => addNewProject(p)}
              onSelectOrder={(ord) => {
                setSelectedOrder(ord);
                setCurrentTab('orders');
              }}
              onNavigateTab={(tab) => setCurrentTab(tab)}
            />
          )}

          {currentTab === 'quotes' && (
            <QuotesTab
              quotes={quotes}
              canApprove={userPermissions.canApprove}
              onUpdateQuoteStatus={(quoteId, status, note) =>
                updateQuoteStatus(quoteId, status, note)
              }
            />
          )}

          {currentTab === 'deliverables' && <DeliverablesTab />}

          {currentTab === 'style-guide' && (
            <StyleGuideTab
              styleGuide={styleGuide}
              onUpdateStyleGuide={(g) => updateStyleGuide(g)}
            />
          )}

          {currentTab === 'billing' && (
            <BillingTab
              invoices={invoices}
              canViewBilling={userPermissions.canViewBilling}
            />
          )}

          {currentTab === 'members' && (
            <MembersTab
              members={members}
              projects={projects}
              userPermissions={userPermissions}
              onInviteMember={(m) => inviteMember(m)}
              onRevokeMember={(id) => revokeMember(id)}
              onResendInvite={(id) => resendInvite(id)}
            />
          )}

          {currentTab === 'settings' && (
            <SettingsTab
              activeOrgId={activeOrgId}
              userPermissions={userPermissions}
              onUpdatePermissions={(perms) => setUserPermissions(perms)}
            />
          )}
        </main>
      </div>

      {/* 3. New Order Modal */}
      {showCreateModal && (
        <Modal
          isOpen={true}
          onClose={() => setShowCreateModal(false)}
          title="Create New Order"
          size="md"
        >
          <form onSubmit={handleCreateOrder} className="space-y-4 text-xs font-sans text-[#193332]">
            <div className="space-y-1.5">
              <label className="font-bold text-[#193332] block">Property / Project Title *</label>
              <Input
                placeholder="e.g. Modern Canal Villa Retouch"
                value={newProjectName}
                onChange={(e) => setNewProjectName(e.target.value)}
                required
              />
            </div>

            <div className="space-y-1.5">
              <label className="font-bold text-[#193332] block">Associated Project</label>
              <select
                value={selectedProjectId}
                onChange={(e) => setSelectedProjectId(e.target.value)}
                className="w-full px-3 py-2 text-xs bg-white border border-[#E2E8E7] rounded-md focus:outline-none focus:border-[#E9653B]"
              >
                {projects.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name} ({p.code})
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="font-bold text-[#193332] block">Primary Service</label>
              <select
                value={selectedServiceId}
                onChange={(e) => setSelectedServiceId(e.target.value)}
                className="w-full px-3 py-2 text-xs bg-white border border-[#E2E8E7] rounded-md focus:outline-none focus:border-[#E9653B]"
              >
                {services.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Upload Files */}
            <div className="space-y-1.5">
              <label className="font-bold text-[#193332] block">
                Upload files (RAW photos, CAD plans, or ZIP archive):
              </label>
              <div className="border-2 border-dashed border-[#CCD6D5] rounded-md p-4 text-center space-y-2 bg-white">
                <UploadCloud className="w-6 h-6 mx-auto text-[#3E6665]" />
                <input
                  type="file"
                  onChange={handleFileChange}
                  className="text-xs text-[#3E6665] file:mr-2 file:py-1 file:px-2.5 file:rounded-md file:border-0 file:text-xs file:font-semibold file:bg-[#193332] file:text-white hover:file:bg-stone-800 cursor-pointer"
                />
                <p className="text-[10px] text-stone-400">
                  Files are securely transmitted to production.
                </p>
              </div>

              {selectedFileName && uploadPercent !== null && (
                <UploadProgress
                  fileName={selectedFileName}
                  progress={uploadPercent}
                  status={uploadPercent === 100 ? 'complete' : 'uploading'}
                />
              )}
            </div>

            <div className="p-3 rounded-md bg-[#F4F7F7] border border-[#E2E8E7] text-[11px] text-[#3E6665] flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#E9653B] shrink-0" />
              <span>
                Orders are locked to style guide <strong>{styleGuide.version}</strong> and include 2 revision rounds.
              </span>
            </div>

            <div className="pt-3 border-t border-[#E2E8E7] flex items-center justify-end gap-2">
              <Button
                variant="outline"
                size="sm"
                type="button"
                onClick={() => setShowCreateModal(false)}
              >
                Cancel
              </Button>
              <Button variant="primary" size="sm" type="submit">
                Create Order
              </Button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
};
