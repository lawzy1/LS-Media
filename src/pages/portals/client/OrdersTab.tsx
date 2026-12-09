import React, { useState } from 'react';
import { Order, ClientProject, ServiceItem } from '../../../types';
import { StatusBadge } from '../../../components/ui/StatusBadge';
import { Button } from '../../../components/ui/Button';
import { Modal } from '../../../components/ui/Modal';
import { Input } from '../../../components/ui/Input';
import { ImageViewer } from '../../../components/ui/ImageViewer';
import {
  Search,
  RotateCcw,
  Eye,
  ShieldCheck,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Download,
  Send,
  UploadCloud,
} from 'lucide-react';

interface OrdersTabProps {
  orders: Order[];
  projects: ClientProject[];
  services: ServiceItem[];
  initialFilterStatus?: string;
  selectedOrder: Order | null;
  onSelectOrder: (order: Order) => void;
  onReorder: (sourceOrder: Order, confirmedFile: string) => void;
}

export const OrdersTab: React.FC<OrdersTabProps> = ({
  orders,
  projects,
  services,
  initialFilterStatus,
  selectedOrder,
  onSelectOrder,
  onReorder,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>(initialFilterStatus || 'all');
  const [serviceFilter, setServiceFilter] = useState<string>('all');
  const [projectFilter, setProjectFilter] = useState<string>('all');

  // Reorder Modal State
  const [reorderTarget, setReorderTarget] = useState<Order | null>(null);
  const [confirmedFile, setConfirmedFile] = useState('');
  const [rightsConfirmed, setRightsConfirmed] = useState(false);
  const [pricingConfirmed, setPricingConfirmed] = useState(false);
  const [reorderError, setReorderError] = useState('');

  // 18% Neutral Gray Image Viewer
  const [viewingImageUrl, setViewingImageUrl] = useState<string | null>(null);
  const [viewingImageTitle, setViewingImageTitle] = useState<string>('');

  // Revision request modal in order detail
  const [showRevisionModal, setShowRevisionModal] = useState(false);
  const [revisionNotes, setRevisionNotes] = useState('');
  const [revisionSuccess, setRevisionSuccess] = useState(false);

  // Mobile accordion expand state
  const [expandedMobileOrderId, setExpandedMobileOrderId] = useState<string | null>(null);

  const userTimezone = Intl.DateTimeFormat().resolvedOptions().timeZone;

  // Filter Orders
  const filteredOrders = orders.filter((ord) => {
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      const matchCode = ord.orderCode.toLowerCase().includes(term);
      const matchName = ord.projectName.toLowerCase().includes(term);
      if (!matchCode && !matchName) return false;
    }

    if (statusFilter !== 'all') {
      if (statusFilter === 'review_previews' && ord.actionRequired !== 'review_previews') {
        return false;
      } else if (statusFilter !== 'review_previews' && ord.status !== statusFilter) {
        return false;
      }
    }

    if (serviceFilter !== 'all') {
      if (!ord.serviceIds.includes(serviceFilter)) return false;
    }

    if (projectFilter !== 'all') {
      if (ord.projectId !== projectFilter) return false;
    }

    return true;
  });

  const handleOpenReorder = (ord: Order) => {
    setReorderTarget(ord);
    setConfirmedFile('');
    setRightsConfirmed(false);
    setPricingConfirmed(false);
    setReorderError('');
  };

  const handleConfirmReorder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!confirmedFile.trim()) {
      setReorderError('Please enter the name or link of the new source file.');
      return;
    }
    if (!rightsConfirmed) {
      setReorderError('Please confirm usage rights and copyright for the materials.');
      return;
    }
    if (!pricingConfirmed) {
      setReorderError('Please confirm acceptance of current rate cards for this repeat order.');
      return;
    }

    if (reorderTarget) {
      onReorder(reorderTarget, confirmedFile.trim());
      setReorderTarget(null);
    }
  };

  const mockDeliverableAssets = [
    {
      id: 'ast-01',
      name: '01_Exterior_Front_GoldenHour.jpg',
      type: 'High-Res JPEG',
      resolution: '4500 x 3000 (300 DPI)',
      url: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
    },
    {
      id: 'ast-02',
      name: '02_Living_Room_Daylight_Staged.jpg',
      type: 'High-Res JPEG',
      resolution: '4500 x 3000 (300 DPI)',
      url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
    },
    {
      id: 'ast-03',
      name: '03_Architectural_Floorplan_2D.png',
      type: 'Print PNG',
      resolution: '5000 x 3500 (300 DPI)',
      url: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80',
    },
  ];

  return (
    <div className="space-y-6 font-sans">
      {/* 1. Header & Filters */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h1 className="text-2xl font-bold text-[#193332]">Production Orders</h1>
            <p className="text-xs text-[#3E6665]">
              Showing {filteredOrders.length} of {orders.length} orders &bull; Local timezone: <strong>{userTimezone}</strong>
            </p>
          </div>
        </div>

        {/* Filter bar */}
        <div className="p-4 rounded-xl bg-white border border-[#E2E8E7] shadow-xs space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
            {/* Search */}
            <div className="sm:col-span-4 relative">
              <Search className="w-4 h-4 text-[#3E6665] absolute left-3 top-2.5" />
              <input
                type="text"
                placeholder="Search by order code or property title..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-9 pr-3 py-1.5 text-xs bg-[#F4F7F7] border border-[#E2E8E7] rounded-md focus:outline-none focus:border-[#E9653B] text-[#193332]"
              />
            </div>

            {/* Status Filter */}
            <div className="sm:col-span-3">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full px-3 py-1.5 text-xs bg-[#F4F7F7] border border-[#E2E8E7] rounded-md focus:outline-none focus:border-[#E9653B] text-[#193332] cursor-pointer"
              >
                <option value="all">All statuses</option>
                <option value="submitted">Submitted (Intake)</option>
                <option value="in_production">In Production</option>
                <option value="review_previews">Review Previews</option>
                <option value="qa_review">QA Review</option>
                <option value="completed">Completed</option>
              </select>
            </div>

            {/* Project Filter */}
            <div className="sm:col-span-3">
              <select
                value={projectFilter}
                onChange={(e) => setProjectFilter(e.target.value)}
                className="w-full px-3 py-1.5 text-xs bg-[#F4F7F7] border border-[#E2E8E7] rounded-md focus:outline-none focus:border-[#E9653B] text-[#193332] cursor-pointer"
              >
                <option value="all">All projects</option>
                {projects.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Service Filter */}
            <div className="sm:col-span-2">
              <select
                value={serviceFilter}
                onChange={(e) => setServiceFilter(e.target.value)}
                className="w-full px-3 py-1.5 text-xs bg-[#F4F7F7] border border-[#E2E8E7] rounded-md focus:outline-none focus:border-[#E9653B] text-[#193332] cursor-pointer"
              >
                <option value="all">All services</option>
                {services.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Desktop Table */}
      <div className="hidden lg:block bg-white rounded-xl border border-[#E2E8E7] shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-[#3E6665]">
            <thead className="bg-[#F4F7F7] text-[#193332] font-semibold border-b border-[#E2E8E7] text-[11px] uppercase tracking-wider">
              <tr>
                <th className="py-3.5 px-4">Order ID</th>
                <th className="py-3.5 px-4">Property / Project Title</th>
                <th className="py-3.5 px-4">Service</th>
                <th className="py-3.5 px-4">Deliverables</th>
                <th className="py-3.5 px-4">Production Status</th>
                <th className="py-3.5 px-4">Estimated Delivery</th>
                <th className="py-3.5 px-4">Payment</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8E7]">
              {filteredOrders.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-12 text-center text-stone-400">
                    No orders match your filter criteria.
                  </td>
                </tr>
              ) : (
                filteredOrders.map((ord) => {
                  const isSelected = selectedOrder?.id === ord.id;
                  const isPartial =
                    ord.deliveredAssets !== undefined &&
                    ord.deliveredAssets > 0 &&
                    ord.deliveredAssets < ord.totalAssets;

                  return (
                    <tr
                      key={ord.id}
                      className={`hover:bg-stone-50/70 transition-colors cursor-pointer ${
                        isSelected ? 'bg-[#FDEEE9]/60' : ''
                      }`}
                      onClick={() => onSelectOrder(ord)}
                    >
                      <td className="py-3 px-4 font-mono font-bold text-[#193332]">
                        {ord.orderCode}
                      </td>

                      <td className="py-3 px-4">
                        <span className="font-bold text-[#193332] block truncate max-w-[200px]">
                          {ord.projectName}
                        </span>
                        <span className="text-[10px] text-[#3E6665] block">
                          Market: {ord.targetMarket}
                        </span>
                      </td>

                      <td className="py-3 px-4 text-[11px] text-[#3E6665]">
                        {ord.serviceIds
                          .map((sid) => {
                            const s = services.find((it) => it.id === sid);
                            return s ? s.name : sid;
                          })
                          .join(', ')}
                      </td>

                      <td className="py-3 px-4">
                        {isPartial ? (
                          <span className="inline-flex items-center gap-1 font-mono font-bold text-[11px] text-amber-800 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                            {ord.deliveredAssets}/{ord.totalAssets} files
                          </span>
                        ) : ord.status === 'completed' ? (
                          <span className="font-mono text-emerald-800 font-bold">
                            {ord.totalAssets} files ready
                          </span>
                        ) : (
                          <span className="font-mono text-[#3E6665]">
                            {ord.totalAssets} files
                          </span>
                        )}
                      </td>

                      <td className="py-3 px-4">
                        <StatusBadge status={ord.status} />
                      </td>

                      <td className="py-3 px-4 font-mono text-[11px]">
                        <span className="text-[#193332] block">{ord.estimatedDelivery}</span>
                        <span className="text-[9px] text-[#3E6665]">CET delivery</span>
                      </td>

                      <td className="py-3 px-4 text-[11px]">
                        {ord.paymentStatus === 'paid' ? (
                          <span className="text-emerald-700 font-bold">Paid</span>
                        ) : ord.paymentStatus === 'pending_quote' ? (
                          <span className="text-[#3E6665] font-mono">Quote pending</span>
                        ) : (
                          <span className="text-rose-600 font-bold">Unpaid</span>
                        )}
                      </td>

                      <td className="py-3 px-4 text-right">
                        <div
                          className="flex items-center justify-end gap-2"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <button
                            onClick={() => onSelectOrder(ord)}
                            className="p-1.5 text-[#3E6665] hover:text-[#193332] rounded hover:bg-[#F4F7F7]"
                            title="View order details"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleOpenReorder(ord)}
                            className="p-1.5 text-[#E9653B] hover:text-[#193332] rounded hover:bg-[#FDEEE9]"
                            title="Reorder similar"
                          >
                            <RotateCcw className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* 3. Mobile Card View */}
      <div className="lg:hidden space-y-3">
        {filteredOrders.length === 0 ? (
          <div className="p-8 text-center bg-white rounded-xl border border-[#E2E8E7] text-xs text-stone-400">
            No orders found.
          </div>
        ) : (
          filteredOrders.map((ord) => {
            const isExpanded = expandedMobileOrderId === ord.id;
            const isPartial =
              ord.deliveredAssets !== undefined &&
              ord.deliveredAssets > 0 &&
              ord.deliveredAssets < ord.totalAssets;

            return (
              <div
                key={ord.id}
                className="p-4 rounded-xl bg-white border border-[#E2E8E7] shadow-xs space-y-3"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono font-bold text-xs text-[#193332]">
                    {ord.orderCode}
                  </span>
                  <StatusBadge status={ord.status} />
                </div>

                <div>
                  <h3 className="font-bold text-xs text-[#193332]">{ord.projectName}</h3>
                  <div className="mt-1 flex flex-wrap gap-2 text-[11px]">
                    {isPartial ? (
                      <span className="text-amber-800 bg-amber-50 px-1.5 py-0.5 rounded border border-amber-200 font-mono font-medium">
                        {ord.deliveredAssets}/{ord.totalAssets} files delivered
                      </span>
                    ) : (
                      <span className="text-[#3E6665] font-mono">{ord.totalAssets} items</span>
                    )}
                    <span className="text-[#3E6665] font-mono">Due: {ord.estimatedDelivery}</span>
                  </div>
                </div>

                {isExpanded && (
                  <div className="pt-3 border-t border-[#E2E8E7] text-xs space-y-2 text-[#3E6665]">
                    <p>
                      <strong>Service:</strong>{' '}
                      {ord.serviceIds
                        .map((sid) => services.find((s) => s.id === sid)?.name || sid)
                        .join(', ')}
                    </p>
                    <p>
                      <strong>Payment:</strong>{' '}
                      {ord.paymentStatus === 'paid' ? 'Settled' : 'Pending'}
                    </p>
                    <p>
                      <strong>Style Guide:</strong> {ord.styleGuideVersionApplied || 'Standard'}
                    </p>
                    {ord.internalNote && (
                      <div className="p-2 rounded bg-[#F4F7F7] text-[11px]">
                        <strong>Notes:</strong> {ord.internalNote}
                      </div>
                    )}
                  </div>
                )}

                <div className="pt-2 border-t border-[#E2E8E7] flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => setExpandedMobileOrderId(isExpanded ? null : ord.id)}
                    className="text-[11px] text-[#3E6665] flex items-center gap-1"
                  >
                    <span>{isExpanded ? 'Collapse' : 'Details'}</span>
                    {isExpanded ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
                  </button>

                  <div className="flex items-center gap-2">
                    <Button variant="outline" size="xs" onClick={() => onSelectOrder(ord)}>
                      View
                    </Button>
                    <Button
                      variant="primary"
                      size="xs"
                      onClick={() => handleOpenReorder(ord)}
                      leftIcon={<RotateCcw className="w-3 h-3" />}
                    >
                      Reorder
                    </Button>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* 4. Reorder Modal */}
      {reorderTarget && (
        <Modal
          isOpen={true}
          onClose={() => setReorderTarget(null)}
          title="Reorder Visual Production"
          size="md"
        >
          <form onSubmit={handleConfirmReorder} className="space-y-4 text-xs font-sans text-[#193332]">
            <div className="p-3.5 rounded-lg bg-[#F4F7F7] border border-[#E2E8E7] space-y-1">
              <span className="font-mono text-[10px] text-[#3E6665] uppercase tracking-wider block">
                Original Order:
              </span>
              <p className="font-bold text-[#193332]">
                {reorderTarget.orderCode} &mdash; {reorderTarget.projectName}
              </p>
              <p className="text-[#3E6665] text-[11px]">
                Scope: {reorderTarget.totalAssets} items &bull; Services:{' '}
                {reorderTarget.serviceIds
                  .map((sid) => services.find((s) => s.id === sid)?.name || sid)
                  .join(', ')}
              </p>
            </div>

            {reorderError && (
              <div className="p-3 rounded bg-rose-50 border border-rose-200 text-rose-700 text-xs">
                {reorderError}
              </div>
            )}

            <div className="space-y-1.5">
              <label className="font-bold text-[#193332] block">
                1. Upload files / File Link for new batch *:
              </label>
              <Input
                placeholder="e.g. Lot3_CanalVillas_RawBracketed.zip or WeTransfer link"
                value={confirmedFile}
                onChange={(e) => {
                  setConfirmedFile(e.target.value);
                  setReorderError('');
                }}
                required
              />
              <span className="text-[10px] text-stone-500 block">
                * Please provide new source materials for this batch.
              </span>
            </div>

            <div className="p-3 rounded-md bg-white border border-[#E2E8E7] space-y-2">
              <label className="flex items-start gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={rightsConfirmed}
                  onChange={(e) => {
                    setRightsConfirmed(e.target.checked);
                    setReorderError('');
                  }}
                  className="mt-0.5 rounded border-stone-300 text-[#E9653B] focus:ring-0 cursor-pointer"
                />
                <span className="text-xs text-[#193332] leading-tight">
                  <strong>2. Copyright &amp; Authorization:</strong> We confirm we hold commercial authorization for the source images or architectural plans provided.
                </span>
              </label>
            </div>

            <div className="p-3 rounded-md bg-white border border-[#E2E8E7] space-y-2">
              <label className="flex items-start gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={pricingConfirmed}
                  onChange={(e) => {
                    setPricingConfirmed(e.target.checked);
                    setReorderError('');
                  }}
                  className="mt-0.5 rounded border-stone-300 text-[#E9653B] focus:ring-0 cursor-pointer"
                />
                <span className="text-xs text-[#193332] leading-tight">
                  <strong>3. Current Rate Confirmation:</strong> Standard production rate card applies to this reorder batch.
                </span>
              </label>
            </div>

            <div className="pt-3 border-t border-[#E2E8E7] flex items-center justify-end gap-2">
              <Button
                variant="outline"
                size="sm"
                type="button"
                onClick={() => setReorderTarget(null)}
              >
                Cancel
              </Button>
              <Button
                variant="primary"
                size="sm"
                type="submit"
                leftIcon={<RotateCcw className="w-3.5 h-3.5" />}
              >
                Confirm Reorder
              </Button>
            </div>
          </form>
        </Modal>
      )}

      {/* 5. Order Detail Modal */}
      {selectedOrder && (
        <Modal
          isOpen={true}
          onClose={() => onSelectOrder(null as any)}
          title={`Order Details \u2022 ${selectedOrder.orderCode}`}
          size="lg"
        >
          <div className="space-y-6 font-sans text-xs text-[#193332]">
            {/* Header detail */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-[#E2E8E7]">
              <div>
                <h2 className="text-base font-bold text-[#193332]">
                  {selectedOrder.projectName}
                </h2>
                <p className="text-[#3E6665] text-[11px]">
                  Client: <strong>{selectedOrder.clientCompany}</strong> &bull; Market:{' '}
                  <strong>{selectedOrder.targetMarket}</strong>
                </p>
              </div>
              <StatusBadge status={selectedOrder.status} />
            </div>

            {/* Quick stats */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="p-3 rounded-lg bg-[#F4F7F7] border border-[#E2E8E7]">
                <span className="text-[10px] text-[#3E6665] uppercase font-bold block">
                  Coordinator:
                </span>
                <span className="font-bold text-[#193332] block mt-0.5">
                  {selectedOrder.assignedStaff || 'LS Media Lead Editor'}
                </span>
              </div>
              <div className="p-3 rounded-lg bg-[#F4F7F7] border border-[#E2E8E7]">
                <span className="text-[10px] text-[#3E6665] uppercase font-bold block">
                  Revision Rounds:
                </span>
                <span className="font-bold text-[#193332] block mt-0.5">
                  {selectedOrder.revisionRound} / 2 rounds included
                </span>
              </div>
              <div className="p-3 rounded-lg bg-[#F4F7F7] border border-[#E2E8E7]">
                <span className="text-[10px] text-[#3E6665] uppercase font-bold block">
                  Deliverables Progress:
                </span>
                <span className="font-bold text-[#193332] block mt-0.5">
                  {selectedOrder.deliveredAssets !== undefined &&
                  selectedOrder.deliveredAssets > 0 &&
                  selectedOrder.deliveredAssets < selectedOrder.totalAssets
                    ? `${selectedOrder.deliveredAssets}/${selectedOrder.totalAssets} files ready`
                    : `${selectedOrder.totalAssets} standard deliverables`}
                </span>
              </div>
            </div>

            {/* Key action buttons: Approve & Download / Request Revision */}
            <div className="p-4 rounded-xl bg-white border border-[#E2E8E7] shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <span className="text-xs font-bold text-[#193332] block">
                  Deliverables Review &amp; Inspection
                </span>
                <span className="text-[11px] text-[#3E6665]">
                  Inspected on 18% neutral gray background.
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setShowRevisionModal(true)}
                  leftIcon={<Send className="w-3.5 h-3.5" />}
                >
                  Request revision
                </Button>
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => {
                    alert('Assets approved. Download bundle initiated!');
                  }}
                  leftIcon={<Download className="w-3.5 h-3.5" />}
                >
                  Approve &amp; Download
                </Button>
              </div>
            </div>

            {/* Deliverables List */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-xs uppercase tracking-wider text-[#193332]">
                  Deliverables ({mockDeliverableAssets.length})
                </h3>
                <span className="text-[10px] text-[#3E6665]">
                  Click Inspect to preview on neutral gray canvas
                </span>
              </div>

              <div className="space-y-2">
                {mockDeliverableAssets.map((asset) => (
                  <div
                    key={asset.id}
                    className="p-3 rounded-lg border border-[#E2E8E7] bg-white flex items-center justify-between gap-4 hover:border-stone-400 transition-colors"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <img
                        src={asset.url}
                        alt={asset.name}
                        className="w-12 h-10 object-cover rounded bg-stone-800 shrink-0"
                        referrerPolicy="no-referrer"
                      />
                      <div className="min-w-0">
                        <p className="font-bold text-[#193332] truncate">{asset.name}</p>
                        <p className="text-[10px] text-[#3E6665]">
                          {asset.type} &bull; {asset.resolution}
                        </p>
                      </div>
                    </div>

                    <Button
                      variant="outline"
                      size="xs"
                      onClick={() => {
                        setViewingImageUrl(asset.url);
                        setViewingImageTitle(`${selectedOrder.projectName} \u2014 ${asset.name}`);
                      }}
                      leftIcon={<Eye className="w-3.5 h-3.5 text-[#3E6665]" />}
                    >
                      QA Review
                    </Button>
                  </div>
                ))}
              </div>
            </div>

            {/* Activity log */}
            <div className="space-y-3">
              <h3 className="font-bold text-xs uppercase tracking-wider text-[#193332]">
                Order Activity Log ({selectedOrder.activities.length})
              </h3>
              <div className="space-y-2 max-h-40 overflow-y-auto">
                {selectedOrder.activities.map((act) => (
                  <div
                    key={act.id}
                    className="p-2.5 rounded-md bg-[#F4F7F7] border border-[#E2E8E7] text-xs space-y-1"
                  >
                    <div className="flex items-center justify-between text-[10px] text-[#3E6665]">
                      <span className="font-bold text-[#193332]">{act.actorName}</span>
                      <span>{act.timestamp}</span>
                    </div>
                    <p className="text-[#3E6665] leading-snug">{act.actionText}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Modal>
      )}

      {/* Revision request modal */}
      {showRevisionModal && (
        <Modal
          isOpen={true}
          onClose={() => {
            setShowRevisionModal(false);
            setRevisionSuccess(false);
          }}
          title="Request revision"
          size="md"
        >
          <div className="space-y-4 text-xs font-sans text-[#193332]">
            {revisionSuccess ? (
              <div className="py-6 text-center space-y-3">
                <div className="w-12 h-12 rounded-full bg-[#FDEEE9] text-[#E9653B] flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h3 className="text-base font-bold text-[#193332]">Revision Notes Submitted</h3>
                <p className="text-xs text-[#3E6665]">
                  Our lead editor has received your adjustments and will return updated files within 4 hours.
                </p>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setShowRevisionModal(false);
                    setRevisionSuccess(false);
                  }}
                >
                  Close
                </Button>
              </div>
            ) : (
              <>
                <p className="text-xs text-[#3E6665]">
                  Please specify the adjustments needed (e.g. adjust sky tint, declutter small objects, brighten shadow in kitchen):
                </p>
                <textarea
                  rows={4}
                  value={revisionNotes}
                  onChange={(e) => setRevisionNotes(e.target.value)}
                  placeholder="Detail your revision notes here..."
                  className="w-full p-2.5 text-xs rounded-md border border-[#E2E8E7] focus:outline-none focus:border-[#E9653B]"
                />
                <div className="flex justify-end gap-2 pt-2 border-t border-[#E2E8E7]">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setShowRevisionModal(false)}
                  >
                    Cancel
                  </Button>
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={() => {
                      if (revisionNotes.trim()) {
                        setRevisionSuccess(true);
                      }
                    }}
                  >
                    Submit revision
                  </Button>
                </div>
              </>
            )}
          </div>
        </Modal>
      )}

      {/* Neutral Gray Image Viewer */}
      {viewingImageUrl && (
        <ImageViewer
          isOpen={true}
          onClose={() => setViewingImageUrl(null)}
          imageUrl={viewingImageUrl}
          imageTitle={viewingImageTitle}
        />
      )}
    </div>
  );
};
