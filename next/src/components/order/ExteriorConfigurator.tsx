'use client';
import { useLanguage } from '../../context/LanguageContext';
import { Tr } from '../ui/Tr';
import { Pl } from '../ui/Pl';
import React, { useState, useEffect } from 'react';
import {
  Home,
  Building2,
  TreePine,
  Sun,
  Camera,
  Plus,
  Minus,
  Link as LinkIcon,
  Check,
  AlertCircle,
  ArrowRight,
  Info,
} from 'lucide-react';
import { OrderItem } from '../../config/orderConfig';

interface ExteriorConfiguratorProps {
  onAddToCart: (itemData: Omit<OrderItem, 'id' | 'itemSubtotal'>) => void;
  initialItem?: OrderItem | null;
  onCancelEdit?: () => void;
  defaultSubtype?: string;
}

const EXTERIOR_SUBPRODUCTS = [
  {
    id: '3d-exterior-houses-villas',
    name: '3D Exterior Render — Houses & Villas',
    badge: 'Houses & Villas',
    price: 85.0,
    formattedPrice: '€85 / image',
    desc: 'Exterior views of single-family homes, luxury villas and townhouses including surrounding landscape context.',
    image: '/assets/landing-hero-cover.jpg',
    minCondition: null,
  },
  {
    id: '3d-exterior-apartment-commercial',
    name: '3D Exterior Render — Apartment & Commercial Buildings',
    badge: 'Apartments & Commercial',
    price: 95.0,
    formattedPrice: '€95 / image',
    desc: 'Exterior views of apartment complexes, office blocks and commercial developments.',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=85',
    minCondition: {
      minQty: 4,
      notice: '€95/image applies to orders of 4 or more visuals of the same building. Orders under 4 visuals are quoted per project upon review.',
    },
  },
  {
    id: 'garden-terrace-render',
    name: 'Garden & Terrace Render',
    badge: 'Garden & Terrace',
    price: 55.0,
    formattedPrice: '€55 / image',
    desc: 'Outdoor living spaces, private gardens, swimming pools, pergolas, and roof terraces.',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=85',
    minCondition: null,
  },
  {
    id: 'birdseye-render',
    name: 'Bird’s-eye Render',
    badge: 'Bird’s-eye Aerial',
    price: null, // Quoted per project
    formattedPrice: 'Quoted per project',
    desc: 'Elevated aerial perspective showing master development layout, access roads, and topography.',
    image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=85',
    minCondition: null,
  },
];

const CAMERA_PERSPECTIVES = [
  'Eye-Level Front Street View',
  'Low-Angle Architectural Hero',
  'Corner 3/4 Perspective',
  'Elevated / First-Floor Perspective',
  'Rear Garden & Pool Deck View',
  'High-Angle Elevated Overview',
];

const LIGHTING_OPTIONS = [
  'Daylight Crisp Blue Sky',
  'Golden Hour Sunset (Warm Glow)',
  'Dusk / Evening Twilight (Interior Lights On)',
  'Soft Overcast Diffused Daylight',
];

const LANDSCAPE_STYLES = [
  'Lush Mediterranean (Olive trees, Lavender, Agaves, Palms)',
  'Manicured Modern (Lawn, Minimalist Hedges, Concrete pavers)',
  'Minimalist Zen / Contemporary Dry Landscape',
  'Preserve Existing Site Trees & Neighborhood Context',
];

export const ExteriorConfigurator: React.FC<ExteriorConfiguratorProps> = ({
  onAddToCart,
  initialItem,
  onCancelEdit,
  defaultSubtype = '3d-exterior-houses-villas',
}) => {
  const { tr } = useLanguage();
  const [selectedSubproductId, setSelectedSubproductId] = useState<string>(defaultSubtype);
  const [viewsCount, setViewsCount] = useState<number>(() => {
    return defaultSubtype === '3d-exterior-apartment-commercial' ? 4 : 2;
  });
  const [selectedPerspectives, setSelectedPerspectives] = useState<string[]>([
    'Eye-Level Front Street View',
  ]);
  const [selectedLighting, setSelectedLighting] = useState<string>('Daylight Crisp Blue Sky');
  const [selectedLandscape, setSelectedLandscape] = useState<string>(
    'Lush Mediterranean (Olive trees, Lavender, Agaves, Palms)'
  );
  const [buildingNotes, setBuildingNotes] = useState('');
  const [cloudLink, setCloudLink] = useState('');

  const currentSubproduct =
    EXTERIOR_SUBPRODUCTS.find((p) => p.id === selectedSubproductId) ||
    EXTERIOR_SUBPRODUCTS[0];

  // If apartment commercial and < 4 views, it's quoted per project
  const isApartmentCommercial = currentSubproduct.id === '3d-exterior-apartment-commercial';
  const isBelowApartmentMinimum = isApartmentCommercial && viewsCount < 4;

  const effectiveUnitPrice = isBelowApartmentMinimum
    ? null
    : currentSubproduct.price;

  const calculatedTotal =
    effectiveUnitPrice !== null
      ? Math.round(viewsCount * effectiveUnitPrice * 100) / 100
      : null;

  useEffect(() => {
    if (initialItem && initialItem.category === 'exterior') {
      setSelectedSubproductId(initialItem.productId);
      setViewsCount(initialItem.quantity);
      const specs = initialItem.specifications;
      if (specs.cameraPerspectives) setSelectedPerspectives(specs.cameraPerspectives);
      if (specs.lightingTime) setSelectedLighting(specs.lightingTime);
      if (specs.landscapeStyle) setSelectedLandscape(specs.landscapeStyle);
      if (specs.cloudFileLink) setCloudLink(specs.cloudFileLink);
      if (specs.generalNotes) setBuildingNotes(specs.generalNotes);
    }
  }, [initialItem]);

  const togglePerspective = (p: string) => {
    setSelectedPerspectives((prev) =>
      prev.includes(p) ? prev.filter((item) => item !== p) : [...prev, p]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const isQuoteRequired = effectiveUnitPrice === null;

    const itemData: Omit<OrderItem, 'id' | 'itemSubtotal'> = {
      productId: currentSubproduct.id,
      productName: currentSubproduct.name,
      category: 'exterior',
      quantity: viewsCount,
      basePrice: effectiveUnitPrice,
      unit: currentSubproduct.price !== null && !isQuoteRequired ? '/ image' : 'Quoted per project',
      formattedPrice:
        effectiveUnitPrice !== null
          ? `€${effectiveUnitPrice} / image`
          : 'Quoted per project',
      thumbnail: currentSubproduct.image,
      isRenderEligibleForRush: currentSubproduct.id !== 'birdseye-render' && !isQuoteRequired,
      specifications: {
        exteriorType: currentSubproduct.name,
        cameraPerspectives: selectedPerspectives,
        lightingTime: selectedLighting,
        landscapeStyle: selectedLandscape,
        cloudFileLink: cloudLink,
        generalNotes: buildingNotes,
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
                <Tr>Exterior Visualization</Tr>
              </span>
              <span className="px-2 py-0.5 text-[11px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200/80 rounded-md">
                <Tr>Official Price List</Tr>
              </span>
            </div>
            <h2 className="font-['Josefin_Sans',sans-serif] text-2xl sm:text-3xl font-semibold text-[#253331]">
              <Tr>{currentSubproduct.name}</Tr>
            </h2>
            <p className="text-stone-600 text-xs sm:text-sm mt-1 max-w-xl">
              <Tr>{currentSubproduct.desc}</Tr>
            </p>
          </div>

          <div className="sm:text-right shrink-0 bg-white sm:bg-transparent p-3 sm:p-0 rounded-xl border sm:border-0 border-stone-200">
            <div className="text-[11px] font-bold uppercase tracking-wider text-[#5E6461]">
              <Tr>Estimated Subtotal</Tr>
            </div>
            <div className="font-['Josefin_Sans',sans-serif] text-2xl sm:text-3xl font-bold text-[#D96D47]">
              {calculatedTotal !== null ? `€${calculatedTotal.toFixed(2)}` : 'Quoted per project'}
            </div>
            <div className="text-[11px] text-stone-500 font-medium">
              <Pl n={viewsCount} one="visual" many="visuals" /> &bull;{' '}
              {effectiveUnitPrice !== null ? `€${effectiveUnitPrice} each` : 'Custom review'}
            </div>
          </div>
        </div>
      </div>

      {/* 1. Exterior Sub-Product Selector */}
      <div className="space-y-3">
        <label className="text-xs font-bold uppercase tracking-wider text-[#253331] block">
          <Tr>1. Select Building & Exterior Category</Tr>
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {EXTERIOR_SUBPRODUCTS.map((prod) => {
            const isSelected = selectedSubproductId === prod.id;
            return (
              <div
                key={prod.id}
                onClick={() => {
                  setSelectedSubproductId(prod.id);
                  if (prod.id === '3d-exterior-apartment-commercial' && viewsCount < 4) {
                    setViewsCount(4);
                  }
                }}
                className={`p-3.5 rounded-xl border transition-all cursor-pointer flex flex-col justify-between ${
                  isSelected
                    ? 'border-[#D96D47] ring-2 ring-[#D96D47]/15 bg-[#FAF8F5] shadow-xs'
                    : 'border-stone-200 bg-white hover:border-stone-300'
                }`}
              >
                <div>
                  <div className="aspect-16/10 rounded-lg overflow-hidden mb-2.5 bg-stone-100">
                    <img loading="lazy" decoding="async"
                      src={prod.image}
                      alt={tr(prod.name as string)}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <h4 className="text-xs font-bold text-[#253331] leading-snug">
                    <Tr>{prod.badge}</Tr>
                  </h4>
                  <p className="text-[11px] text-stone-500 line-clamp-2 mt-1">
                    <Tr>{prod.desc}</Tr>
                  </p>
                </div>

                <div className="mt-3 pt-2 border-t border-stone-100 flex items-center justify-between">
                  <span className="text-xs font-bold text-[#D96D47]">
                    {prod.formattedPrice}
                  </span>
                  {isSelected && (
                    <span className="w-2 h-2 rounded-full bg-[#D96D47]" />
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Apartment & Commercial Condition Notice */}
      {isApartmentCommercial && (
        <div className="p-4 rounded-xl bg-stone-50 border border-stone-200 flex items-start gap-3">
          <Info className="w-4 h-4 text-[#D96D47] shrink-0 mt-0.5" />
          <div className="text-xs text-stone-600 leading-relaxed">
            <strong className="text-[#253331] font-semibold">
              <Tr>Commercial Tier Condition:</Tr>
            </strong>{' '}
            <Tr>€95 per visual applies to orders of 4 or more visuals of the same building. If fewer than 4 visuals are selected, your order will be submitted for a custom project quote.</Tr>
          </div>
        </div>
      )}

      <hr className="border-stone-200" />
      {/* 2. Number of Views */}
      <div className="p-5 rounded-2xl bg-white border border-stone-200 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <label className="text-xs font-bold uppercase tracking-wider text-[#253331] block">
            <Tr>2. Number of Exterior Render Visuals</Tr>
          </label>
          <p className="text-xs text-stone-500 mt-0.5">
            <Tr>Different camera angles of the building, facades, or gardens.</Tr>
          </p>
        </div>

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

          <div className="text-xs font-bold text-[#D96D47]">
            {effectiveUnitPrice !== null
              ? `€${(viewsCount * effectiveUnitPrice).toFixed(2)}`
              : 'Quoted per project'}
          </div>
        </div>
      </div>

      <hr className="border-stone-200" />
      {/* 3. Camera Perspectives (Multi-Select) */}
      <div className="space-y-3">
        <label className="text-xs font-bold uppercase tracking-wider text-[#253331] flex items-center gap-2">
          <Camera className="w-3.5 h-3.5 text-[#D96D47]" />
          <span><Tr>3. Desired Camera Perspectives</Tr></span>
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
          {CAMERA_PERSPECTIVES.map((p) => {
            const isChecked = selectedPerspectives.includes(p);
            return (
              <button
                key={p}
                type="button"
                onClick={() => togglePerspective(p)}
                className={`p-3 rounded-xl border text-left text-xs font-semibold transition-all cursor-pointer flex items-center justify-between ${
                  isChecked
                    ? 'border-[#D96D47] bg-[#D96D47]/10 text-[#D96D47] ring-1 ring-[#D96D47]'
                    : 'border-stone-200 bg-white text-stone-700 hover:border-stone-300'
                }`}
              >
                <span><Tr>{p}</Tr></span>
                {isChecked && <Check className="w-3.5 h-3.5 text-[#D96D47]" />}
              </button>
            );
          })}
        </div>
      </div>

      {/* 4. Lighting & Landscape Preferences */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Lighting */}
        <div className="space-y-2.5 p-5 rounded-2xl bg-[#F8F7F4] border border-[#EBE7DF]">
          <label className="text-xs font-bold uppercase tracking-wider text-[#253331] flex items-center gap-2">
            <Sun className="w-3.5 h-3.5 text-[#D96D47]" />
            <span><Tr>Lighting & Atmosphere</Tr></span>
          </label>
          <div className="space-y-2">
            {LIGHTING_OPTIONS.map((light) => {
              const isSelected = selectedLighting === light;
              return (
                <button
                  key={light}
                  type="button"
                  onClick={() => setSelectedLighting(light)}
                  className={`w-full p-2.5 rounded-lg text-left text-xs font-medium border transition-all cursor-pointer flex items-center justify-between ${
                    isSelected
                      ? 'border-[#D96D47] bg-white text-[#D96D47] font-bold shadow-2xs'
                      : 'border-stone-200 bg-white/70 text-stone-600 hover:bg-white'
                  }`}
                >
                  <span><Tr>{light}</Tr></span>
                  {isSelected && <span className="w-1.5 h-1.5 rounded-full bg-[#D96D47]" />}
                </button>
              );
            })}
          </div>
        </div>

        {/* Landscape */}
        <div className="space-y-2.5 p-5 rounded-2xl bg-[#F8F7F4] border border-[#EBE7DF]">
          <label className="text-xs font-bold uppercase tracking-wider text-[#253331] flex items-center gap-2">
            <TreePine className="w-3.5 h-3.5 text-[#D96D47]" />
            <span><Tr>Landscape Style</Tr></span>
          </label>
          <div className="space-y-2">
            {LANDSCAPE_STYLES.map((land) => {
              const isSelected = selectedLandscape === land;
              return (
                <button
                  key={land}
                  type="button"
                  onClick={() => setSelectedLandscape(land)}
                  className={`w-full p-2.5 rounded-lg text-left text-xs font-medium border transition-all cursor-pointer flex items-center justify-between ${
                    isSelected
                      ? 'border-[#D96D47] bg-white text-[#D96D47] font-bold shadow-2xs'
                      : 'border-stone-200 bg-white/70 text-stone-600 hover:bg-white'
                  }`}
                >
                  <span className="line-clamp-1"><Tr>{land}</Tr></span>
                  {isSelected && <span className="w-1.5 h-1.5 rounded-full bg-[#D96D47]" />}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* 5. CAD / Drawings & Instructions */}
      <div className="p-5 rounded-2xl bg-[#F8F7F4] border border-[#EBE7DF] space-y-3">
        <label className="text-xs font-bold uppercase tracking-wider text-[#253331] flex items-center gap-2">
          <LinkIcon className="w-3.5 h-3.5 text-[#D96D47]" />
          <span><Tr>CAD / BIM Drawings, Elevations & Project Notes</Tr></span>
        </label>
        <p className="text-xs text-stone-500">
          <Tr>Paste a cloud share link to your CAD (.dwg, .dxf), Revit (.rvt), SketchUp (.skp), or PDF elevation drawings.</Tr>
        </p>

        <input
          type="url"
          placeholder={tr("Paste file share link (Google Drive, WeTransfer, Dropbox, etc.)...")}
          value={cloudLink}
          onChange={(e) => setCloudLink(e.target.value)}
          className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white focus:outline-none focus:ring-2 focus:ring-[#D96D47]"
        />

        <textarea
          rows={2}
          placeholder={tr("Specific facade materials, brickwork colors, roofing details, exterior illumination...")}
          value={buildingNotes}
          onChange={(e) => setBuildingNotes(e.target.value)}
          className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white focus:outline-none focus:ring-2 focus:ring-[#D96D47] resize-none"
        />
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
            <Tr>* 2 revision rounds included &bull; 4K Ultra-HD deliverables</Tr>
          </div>
        )}

        <button
          type="submit"
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#D96D47] hover:bg-[#C25E3A] text-white font-bold text-sm transition-all shadow-md hover:shadow-lg cursor-pointer"
        >
          <span>
            <Tr>{initialItem ? 'Update Exterior Visuals' : 'Add Exterior Render to Project'}</Tr>
          </span>
          <span className="font-['Josefin_Sans',sans-serif] text-base pl-1 border-l border-white/20">
            {calculatedTotal !== null ? `€${calculatedTotal.toFixed(2)}` : 'Request Quote'}
          </span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </form>
  );
};
