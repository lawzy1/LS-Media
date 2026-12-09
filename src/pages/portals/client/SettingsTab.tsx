import React from 'react';
import { Button } from '../../../components/ui/Button';
import { CLIENT_ORGANIZATIONS } from '../../../data/clientPortalData';
import {
  UserCheck,
  Building2,
  Bell,
  CheckCircle2,
} from 'lucide-react';

interface SettingsTabProps {
  activeOrgId: string;
  userPermissions: {
    canOrder: boolean;
    canApprove: boolean;
    canViewBilling: boolean;
    role: 'owner' | 'manager' | 'contributor' | 'finance';
    name: string;
    email: string;
  };
  onUpdatePermissions: (perms: any) => void;
}

export const SettingsTab: React.FC<SettingsTabProps> = ({
  activeOrgId,
  userPermissions,
  onUpdatePermissions,
}) => {
  const currentOrg =
    CLIENT_ORGANIZATIONS.find((o) => o.id === activeOrgId) || CLIENT_ORGANIZATIONS[0];
  const userTimezone = Intl.DateTimeFormat().resolvedOptions().timeZone;

  const PRESET_ROLES = [
    {
      role: 'owner' as const,
      name: 'Lars van der Berg',
      email: 'lars@vanderberg-re.nl',
      title: 'Account Owner',
      desc: 'Full control: Place orders, approve quotes & deliverables, manage billing, invite members.',
      perms: { canOrder: true, canApprove: true, canViewBilling: true },
    },
    {
      role: 'manager' as const,
      name: 'Sophie Meijer',
      email: 'sophie@vanderberg-re.nl',
      title: 'Project Manager',
      desc: 'Can place orders and approve deliverables; no access to billing.',
      perms: { canOrder: true, canApprove: true, canViewBilling: false },
    },
    {
      role: 'finance' as const,
      name: 'Wouter de Jong',
      email: 'finance@vanderberg-re.nl',
      title: 'Finance & Billing',
      desc: 'View and download invoices only; cannot place orders or approve technical work.',
      perms: { canOrder: false, canApprove: false, canViewBilling: true },
    },
    {
      role: 'contributor' as const,
      name: 'Emma van Dijk',
      email: 'emma@arch-partner.be',
      title: 'Contributor',
      desc: 'Upload files and view project deliverables; cannot approve quotes or view billing.',
      perms: { canOrder: true, canApprove: false, canViewBilling: false },
    },
  ];

  return (
    <div className="space-y-6 font-sans">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-[#193332]">Workspace &amp; Organization Settings</h1>
        <p className="text-xs text-[#3E6665]">
          Manage company profile, notification preferences, and RBAC role simulations.
        </p>
      </div>

      {/* Role Simulator */}
      <div className="p-5 rounded-xl bg-white border border-[#E2E8E7] shadow-xs space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <UserCheck className="w-5 h-5 text-[#E9653B]" />
            <h2 className="text-sm font-bold text-[#193332]">
              Interactive Role Switcher
            </h2>
          </div>
          <span className="text-[10px] bg-[#F4F7F7] text-[#3E6665] border border-[#E2E8E7] px-2 py-0.5 rounded font-bold uppercase">
            Test Access Levels
          </span>
        </div>
        <p className="text-xs text-[#3E6665]">
          Switch personas to test interface adaptability based on permission sets:
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {PRESET_ROLES.map((preset) => {
            const isSelected = userPermissions.role === preset.role;
            return (
              <button
                key={preset.role}
                type="button"
                onClick={() =>
                  onUpdatePermissions({
                    role: preset.role,
                    name: preset.name,
                    email: preset.email,
                    ...preset.perms,
                  })
                }
                className={`p-3.5 rounded-lg border text-left transition-all ${
                  isSelected
                    ? 'border-[#E9653B] bg-[#FDEEE9]/50 ring-1 ring-[#E9653B]'
                    : 'border-[#E2E8E7] bg-[#F4F7F7] hover:border-stone-400'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold text-xs text-[#193332]">{preset.title}</span>
                  {isSelected && <CheckCircle2 className="w-4 h-4 text-[#E9653B]" />}
                </div>
                <p className="text-[11px] text-[#3E6665] font-mono mt-0.5">{preset.name} ({preset.email})</p>
                <p className="text-[11px] text-[#3E6665] mt-1.5 leading-snug">{preset.desc}</p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Organization Details */}
      <div className="p-5 rounded-xl bg-white border border-[#E2E8E7] shadow-xs space-y-4">
        <div className="flex items-center gap-2">
          <Building2 className="w-5 h-5 text-[#E9653B]" />
          <h2 className="text-sm font-bold text-[#193332]">Company Legal Profile</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div className="space-y-1">
            <span className="text-[10px] text-[#3E6665] uppercase font-bold">Legal Entity Name</span>
            <p className="font-semibold text-[#193332]">{currentOrg.name}</p>
          </div>
          <div className="space-y-1">
            <span className="text-[10px] text-[#3E6665] uppercase font-bold">VAT / Tax ID</span>
            <p className="font-mono text-[#193332]">{currentOrg.vatNumber}</p>
          </div>
          <div className="space-y-1">
            <span className="text-[10px] text-[#3E6665] uppercase font-bold">Billing Address</span>
            <p className="text-[#193332]">{currentOrg.billingAddress}</p>
          </div>
          <div className="space-y-1">
            <span className="text-[10px] text-[#3E6665] uppercase font-bold">Client Timezone</span>
            <p className="text-[#193332]">{userTimezone} (Automatic detection)</p>
          </div>
        </div>
      </div>

      {/* Notification Preferences */}
      <div className="p-5 rounded-xl bg-white border border-[#E2E8E7] shadow-xs space-y-3">
        <div className="flex items-center gap-2">
          <Bell className="w-5 h-5 text-[#E9653B]" />
          <h2 className="text-sm font-bold text-[#193332]">Production Notifications</h2>
        </div>

        <div className="space-y-2 text-xs text-[#193332]">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              defaultChecked
              className="rounded border-[#E2E8E7] text-[#E9653B] focus:ring-0"
            />
            <span>Email when preview deliverables are ready for QA inspection</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              defaultChecked
              className="rounded border-[#E2E8E7] text-[#E9653B] focus:ring-0"
            />
            <span>Email when quote proposals require authorization</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              defaultChecked
              className="rounded border-[#E2E8E7] text-[#E9653B] focus:ring-0"
            />
            <span>Monthly itemized invoice summary</span>
          </label>
        </div>
      </div>
    </div>
  );
};
