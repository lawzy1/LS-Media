import React, { useState } from 'react';
import { useMockStore } from '../../data/mockStore';
import { Order, OrderStatus } from '../../types';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { StatusBadge } from '../../components/ui/StatusBadge';
import {
  ShieldCheck,
  CheckCircle2,
  Clock,
  Sliders,
  CheckSquare,
  Square,
  Globe,
  FileCheck,
} from 'lucide-react';

interface QACheckItem {
  id: string;
  category: 'technical' | 'aesthetic';
  label: string;
  standard: string;
  passed: boolean;
}

const INITIAL_QA_CHECKLIST: QACheckItem[] = [
  {
    id: 'tech-1',
    category: 'technical',
    label: 'Vertical Line Correction',
    standard: 'Z-axis deviation < 0.2°, no perspective keystone distortion',
    passed: true,
  },
  {
    id: 'tech-2',
    category: 'technical',
    label: 'Window Pull & HDR Balance',
    standard: 'Clean exterior view retention without halos or over-saturation',
    passed: true,
  },
  {
    id: 'tech-3',
    category: 'technical',
    label: 'sRGB / AdobeRGB Color Calibration',
    standard: 'White wall brightness maintained at 235-245 RGB, no yellow/blue cast',
    passed: true,
  },
  {
    id: 'tech-4',
    category: 'technical',
    label: 'Resolution & Export Fidelity',
    standard: 'Minimum 4000px on long edge, 300 DPI, high-quality JPEG 90%',
    passed: true,
  },
  {
    id: 'aes-1',
    category: 'aesthetic',
    label: 'Architectural Integrity Compliance',
    standard: 'Never remove structural load-bearing columns, pipes, or safety fixtures',
    passed: true,
  },
  {
    id: 'aes-2',
    category: 'aesthetic',
    label: 'Camera Height at Eye-Level',
    standard: 'Interior camera height set at 150cm - 160cm for realistic spatial feel',
    passed: true,
  },
  {
    id: 'aes-3',
    category: 'aesthetic',
    label: 'Funda / Immoweb Listing Staging Standard',
    standard: 'Clean Scandinavian / Japandi staging, decluttered compositions',
    passed: true,
  },
];

export const StaffPortalPage: React.FC = () => {
  const { orders, updateOrderStatus } = useMockStore();
  const [selectedOrderId, setSelectedOrderId] = useState<string>(orders[0]?.id || '');
  const [statusNote, setStatusNote] = useState('');
  const [qaItems, setQaItems] = useState<QACheckItem[]>(INITIAL_QA_CHECKLIST);
  const [activeTab, setActiveTab] = useState<'overview' | 'qa' | 'dispatch'>('overview');

  const selectedOrder = orders.find((o) => o.id === selectedOrderId) || orders[0];

  const amsterdamTime = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/Amsterdam',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).format(new Date());

  const hcmTime = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Ho_Chi_Minh',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).format(new Date());

  const toggleQaItem = (id: string) => {
    setQaItems((prev) =>
      prev.map((it) => (it.id === id ? { ...it, passed: !it.passed } : it))
    );
  };

  const handleAdvanceStatus = (nextStatus: OrderStatus) => {
    if (!selectedOrder) return;
    updateOrderStatus(
      selectedOrder.id,
      nextStatus,
      statusNote || `Production status updated to [${nextStatus}]`
    );
    setStatusNote('');
  };

  const allQaPassed = qaItems.every((it) => it.passed);

  return (
    <div className="space-y-6 font-sans">
      {/* Top Banner with Dual Timezones */}
      <div className="p-5 rounded-xl bg-[#193332] text-white flex flex-col md:flex-row md:items-center justify-between gap-4 border border-[#3E6665]/40 shadow-sm">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="text-[10px] tracking-wider uppercase text-[#E9653B] font-bold">
              Operations &amp; QA Control Center
            </span>
            <span className="text-[10px] text-stone-300 font-mono">Internal Portal</span>
          </div>
          <h1 className="text-xl font-bold text-white">
            Production Dispatch &amp; Quality Assurance
          </h1>
          <p className="text-xs text-stone-300 max-w-xl">
            Manage incoming raw batches, allocate production studios, and verify 2-stage QA standards before client release.
          </p>
        </div>

        <div className="flex items-center gap-3 bg-[#112322] p-3 rounded-lg border border-[#3E6665]/30 text-xs shrink-0 font-mono">
          <div className="space-y-0.5">
            <div className="flex items-center gap-1.5 text-stone-300 text-[10px]">
              <Globe className="w-3 h-3 text-[#E9653B]" />
              <span>Amsterdam (CET)</span>
            </div>
            <div className="text-sm font-bold text-white">{amsterdamTime}</div>
          </div>
          <div className="w-px h-8 bg-stone-600 mx-1" />
          <div className="space-y-0.5">
            <div className="flex items-center gap-1.5 text-stone-300 text-[10px]">
              <Clock className="w-3 h-3 text-emerald-400" />
              <span>Production (ICT)</span>
            </div>
            <div className="text-sm font-bold text-emerald-400">{hcmTime} (+5h)</div>
          </div>
        </div>
      </div>

      {/* Main Grid: Orders Queue & Dispatch Center */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Queue (5 Cols) */}
        <div className="lg:col-span-5 bg-white rounded-xl border border-[#E2E8E7] shadow-xs overflow-hidden flex flex-col">
          <div className="p-4 bg-[#F4F7F7] border-b border-[#E2E8E7] flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Sliders className="w-4 h-4 text-[#E9653B]" />
              <h2 className="text-xs font-bold text-[#193332] uppercase tracking-wider">
                Production Queue ({orders.length})
              </h2>
            </div>
            <span className="text-[10px] font-mono text-[#3E6665]">Sorted by SLA</span>
          </div>

          <div className="divide-y divide-[#E2E8E7] max-h-[720px] overflow-y-auto">
            {orders.map((ord) => {
              const isSelected = ord.id === selectedOrder?.id;
              return (
                <div
                  key={ord.id}
                  onClick={() => setSelectedOrderId(ord.id)}
                  className={`p-4 cursor-pointer transition-all text-xs ${
                    isSelected
                      ? 'bg-[#FDEEE9]/60 border-l-4 border-l-[#E9653B]'
                      : 'hover:bg-stone-50 bg-white'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="font-mono font-bold text-[#193332]">
                      {ord.orderCode}
                    </span>
                    <StatusBadge status={ord.status} />
                  </div>

                  <h3 className="font-bold text-[#193332] text-sm leading-snug">
                    {ord.projectName}
                  </h3>
                  <p className="text-[11px] text-[#3E6665] mt-0.5">{ord.clientCompany}</p>

                  <div className="mt-3 pt-2.5 border-t border-[#E2E8E7] flex items-center justify-between text-[10px] font-mono text-[#3E6665]">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3 text-[#3E6665]" />
                      Due: {ord.estimatedDelivery}
                    </span>
                    <span className="text-[#193332] font-semibold">
                      Market: {ord.targetMarket}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Inspection & QA View (7 Cols) */}
        <div className="lg:col-span-7 bg-white rounded-xl border border-[#E2E8E7] shadow-xs flex flex-col">
          {selectedOrder ? (
            <div className="p-5 sm:p-6 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#E2E8E7]">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono font-bold text-[#E9653B] bg-[#FDEEE9] px-2 py-0.5 rounded border border-[#E9653B]/30">
                      {selectedOrder.orderCode}
                    </span>
                    <span className="text-xs text-[#3E6665]">
                      Client: <strong>{selectedOrder.clientCompany}</strong>
                    </span>
                  </div>
                  <h2 className="text-lg font-bold text-[#193332] mt-1">
                    {selectedOrder.projectName}
                  </h2>
                </div>

                <div className="flex items-center gap-2">
                  <StatusBadge status={selectedOrder.status} />
                </div>
              </div>

              {/* Sub tabs */}
              <div className="flex items-center border-b border-[#E2E8E7] text-xs font-semibold">
                <button
                  type="button"
                  onClick={() => setActiveTab('overview')}
                  className={`pb-2.5 px-3 border-b-2 transition-all cursor-pointer ${
                    activeTab === 'overview'
                      ? 'border-[#E9653B] text-[#193332]'
                      : 'border-transparent text-[#3E6665] hover:text-[#193332]'
                  }`}
                >
                  Overview &amp; Workflow
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('qa')}
                  className={`pb-2.5 px-3 border-b-2 transition-all cursor-pointer flex items-center gap-1.5 ${
                    activeTab === 'qa'
                      ? 'border-[#E9653B] text-[#193332]'
                      : 'border-transparent text-[#3E6665] hover:text-[#193332]'
                  }`}
                >
                  <span>QA Checklist</span>
                  {allQaPassed ? (
                    <span className="w-2 h-2 rounded-full bg-emerald-500" />
                  ) : (
                    <span className="w-2 h-2 rounded-full bg-amber-500" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('dispatch')}
                  className={`pb-2.5 px-3 border-b-2 transition-all cursor-pointer ${
                    activeTab === 'dispatch'
                      ? 'border-[#E9653B] text-[#193332]'
                      : 'border-transparent text-[#3E6665] hover:text-[#193332]'
                  }`}
                >
                  Studio Allocation
                </button>
              </div>

              {/* TAB 1: OVERVIEW */}
              {activeTab === 'overview' && (
                <div className="space-y-5 text-xs">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="p-3.5 rounded-lg bg-[#F4F7F7] border border-[#E2E8E7] space-y-1">
                      <span className="text-[10px] uppercase font-bold text-[#3E6665] block">
                        Committed SLA:
                      </span>
                      <span className="font-mono font-bold text-[#193332] text-sm block">
                        {selectedOrder.estimatedDelivery}
                      </span>
                      <span className="text-[10px] text-[#3E6665] block">
                        European Central Time (CET)
                      </span>
                    </div>

                    <div className="p-3.5 rounded-lg bg-[#F4F7F7] border border-[#E2E8E7] space-y-1">
                      <span className="text-[10px] uppercase font-bold text-[#3E6665] block">
                        Production Unit:
                      </span>
                      <span className="font-bold text-[#193332] text-sm block">
                        {selectedOrder.assignedPartner || 'Studio 3D Arch Hub 1'}
                      </span>
                      <span className="text-[10px] text-emerald-700 block font-medium">
                        Verified SLA Capacity
                      </span>
                    </div>
                  </div>

                  <div className="p-4 rounded-lg bg-[#F4F7F7] border border-[#E2E8E7] space-y-2">
                    <div className="flex items-center gap-2 font-bold text-[#193332]">
                      <FileCheck className="w-4 h-4 text-[#E9653B]" />
                      <span>Input Brief &amp; Technical Notes:</span>
                    </div>
                    <p className="text-[#3E6665] leading-relaxed">
                      {selectedOrder.internalNote || 'Standard real estate batch specifications applied.'}
                    </p>
                  </div>

                  <div className="space-y-3 pt-2">
                    <label className="font-bold text-[#193332] block">
                      Status Update Note:
                    </label>
                    <Input
                      placeholder="e.g. Window pull and keystone alignment verified, ready for QA review..."
                      value={statusNote}
                      onChange={(e) => setStatusNote(e.target.value)}
                    />

                    <div className="pt-2">
                      <span className="text-[11px] font-bold text-[#193332] block mb-2">
                        Advance Status:
                      </span>
                      <div className="flex flex-wrap gap-2">
                        <Button
                          variant="outline"
                          size="xs"
                          onClick={() => handleAdvanceStatus('accepted')}
                        >
                          1. Intake Accepted
                        </Button>
                        <Button
                          variant="outline"
                          size="xs"
                          onClick={() => handleAdvanceStatus('in_production')}
                        >
                          2. In Production
                        </Button>
                        <Button
                          variant="outline"
                          size="xs"
                          onClick={() => handleAdvanceStatus('qa_review')}
                        >
                          3. QA Review
                        </Button>
                        <Button
                          variant="outline"
                          size="xs"
                          onClick={() => handleAdvanceStatus('delivered')}
                        >
                          4. Deliver Previews
                        </Button>
                        <Button
                          variant="primary"
                          size="xs"
                          onClick={() => handleAdvanceStatus('completed')}
                        >
                          5. Complete Order
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 2: QA CHECKLIST */}
              {activeTab === 'qa' && (
                <div className="space-y-5 text-xs">
                  <div className="p-3.5 rounded-lg bg-[#F4F7F7] border border-[#E2E8E7] flex items-center justify-between">
                    <div className="flex items-center gap-2 text-[#193332]">
                      <ShieldCheck className="w-4 h-4 text-[#E9653B]" />
                      <span>
                        2-Stage Review: <strong>Stage 1 - Technical</strong> &amp; <strong>Stage 2 - Aesthetics</strong>.
                      </span>
                    </div>
                    {allQaPassed ? (
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-800">
                        QA PASSED
                      </span>
                    ) : (
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-100 text-amber-800">
                        CHECKS REMAINING
                      </span>
                    )}
                  </div>

                  <div className="space-y-3">
                    {qaItems.map((item) => (
                      <div
                        key={item.id}
                        onClick={() => toggleQaItem(item.id)}
                        className={`p-3 rounded-lg border cursor-pointer transition-all flex items-start gap-3 ${
                          item.passed
                            ? 'bg-emerald-50/30 border-emerald-200 text-[#193332]'
                            : 'bg-stone-50 border-stone-200 text-stone-500'
                        }`}
                      >
                        <button
                          type="button"
                          className="mt-0.5 text-stone-600 hover:text-stone-900 shrink-0"
                        >
                          {item.passed ? (
                            <CheckSquare className="w-4 h-4 text-emerald-600" />
                          ) : (
                            <Square className="w-4 h-4 text-stone-400" />
                          )}
                        </button>
                        <div className="space-y-0.5 flex-1">
                          <div className="flex items-center justify-between">
                            <span className="font-bold text-xs">{item.label}</span>
                            <span className="text-[10px] font-mono uppercase text-[#3E6665]">
                              {item.category === 'technical' ? 'Stage 1: Technical' : 'Stage 2: Aesthetic'}
                            </span>
                          </div>
                          <p className="text-[11px] text-[#3E6665]">{item.standard}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="pt-3 border-t border-[#E2E8E7] flex items-center justify-between">
                    <span className="text-[11px] text-[#3E6665]">
                      * QA officer signs off compliance for Funda / Immoweb portal specifications.
                    </span>
                    <Button
                      variant={allQaPassed ? 'primary' : 'disabled'}
                      size="sm"
                      onClick={() => {
                        if (allQaPassed) {
                          handleAdvanceStatus('delivered');
                        }
                      }}
                      leftIcon={<CheckCircle2 className="w-3.5 h-3.5" />}
                    >
                      Approve QA &amp; Release Previews
                    </Button>
                  </div>
                </div>
              )}

              {/* TAB 3: DISPATCH */}
              {activeTab === 'dispatch' && (
                <div className="space-y-4 text-xs">
                  <p className="text-[#3E6665]">
                    Allocate production orders to vetted specialized hubs:
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="p-4 rounded-xl border border-[#E2E8E7] bg-white hover:border-[#E9653B] cursor-pointer transition-all space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-[#193332]">Studio 3D Arch Hub 1</span>
                        <span className="text-[10px] font-mono bg-emerald-50 text-emerald-800 px-1.5 py-0.5 rounded">
                          Available
                        </span>
                      </div>
                      <p className="text-[11px] text-[#3E6665]">
                        Specializes in 3D exterior rendering, Corona/V-Ray, BIM modeling.
                      </p>
                      <Button
                        variant="outline"
                        size="xs"
                        className="w-full"
                        onClick={() => {
                          updateOrderStatus(
                            selectedOrder.id,
                            'in_production',
                            'Allocated to Studio 3D Arch Hub 1.'
                          );
                        }}
                      >
                        Assign to this Hub
                      </Button>
                    </div>

                    <div className="p-4 rounded-xl border border-[#E2E8E7] bg-white hover:border-[#E9653B] cursor-pointer transition-all space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-[#193332]">Photo Retouching Hub 2</span>
                        <span className="text-[10px] font-mono bg-emerald-50 text-emerald-800 px-1.5 py-0.5 rounded">
                          Available
                        </span>
                      </div>
                      <p className="text-[11px] text-[#3E6665]">
                        Specializes in bracketed HDR, window pulls, dusk conversions, 24h turnaround.
                      </p>
                      <Button
                        variant="outline"
                        size="xs"
                        className="w-full"
                        onClick={() => {
                          updateOrderStatus(
                            selectedOrder.id,
                            'in_production',
                            'Allocated to Photo Retouching Hub 2.'
                          );
                        }}
                      >
                        Assign to this Hub
                      </Button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="p-12 text-center text-stone-400">
              Select an order from the queue to manage.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
