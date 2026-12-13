'use client';
import { useLanguage } from '../../context/LanguageContext';
import { Tr } from '../ui/Tr';
import { Pl } from '../ui/Pl';
import React, { useState, useEffect } from 'react';
import {
  Layers,
  Plus,
  Minus,
  Check,
  Link as LinkIcon,
  Ruler,
  Home,
  ArrowRight,
  Info,
} from 'lucide-react';
import { OrderItem } from '../../config/orderConfig';

interface FloorPlanConfiguratorProps {
  onAddToCart: (itemData: Omit<OrderItem, 'id' | 'itemSubtotal'>) => void;
  initialItem?: OrderItem | null;
  onCancelEdit?: () => void;
}

const FURNISHING_THEMES = [
  {
    id: 'contemporary',
    name: 'Clean Contemporary',
    desc: 'Neutral grey fabrics, light oak millwork, modern kitchen appliances, and clean bathroom ceramics.',
  },
  {
    id: 'scandinavian',
    name: 'Warm Scandinavian',
    desc: 'Blonde timbers, warm whites, organic textures, cozy rugs and bright airy spatial feel.',
  },
  {
    id: 'luxury-minimal',
    name: 'Luxury Minimalist',
    desc: 'Marble countertops, dark smoked accents, recessed joinery and high-end designer staging.',
  },
];

export const FloorPlanConfigurator: React.FC<FloorPlanConfiguratorProps> = ({
  onAddToCart,
  initialItem,
  onCancelEdit,
}) => {
  const { tr } = useLanguage();
  const [plansCount, setPlansCount] = useState(1);
  const [levelsCount, setLevelsCount] = useState(1);
  const [floorAreaSqm, setFloorAreaSqm] = useState(85);
  const [bedroomsCount, setBedroomsCount] = useState(2);
  const [bathroomsCount, setBathroomsCount] = useState(1);
  const [selectedTheme, setSelectedTheme] = useState('contemporary');
  const [includeDimensions, setIncludeDimensions] = useState(true);
  const [cloudLink, setCloudLink] = useState('');
  const [notes, setNotes] = useState('');

  const unitPrice = 60.0;
  const calculatedTotal = Math.round(plansCount * unitPrice * 100) / 100;

  useEffect(() => {
    if (initialItem && initialItem.productId === 'furnished-3d-floor-plan') {
      const specs = initialItem.specifications;
      setPlansCount(initialItem.quantity);
      if (specs.levelsCount) setLevelsCount(specs.levelsCount);
      if (specs.floorAreaSqm) setFloorAreaSqm(specs.floorAreaSqm);
      if (specs.bedroomsCount) setBedroomsCount(specs.bedroomsCount);
      if (specs.bathroomsCount) setBathroomsCount(specs.bathroomsCount);
      if (specs.furnishingTheme) setSelectedTheme(specs.furnishingTheme);
      if (specs.includeDimensions !== undefined) setIncludeDimensions(specs.includeDimensions);
      if (specs.cloudFileLink) setCloudLink(specs.cloudFileLink);
      if (specs.generalNotes) setNotes(specs.generalNotes);
    }
  }, [initialItem]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const themeObj =
      FURNISHING_THEMES.find((t) => t.id === selectedTheme) ||
      FURNISHING_THEMES[0];

    const itemData: Omit<OrderItem, 'id' | 'itemSubtotal'> = {
      productId: 'furnished-3d-floor-plan',
      productName: `Furnished 3D Floor Plan (${levelsCount} Level${levelsCount > 1 ? 's' : ''}, ~${floorAreaSqm}m²)`,
      category: 'floorplans',
      quantity: plansCount,
      basePrice: unitPrice,
      unit: '/ floor plan',
      formattedPrice: `€${unitPrice} / floor plan`,
      thumbnail: '/assets/Floorplan.jpg',
      isRenderEligibleForRush: true,
      specifications: {
        levelsCount,
        floorAreaSqm,
        bedroomsCount,
        bathroomsCount,
        furnishingTheme: themeObj.name,
        includeDimensions,
        cloudFileLink: cloudLink,
        generalNotes: `${themeObj.name} staging. Dimensions: ${includeDimensions ? 'Yes' : 'No'}. Area: ~${floorAreaSqm}m². Notes: ${notes}`,
      },
    };

    onAddToCart(itemData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-10 font-sans">
      {/* Product Banner */}
      <div className="p-5 sm:p-6 rounded-2xl bg-[#F8F7F4] border border-[#EBE7DF] relative overflow-hidden">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <span className="px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider rounded-md bg-[#253331] text-white">
                <Tr>Floor Plans & Spatial Views</Tr>
              </span>
              <span className="px-2 py-0.5 text-[11px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200/80 rounded-md">
                <Tr>Official Rate: €60 / floor plan</Tr>
              </span>
            </div>
            <h2 className="font-['Josefin_Sans',sans-serif] text-2xl sm:text-3xl font-semibold text-[#253331]">
              <Tr>Furnished 3D Floor Plan</Tr>
            </h2>
            <p className="text-stone-600 text-xs sm:text-sm mt-1 max-w-xl">
              <Tr>An intuitive top-down furnished 3D cutaway perspective that allows prospective property buyers to instantly understand room relationships, scale and flow.</Tr>
            </p>
          </div>

          <div className="sm:text-right shrink-0 bg-white sm:bg-transparent p-3 sm:p-0 rounded-xl border sm:border-0 border-stone-200">
            <div className="text-[11px] font-bold uppercase tracking-wider text-[#5E6461]">
              <Tr>Floor Plan Subtotal</Tr>
            </div>
            <div className="font-['Josefin_Sans',sans-serif] text-2xl sm:text-3xl font-bold text-[#D96D47]">
              €{calculatedTotal.toFixed(2)}
            </div>
            <div className="text-[11px] text-stone-500 font-medium">
              <Pl n={plansCount} one="floor plan" many="floor plans" /> <Tr>&bull; €60 each</Tr>
            </div>
          </div>
        </div>
      </div>

      {/* Standard Condition Note */}
      <div className="p-4 rounded-xl bg-stone-50 border border-stone-200 flex items-start gap-3">
        <Info className="w-4 h-4 text-[#D96D47] shrink-0 mt-0.5" />
        <p className="text-xs text-stone-600 leading-relaxed">
          <strong className="text-[#253331] font-semibold"><Tr>Standard Scope:</Tr></strong>{' '}
          <Tr>The €60 fee covers a standard property up to 120 m² with 1–3 bedrooms and up to 2 bathrooms. Complex multi-story penthouses or large commercial floor layouts are reviewed for custom scale adjustments.</Tr>
        </p>
      </div>

      {/* 1. Dimensions & Room Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 p-5 rounded-2xl bg-white border border-stone-200 shadow-2xs">
        {/* Quantity */}
        <div>
          <label className="text-[11px] font-bold uppercase tracking-wider text-[#253331] block mb-1.5">
            <Tr>Plans Quantity</Tr>
          </label>
          <div className="flex items-center gap-2 bg-[#F8F7F4] border border-stone-300 rounded-xl px-2.5 py-1.5">
            <button
              type="button"
              onClick={() => setPlansCount(Math.max(1, plansCount - 1))}
              className="w-7 h-7 rounded-lg bg-white border border-stone-200 flex items-center justify-center text-stone-700 hover:bg-stone-100 cursor-pointer"
            >
              <Minus className="w-3.5 h-3.5" />
            </button>
            <span className="w-8 text-center text-xs font-bold text-[#253331]">
              <Tr>{plansCount}</Tr>
            </span>
            <button
              type="button"
              onClick={() => setPlansCount(plansCount + 1)}
              className="w-7 h-7 rounded-lg bg-white border border-stone-200 flex items-center justify-center text-stone-700 hover:bg-stone-100 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Floor Levels */}
        <div>
          <label className="text-[11px] font-bold uppercase tracking-wider text-[#253331] block mb-1.5">
            <Tr>Floor Levels</Tr>
          </label>
          <select
            value={levelsCount}
            onChange={(e) => setLevelsCount(Number(e.target.value))}
            className="w-full text-xs px-3 py-2.5 rounded-xl border border-stone-300 bg-white focus:outline-none focus:ring-2 focus:ring-[#D96D47]"
          >
            <option value={1}><Tr>1 Level (Standard Flat)</Tr></option>
            <option value={2}><Tr>2 Levels (Duplex / Two-Story)</Tr></option>
            <option value={3}><Tr>3 Levels (Triplex / Townhouse)</Tr></option>
          </select>
        </div>

        {/* Approximate Area */}
        <div>
          <label className="text-[11px] font-bold uppercase tracking-wider text-[#253331] block mb-1.5">
            <Tr>Approx. Area (m²)</Tr>
          </label>
          <input
            type="number"
            min={20}
            max={800}
            value={floorAreaSqm}
            onChange={(e) => setFloorAreaSqm(Number(e.target.value))}
            className="w-full text-xs px-3 py-2 rounded-xl border border-stone-300 bg-white focus:outline-none focus:ring-2 focus:ring-[#D96D47]"
          />
        </div>

        {/* Bedrooms & Bathrooms */}
        <div>
          <label className="text-[11px] font-bold uppercase tracking-wider text-[#253331] block mb-1.5">
            <Tr>Layout Composition</Tr>
          </label>
          <div className="flex items-center gap-2">
            <select
              value={bedroomsCount}
              onChange={(e) => setBedroomsCount(Number(e.target.value))}
              className="w-1/2 text-xs px-2.5 py-2 rounded-xl border border-stone-300 bg-white"
            >
              {[1, 2, 3, 4, 5, 6].map((b) => (
                <option key={b} value={b}>
                  <Pl n={b} one="Bed" many="Beds" />
                </option>
              ))}
            </select>
            <select
              value={bathroomsCount}
              onChange={(e) => setBathroomsCount(Number(e.target.value))}
              className="w-1/2 text-xs px-2.5 py-2 rounded-xl border border-stone-300 bg-white"
            >
              {[1, 2, 3, 4].map((b) => (
                <option key={b} value={b}>
                  <Pl n={b} one="Bath" many="Baths" />
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <hr className="border-stone-200" />
      {/* 2. Furnishing Theme */}
      <div className="space-y-3">
        <label className="text-xs font-bold uppercase tracking-wider text-[#253331] block">
          <Tr>2. Select 3D Furnishing Theme</Tr>
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {FURNISHING_THEMES.map((theme) => {
            const isSelected = selectedTheme === theme.id;
            return (
              <div
                key={theme.id}
                onClick={() => setSelectedTheme(theme.id)}
                className={`p-4 rounded-xl border transition-all cursor-pointer flex flex-col justify-between ${
                  isSelected
                    ? 'border-[#D96D47] ring-2 ring-[#D96D47]/15 bg-[#FAF8F5] shadow-xs'
                    : 'border-stone-200 bg-white hover:border-stone-300'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="text-xs font-bold text-[#253331]">
                      <Tr>{theme.name}</Tr>
                    </h4>
                    {isSelected && (
                      <span className="w-2 h-2 rounded-full bg-[#D96D47]" />
                    )}
                  </div>
                  <p className="text-[11px] text-stone-500 leading-relaxed">
                    <Tr>{theme.desc}</Tr>
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 3. Include Dimensions Toggle & Cloud Link */}
      <div className="p-5 rounded-2xl bg-[#F8F7F4] border border-[#EBE7DF] space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <label className="text-xs font-bold uppercase tracking-wider text-[#253331] flex items-center gap-2">
              <Ruler className="w-3.5 h-3.5 text-[#D96D47]" />
              <span><Tr>Overlay Metric Room Dimensions & Labels</Tr></span>
            </label>
            <p className="text-xs text-stone-500 mt-0.5">
              <Tr>Add clear metric room length x width measurements and room labels on the final render.</Tr>
            </p>
          </div>

          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={includeDimensions}
              onChange={(e) => setIncludeDimensions(e.target.checked)}
              className="sr-only peer"
            />
            <div className="w-11 h-6 bg-stone-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-stone-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#D96D47]"></div>
          </label>
        </div>

        <div className="pt-2 border-t border-stone-200 space-y-2">
          <label className="text-[11px] font-bold text-stone-700 uppercase flex items-center gap-1.5">
            <LinkIcon className="w-3.5 h-3.5 text-[#D96D47]" />
            <span><Tr>Blueprint / 2D Sketch / Matterport Link</Tr></span>
          </label>
          <input
            type="url"
            placeholder={tr("Paste Google Drive, Dropbox, or WeTransfer link to 2D floorplan or sketches...")}
            value={cloudLink}
            onChange={(e) => setCloudLink(e.target.value)}
            className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white focus:outline-none focus:ring-2 focus:ring-[#D96D47]"
          />
          <textarea
            rows={2}
            placeholder={tr("Notes (e.g. show door swings, include terrace furniture, highlight master ensuite)...")}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white focus:outline-none focus:ring-2 focus:ring-[#D96D47] resize-none"
          />
        </div>
      </div>

      {/* Action Footer */}
      <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
        {onCancelEdit ? (
          <button
            type="button"
            onClick={onCancelEdit}
            className="text-xs font-bold text-stone-500 hover:text-stone-800 transition-colors cursor-pointer"
          >
            <Tr>Cancel Edit</Tr>
          </button>
        ) : (
          <div className="text-xs text-stone-500">
            <Tr>* 2 revision rounds included &bull; 2–3 business days turnaround</Tr>
          </div>
        )}

        <button
          type="submit"
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#D96D47] hover:bg-[#C25E3A] text-white font-bold text-sm transition-all shadow-md hover:shadow-lg cursor-pointer"
        >
          <span>
            <Tr>{initialItem ? 'Update 3D Floor Plan' : 'Add 3D Floor Plan to Project'}</Tr>
          </span>
          <span className="font-['Josefin_Sans',sans-serif] text-base pl-1 border-l border-white/20">
            €{calculatedTotal.toFixed(2)}
          </span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </form>
  );
};
