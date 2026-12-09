import React, { useState } from 'react';
import { BRAND_IDENTITY_CONFIG, BRAND_CONFIG } from '../../data/brandConfig';
import { BrandLogo } from '../../components/ui/BrandLogo';
import { Button } from '../../components/ui/Button';
import { Input, Textarea } from '../../components/ui/Input';
import { Select } from '../../components/ui/Select';
import { Alert } from '../../components/ui/Alert';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { UploadProgress } from '../../components/ui/UploadProgress';
import { Tabs } from '../../components/ui/Tabs';
import { DataTable } from '../../components/ui/DataTable';
import { Modal, ConfirmDialog } from '../../components/ui/Modal';
import { LoadingState, EmptyState } from '../../components/ui/StateView';
import {
  Palette,
  Type,
  Layers,
  CheckCircle2,
  AlertCircle,
  Eye,
  Sliders,
  Send,
  Download,
  ShieldAlert,
  ArrowRight,
} from 'lucide-react';

export const DesignSystemPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState('palette');
  const [modalOpen, setModalOpen] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(68);

  const sampleTableData = [
    {
      code: 'LSM-2026-081',
      project: 'Vondelpark Canal Residences',
      market: 'NL',
      type: '3D Exterior Visualization',
      status: 'in_production' as const,
      price: '€420.00',
    },
    {
      code: 'LSM-2026-082',
      project: 'Antwerp Marina Penthouse',
      market: 'BE',
      type: 'Virtual Staging (3 rooms)',
      status: 'qa_review' as const,
      price: '€72.00',
    },
    {
      code: 'LSM-2026-083',
      project: 'Marbella Hills Villa',
      market: 'ES',
      type: 'HDR Photo Retouch (25 photos)',
      status: 'delivered' as const,
      price: '€37.50',
    },
  ];

  return (
    <div className="min-h-screen bg-[#F4F7F7] text-[#193332] font-sans pb-24">
      {/* Header */}
      <div className="bg-[#193332] text-white border-b border-[#3E6665]/40 py-8 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto space-y-3">
          <div className="flex items-center gap-2 text-xs font-mono text-[#E9653B]">
            <ShieldAlert className="w-4 h-4 text-[#E9653B]" />
            <span>INTERNAL DESIGN SYSTEM SPECIFICATION</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
            LS Media Modern Design System &amp; Component Library
          </h1>
          <p className="text-xs sm:text-sm text-stone-300 max-w-3xl leading-relaxed">
            Modern, visual, conversion-focused B2B service design system. Built with Orange (`#E9653B`), Teal (`#3E6665`), Dark Teal (`#193332`), Josefin Sans & Manrope typography, and minimal text.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-8 pt-8 space-y-12">
        {/* Navigation Tabs */}
        <Tabs
          tabs={[
            { id: 'palette', label: '1. Brand & Palette' },
            { id: 'typography', label: '2. Typography' },
            { id: 'buttons', label: '3. Buttons & Actions' },
            { id: 'forms', label: '4. Form Inputs' },
            { id: 'feedback', label: '5. Badges & Alerts' },
            { id: 'data', label: '6. Data Table & Modals' },
          ]}
          activeTabId={activeTab}
          onChange={setActiveTab}
        />

        {/* 1. BRAND & PALETTE */}
        {activeTab === 'palette' && (
          <section className="space-y-6">
            <div className="space-y-1">
              <h2 className="text-lg font-bold text-[#193332]">1. Brand Identity &amp; Color Palette</h2>
              <p className="text-xs text-[#3E6665]">
                Official architectural house-mark logo with brand orange roofline and high-contrast typography.
              </p>
            </div>

            {/* Logo rules */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-6 rounded-xl border border-[#E2E8E7] bg-white space-y-4 shadow-xs">
                <div className="flex items-center justify-between border-b border-[#E2E8E7] pb-2">
                  <span className="text-xs font-bold text-[#193332] uppercase tracking-wider">
                    Light Background (Header, Public, Client Portal)
                  </span>
                  <span className="text-[10px] font-mono text-[#3E6665]">Light Theme</span>
                </div>
                <div className="p-6 bg-[#F4F7F7] rounded-lg border border-[#E2E8E7] flex items-center justify-center">
                  <BrandLogo theme="light" size="lg" />
                </div>
              </div>

              <div className="p-6 rounded-xl border border-[#3E6665]/40 bg-[#193332] text-white space-y-4 shadow-xs">
                <div className="flex items-center justify-between border-b border-[#3E6665]/40 pb-2">
                  <span className="text-xs font-bold text-white uppercase tracking-wider">
                    Dark Background (Footer, Hero Accents)
                  </span>
                  <span className="text-[10px] font-mono text-[#E9653B]">Dark Theme</span>
                </div>
                <div className="p-6 bg-[#112322] rounded-lg border border-[#3E6665]/30 flex items-center justify-center">
                  <BrandLogo theme="dark" size="lg" />
                </div>
              </div>
            </div>

            {/* Color Swatches */}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
              <div className="p-4 rounded-xl border border-[#E2E8E7] bg-white space-y-2 shadow-xs">
                <div className="h-16 rounded-lg bg-[#E9653B] shadow-inner flex items-center justify-center text-white font-mono text-xs font-bold">
                  #E9653B
                </div>
                <div>
                  <div className="text-xs font-bold text-[#193332]">Primary Orange</div>
                  <div className="text-[11px] text-[#3E6665]">CTAs, key highlights, logo house</div>
                </div>
              </div>

              <div className="p-4 rounded-xl border border-[#E2E8E7] bg-white space-y-2 shadow-xs">
                <div className="h-16 rounded-lg bg-[#3E6665] shadow-inner flex items-center justify-center text-white font-mono text-xs font-bold">
                  #3E6665
                </div>
                <div>
                  <div className="text-xs font-bold text-[#193332]">Teal Foundation</div>
                  <div className="text-[11px] text-[#3E6665]">Secondary text, borders, accents</div>
                </div>
              </div>

              <div className="p-4 rounded-xl border border-[#E2E8E7] bg-white space-y-2 shadow-xs">
                <div className="h-16 rounded-lg bg-[#193332] shadow-inner flex items-center justify-center text-white font-mono text-xs font-bold">
                  #193332
                </div>
                <div>
                  <div className="text-xs font-bold text-[#193332]">Dark Teal</div>
                  <div className="text-[11px] text-[#3E6665]">Headings, dark cards, footer</div>
                </div>
              </div>

              <div className="p-4 rounded-xl border border-[#E2E8E7] bg-white space-y-2 shadow-xs">
                <div className="h-16 rounded-lg bg-[#F4F7F7] border border-[#E2E8E7] shadow-inner flex items-center justify-center text-[#193332] font-mono text-xs font-bold">
                  #F4F7F7
                </div>
                <div>
                  <div className="text-xs font-bold text-[#193332]">Light Neutral Canvas</div>
                  <div className="text-[11px] text-[#3E6665]">Page background, card fills</div>
                </div>
              </div>

              <div className="p-4 rounded-xl border border-[#E2E8E7] bg-white space-y-2 shadow-xs">
                <div className="h-16 rounded-lg bg-[#E2E8E7] border border-[#E2E8E7] shadow-inner flex items-center justify-center text-[#193332] font-mono text-xs font-bold">
                  #E2E8E7
                </div>
                <div>
                  <div className="text-xs font-bold text-[#193332]">Border Neutral</div>
                  <div className="text-[11px] text-[#3E6665]">Dividers, structural lines</div>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* 2. TYPOGRAPHY */}
        {activeTab === 'typography' && (
          <section className="space-y-6">
            <div className="space-y-1">
              <h2 className="text-lg font-semibold text-[#193332]">2. Global Typography Standardisation</h2>
              <p className="text-xs text-[#3E6665]">
                Josefin Sans (500–600) for all headings, titles, and display elements. Manrope (400–600) for body text, navigation, buttons, labels, and forms.
              </p>
            </div>

            <div className="p-6 rounded-xl border border-[#E2E8E7] bg-white space-y-6 shadow-xs">
              <div className="space-y-1 pb-4 border-b border-[#E2E8E7]">
                <div className="text-[10px] font-mono text-[#3E6665] uppercase">H1 Display / Hero &bull; Josefin Sans 600 (56px–64px)</div>
                <h1 className="text-3xl sm:text-5xl font-semibold text-[#193332]">
                  Real estate photo editing &amp; 3D rendering
                </h1>
              </div>

              <div className="space-y-1 pb-4 border-b border-[#E2E8E7]">
                <div className="text-[10px] font-mono text-[#3E6665] uppercase">H2 Section Heading &bull; Josefin Sans 500 (36px–44px)</div>
                <h2 className="text-2xl sm:text-3xl font-medium text-[#193332]">
                  Fast turnaround. Confirmed pricing. No guesswork.
                </h2>
              </div>

              <div className="space-y-1 pb-4 border-b border-[#E2E8E7]">
                <div className="text-[10px] font-mono text-[#3E6665] uppercase">Body Text &bull; Manrope 400 (15px–16px)</div>
                <p className="text-[15.5px] text-[#3E6665] leading-relaxed max-w-2xl">
                  We process bracketed real estate photos into crisp, balanced listings and render 3D architectural plans for marketing presales.
                </p>
              </div>
            </div>
          </section>
        )}

        {/* 3. BUTTONS */}
        {activeTab === 'buttons' && (
          <section className="space-y-6">
            <div className="space-y-1">
              <h2 className="text-lg font-bold text-[#193332]">3. Buttons &amp; Action States</h2>
              <p className="text-xs text-[#3E6665]">
                High-contrast buttons with clear hierarchy and micro-interactions.
              </p>
            </div>

            <div className="p-6 rounded-xl border border-[#E2E8E7] bg-white space-y-4 shadow-xs">
              <div className="flex flex-wrap items-center gap-3">
                <Button variant="primary" size="md">
                  Primary Action
                </Button>
                <Button variant="outline" size="md">
                  Outline Action
                </Button>
                <Button variant="ghost" size="md">
                  Ghost Action
                </Button>
                <Button variant="primary" size="sm" leftIcon={<Send className="w-4 h-4" />}>
                  With Icon
                </Button>
                <Button variant="primary" size="sm" isLoading>
                  Loading
                </Button>
              </div>
            </div>
          </section>
        )}

        {/* 4. FORMS */}
        {activeTab === 'forms' && (
          <section className="space-y-6">
            <div className="space-y-1">
              <h2 className="text-lg font-bold text-[#193332]">4. Form Controls &amp; Inputs</h2>
            </div>

            <div className="p-6 rounded-xl border border-[#E2E8E7] bg-white space-y-4 max-w-lg shadow-xs">
              <Input label="Project Name" placeholder="e.g. Amsterdam Waterfront Residences" />
              <Select
                label="Target Market"
                options={[
                  { value: 'NL', label: 'Netherlands (Funda)' },
                  { value: 'BE', label: 'Belgium (Immoweb)' },
                  { value: 'ES', label: 'Spain (Idealista)' },
                ]}
              />
              <Textarea label="Order Brief" placeholder="Specify requirements, camera angles, or style guide notes..." />
            </div>
          </section>
        )}

        {/* 5. FEEDBACK */}
        {activeTab === 'feedback' && (
          <section className="space-y-6">
            <div className="space-y-1">
              <h2 className="text-lg font-bold text-[#193332]">5. Status Badges &amp; Alerts</h2>
            </div>

            <div className="p-6 rounded-xl border border-[#E2E8E7] bg-white space-y-4 shadow-xs">
              <div className="flex flex-wrap items-center gap-2">
                <StatusBadge status="draft" />
                <StatusBadge status="accepted" />
                <StatusBadge status="in_production" />
                <StatusBadge status="qa_review" />
                <StatusBadge status="delivered" />
                <StatusBadge status="completed" />
              </div>

              <div className="pt-4 space-y-3">
                <Alert type="success" title="Order Confirmed">
                  Your batch has entered the production queue. Estimated delivery: tomorrow 09:00 CET.
                </Alert>
                <Alert type="info" title="EU VAT Directive">
                  0% intra-community reverse charge applied for verified business VAT numbers.
                </Alert>
              </div>
            </div>
          </section>
        )}

        {/* 6. DATA TABLE */}
        {activeTab === 'data' && (
          <section className="space-y-6">
            <div className="space-y-1">
              <h2 className="text-lg font-bold text-[#193332]">6. Data Tables &amp; Modals</h2>
            </div>

            <div className="bg-white rounded-xl border border-[#E2E8E7] overflow-hidden shadow-xs">
              <table className="w-full text-left text-xs text-[#3E6665]">
                <thead className="bg-[#F4F7F7] text-[#193332] font-semibold border-b border-[#E2E8E7]">
                  <tr>
                    <th className="p-3">Order Code</th>
                    <th className="p-3">Project</th>
                    <th className="p-3">Type</th>
                    <th className="p-3">Status</th>
                    <th className="p-3 text-right">Price</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E8E7]">
                  {sampleTableData.map((row) => (
                    <tr key={row.code}>
                      <td className="p-3 font-mono font-bold text-[#193332]">{row.code}</td>
                      <td className="p-3 font-medium text-[#193332]">{row.project}</td>
                      <td className="p-3">{row.type}</td>
                      <td className="p-3"><StatusBadge status={row.status} /></td>
                      <td className="p-3 text-right font-mono font-bold text-[#193332]">{row.price}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}
      </div>
    </div>
  );
};
