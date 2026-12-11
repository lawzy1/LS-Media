'use client';
import { useLanguage } from '../../context/LanguageContext';
import { Tr } from '../ui/Tr';
import { Pl } from '../ui/Pl';
import React, { useState, useEffect } from 'react';
import {
  Compass,
  Sofa,
  Image as ImageIcon,
  Video,
  Film,
  Plus,
  Minus,
  Link as LinkIcon,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import { OrderItem } from '../../config/orderConfig';

interface OtherServicesConfiguratorProps {
  onAddToCart: (itemData: Omit<OrderItem, 'id' | 'itemSubtotal'>) => void;
  initialItem?: OrderItem | null;
  onCancelEdit?: () => void;
  defaultServiceId?: string;
}

interface AdditionalServiceDef {
  id: string;
  name: string;
  category: 'interior' | 'additional';
  basePrice: number | null;
  unit: string;
  formattedPrice: string;
  desc: string;
  turnaround: string;
  image: string;
  icon: any;
  isRenderEligibleForRush: boolean;
  fields: {
    quantityLabel: string;
    notesPlaceholder: string;
  };
}

const ADDITIONAL_SERVICES: AdditionalServiceDef[] = [
  {
    id: '360-interior-render',
    name: '360° Interior Render',
    category: 'interior',
    basePrice: 55.0,
    unit: '/ panorama',
    formattedPrice: '€55 / panorama',
    desc: 'Immersive spherical 360° virtual panorama allowing interactive web exploration and VR viewing.',
    turnaround: '3–4 business days',
    image: '/public/virtual-tour/preview1.jpg',
    icon: Compass,
    isRenderEligibleForRush: true,
    fields: {
      quantityLabel: 'Number of 360° Panoramas',
      notesPlaceholder: 'Rooms to capture (e.g. Master Suite, Living & Kitchen connection), hotspot linking instructions...',
    },
  },
  {
    id: 'virtual-staging',
    name: 'Virtual Staging',
    category: 'additional',
    basePrice: 28.0,
    unit: '/ room',
    formattedPrice: '€28 / room',
    desc: 'Realistic digital furniture placement into empty property photos with accurate perspective and shadow casting.',
    turnaround: '24–48 hours',
    image: '/assets/slide-03-after.jpg',
    icon: Sofa,
    isRenderEligibleForRush: false,
    fields: {
      quantityLabel: 'Number of Staged Rooms',
      notesPlaceholder: 'Specify room functions, preferred furniture styles (Scandinavian, Modern Luxury, Minimalist)...',
    },
  },
  {
    id: 'photo-editing',
    name: 'Photo Editing',
    category: 'additional',
    basePrice: 1.6,
    unit: '/ photo',
    formattedPrice: '€1.60 / photo',
    desc: 'Full HDR exposure blending, window balancing, lawn enhancement, sky replacement and vertical alignment.',
    turnaround: '24 hours',
    image: '/assets/photo-04-after.jpg',
    icon: ImageIcon,
    isRenderEligibleForRush: false,
    fields: {
      quantityLabel: 'Number of Photos',
      notesPlaceholder: 'Blue sky replacement, grass retouching, TV screen replacement, fire in fireplace...',
    },
  },
  {
    id: 'video-editing',
    name: 'Video Walkthrough Editing',
    category: 'additional',
    basePrice: 65.0,
    unit: '/ video',
    formattedPrice: '€65 / video',
    desc: 'Color grading, stabilization, rhythmic pacing, animated titles, and licensed soundtrack for property video walkthroughs.',
    turnaround: '48 hours',
    image: '/assets/Photo video editing.jpg',
    icon: Video,
    isRenderEligibleForRush: false,
    fields: {
      quantityLabel: 'Number of Videos',
      notesPlaceholder: 'Aspect ratio (16:9 Landscape or 9:16 Vertical Reel), music style, branding logo overlay...',
    },
  },
  {
    id: 'architectural-animation',
    name: 'Architectural Animation Video',
    category: 'additional',
    basePrice: null, // Quoted
    unit: 'Quoted per project',
    formattedPrice: 'Quoted per project',
    desc: 'Cinematic 3D motion walkthroughs and flythroughs with dynamic sunlight, interior lighting, and motion choreography.',
    turnaround: '5–10 business days',
    image: '/assets/Architectural animation Video_.jpg',
    icon: Film,
    isRenderEligibleForRush: false,
    fields: {
      quantityLabel: 'Animation Sequences (Estimated)',
      notesPlaceholder: 'Desired video duration (e.g. 30s social reel or 90s full film), key architectural spaces to highlight...',
    },
  },
];

export const OtherServicesConfigurator: React.FC<OtherServicesConfiguratorProps> = ({
  onAddToCart,
  initialItem,
  onCancelEdit,
  defaultServiceId = '360-interior-render',
}) => {
  const { tr } = useLanguage();
  const [selectedServiceId, setSelectedServiceId] = useState<string>(defaultServiceId);
  const [quantity, setQuantity] = useState(1);
  const [cloudLink, setCloudLink] = useState('');
  const [serviceNotes, setServiceNotes] = useState('');

  const currentService =
    ADDITIONAL_SERVICES.find((s) => s.id === selectedServiceId) ||
    ADDITIONAL_SERVICES[0];

  const calculatedTotal =
    currentService.basePrice !== null
      ? Math.round(quantity * currentService.basePrice * 100) / 100
      : null;

  useEffect(() => {
    if (initialItem) {
      setSelectedServiceId(initialItem.productId);
      setQuantity(initialItem.quantity);
      if (initialItem.specifications.cloudFileLink) {
        setCloudLink(initialItem.specifications.cloudFileLink);
      }
      if (initialItem.specifications.generalNotes) {
        setServiceNotes(initialItem.specifications.generalNotes);
      }
    }
  }, [initialItem]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const isQuoteRequired = currentService.basePrice === null;

    const itemData: Omit<OrderItem, 'id' | 'itemSubtotal'> = {
      productId: currentService.id,
      productName: currentService.name,
      category: currentService.category,
      quantity,
      basePrice: currentService.basePrice,
      unit: currentService.unit,
      formattedPrice: currentService.formattedPrice,
      thumbnail: currentService.image,
      isRenderEligibleForRush: currentService.isRenderEligibleForRush,
      specifications: {
        cloudFileLink: cloudLink,
        generalNotes: serviceNotes,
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
              <span className="px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider rounded-md bg-[#253331] text-white">
                <Tr>Specialized Services</Tr>
              </span>
              <span className="px-2 py-0.5 text-[11px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200/80 rounded-md">
                {currentService.formattedPrice}
              </span>
            </div>
            <h2 className="font-['Josefin_Sans',sans-serif] text-2xl sm:text-3xl font-semibold text-[#253331]">
              <Tr>{currentService.name}</Tr>
            </h2>
            <p className="text-stone-600 text-xs sm:text-sm mt-1 max-w-xl">
              <Tr>{currentService.desc}</Tr>
            </p>
          </div>

          <div className="sm:text-right shrink-0 bg-white sm:bg-transparent p-3 sm:p-0 rounded-xl border sm:border-0 border-stone-200">
            <div className="text-[11px] font-bold uppercase tracking-wider text-[#5E6461]">
              <Tr>Estimated Subtotal</Tr>
            </div>
            <div className="font-['Josefin_Sans',sans-serif] text-2xl sm:text-3xl font-bold text-[#D96D47]">
              {calculatedTotal !== null
                ? `€${calculatedTotal.toFixed(2)}`
                : 'Quoted per project'}
            </div>
            <div className="text-[11px] text-stone-500 font-medium">
              <Pl n={quantity} one="unit" many="units" /> &bull;{' '}
              {currentService.basePrice !== null
                ? `€${currentService.basePrice} each`
                : 'Custom quotation'}
            </div>
          </div>
        </div>
      </div>

      {/* 1. Service Selection Tabs */}
      <div className="space-y-3">
        <label className="text-xs font-bold uppercase tracking-wider text-[#253331] block">
          <Tr>Select Service</Tr>
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
          {ADDITIONAL_SERVICES.map((srv) => {
            const isSelected = selectedServiceId === srv.id;
            const Icon = srv.icon;
            return (
              <button
                key={srv.id}
                type="button"
                onClick={() => {
                  setSelectedServiceId(srv.id);
                  setQuantity(1);
                }}
                className={`p-3 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between ${
                  isSelected
                    ? 'border-[#D96D47] bg-[#FAF8F5] ring-2 ring-[#D96D47]/15 shadow-xs'
                    : 'border-stone-200 bg-white hover:border-stone-300'
                }`}
              >
                <div>
                  <div className="w-7 h-7 rounded-lg bg-[#F2EDE5] text-[#D96D47] flex items-center justify-center mb-2">
                    <Icon className="w-4 h-4" />
                  </div>
                  <h4 className="text-xs font-bold text-[#253331] leading-snug line-clamp-2">
                    <Tr>{srv.name}</Tr>
                  </h4>
                </div>
                <div className="mt-2 text-[11px] font-bold text-[#D96D47]">
                  {srv.formattedPrice}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. Quantity & Scope */}
      <div className="p-5 rounded-2xl bg-white border border-stone-200 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <label className="text-xs font-bold uppercase tracking-wider text-[#253331] block">
            <Tr>{currentService.fields.quantityLabel}</Tr>
          </label>
          <p className="text-xs text-stone-500 mt-0.5">
            <Tr>Turnaround:</Tr> <Tr>{currentService.turnaround}</Tr>
          </p>
        </div>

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
              <Tr>{quantity}</Tr>
            </span>
            <button
              type="button"
              onClick={() => setQuantity(quantity + 1)}
              className="w-7 h-7 rounded-lg bg-white border border-stone-200 flex items-center justify-center text-stone-700 hover:bg-stone-100 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="text-xs font-bold text-[#D96D47]">
            {calculatedTotal !== null
              ? `€${calculatedTotal.toFixed(2)}`
              : 'Quoted on review'}
          </div>
        </div>
      </div>

      {/* 3. Reference Files & Details */}
      <div className="p-5 rounded-2xl bg-[#F8F7F4] border border-[#EBE7DF] space-y-3">
        <label className="text-xs font-bold uppercase tracking-wider text-[#253331] flex items-center gap-2">
          <LinkIcon className="w-3.5 h-3.5 text-[#D96D47]" />
          <span><Tr>Upload Link & Production Notes</Tr></span>
        </label>

        <input
          type="url"
          placeholder={tr("Paste file share link (Google Drive, WeTransfer, Dropbox, etc.)...")}
          value={cloudLink}
          onChange={(e) => setCloudLink(e.target.value)}
          className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white focus:outline-none focus:ring-2 focus:ring-[#D96D47]"
        />

        <textarea
          rows={2}
          placeholder={tr(currentService.fields.notesPlaceholder as string)}
          value={serviceNotes}
          onChange={(e) => setServiceNotes(e.target.value)}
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
            <Tr>* Complete files required before production kickoff</Tr>
          </div>
        )}

        <button
          type="submit"
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#D96D47] hover:bg-[#C25E3A] text-white font-bold text-sm transition-all shadow-md hover:shadow-lg cursor-pointer"
        >
          <span>
            {initialItem
              ? `Update ${currentService.name}`
              : `Add ${currentService.name} to Project`}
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
