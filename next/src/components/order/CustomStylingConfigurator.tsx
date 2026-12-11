'use client';
import { useLanguage } from '../../context/LanguageContext';
import { Tr } from '../ui/Tr';
import { Pl } from '../ui/Pl';
import React, { useState, useEffect } from 'react';
import {
  Sparkles,
  Plus,
  Minus,
  Link as LinkIcon,
  Crown,
  Layers,
  ArrowRight,
  Palette,
} from 'lucide-react';
import { OrderItem, ROOM_TYPES } from '../../config/orderConfig';

interface CustomStylingConfiguratorProps {
  onAddToCart: (itemData: Omit<OrderItem, 'id' | 'itemSubtotal'>) => void;
  initialItem?: OrderItem | null;
  onCancelEdit?: () => void;
}

const LUXURY_DIRECTIONS = [
  {
    id: 'hotel-chic',
    name: 'Hotel Chic & Haute Luxury',
    desc: 'Deep warm ambient lighting, velvet upholstery, marble waterfall features, and boutique hospitality aesthetic.',
  },
  {
    id: 'modern-minimalist',
    name: 'Architectural Warm Minimalist',
    desc: 'Seamless micro-cement, floor-to-ceiling glass, floating joinery, and sculptural Italian designer furniture.',
  },
  {
    id: 'parisian-haussmann',
    name: 'Classic Parisian & Contemporary Mix',
    desc: 'Intricate crown moldings, herringbone French oak, ornate fireplaces paired with modern avant-garde lighting.',
  },
  {
    id: 'mediterranean-luxe',
    name: 'Mediterranean Villa Luxury',
    desc: 'Hand-troweled lime plaster, natural travertine stone slabs, raw timber pergolas, and effortless indoor-outdoor flow.',
  },
];

export const CustomStylingConfigurator: React.FC<CustomStylingConfiguratorProps> = ({
  onAddToCart,
  initialItem,
  onCancelEdit,
}) => {
  const { tr } = useLanguage();
  const [roomType, setRoomType] = useState('Living & Lounge Suite');
  const [viewsCount, setViewsCount] = useState(2);
  const [selectedDirection, setSelectedDirection] = useState('hotel-chic');
  const [furniturePreferences, setFurniturePreferences] = useState('');
  const [materialsList, setMaterialsList] = useState('');
  const [moodboardNotes, setMoodboardNotes] = useState('');
  const [cloudLink, setCloudLink] = useState('');

  const unitPrice = 75.0;
  const calculatedTotal = Math.round(viewsCount * unitPrice * 100) / 100;

  useEffect(() => {
    if (initialItem && initialItem.productId === '3d-interior-custom-styling') {
      const specs = initialItem.specifications;
      if (specs.roomType) setRoomType(specs.roomType);
      if (initialItem.quantity) setViewsCount(initialItem.quantity);
      if (specs.furniturePreferences) setFurniturePreferences(specs.furniturePreferences);
      if (specs.materialsList) setMaterialsList(specs.materialsList);
      if (specs.moodboardNotes) setMoodboardNotes(specs.moodboardNotes);
      if (specs.cloudFileLink) setCloudLink(specs.cloudFileLink);
    }
  }, [initialItem]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const directionObj =
      LUXURY_DIRECTIONS.find((d) => d.id === selectedDirection) ||
      LUXURY_DIRECTIONS[0];

    const itemData: Omit<OrderItem, 'id' | 'itemSubtotal'> = {
      productId: '3d-interior-custom-styling',
      productName: `3D Interior Render — Custom Styling (${roomType})`,
      category: 'interior',
      quantity: viewsCount,
      basePrice: unitPrice,
      unit: '/ image',
      formattedPrice: `€${unitPrice} / image`,
      thumbnail: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85',
      isRenderEligibleForRush: true,
      specifications: {
        roomType,
        interiorStyleName: directionObj.name,
        moodboardNotes,
        furniturePreferences,
        materialsList,
        cloudFileLink: cloudLink,
        generalNotes: `Luxury Theme: ${directionObj.name}. Materials: ${materialsList || 'Curated luxury'}. Furniture: ${furniturePreferences || 'Designer pieces'}.`,
      },
    };

    onAddToCart(itemData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8 font-sans">
      {/* Product Banner */}
      <div className="p-5 sm:p-6 rounded-2xl bg-[#F8F7F4] border border-[#EBE7DF] relative overflow-hidden">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <span className="px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider rounded-md bg-[#253331] text-white flex items-center gap-1">
                <Crown className="w-3 h-3 text-amber-400" />
                <span><Tr>Bespoke Luxury Tier</Tr></span>
              </span>
              <span className="px-2 py-0.5 text-[11px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200/80 rounded-md">
                <Tr>Official Rate: €75 / image</Tr>
              </span>
            </div>
            <h2 className="font-['Josefin_Sans',sans-serif] text-2xl sm:text-3xl font-semibold text-[#253331]">
              <Tr>3D Interior Render — Custom Styling</Tr>
            </h2>
            <p className="text-stone-600 text-xs sm:text-sm mt-1 max-w-xl">
              <Tr>For high-end residential, hotel suites and luxury villas. We tailor every piece of furniture, bespoke millwork, custom lighting fixtures and material finish to your exact interior design brief.</Tr>
            </p>
          </div>

          <div className="sm:text-right shrink-0 bg-white sm:bg-transparent p-3 sm:p-0 rounded-xl border sm:border-0 border-stone-200">
            <div className="text-[11px] font-bold uppercase tracking-wider text-[#5E6461]">
              <Tr>Custom Tier Subtotal</Tr>
            </div>
            <div className="font-['Josefin_Sans',sans-serif] text-2xl sm:text-3xl font-bold text-[#D96D47]">
              €{calculatedTotal.toFixed(2)}
            </div>
            <div className="text-[11px] text-stone-500 font-medium">
              <Pl n={viewsCount} one="view" many="views" /> <Tr>&bull; €75 each</Tr>
            </div>
          </div>
        </div>
      </div>

      {/* 1. Room Type & Views Count */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-5 rounded-2xl bg-white border border-stone-200 shadow-2xs">
        <div>
          <label className="text-xs font-bold uppercase tracking-wider text-[#253331] block mb-1.5">
            <Tr>Space / Room To Style</Tr>
          </label>
          <input
            type="text"
            value={roomType}
            onChange={(e) => setRoomType(e.target.value)}
            placeholder={tr("e.g. Penthouse Living & Dining, Master Bedroom Suite...")}
            className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-[#D96D47]"
            required
          />
        </div>

        <div>
          <label className="text-xs font-bold uppercase tracking-wider text-[#253331] block mb-1.5">
            <Tr>Number of Views (Angles)</Tr>
          </label>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 bg-[#F8F7F4] border border-stone-300 rounded-xl px-3 py-1.5">
              <button
                type="button"
                onClick={() => setViewsCount(Math.max(1, viewsCount - 1))}
                className="w-7 h-7 rounded-lg bg-white border border-stone-200 flex items-center justify-center text-stone-700 hover:bg-stone-100 cursor-pointer"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span className="w-8 text-center text-sm font-bold text-[#253331]">
                <Tr>{viewsCount}</Tr>
              </span>
              <button
                type="button"
                onClick={() => setViewsCount(viewsCount + 1)}
                className="w-7 h-7 rounded-lg bg-white border border-stone-200 flex items-center justify-center text-stone-700 hover:bg-stone-100 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>
            <span className="text-xs text-stone-500">
              <Tr>€75 per high-resolution visual</Tr>
            </span>
          </div>
        </div>
      </div>

      {/* 2. Luxury Aesthetic Direction */}
      <div className="space-y-3">
        <label className="text-xs font-bold uppercase tracking-wider text-[#253331] flex items-center gap-2">
          <Palette className="w-3.5 h-3.5 text-[#D96D47]" />
          <span><Tr>Curated Design Aesthetics</Tr></span>
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {LUXURY_DIRECTIONS.map((dir) => {
            const isSelected = selectedDirection === dir.id;
            return (
              <div
                key={dir.id}
                onClick={() => setSelectedDirection(dir.id)}
                className={`p-4 rounded-xl border transition-all cursor-pointer ${
                  isSelected
                    ? 'border-[#D96D47] ring-2 ring-[#D96D47]/15 bg-[#FAF8F5] shadow-xs'
                    : 'border-stone-200 bg-white hover:border-stone-300'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <h4 className="text-xs font-bold text-[#253331]"><Tr>{dir.name}</Tr></h4>
                  {isSelected && (
                    <span className="w-2 h-2 rounded-full bg-[#D96D47]" />
                  )}
                </div>
                <p className="text-[11px] text-stone-500 leading-relaxed">
                  <Tr>{dir.desc}</Tr>
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* 3. Detailed Specifications (Moodboard, Furniture, Materials) */}
      <div className="p-5 rounded-2xl bg-[#F8F7F4] border border-[#EBE7DF] space-y-4">
        <h3 className="text-xs font-bold uppercase tracking-wider text-[#253331]">
          <Tr>Bespoke Interior Specifications</Tr>
        </h3>

        <div className="space-y-3">
          <div>
            <label className="text-[11px] font-bold text-stone-700 uppercase block mb-1">
              <Tr>Furniture Selections & Brand References</Tr>
            </label>
            <input
              type="text"
              placeholder={tr("e.g. Minotti curved sectional, Poliform walnut dining table, Flos IC pendant lights...")}
              value={furniturePreferences}
              onChange={(e) => setFurniturePreferences(e.target.value)}
              className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white focus:outline-none focus:ring-2 focus:ring-[#D96D47]"
            />
          </div>

          <div>
            <label className="text-[11px] font-bold text-stone-700 uppercase block mb-1">
              <Tr>Materials, Finishes & Textures</Tr>
            </label>
            <input
              type="text"
              placeholder={tr("e.g. Calacatta Viola marble, smoked French herringbone oak, brushed champagne bronze, bouclé fabrics...")}
              value={materialsList}
              onChange={(e) => setMaterialsList(e.target.value)}
              className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white focus:outline-none focus:ring-2 focus:ring-[#D96D47]"
            />
          </div>

          <div>
            <label className="text-[11px] font-bold text-stone-700 uppercase block mb-1">
              <Tr>Design Brief & Moodboard Notes</Tr>
            </label>
            <textarea
              rows={2}
              placeholder={tr("Describe the desired mood, specific lighting scenarios, architectural details, or unique joinery requirements...")}
              value={moodboardNotes}
              onChange={(e) => setMoodboardNotes(e.target.value)}
              className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white focus:outline-none focus:ring-2 focus:ring-[#D96D47] resize-none"
            />
          </div>

          <div>
            <label className="text-[11px] font-bold text-stone-700 uppercase flex items-center gap-1.5 mb-1">
              <LinkIcon className="w-3.5 h-3.5 text-[#D96D47]" />
              <span><Tr>Moodboard / CAD / Reference Files Link</Tr></span>
            </label>
            <input
              type="url"
              placeholder={tr("Paste Google Drive, Dropbox, Pinterest, or WeTransfer link...")}
              value={cloudLink}
              onChange={(e) => setCloudLink(e.target.value)}
              className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white focus:outline-none focus:ring-2 focus:ring-[#D96D47]"
            />
          </div>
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
            <Tr>* Dedicated senior 3D stylist assigned &bull; 2 revision rounds included</Tr>
          </div>
        )}

        <button
          type="submit"
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#D96D47] hover:bg-[#C25E3A] text-white font-bold text-sm transition-all shadow-md hover:shadow-lg cursor-pointer"
        >
          <span>
            <Tr>{initialItem ? 'Update Custom Styling' : 'Add Custom Styling to Project'}</Tr>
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
