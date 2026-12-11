'use client';
import { useLanguage } from '../../context/LanguageContext';
import { Tr } from '../ui/Tr';
import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  X,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  ArrowLeft,
} from 'lucide-react';
import { PortfolioProject } from '../../data/projectsData';

interface ProjectBrochureModalProps {
  project: PortfolioProject | null;
  isOpen: boolean;
  onClose: () => void;
  onGetQuote?: (project: PortfolioProject) => void;
  triggerElementRef?: HTMLElement | null;
}

export const ProjectBrochureModal: React.FC<ProjectBrochureModalProps> = ({
  project,
  isOpen,
  onClose,
  onGetQuote,
  triggerElementRef,
}) => {
  const { tr } = useLanguage();
  const [viewMode, setViewMode] = useState<'brochure' | 'gallery'>('brochure');
  const [activeIndex, setActiveIndex] = useState(0);
  const [zoomLevel, setZoomLevel] = useState(1);
  const [panOffset, setPanOffset] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const dragStartRef = useRef({ x: 0, y: 0 });
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  const modalRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  // All images for this project
  const images = project?.galleryImages && project.galleryImages.length > 0
    ? project.galleryImages
    : project?.mainImage
    ? [project.mainImage]
    : [];

  const totalImages = images.length;

  useEffect(() => {
    if (isOpen) {
      setViewMode('brochure');
      setActiveIndex(0);
      setZoomLevel(1);
      setPanOffset({ x: 0, y: 0 });

      const originalOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';

      setTimeout(() => {
        closeButtonRef.current?.focus();
      }, 50);

      return () => {
        document.body.style.overflow = originalOverflow;
        if (triggerElementRef) {
          triggerElementRef.focus();
        }
      };
    }
  }, [isOpen, project, triggerElementRef]);

  const handleZoomIn = () => {
    setZoomLevel((prev) => Math.min(prev + 0.5, 3));
  };

  const handleZoomOut = () => {
    setZoomLevel((prev) => {
      const next = Math.max(prev - 0.5, 1);
      if (next === 1) setPanOffset({ x: 0, y: 0 });
      return next;
    });
  };

  const handleResetZoom = () => {
    setZoomLevel(1);
    setPanOffset({ x: 0, y: 0 });
  };

  const handleGoToImage = useCallback(
    (index: number) => {
      const validIndex = (index + totalImages) % totalImages;
      setActiveIndex(validIndex);
      handleResetZoom();
    },
    [totalImages]
  );

  const handleNext = useCallback(() => {
    handleGoToImage(activeIndex + 1);
  }, [activeIndex, handleGoToImage]);

  const handlePrev = useCallback(() => {
    handleGoToImage(activeIndex - 1);
  }, [activeIndex, handleGoToImage]);

  // Keyboard navigation
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (viewMode === 'gallery') {
          setViewMode('brochure');
          handleResetZoom();
        } else {
          onClose();
        }
      } else if (e.key === 'ArrowRight') {
        handleNext();
      } else if (e.key === 'ArrowLeft') {
        handlePrev();
      } else if (e.key === '+' || e.key === '=') {
        handleZoomIn();
      } else if (e.key === '-') {
        handleZoomOut();
      } else if (e.key === '0') {
        handleResetZoom();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, viewMode, handleNext, handlePrev, onClose]);

  // Touch and Pan Handlers for Zoom
  const handleMouseDown = (e: React.MouseEvent) => {
    if (zoomLevel <= 1) return;
    setIsDragging(true);
    dragStartRef.current = { x: e.clientX - panOffset.x, y: e.clientY - panOffset.y };
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || zoomLevel <= 1) return;
    setPanOffset({
      x: e.clientX - dragStartRef.current.x,
      y: e.clientY - dragStartRef.current.y,
    });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length === 1) {
      touchStartRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
    }
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!touchStartRef.current || e.touches.length !== 1) return;
    const currentX = e.touches[0].clientX;
    const diffX = touchStartRef.current.x - currentX;

    if (Math.abs(diffX) > 50 && zoomLevel === 1) {
      if (diffX > 0) handleNext();
      else handlePrev();
      touchStartRef.current = null;
    }
  };

  const handleTouchEnd = () => {
    touchStartRef.current = null;
  };

  if (!isOpen || !project) return null;

  const currentImage = images[activeIndex] || project.mainImage;
  const secondaryImages = images.slice(1, 4);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="brochure-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 md:p-6 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={modalRef}
        className={`w-full max-w-6xl max-h-[95vh] overflow-y-auto rounded-[12px] bg-[#FAF8F4] transition-all shadow-2xl ${
          viewMode === 'gallery' ? 'bg-[#253331] text-white p-4 sm:p-6' : 'p-6 sm:p-8 text-[#253331]'
        }`}
      >
        {/* MODE 1: BROCHURE PRESENTATION LAYOUT */}
        {viewMode === 'brochure' && (
          <div className="space-y-6 sm:space-y-8">
            {/* Header: Title, Category, Close */}
            <div className="flex items-start justify-between gap-4 border-b border-[#E4DED5] pb-5">
              <div>
                <div className="flex items-center gap-2 mb-2 text-[12px] font-['Manrope',sans-serif] text-[#5E6461]">
                  <span className="font-semibold text-[#D96D47] uppercase tracking-wider">
                    <Tr>{project.categoryLabel}</Tr>
                  </span>
                  <span aria-hidden="true">&middot;</span>
                  <span><Tr>{project.propertyType}</Tr></span>
                  {project.location && (
                    <>
                      <span aria-hidden="true">&middot;</span>
                      <span><Tr>{project.location}</Tr></span>
                    </>
                  )}
                </div>
                <h2
                  id="brochure-modal-title"
                  className="font-['Josefin_Sans',sans-serif] text-[28px] sm:text-[34px] lg:text-[38px] font-semibold text-[#253331] tracking-[-0.025em] leading-[1.18]"
                >
                  <Tr>{project.title}</Tr>
                </h2>
                {project.summary && (
                  <p className="text-[15px] text-[#5E6461] mt-2 max-w-3xl leading-[1.6]">
                    <Tr>{project.summary}</Tr>
                  </p>
                )}
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label={tr("Close brochure")}
                className="p-2 rounded-full text-[#5E6461] hover:text-[#253331] hover:bg-[#F2EDE5] transition-colors cursor-pointer shrink-0"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Media Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
              <div className="lg:col-span-8 relative group rounded-[10px] overflow-hidden bg-[#F2EDE5] aspect-16/10 lg:aspect-[16/11] border border-[#E4DED5]">
                <img loading="lazy" decoding="async"
                  src={images[activeIndex] || project.mainImage}
                  alt={`${project.title} - View ${activeIndex + 1}`}
                  className={`w-full h-full ${
                    project.category === 'floorplans' ? 'object-contain p-2' : 'object-cover'
                  } transition-transform duration-500 group-hover:scale-[1.01]`}
                />

                {/* Navigation Arrows */}
                {totalImages > 1 && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handlePrev();
                    }}
                    aria-label={tr("Previous photo")}
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/50 hover:bg-black/80 text-white flex items-center justify-center backdrop-blur-xs transition-all cursor-pointer opacity-80 group-hover:opacity-100"
                  >
                    <ChevronLeft className="w-6 h-6" />
                  </button>
                )}

                {totalImages > 1 && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleNext();
                    }}
                    aria-label={tr("Next photo")}
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/50 hover:bg-black/80 text-white flex items-center justify-center backdrop-blur-xs transition-all cursor-pointer opacity-80 group-hover:opacity-100"
                  >
                    <ChevronRight className="w-6 h-6" />
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => setViewMode('gallery')}
                  aria-label={tr("Open fullscreen gallery")}
                  className="absolute bottom-3 right-3 px-3 py-2 rounded-[6px] bg-black/60 hover:bg-black/85 text-white backdrop-blur-xs transition-all cursor-pointer flex items-center gap-1.5 text-xs font-semibold"
                >
                  <Maximize2 className="w-4 h-4" />
                  <span><Tr>Full screen</Tr></span>
                </button>
              </div>

              {/* Right Column */}
              <div className="lg:col-span-4 flex flex-col justify-between gap-3">
                {secondaryImages.length > 0 ? (
                  secondaryImages.map((imgUrl, idx) => {
                    const realIndex = idx + 1;
                    const isCurrent = activeIndex === realIndex;
                    return (
                      <div
                        key={imgUrl + idx}
                        onClick={() => {
                          setActiveIndex(realIndex);
                        }}
                        className={`relative rounded-[8px] overflow-hidden bg-[#F2EDE5] aspect-16/10 cursor-pointer border-2 transition-all ${
                          isCurrent
                            ? 'border-[#E9653B] ring-2 ring-[#E9653B]/20'
                            : 'border-[#E4DED5] hover:border-[#3E6665]'
                        }`}
                      >
                        <img loading="lazy" decoding="async"
                          src={imgUrl}
                          alt={`${tr(project.title)} ${tr("preview")} ${realIndex + 1}`}
                          className={`w-full h-full ${
                            project.category === 'floorplans' ? 'object-contain p-1' : 'object-cover'
                          } transition-transform duration-300 hover:scale-105`}
                        />
                      </div>
                    );
                  })
                ) : (
                  <div className="h-full rounded-[8px] bg-white border border-[#E4DED5] p-4 flex flex-col justify-center text-center">
                    <p className="text-xs text-[#5E6461]"><Tr>Verified master perspective</Tr></p>
                  </div>
                )}
              </div>
            </div>

            {/* Bottom Bar */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-[#E4DED5]">
              <div className="flex items-center gap-2 overflow-x-auto max-w-full pb-1">
                {images.map((imgUrl, idx) => (
                  <button
                    key={imgUrl + idx}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={`relative w-14 h-11 rounded-[6px] overflow-hidden shrink-0 border-2 transition-all cursor-pointer ${
                      activeIndex === idx
                        ? 'border-[#3E6665] shadow-xs'
                        : 'border-[#E4DED5] hover:border-[#3E6665] opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img loading="lazy" decoding="async"
                      src={imgUrl}
                      alt={`Thumb ${idx + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto justify-end">
                {onGetQuote && (
                  <button
                    type="button"
                    onClick={() => onGetQuote(project)}
                    className="px-4 py-2.5 rounded-[8px] bg-[#476565] hover:bg-[#385151] text-[13.5px] font-semibold text-white transition-colors cursor-pointer shadow-xs font-['Manrope',sans-serif]"
                  >
                    <Tr>Request quote for this style</Tr>
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setViewMode('gallery')}
                  className="px-4 py-2.5 rounded-[8px] border border-[#E4DED5] hover:border-[#476565] text-[13.5px] font-semibold text-[#253331] bg-white transition-colors cursor-pointer flex items-center gap-2 font-['Manrope',sans-serif]"
                >
                  <Maximize2 className="w-4 h-4 text-[#476565]" />
                  <span><Tr>Enlarge full screen</Tr></span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* MODE 2: LARGE IMAGE VIEWER */}
        {viewMode === 'gallery' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-4 pb-2 border-b border-white/20 text-[#FAF8F4]/80">
              <button
                type="button"
                onClick={() => {
                  setViewMode('brochure');
                  handleResetZoom();
                }}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#FAF8F4]/80 hover:text-white transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span><Tr>Back to brochure</Tr></span>
              </button>

              <div className="text-sm font-medium text-[#FAF8F4]/70">
                <span className="text-white font-semibold">{activeIndex + 1}</span> <Tr>of</Tr> <Tr>{totalImages}</Tr>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleZoomIn}
                  title={tr("Zoom in")}
                  className="p-1.5 rounded text-[#FAF8F4]/80 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <ZoomIn className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={handleZoomOut}
                  title={tr("Zoom out")}
                  className="p-1.5 rounded text-[#FAF8F4]/80 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <ZoomOut className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={handleResetZoom}
                  title={tr("Reset zoom")}
                  className="p-1.5 rounded text-[#FAF8F4]/80 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label={tr("Close")}
                  className="p-1.5 rounded text-[#FAF8F4]/80 hover:text-white hover:bg-white/10 transition-colors cursor-pointer ml-2"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Main Stage */}
            <div
              className={`relative w-full aspect-16/10 sm:aspect-16/9 bg-black rounded-[8px] overflow-hidden flex items-center justify-center select-none ${
                zoomLevel > 1 ? 'cursor-grab active:cursor-grabbing' : ''
              }`}
              onMouseDown={handleMouseDown}
              onMouseMove={handleMouseMove}
              onMouseUp={handleMouseUp}
              onMouseLeave={handleMouseUp}
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleTouchEnd}
            >
              <div
                className="w-full h-full flex items-center justify-center transition-transform duration-100 ease-out"
                style={{
                  transform: `scale(${zoomLevel}) translate(${panOffset.x / zoomLevel}px, ${
                    panOffset.y / zoomLevel
                  }px)`,
                }}
              >
                <img loading="lazy" decoding="async"
                  src={currentImage}
                  alt={`${project.title} - Full size ${activeIndex + 1}`}
                  draggable={false}
                  className={`max-h-full max-w-full ${
                    project.category === 'floorplans' ? 'object-contain p-4' : 'object-contain'
                  } transition-opacity duration-300`}
                />
              </div>

              {/* Navigation Chevrons */}
              {totalImages > 1 && (
                <>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handlePrev();
                    }}
                    aria-label={tr("Previous image")}
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-black/60 hover:bg-black/90 text-white flex items-center justify-center backdrop-blur-md transition-all cursor-pointer"
                  >
                    <ChevronLeft className="w-7 h-7" />
                  </button>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleNext();
                    }}
                    aria-label={tr("Next image")}
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-black/60 hover:bg-black/90 text-white flex items-center justify-center backdrop-blur-md transition-all cursor-pointer"
                  >
                    <ChevronRight className="w-7 h-7" />
                  </button>
                </>
              )}
            </div>

            {/* Bottom Filmstrip */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/20">
              <div className="flex items-center gap-2 overflow-x-auto max-w-full pb-1">
                {images.map((imgUrl, idx) => (
                  <button
                    key={imgUrl + idx}
                    type="button"
                    onClick={() => handleGoToImage(idx)}
                    className={`relative w-14 h-10 rounded overflow-hidden shrink-0 border-2 transition-all cursor-pointer ${
                      activeIndex === idx
                        ? 'border-[#E9653B] ring-2 ring-[#E9653B]/30'
                        : 'border-white/20 hover:border-white/40 opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img loading="lazy" decoding="async"
                      src={imgUrl}
                      alt={`Thumbnail ${idx + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
