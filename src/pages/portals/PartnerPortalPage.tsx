import React, { useState } from 'react';
import { useMockStore } from '../../data/mockStore';
import { Button } from '../../components/ui/Button';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { Alert } from '../../components/ui/Alert';
import { Modal } from '../../components/ui/Modal';
import { UploadProgress } from '../../components/ui/UploadProgress';
import {
  Wrench,
  UploadCloud,
  FileCheck,
  Palette,
  Maximize2,
  Clock,
  ShieldCheck,
} from 'lucide-react';

export const PartnerPortalPage: React.FC = () => {
  const { orders, styleGuide, updateOrderStatus } = useMockStore();
  const [selectedOrderId, setSelectedOrderId] = useState<string>(orders[0]?.id || '');
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [draftVersion, setDraftVersion] = useState<'V1' | 'V2' | 'Final'>('V1');
  const [draftNote, setDraftNote] = useState('');
  const [selectedFile, setSelectedFile] = useState<string | null>(null);
  const [uploadPercent, setUploadPercent] = useState<number | null>(null);
  const [successNotice, setSuccessNotice] = useState<string | null>(null);

  const selectedOrder = orders.find((o) => o.id === selectedOrderId) || orders[0];

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0].name);
      setUploadPercent(30);
      setTimeout(() => setUploadPercent(70), 200);
      setTimeout(() => setUploadPercent(100), 450);
    }
  };

  const handleSubmitDraft = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedOrder) return;

    updateOrderStatus(
      selectedOrder.id,
      'qa_review',
      `Production studio uploaded draft [${draftVersion}]: ${
        selectedFile || 'draft_render.jpg'
      }. Notes: ${draftNote || 'Vertical keystone corrected and color balanced per style guide.'}`
    );

    setShowUploadModal(false);
    setSelectedFile(null);
    setUploadPercent(null);
    setDraftNote('');
    setSuccessNotice(`Draft [${draftVersion}] submitted to LS Media QA inspection.`);
    setTimeout(() => setSuccessNotice(null), 5000);
  };

  return (
    <div className="space-y-6 font-sans">
      {/* Top Banner */}
      <div className="p-5 rounded-xl bg-[#193332] text-white flex flex-col md:flex-row md:items-center justify-between gap-4 border border-[#3E6665]/40 shadow-sm">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="text-[10px] tracking-wider uppercase text-[#E9653B] font-bold">
              Production Studio Workspace
            </span>
            <span className="text-[10px] text-stone-300 font-mono">Artist &amp; Retoucher Hub</span>
          </div>
          <h1 className="text-xl font-bold text-white">
            Assigned Batches &amp; Technical Delivery
          </h1>
          <p className="text-xs text-stone-300 max-w-xl">
            Access client CAD/RAW files, consult client style guide specifications, and upload render drafts for QA inspection.
          </p>
        </div>

        <div className="flex items-center gap-3 bg-[#112322] p-3 rounded-lg border border-[#3E6665]/30 text-xs shrink-0">
          <Wrench className="w-5 h-5 text-[#E9653B]" />
          <div>
            <div className="font-bold text-white">Studio 3D Arch Hub 1</div>
            <div className="text-[11px] text-stone-300">Corona 11 / 3ds Max / Photoshop</div>
          </div>
        </div>
      </div>

      {successNotice && (
        <Alert type="success" title="Production Update">
          <p className="text-xs">{successNotice}</p>
        </Alert>
      )}

      {/* Grid: Orders Queue & Detail */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Assigned Orders (5 Cols) */}
        <div className="lg:col-span-5 bg-white rounded-xl border border-[#E2E8E7] shadow-xs overflow-hidden flex flex-col">
          <div className="p-4 bg-[#F4F7F7] border-b border-[#E2E8E7] flex items-center justify-between">
            <h2 className="text-xs font-bold text-[#193332] uppercase tracking-wider">
              Assigned Orders ({orders.length})
            </h2>
            <span className="text-[10px] text-[#3E6665] font-mono">Production queue</span>
          </div>

          <div className="divide-y divide-[#E2E8E7] max-h-[640px] overflow-y-auto">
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

                  <h3 className="font-bold text-[#193332] text-sm">{ord.projectName}</h3>
                  <p className="text-[11px] text-[#3E6665] mt-0.5">{ord.clientCompany}</p>

                  <div className="mt-3 pt-2.5 border-t border-[#E2E8E7] flex items-center justify-between text-[10px] font-mono text-[#3E6665]">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3 text-[#3E6665]" />
                      Due: {ord.estimatedDelivery}
                    </span>
                    <span className="font-bold text-[#193332]">
                      {ord.totalAssets} deliverables
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Technical Brief & Upload Draft (7 Cols) */}
        <div className="lg:col-span-7 bg-white rounded-xl border border-[#E2E8E7] shadow-xs flex flex-col p-6 space-y-6">
          {selectedOrder ? (
            <>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#E2E8E7]">
                <div>
                  <span className="text-[10px] font-mono font-bold text-[#E9653B] bg-[#FDEEE9] px-2 py-0.5 rounded border border-[#E9653B]/30">
                    {selectedOrder.orderCode}
                  </span>
                  <h2 className="text-lg font-bold text-[#193332] mt-1">
                    {selectedOrder.projectName}
                  </h2>
                </div>
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => setShowUploadModal(true)}
                  leftIcon={<UploadCloud className="w-4 h-4" />}
                >
                  Upload Draft for QA
                </Button>
              </div>

              {/* Technical Specifications */}
              <div className="space-y-4 text-xs">
                <div className="p-4 rounded-lg bg-[#F4F7F7] border border-[#E2E8E7] space-y-2">
                  <div className="flex items-center gap-2 font-bold text-[#193332]">
                    <FileCheck className="w-4 h-4 text-[#E9653B]" />
                    <span>Client Production Instructions:</span>
                  </div>
                  <p className="text-[#3E6665] leading-relaxed">
                    {selectedOrder.internalNote || 'Standard commercial exterior and interior staging brief.'}
                  </p>
                </div>

                {/* Style Guide requirements */}
                <div className="space-y-3">
                  <span className="font-bold text-[#193332] uppercase tracking-wider text-[11px] block">
                    Style Guide Presets (Version {styleGuide.version})
                  </span>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="p-3.5 rounded-lg border border-[#E2E8E7] bg-white space-y-1">
                      <div className="flex items-center gap-1.5 font-bold text-[#193332]">
                        <Palette className="w-3.5 h-3.5 text-[#E9653B]" />
                        <span>Lighting &amp; Window Pull</span>
                      </div>
                      <p className="text-[11px] text-[#3E6665]">{styleGuide.windowPull}</p>
                    </div>

                    <div className="p-3.5 rounded-lg border border-[#E2E8E7] bg-white space-y-1">
                      <div className="flex items-center gap-1.5 font-bold text-[#193332]">
                        <Maximize2 className="w-3.5 h-3.5 text-[#E9653B]" />
                        <span>Output Resolution</span>
                      </div>
                      <p className="text-[11px] text-[#3E6665] font-mono">
                        {styleGuide.outputResolutions[0] || '4000x3000 @ 300 DPI'}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Compliance notice */}
                <div className="p-3.5 rounded-lg bg-[#F4F7F7] border border-[#E2E8E7] flex items-center gap-2 text-[#3E6665]">
                  <ShieldCheck className="w-4 h-4 text-[#E9653B] shrink-0" />
                  <span>
                    Reminder: All deliverables undergo 2-stage QA review before release to the client portal.
                  </span>
                </div>
              </div>
            </>
          ) : (
            <div className="p-12 text-center text-stone-400">
              Select an order to view production details.
            </div>
          )}
        </div>
      </div>

      {/* Upload Draft Modal */}
      {showUploadModal && selectedOrder && (
        <Modal
          isOpen={true}
          onClose={() => setShowUploadModal(false)}
          title={`Upload Draft \u2022 ${selectedOrder.orderCode}`}
          size="md"
        >
          <form onSubmit={handleSubmitDraft} className="space-y-4 text-xs font-sans text-[#193332]">
            <div className="space-y-1.5">
              <label className="font-bold text-[#193332] block">Draft Stage / Iteration</label>
              <select
                value={draftVersion}
                onChange={(e) => setDraftVersion(e.target.value as any)}
                className="w-full px-3 py-2 text-xs bg-white border border-[#E2E8E7] rounded-md focus:outline-none focus:border-[#E9653B]"
              >
                <option value="V1">V1 Draft (Initial Render / Retouch)</option>
                <option value="V2">V2 Revision (Client Requested Adjustments)</option>
                <option value="Final">Final Release Candidate</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="font-bold text-[#193332] block">Select Render / Retouch File</label>
              <input
                type="file"
                onChange={handleFileSelect}
                className="w-full text-xs text-[#3E6665] file:mr-3 file:py-1.5 file:px-3 file:rounded-md file:border-0 file:text-xs file:font-semibold file:bg-[#F4F7F7] file:text-[#193332] hover:file:bg-[#E2E8E7] cursor-pointer"
              />
              {uploadPercent !== null && (
                <div className="pt-2">
                  <UploadProgress percent={uploadPercent} filename={selectedFile || 'file'} />
                </div>
              )}
            </div>

            <div className="space-y-1.5">
              <label className="font-bold text-[#193332] block">Technical Notes for QA Reviewer</label>
              <textarea
                rows={3}
                value={draftNote}
                onChange={(e) => setDraftNote(e.target.value)}
                placeholder="e.g. Corrected balcony vertical lines, sky replaced per Dutch summer light standard..."
                className="w-full p-2.5 rounded-md border border-[#E2E8E7] text-xs focus:outline-none focus:border-[#E9653B]"
              />
            </div>

            <div className="pt-3 border-t border-[#E2E8E7] flex justify-end gap-2">
              <Button
                variant="outline"
                size="sm"
                type="button"
                onClick={() => setShowUploadModal(false)}
              >
                Cancel
              </Button>
              <Button
                variant="primary"
                size="sm"
                type="submit"
                leftIcon={<UploadCloud className="w-3.5 h-3.5" />}
              >
                Submit to QA
              </Button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
};
