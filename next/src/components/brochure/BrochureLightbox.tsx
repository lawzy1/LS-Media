'use client';
import { useLanguage } from '../../context/LanguageContext';
import { Tr } from '../ui/Tr';
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { X, ChevronLeft, ChevronRight, ZoomIn, ZoomOut } from 'lucide-react';
import { BrochureProject } from '../../data/brochureData';

interface BrochureLightboxProps {
  project: BrochureProject | null;
  initialIndex?: number;
  isOpen: boolean;
  onClose: () => void;
}

export const BrochureLightbox: React.FC<BrochureLightboxProps> = ({
  project,
  initialIndex = 0,
  isOpen,
  onClose,
}) => {
  const { tr } = useLanguage();
  const [currentIndex, setCurrentIndex] = useState<number>(initialIndex);
  const [isZoomed, setIsZoomed] = useState<boolean>(false);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    if (isOpen) {
      setCurrentIndex(initialIndex);
      setIsZoomed(false);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen, initialIndex]);

  const images = project ? project.galleryImages : [];
  const currentImage = images[currentIndex];

  const handlePrev = useCallback(() => {
    setIsZoomed(false);
    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : images.length - 1));
  }, [images.length]);

  const handleNext = useCallback(() => {
    setIsZoomed(false);
    setCurrentIndex((prev) => (prev < images.length - 1 ? prev + 1 : 0));
  }, [images.length]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft') {
        handlePrev();
      } else if (e.key === 'ArrowRight') {
        handleNext();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, handlePrev, handleNext, onClose]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const diffX = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(diffX) > 50) {
      if (diffX > 0) {
        handlePrev();
      } else {
        handleNext();
      }
    }
    touchStartX.current = null;
  };

  if (!isOpen || !project || !currentImage) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} gallery`}
      className="fixed inset-0 z-50 bg-[#253331]/95 backdrop-blur-md flex flex-col justify-between p-4 sm:p-6 select-none animate-in fade-in duration-200"
    >
      {/* Top bar: Info, Counter & Controls */}
      <div className="flex items-center justify-between text-white pb-3 border-b border-white/10 shrink-0">
        <div className="space-y-0.5">
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-[#E9653B] bg-black/40 px-2 py-0.5 rounded-[4px]">
              <Tr>{project.serviceCategory}</Tr>
            </span>
            <span className="text-white font-medium text-[15px]"><Tr>{project.title}</Tr></span>
          </div>
          <p className="text-xs text-[#FAF8F4]/70 hidden sm:block"><Tr>{currentImage.caption}</Tr></p>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs font-mono text-[#FAF8F4]/80 mr-2 bg-white/10 px-2 py-1 rounded-[4px]">
            {currentIndex + 1} / {images.length}
          </span>
          <button
            type="button"
            onClick={() => setIsZoomed(!isZoomed)}
            aria-label={tr(isZoomed ? 'Zoom out' : 'Zoom in')}
            className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
          >
            {isZoomed ? <ZoomOut className="w-4 h-4" /> : <ZoomIn className="w-4 h-4" />}
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label={tr("Close gallery")}
            className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Main Image Stage */}
      <div
        className="relative flex-1 flex items-center justify-center my-3 overflow-hidden"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {/* Prev button */}
        {images.length > 1 && (
          <button
            type="button"
            onClick={handlePrev}
            aria-label={tr("Previous image")}
            className="absolute left-2 sm:left-4 z-10 p-3 rounded-full bg-black/50 hover:bg-black/80 text-white transition-all cursor-pointer shadow-lg"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
        )}

        {/* The Image */}
        <div
          className={`max-w-full max-h-[72vh] transition-transform duration-300 flex items-center justify-center ${
            isZoomed ? 'scale-140 cursor-zoom-out' : 'cursor-zoom-in'
          }`}
          onClick={() => setIsZoomed(!isZoomed)}
        >
          <img loading="lazy" decoding="async"
            src={currentImage.url}
            alt={currentImage.caption || project.title}
            className="max-h-[70vh] max-w-full object-contain rounded-[6px] shadow-2xl"
          />
        </div>

        {/* Next button */}
        {images.length > 1 && (
          <button
            type="button"
            onClick={handleNext}
            aria-label={tr("Next image")}
            className="absolute right-2 sm:right-4 z-10 p-3 rounded-full bg-black/50 hover:bg-black/80 text-white transition-all cursor-pointer shadow-lg"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        )}
      </div>

      {/* Bottom Thumbnail Strip */}
      {images.length > 1 && (
        <div className="shrink-0 pt-2 border-t border-white/10">
          <div className="flex items-center justify-center gap-2 overflow-x-auto py-1 max-w-2xl mx-auto px-2">
            {images.map((img, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => {
                  setIsZoomed(false);
                  setCurrentIndex(idx);
                }}
                className={`relative w-14 h-10 sm:w-18 sm:h-12 rounded-[4px] overflow-hidden shrink-0 border transition-all cursor-pointer ${
                  idx === currentIndex
                    ? 'border-[#E9653B] ring-2 ring-[#E9653B]/50 scale-105 opacity-100'
                    : 'border-white/20 opacity-60 hover:opacity-90'
                }`}
                aria-label={`Go to image ${idx + 1}`}
              >
                <img loading="lazy" decoding="async" src={img.url} alt={tr("")} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
          <p className="text-center text-[11px] text-stone-400 mt-1 sm:hidden">
            <Tr>{currentImage.caption}</Tr>
          </p>
        </div>
      )}
    </div>
  );
};
