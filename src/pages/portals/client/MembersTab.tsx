import React, { useState } from 'react';
import { ClientMember, ClientProject } from '../../../types';
import { Button } from '../../../components/ui/Button';
import { Modal } from '../../../components/ui/Modal';
import { Input } from '../../../components/ui/Input';
import {
  Users,
  UserPlus,
  RotateCcw,
  UserX,
  Clock,
  CheckCircle2,
  Mail,
} from 'lucide-react';

interface MembersTabProps {
  members: ClientMember[];
  projects: ClientProject[];
  userPermissions: {
    canOrder: boolean;
    canApprove: boolean;
    canViewBilling: boolean;
    role: 'owner' | 'manager' | 'contributor' | 'finance';
  };
  onInviteMember: (newMember: Omit<ClientMember, 'id' | 'status'>) => void;
  onRevokeMember: (memberId: string) => void;
  onResendInvite: (memberId: string) => void;
}

export const MembersTab: React.FC<MembersTabProps> = ({
  members,
  projects,
  userPermissions,
  onInviteMember,
  onRevokeMember,
  onResendInvite,
}) => {
  const [showInviteModal, setShowInviteModal] = useState(false);

  // Invite form
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState<'manager' | 'contributor' | 'finance'>('contributor');
  const [projectScope, setProjectScope] = useState<string>('all');
  const [canOrder, setCanOrder] = useState(true);
  const [canApprove, setCanApprove] = useState(false);
  const [canViewBilling, setCanViewBilling] = useState(false);

  const handleInviteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;

    const safeOrder = userPermissions.canOrder ? canOrder : false;
    const safeApprove = userPermissions.canApprove ? canApprove : false;
    const safeBilling = userPermissions.canViewBilling ? canViewBilling : false;

    onInviteMember({
      name: name.trim(),
      email: email.trim(),
      role: role,
      projectScope: projectScope === 'all' ? 'all' : [projectScope],
      permissions: {
        canOrder: safeOrder,
        canApprove: safeApprove,
        canViewBilling: safeBilling,
      },
    });

    setName('');
    setEmail('');
    setShowInviteModal(false);
  };

  const getStatusBadge = (status: ClientMember['status']) => {
    switch (status) {
      case 'active':
        return (
          <span className="px-2 py-0.5 rounded text-[11px] font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200 inline-flex items-center gap-1">
            <CheckCircle2 className="w-3 h-3" /> Active
          </span>
        );
      case 'pending_invite':
        return (
          <span className="px-2 py-0.5 rounded text-[11px] font-semibold bg-amber-50 text-amber-800 border border-amber-200 inline-flex items-center gap-1">
            <Clock className="w-3 h-3" /> Invite Pending
          </span>
        );
      case 'expired':
        return (
          <span className="px-2 py-0.5 rounded text-[11px] font-semibold bg-stone-100 text-stone-600 border border-stone-300 inline-flex items-center gap-1">
            Expired
          </span>
        );
      case 'revoked':
        return (
          <span className="px-2 py-0.5 rounded text-[11px] font-semibold bg-rose-50 text-rose-800 border border-rose-200 inline-flex items-center gap-1">
            Revoked
          </span>
        );
      default:
        return null;
    }
  };

  return (
    <div className="space-y-6 font-sans">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#193332]">Team &amp; Access Roles</h1>
          <p className="text-xs text-[#3E6665]">
            Grant teammates permission to create orders, review deliverables, or manage billing.
          </p>
        </div>
        <Button
          variant="primary"
          size="sm"
          onClick={() => setShowInviteModal(true)}
          leftIcon={<UserPlus className="w-3.5 h-3.5" />}
        >
          Invite Colleague
        </Button>
      </div>

      {/* Members Table */}
      <div className="bg-white rounded-xl border border-[#E2E8E7] shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-[#3E6665]">
            <thead className="bg-[#F4F7F7] text-[#193332] font-semibold border-b border-[#E2E8E7] text-[11px] uppercase tracking-wider">
              <tr>
                <th className="py-3.5 px-4">Member</th>
                <th className="py-3.5 px-4">Role</th>
                <th className="py-3.5 px-4">Project Scope</th>
                <th className="py-3.5 px-4">Permissions</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8E7]">
              {members.map((m) => (
                <tr key={m.id} className="hover:bg-stone-50/70 transition-colors">
                  <td className="py-3 px-4">
                    <span className="font-bold text-[#193332] block">{m.name}</span>
                    <span className="text-[10px] text-[#3E6665] font-mono">{m.email}</span>
                  </td>
                  <td className="py-3 px-4">
                    <span className="px-2 py-0.5 rounded bg-[#F4F7F7] text-[#193332] border border-[#E2E8E7] text-[10px] font-bold uppercase font-mono">
                      {m.role}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-[11px]">
                    {m.projectScope === 'all' ? (
                      <span className="text-[#193332] font-medium">All Projects</span>
                    ) : (
                      <span>{m.projectScope.length} assigned projects</span>
                    )}
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex flex-wrap gap-1 text-[10px]">
                      {m.permissions.canOrder && (
                        <span className="px-1.5 py-0.5 rounded bg-stone-100 text-stone-700">
                          Order
                        </span>
                      )}
                      {m.permissions.canApprove && (
                        <span className="px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-800">
                          Approve
                        </span>
                      )}
                      {m.permissions.canViewBilling && (
                        <span className="px-1.5 py-0.5 rounded bg-blue-50 text-blue-800">
                          Billing
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="py-3 px-4">{getStatusBadge(m.status)}</td>
                  <td className="py-3 px-4 text-right">
                    <div className="flex items-center justify-end gap-1">
                      {m.status === 'pending_invite' && (
                        <button
                          onClick={() => onResendInvite(m.id)}
                          className="p-1.5 text-[#3E6665] hover:text-[#193332] rounded hover:bg-[#F4F7F7]"
                          title="Resend invitation"
                        >
                          <RotateCcw className="w-3.5 h-3.5" />
                        </button>
                      )}
                      {m.status !== 'revoked' && m.role !== 'owner' && (
                        <button
                          onClick={() => onRevokeMember(m.id)}
                          className="p-1.5 text-rose-600 hover:text-rose-800 rounded hover:bg-rose-50"
                          title="Revoke access"
                        >
                          <UserX className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Invite Modal */}
      {showInviteModal && (
        <Modal
          isOpen={true}
          onClose={() => setShowInviteModal(false)}
          title="Invite Team Member"
          size="md"
        >
          <form onSubmit={handleInviteSubmit} className="space-y-4 text-xs font-sans text-[#193332]">
            <div className="space-y-1.5">
              <label className="font-bold text-[#193332] block">Full Name *</label>
              <Input
                placeholder="e.g. Alex van Dijk"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div className="space-y-1.5">
              <label className="font-bold text-[#193332] block">Work Email *</label>
              <Input
                type="email"
                placeholder="alex@acme.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="space-y-1.5">
              <label className="font-bold text-[#193332] block">Role Assignment</label>
              <select
                value={role}
                onChange={(e) => setRole(e.target.value as any)}
                className="w-full px-3 py-2 text-xs bg-white border border-[#E2E8E7] rounded-md focus:outline-none focus:border-[#E9653B]"
              >
                <option value="contributor">Contributor (Upload files &amp; request revisions)</option>
                <option value="manager">Manager (Approve quotes &amp; orders)</option>
                <option value="finance">Finance (Invoices &amp; tax documents)</option>
              </select>
            </div>

            <div className="pt-3 border-t border-[#E2E8E7] flex justify-end gap-2">
              <Button
                variant="outline"
                size="sm"
                type="button"
                onClick={() => setShowInviteModal(false)}
              >
                Cancel
              </Button>
              <Button variant="primary" size="sm" type="submit">
                Send Invitation
              </Button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
};
