'use client';
import { useLanguage } from '../../context/LanguageContext';
import { Tr } from '../ui/Tr';
import React from 'react';
import { X, Check, Clock, Sparkles } from 'lucide-react';
import { InteriorStyleOption } from '../../config/orderConfig';

interface StylePreviewModalProps {
  style: InteriorStyleOption | null;
  isOpen: boolean;
  onClose: () => void;
  onSelect?: (styleId: string) => void;
  isSelected?: boolean;
}

export const StylePreviewModal: React.FC<StylePreviewModalProps> = ({
  style,
  isOpen,
  onClose,
  onSelect,
  isSelected = false,
}) => {
  const { tr } = useLanguage();
  if (!isOpen || !style) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="relative bg-white rounded-2xl max-w-2xl w-full overflow-hidden shadow-2xl border border-stone-200 max-h-[90vh] flex flex-col animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Close Button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 z-10 p-2 rounded-full bg-white/80 hover:bg-white text-stone-700 shadow-md transition-all cursor-pointer"
          aria-label={tr("Close modal")}
        >
          <X className="w-5 h-5" />
        </button>

        {/* Style Hero Image */}
        <div className="relative w-full h-64 sm:h-80 bg-stone-100 overflow-hidden shrink-0">
          <img loading="lazy" decoding="async"
            src={style.image}
            alt={tr(style.name as string)}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

          <div className="absolute bottom-4 left-5 right-5 text-white">
            <span className="inline-block px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider rounded-md bg-[#D96D47] text-white mb-2 shadow-xs">
              <Tr>LS Media Interior Style</Tr>
            </span>
            <h3 className="font-['Josefin_Sans',sans-serif] text-2xl sm:text-3xl font-semibold leading-tight text-white">
              <Tr>{style.name}</Tr>
            </h3>
            <p className="text-white/85 text-xs sm:text-sm font-medium mt-1">
              <Tr>{style.tagline}</Tr>
            </p>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-5 sm:p-6 space-y-4 overflow-y-auto">
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#253331] mb-1.5">
              <Tr>Architectural Concept & Atmosphere</Tr>
            </h4>
            <p className="text-sm text-stone-600 leading-relaxed">
              <Tr>{style.desc}</Tr>
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-stone-100">
            <div className="p-3 rounded-xl bg-[#F8F7F4] border border-[#EBE7DF]">
              <div className="text-[11px] font-bold uppercase tracking-wider text-[#5E6461] mb-1">
                <Tr>Material & Palette Notes</Tr>
              </div>
              <p className="text-xs text-[#253331] font-medium">
                <Tr>{style.paletteNotes}</Tr>
              </p>
            </div>

            <div className="p-3 rounded-xl bg-[#F8F7F4] border border-[#EBE7DF]">
              <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#5E6461] mb-1">
                <Clock className="w-3.5 h-3.5 text-[#D96D47]" />
                <span><Tr>Turnaround & Revision</Tr></span>
              </div>
              <p className="text-xs text-[#253331] font-medium">
                <Tr>{style.turnaround}</Tr> &bull; <Tr>{style.revisions}</Tr>
              </p>
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-4 sm:p-5 bg-stone-50 border-t border-stone-200 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-xs font-semibold text-stone-600 hover:text-stone-900 transition-colors"
          >
            <Tr>Close Preview</Tr>
          </button>

          {onSelect && (
            <button
              type="button"
              onClick={() => {
                onSelect(style.id);
                onClose();
              }}
              className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer shadow-sm ${
                isSelected
                  ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                  : 'bg-[#D96D47] text-white hover:bg-[#C25E3A]'
              }`}
            >
              {isSelected ? (
                <>
                  <Check className="w-4 h-4" />
                  <span><Tr>Style Selected</Tr></span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  <span><Tr>Apply</Tr> <Tr>{style.name}</Tr> <Tr>Style</Tr></span>
                </>
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
