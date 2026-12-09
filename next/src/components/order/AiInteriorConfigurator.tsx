'use client';
import React, { useState, useEffect } from 'react';
import {
  Sparkles,
  Plus,
  Minus,
  AlertTriangle,
  Link as LinkIcon,
  ArrowRight,
  Info,
} from 'lucide-react';
import { OrderItem } from '../../config/orderConfig';

interface AiInteriorConfiguratorProps {
  onAddToCart: (itemData: Omit<OrderItem, 'id' | 'itemSubtotal'>) => void;
  initialItem?: OrderItem | null;
  onCancelEdit?: () => void;
}

const AI_STYLE_DIRECTIONS = [
  'Modern Luxury & Neutral Earth',
  'Japandi & Warm Oak',
  'Nordic Minimalist & Fresh Daylight',
  'Mid-Century Modern & Walnut',
  'Mediterranean Coastal & Plaster',
  'Industrial Loft & Brickwork',
];

export const AiInteriorConfigurator: React.FC<AiInteriorConfiguratorProps> = ({
  onAddToCart,
  initialItem,
  onCancelEdit,
}) => {
  const [spaceType, setSpaceType] = useState('Living Room');
  const [styleDirection, setStyleDirection] = useState('Modern Luxury & Neutral Earth');
  const [quantity, setQuantity] = useState(2);
  const [photoReferenceLink, setPhotoReferenceLink] = useState('');
  const [promptNotes, setPromptNotes] = useState('');

  const unitPrice = 9.95;
  const calculatedTotal = Math.round(quantity * unitPrice * 100) / 100;

  useEffect(() => {
    if (initialItem && initialItem.productId === 'ai-interior-visual') {
      const specs = initialItem.specifications;
      if (specs.aiSpaceType) setSpaceType(specs.aiSpaceType);
      if (specs.aiStyleDirection) setStyleDirection(specs.aiStyleDirection);
      if (initialItem.quantity) setQuantity(initialItem.quantity);
      if (specs.cloudFileLink) setPhotoReferenceLink(specs.cloudFileLink);
      if (specs.aiPromptNotes) setPromptNotes(specs.aiPromptNotes);
    }
  }, [initialItem]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const itemData: Omit<OrderItem, 'id' | 'itemSubtotal'> = {
      productId: 'ai-interior-visual',
      productName: `AI Interior Visual (${spaceType})`,
      category: 'interior',
      quantity,
      basePrice: unitPrice,
      unit: '/ image',
      formattedPrice: `€${unitPrice} / image`,
      thumbnail: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=85',
      isRenderEligibleForRush: true,
      specifications: {
        roomType: spaceType,
        aiSpaceType: spaceType,
        aiStyleDirection: styleDirection,
        aiPromptNotes: promptNotes,
        cloudFileLink: photoReferenceLink,
        generalNotes: `AI Visual Direction: ${styleDirection}. Ref: ${photoReferenceLink || 'None'}. Notes: ${promptNotes}`,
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
                <Sparkles className="w-3 h-3 text-[#D96D47]" />
                <span>Rapid AI Ideation</span>
              </span>
              <span className="px-2 py-0.5 text-[11px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200/80 rounded-md">
                Official Rate: €9.95 / image
              </span>
            </div>
            <h2 className="font-['Josefin_Sans',sans-serif] text-2xl sm:text-3xl font-semibold text-[#253331]">
              AI Interior Visual
            </h2>
            <p className="text-stone-600 text-xs sm:text-sm mt-1 max-w-xl">
              Rapid visual concept generation for mood boards, client pitch decks, and early marketing exploratory phases. Quality-checked by our architectural team.
            </p>
          </div>

          <div className="sm:text-right shrink-0 bg-white sm:bg-transparent p-3 sm:p-0 rounded-xl border sm:border-0 border-stone-200">
            <div className="text-[11px] font-bold uppercase tracking-wider text-[#5E6461]">
              AI Visuals Subtotal
            </div>
            <div className="font-['Josefin_Sans',sans-serif] text-2xl sm:text-3xl font-bold text-[#D96D47]">
              €{calculatedTotal.toFixed(2)}
            </div>
            <div className="text-[11px] text-stone-500 font-medium">
              {quantity} visual{quantity > 1 ? 's' : ''} &bull; €9.95 each
            </div>
          </div>
        </div>
      </div>

      {/* Accuracy & Expectation Notice */}
      <div className="p-4 sm:p-5 rounded-2xl bg-amber-50/70 border border-amber-200 flex items-start gap-3.5">
        <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
        <div className="space-y-1">
          <h4 className="text-xs font-bold uppercase tracking-wider text-amber-900">
            Important Commercial & Accuracy Notice
          </h4>
          <p className="text-xs text-amber-800 leading-relaxed">
            AI Interior Visuals are fast, creative renderings designed for initial inspiration, feasibility, and mood presentation. While checked by our team for proper proportions, dimensions and bespoke furniture geometries are conceptual approximations. For true 1:1 metric accuracy based on CAD drawings, please choose our{' '}
            <strong className="font-semibold text-amber-950">
              3D Interior Render (€44.95)
            </strong>{' '}
            or{' '}
            <strong className="font-semibold text-amber-950">
              Custom Styling (€75)
            </strong>
            .
          </p>
        </div>
      </div>

      {/* 1. Space Type & Quantity */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-5 rounded-2xl bg-white border border-stone-200 shadow-2xs">
        <div>
          <label className="text-xs font-bold uppercase tracking-wider text-[#253331] block mb-1.5">
            Space / Room To Generate
          </label>
          <input
            type="text"
            value={spaceType}
            onChange={(e) => setSpaceType(e.target.value)}
            placeholder="e.g. Open-plan Living & Kitchen, Terrace Loft, Bedroom..."
            className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-[#D96D47]"
            required
          />
        </div>

        <div>
          <label className="text-xs font-bold uppercase tracking-wider text-[#253331] block mb-1.5">
            Number of AI Variations
          </label>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 bg-[#F8F7F4] border border-stone-300 rounded-xl px-3 py-1.5">
              <button
                type="button"
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-7 h-7 rounded-lg bg-white border border-stone-200 flex items-center justify-center text-stone-700 hover:bg-stone-100 cursor-pointer"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span className="w-8 text-center text-sm font-bold text-[#253331]">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity(quantity + 1)}
                className="w-7 h-7 rounded-lg bg-white border border-stone-200 flex items-center justify-center text-stone-700 hover:bg-stone-100 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>
            <span className="text-xs text-stone-500">
              €9.95 per visual variation
            </span>
          </div>
        </div>
      </div>

      {/* 2. Style Direction */}
      <div className="space-y-3">
        <label className="text-xs font-bold uppercase tracking-wider text-[#253331] block">
          Aesthetic Theme & Color Mood
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
          {AI_STYLE_DIRECTIONS.map((dir) => {
            const isSelected = styleDirection === dir;
            return (
              <button
                key={dir}
                type="button"
                onClick={() => setStyleDirection(dir)}
                className={`p-3 rounded-xl border text-left text-xs font-semibold transition-all cursor-pointer flex items-center justify-between ${
                  isSelected
                    ? 'border-[#D96D47] bg-[#D96D47]/10 text-[#D96D47] ring-1 ring-[#D96D47]'
                    : 'border-stone-200 bg-white text-[#253331] hover:border-stone-300'
                }`}
              >
                <span>{dir}</span>
                {isSelected && <span className="w-2 h-2 rounded-full bg-[#D96D47]" />}
              </button>
            );
          })}
        </div>
      </div>

      {/* 3. Photo Reference Link & Specific Prompts */}
      <div className="p-5 rounded-2xl bg-[#F8F7F4] border border-[#EBE7DF] space-y-4">
        <div>
          <label className="text-[11px] font-bold text-stone-700 uppercase flex items-center gap-1.5 mb-1">
            <LinkIcon className="w-3.5 h-3.5 text-[#D96D47]" />
            <span>Base Photo or Empty Room Link (Optional)</span>
          </label>
          <input
            type="url"
            placeholder="Paste link to existing photo, blueprint, or sketch to restyle..."
            value={photoReferenceLink}
            onChange={(e) => setPhotoReferenceLink(e.target.value)}
            className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white focus:outline-none focus:ring-2 focus:ring-[#D96D47]"
          />
        </div>

        <div>
          <label className="text-[11px] font-bold text-stone-700 uppercase block mb-1">
            Prompt Direction & Desired Atmosphere
          </label>
          <textarea
            rows={2}
            placeholder="Describe colors, window placement, preferred furniture style, lighting mood (e.g. golden hour sunshine, warm cozy lamps)..."
            value={promptNotes}
            onChange={(e) => setPromptNotes(e.target.value)}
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
            Cancel Edit
          </button>
        ) : (
          <div className="text-xs text-stone-500">
            * 24-hour turnaround &bull; High-res deliverable JPG
          </div>
        )}

        <button
          type="submit"
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#D96D47] hover:bg-[#C25E3A] text-white font-bold text-sm transition-all shadow-md hover:shadow-lg cursor-pointer"
        >
          <span>
            {initialItem ? 'Update AI Visuals' : 'Add AI Visuals to Project'}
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
