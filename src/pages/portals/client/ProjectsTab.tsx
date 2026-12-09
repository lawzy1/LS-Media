import React, { useState } from 'react';
import { ClientProject, Order } from '../../../types';
import { Button } from '../../../components/ui/Button';
import { Modal } from '../../../components/ui/Modal';
import { Input } from '../../../components/ui/Input';
import { StatusBadge } from '../../../components/ui/StatusBadge';
import {
  FolderGit2,
  Plus,
  MapPin,
  ChevronRight,
  Package,
} from 'lucide-react';
import { ClientTab } from './ClientNavigation';

interface ProjectsTabProps {
  projects: ClientProject[];
  orders: Order[];
  onAddNewProject: (proj: Partial<ClientProject>) => void;
  onSelectOrder: (order: Order) => void;
  onNavigateTab: (tab: ClientTab) => void;
}

export const ProjectsTab: React.FC<ProjectsTabProps> = ({
  projects,
  orders,
  onAddNewProject,
  onSelectOrder,
  onNavigateTab,
}) => {
  const [showAddModal, setShowAddModal] = useState(false);

  // Form new project
  const [newName, setNewName] = useState('');
  const [newAddress, setNewAddress] = useState('');
  const [newMarket, setNewMarket] = useState<'NL' | 'BE' | 'DE' | 'FR' | 'ES' | 'UK'>('NL');

  const handleAddProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;

    onAddNewProject({
      name: newName.trim(),
      address: newAddress.trim() || 'Address not specified',
      targetMarket: newMarket,
    });

    setNewName('');
    setNewAddress('');
    setShowAddModal(false);
  };

  return (
    <div className="space-y-6 font-sans">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#193332]">Property Projects</h1>
          <p className="text-xs text-[#3E6665]">
            Manage multi-order developments, phases, and property portfolios in one workspace.
          </p>
        </div>
        <Button
          variant="primary"
          size="sm"
          onClick={() => setShowAddModal(true)}
          leftIcon={<Plus className="w-3.5 h-3.5" />}
        >
          Add New Project
        </Button>
      </div>

      {/* Projects List */}
      <div className="grid grid-cols-1 gap-6">
        {projects.map((proj) => {
          const projectOrders = orders.filter(
            (o) => o.projectId === proj.id || proj.orderIds.includes(o.id)
          );

          const totalAssetsInProject = projectOrders.reduce(
            (acc, curr) => acc + (curr.totalAssets || 0),
            0
          );

          return (
            <div
              key={proj.id}
              className="p-5 rounded-xl bg-white border border-[#E2E8E7] shadow-xs space-y-4"
            >
              {/* Project Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-[#E2E8E7]">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold text-[#E9653B]">
                      {proj.code}
                    </span>
                    <h3 className="text-base font-bold text-[#193332]">{proj.name}</h3>
                  </div>
                  <div className="flex items-center gap-3 text-xs text-[#3E6665]">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5" />
                      {proj.address}
                    </span>
                    <span>&bull;</span>
                    <span>Market: {proj.targetMarket}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-xs text-[#3E6665]">
                    {projectOrders.length} orders ({totalAssetsInProject} deliverables)
                  </span>
                </div>
              </div>

              {/* Associated Orders Table / List */}
              <div className="space-y-2">
                <span className="text-xs font-bold uppercase tracking-wider text-[#193332] block">
                  Orders in this Project:
                </span>

                {projectOrders.length === 0 ? (
                  <p className="text-xs text-stone-400 py-2">
                    No orders linked to this project yet.
                  </p>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    {projectOrders.map((ord) => (
                      <div
                        key={ord.id}
                        onClick={() => {
                          onSelectOrder(ord);
                          onNavigateTab('orders');
                        }}
                        className="p-3 rounded-lg border border-[#E2E8E7] bg-[#F4F7F7] hover:bg-white hover:border-[#E9653B] transition-all cursor-pointer space-y-2"
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-xs font-bold text-[#193332]">
                            {ord.orderCode}
                          </span>
                          <StatusBadge status={ord.status} />
                        </div>
                        <p className="text-xs font-semibold text-[#193332] truncate">
                          {ord.projectName}
                        </p>
                        <div className="flex items-center justify-between text-[11px] text-[#3E6665]">
                          <span>{ord.totalAssets} files</span>
                          <span className="text-[#E9653B] font-semibold flex items-center gap-0.5">
                            Details <ChevronRight className="w-3 h-3" />
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Add Project Modal */}
      {showAddModal && (
        <Modal
          isOpen={true}
          onClose={() => setShowAddModal(false)}
          title="Create New Property Project"
          size="md"
        >
          <form onSubmit={handleAddProject} className="space-y-4 text-xs font-sans text-[#193332]">
            <div className="space-y-1.5">
              <label className="font-bold text-[#193332] block">Project / Development Name *</label>
              <Input
                placeholder="e.g. Riverside Modern Residences"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                required
              />
            </div>

            <div className="space-y-1.5">
              <label className="font-bold text-[#193332] block">Location / Address</label>
              <Input
                placeholder="e.g. Keizersgracht 450, Amsterdam"
                value={newAddress}
                onChange={(e) => setNewAddress(e.target.value)}
              />
            </div>

            <div className="space-y-1.5">
              <label className="font-bold text-[#193332] block">Primary Target Market</label>
              <select
                value={newMarket}
                onChange={(e) => setNewMarket(e.target.value as any)}
                className="w-full px-3 py-2 text-xs bg-white border border-[#E2E8E7] rounded-md focus:outline-none focus:border-[#E9653B]"
              >
                <option value="NL">Netherlands</option>
                <option value="BE">Belgium</option>
                <option value="ES">Spain</option>
                <option value="DE">Germany</option>
                <option value="FR">France</option>
                <option value="UK">United Kingdom</option>
              </select>
            </div>

            <div className="pt-3 border-t border-[#E2E8E7] flex justify-end gap-2">
              <Button
                variant="outline"
                size="sm"
                type="button"
                onClick={() => setShowAddModal(false)}
              >
                Cancel
              </Button>
              <Button variant="primary" size="sm" type="submit">
                Create Project
              </Button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
};
