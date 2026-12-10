'use client';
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
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Style Hero Image */}
        <div className="relative w-full h-64 sm:h-80 bg-stone-100 overflow-hidden shrink-0">
          <img loading="lazy" decoding="async"
            src={style.image}
            alt={style.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

          <div className="absolute bottom-4 left-5 right-5 text-white">
            <span className="inline-block px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider rounded-md bg-[#D96D47] text-white mb-2 shadow-xs">
              LS Media Interior Style
            </span>
            <h3 className="font-['Josefin_Sans',sans-serif] text-2xl sm:text-3xl font-semibold leading-tight text-white">
              {style.name}
            </h3>
            <p className="text-white/85 text-xs sm:text-sm font-medium mt-1">
              {style.tagline}
            </p>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-5 sm:p-6 space-y-4 overflow-y-auto">
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#253331] mb-1.5">
              Architectural Concept & Atmosphere
            </h4>
            <p className="text-sm text-stone-600 leading-relaxed">
              {style.desc}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-stone-100">
            <div className="p-3 rounded-xl bg-[#F8F7F4] border border-[#EBE7DF]">
              <div className="text-[11px] font-bold uppercase tracking-wider text-[#5E6461] mb-1">
                Material & Palette Notes
              </div>
              <p className="text-xs text-[#253331] font-medium">
                {style.paletteNotes}
              </p>
            </div>

            <div className="p-3 rounded-xl bg-[#F8F7F4] border border-[#EBE7DF]">
              <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#5E6461] mb-1">
                <Clock className="w-3.5 h-3.5 text-[#D96D47]" />
                <span>Turnaround & Revision</span>
              </div>
              <p className="text-xs text-[#253331] font-medium">
                {style.turnaround} &bull; {style.revisions}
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
            Close Preview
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
                  <span>Style Selected</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  <span>Apply {style.name} Style</span>
                </>
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
