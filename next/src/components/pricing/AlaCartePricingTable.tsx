'use client';
import React from 'react';
import { Sparkles, ArrowRight, Layers, CheckCircle2, ShieldCheck, Zap } from 'lucide-react';
import { useMockStore } from '../../data/mockStore';

export const AlaCartePricingTable: React.FC = () => {
  const { navigateToContactWithContext } = useMockStore();

  const handleRequestQuote = (itemTitle: string) => {
    navigateToContactWithContext({
      topic: `A La Carte Quote: ${itemTitle}`,
      initialMessage: `Hello, I would like to request single-item pricing and turnaround details for: ${itemTitle}.`,
    });
  };

  const handleVolumeQuote = () => {
    navigateToContactWithContext({
      topic: 'High-Volume Development & Pipeline Discount',
      initialMessage: 'Hello, we manage a high-volume real estate project / recurring pipeline and would like to receive special tiered volume discounts.',
    });
  };

  // Grouped items based on approved Master Price List
  const interiorItems = [
    {
      name: '3D Interior Render *',
      price: '€44.95',
      unit: '/ image',
      tag: 'Popular',
      desc: 'Interior renders based on your floor plan or photos.',
    },
    {
      name: 'AI Interior Visual',
      price: '€9.95',
      unit: '/ image',
      tag: 'Fast & Budget',
      desc: 'AI visuals checked by our team for proportions, furniture size and layout.',
    },
    {
      name: '3D Interior Render — Custom Styling *',
      price: '€75',
      unit: '/ image',
      tag: 'Custom Details',
      desc: 'Based on your layout, with your choice of style, furniture and materials.',
    },
    {
      name: 'Furnished 3D Floor Plan',
      price: '€60',
      unit: '/ floor plan',
      tag: '3D Cutaway',
      desc: 'A furnished, top-down view that makes the layout easy to understand. Dimensions can be added.',
    },
    {
      name: '360° Interior Render',
      price: '€55',
      unit: '/ panorama',
      tag: 'Interactive',
      desc: 'A 360° view that lets you look around the room.',
    },
  ];

  const exteriorItems = [
    {
      name: '3D Exterior Render — Houses & Villas *',
      price: '€85',
      unit: '/ image',
      tag: 'High Impact',
      desc: 'Exterior views of houses and villas, including the immediate surroundings.',
    },
    {
      name: '3D Exterior Render — Apartment & Commercial Buildings',
      price: '€95',
      unit: '/ image',
      tag: 'Developments',
      desc: 'Exterior views of apartment blocks, offices and commercial buildings (4+ visuals).',
    },
    {
      name: 'Garden & Terrace Render',
      price: '€55',
      unit: '/ image',
      tag: 'Landscape',
      desc: 'Views of gardens, terraces, patios, balconies and other outdoor spaces.',
    },
    {
      name: 'Bird’s-eye Render',
      price: 'Quoted per project',
      unit: '',
      tag: 'Masterplan',
      desc: 'A view from above showing the building, site layout and surrounding area.',
    },
  ];

  const addonItems = [
    {
      name: 'Add on AI Animation',
      price: '€10.00',
      unit: 'per clip',
      tag: 'Motion Boost',
      desc: 'Dynamic AI-generated video motion loop from still render, ideal for social media and video reels.',
    },
  ];

  return (
    <section className="space-y-8 pt-4">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-[6px] bg-[#F4F7F7] text-[#3E6665] text-xs font-semibold uppercase tracking-wider mb-2 border border-[#E2E8E7]">
            <Layers className="w-3.5 h-3.5 text-[#E9653B]" />
            <span>A la carte &bull; Single-item pricing</span>
          </div>
          <h2 className="font-['Josefin_Sans',sans-serif] text-[28px] sm:text-[34px] font-semibold text-[#193332] tracking-[-0.02em]">
            Single-item rates
          </h2>
          <p className="text-[15px] text-[#3E6665] mt-1 max-w-2xl">
            Order specific views or individual renders with no minimum package lock-in. Transparent single-unit rates categorized by service specialty.
          </p>
        </div>

        <div className="text-xs text-[#3E6665] flex items-center gap-1.5 bg-[#F4F7F7] px-3 py-2 rounded-[6px] border border-[#E2E8E7]">
          <ShieldCheck className="w-4 h-4 text-[#E9653B]" />
          <span>2 structured revision rounds included with all renders</span>
        </div>
      </div>

      {/* Grid of Tables / Groups */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: 3D Interior Rendering (Width 7 cols) */}
        <div className="lg:col-span-7 rounded-[10px] border border-[#E2E8E7] bg-white overflow-hidden shadow-xs">
          <div className="bg-[#193332] text-white px-6 py-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#E9653B]" />
              <h3 className="font-['Josefin_Sans',sans-serif] text-[18px] font-semibold">
                3D Interior Rendering
              </h3>
            </div>
            <span className="text-xs text-stone-300 font-mono">5 items</span>
          </div>

          <div className="divide-y divide-[#E2E8E7]">
            {interiorItems.map((item, idx) => (
              <div
                key={idx}
                className="p-5 sm:p-6 hover:bg-[#F9FBFA] transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-1 max-w-md">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-['Josefin_Sans',sans-serif] text-[16px] font-bold text-[#193332]">
                      {item.name}
                    </span>
                    <span className="text-[11px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-[4px] bg-[#F4F7F7] text-[#3E6665] border border-[#E2E8E7]">
                      {item.tag}
                    </span>
                  </div>
                  <p className="text-[13px] text-[#3E6665] leading-[1.5]">
                    {item.desc}
                  </p>
                </div>

                <div className="flex items-center sm:flex-col sm:items-end justify-between shrink-0 gap-2">
                  <div className="text-right">
                    <span className="font-mono text-[20px] font-bold text-[#193332]">
                      {item.price}
                    </span>
                    <span className="text-xs text-[#3E6665] block">
                      {item.unit}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleRequestQuote(item.name)}
                    className="inline-flex items-center gap-1 text-[12.5px] font-semibold text-[#E9653B] hover:text-[#D4542B] transition-colors cursor-pointer"
                  >
                    <span>Order</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: 3D Exterior + Add-ons (Width 5 cols) */}
        <div className="lg:col-span-5 space-y-8">
          {/* Exterior Rendering Group */}
          <div className="rounded-[10px] border border-[#E2E8E7] bg-white overflow-hidden shadow-xs">
            <div className="bg-[#193332] text-white px-6 py-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#3E6665]" />
                <h3 className="font-['Josefin_Sans',sans-serif] text-[18px] font-semibold">
                  3D Exterior Rendering
                </h3>
              </div>
              <span className="text-xs text-stone-300 font-mono">2 items</span>
            </div>

            <div className="divide-y divide-[#E2E8E7]">
              {exteriorItems.map((item, idx) => (
                <div
                  key={idx}
                  className="p-5 hover:bg-[#F9FBFA] transition-colors flex items-center justify-between gap-3"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-['Josefin_Sans',sans-serif] text-[15px] font-bold text-[#193332]">
                        {item.name}
                      </span>
                      <span className="text-[10.5px] font-semibold uppercase tracking-wider px-1.5 py-0.5 rounded-[4px] bg-[#F4F7F7] text-[#3E6665] border border-[#E2E8E7]">
                        {item.tag}
                      </span>
                    </div>
                    <p className="text-[12.5px] text-[#3E6665] leading-[1.45]">
                      {item.desc}
                    </p>
                  </div>

                  <div className="text-right shrink-0">
                    <span className="font-mono text-[18px] font-bold text-[#193332]">
                      {item.price}
                    </span>
                    <span className="text-[11px] text-[#3E6665] block">
                      {item.unit}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleRequestQuote(item.name)}
                      className="inline-flex items-center gap-1 text-[12px] font-semibold text-[#E9653B] hover:text-[#D4542B] transition-colors cursor-pointer mt-1"
                    >
                      <span>Order</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Add-ons Group */}
          <div className="rounded-[10px] border border-[#E2E8E7] bg-white overflow-hidden shadow-xs">
            <div className="bg-[#F4F7F7] border-b border-[#E2E8E7] px-6 py-3.5 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#E9653B]" />
                <h3 className="font-['Josefin_Sans',sans-serif] text-[16px] font-semibold text-[#193332]">
                  Add-on Enhancements
                </h3>
              </div>
              <span className="text-[11px] font-semibold text-[#3E6665] uppercase tracking-wider">
                Instant add-on
              </span>
            </div>

            <div className="divide-y divide-[#E2E8E7]">
              {addonItems.map((item, idx) => (
                <div
                  key={idx}
                  className="p-5 hover:bg-[#F9FBFA] transition-colors flex items-center justify-between gap-3"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-['Josefin_Sans',sans-serif] text-[15px] font-bold text-[#193332]">
                        {item.name}
                      </span>
                      <span className="text-[10.5px] font-semibold uppercase tracking-wider px-1.5 py-0.5 rounded-[4px] bg-[#E9653B]/10 text-[#E9653B]">
                        {item.tag}
                      </span>
                    </div>
                    <p className="text-[12.5px] text-[#3E6665] leading-[1.45]">
                      {item.desc}
                    </p>
                  </div>

                  <div className="text-right shrink-0">
                    <span className="font-mono text-[18px] font-bold text-[#E9653B]">
                      {item.price}
                    </span>
                    <span className="text-[11px] text-[#3E6665] block">
                      {item.unit}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleRequestQuote(item.name)}
                      className="inline-flex items-center gap-1 text-[12px] font-semibold text-[#E9653B] hover:text-[#D4542B] transition-colors cursor-pointer mt-1"
                    >
                      <span>Add</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Note on asterisks */}
      <div className="text-[12.5px] text-[#3E6665] flex items-center gap-2 italic">
        <span>*</span>
        <span>
          Base pricing assumes standard architectural CAD/Revit/SketchUp drawings or existing reference photos provided. Complex structural free-form modeling quoted upon file review.
        </span>
      </div>

      {/* =========================================================================
          REWRITTEN "SALES / KÊU" VOLUME DISCOUNT CALLOUT BANNER
          "Big projects with higher volumes can be offered special discounts" -> Rewritten for high conversion
      ========================================================================= */}
      <div className="relative overflow-hidden rounded-[10px] bg-gradient-to-br from-[#193332] via-[#224443] to-[#142827] text-white p-7 sm:p-9 border border-[#193332]/40 shadow-sm">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E9653B]/20 text-[#E9653B] text-[12px] font-bold uppercase tracking-wider border border-[#E9653B]/30">
              <Zap className="w-3.5 h-3.5 fill-current" />
              <span>Volume &amp; Developer Advantage</span>
            </div>
            <h3 className="font-['Josefin_Sans',sans-serif] text-[22px] sm:text-[26px] font-semibold text-white tracking-[-0.015em] leading-[1.25]">
              Managing a multi-unit development or recurring monthly portfolio?
            </h3>
            <p className="text-[14px] sm:text-[15px] text-[#C2D6D5] leading-[1.6]">
              Unlock preferred tier discounts, progressive milestone rebates, and dedicated studio capacity. We tailor flexible agreements that scale your sales velocity while protecting your bottom line.
            </p>
          </div>

          <div className="shrink-0">
            <button
              type="button"
              onClick={handleVolumeQuote}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-[8px] bg-[#E9653B] hover:bg-[#D4542B] text-white text-[14px] font-semibold transition-all shadow-sm cursor-pointer whitespace-nowrap"
            >
              <span>Request custom volume proposal</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <span className="block text-center md:text-right text-[11.5px] text-[#A2B8B7] mt-2">
              SLA agreement &bull; Priority queue slot
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
