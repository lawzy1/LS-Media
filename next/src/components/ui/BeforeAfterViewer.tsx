'use client';
import { useLanguage } from '../../context/LanguageContext';
import { Tr } from './Tr';
import React, { useState, useRef, useEffect, useCallback } from 'react';
import { SlidersHorizontal, SplitSquareHorizontal, Eye, Maximize2, Minimize2 } from 'lucide-react';

export interface BeforeAfterViewerProps {
  beforeImage: string;
  afterImage: string;
  beforeLabel?: string;
  afterLabel?: string;
  specNote?: string;
  defaultMode?: 'slider' | 'side_by_side' | 'before' | 'after';
  aspectRatio?: 'video' | 'photo' | 'auto';
  className?: string;
}

export const BeforeAfterViewer: React.FC<BeforeAfterViewerProps> = ({
  beforeImage,
  afterImage,
  beforeLabel = 'Before',
  afterLabel = 'LS Media Output',
  specNote,
  defaultMode = 'slider',
  aspectRatio = 'video',
  className = '',
}) => {
  const { tr } = useLanguage();
  const [mode, setMode] = useState<'slider' | 'side_by_side' | 'before' | 'after'>(defaultMode);
  const [sliderPos, setSliderPos] = useState<number>(50);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [isNeutralGray, setIsNeutralGray] = useState<boolean>(false);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);

  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    const percent = Math.max(0, Math.min((x / rect.width) * 100, 100));
    setSliderPos(percent);
  }, []);

  const handleTouchMove = (e: React.TouchEvent) => {
    if (mode !== 'slider') return;
    handleMove(e.touches[0].clientX);
  };

  const handleMouseDown = () => {
    if (mode === 'slider') setIsDragging(true);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (mode !== 'slider') return;
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setSliderPos((prev) => Math.max(0, prev - 5));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setSliderPos((prev) => Math.min(100, prev + 5));
    }
  };

  useEffect(() => {
    const handleMouseUp = () => setIsDragging(false);
    const handleMouseMove = (e: MouseEvent) => {
      if (isDragging && mode === 'slider') {
        handleMove(e.clientX);
      }
    };

    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
    }
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging, mode, handleMove]);

  const aspectClass =
    aspectRatio === 'video' ? 'aspect-16/9' : aspectRatio === 'photo' ? 'aspect-4/3' : 'min-h-[380px]';

  return (
    <div
      className={`relative rounded-[8px] overflow-hidden border border-[#E4DED5] transition-all ${
        isNeutralGray ? 'bg-[#202226]' : 'bg-[#FAF8F4]'
      } ${isFullscreen ? 'fixed inset-0 z-50 rounded-none border-none p-4 flex flex-col justify-between' : ''} ${className}`}
    >
      {/* Top Controls */}
      <div className="p-3 sm:p-4 border-b border-[#E4DED5] flex flex-wrap items-center justify-between gap-2 bg-[#FAF8F4]/92 backdrop-blur-xs">
        <div className="inline-flex rounded-[6px] border border-[#E4DED5] p-0.5 bg-[#F2EDE5] text-xs" role="tablist">
          <button
            type="button"
            onClick={() => setMode('slider')}
            className={`px-3 py-1.5 rounded-[4px] font-medium transition-colors flex items-center gap-1.5 cursor-pointer ${
              mode === 'slider'
                ? 'bg-[#3E6665] text-white shadow-2xs font-semibold'
                : 'text-[#5E6461] hover:text-[#253331]'
            }`}
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span className="hidden sm:inline"><Tr>Slider</Tr></span>
          </button>
          <button
            type="button"
            onClick={() => setMode('before')}
            className={`px-3 py-1.5 rounded-[4px] font-medium transition-colors cursor-pointer ${
              mode === 'before'
                ? 'bg-[#3E6665] text-white shadow-2xs font-semibold'
                : 'text-[#5E6461] hover:text-[#253331]'
            }`}
          >
            <Tr>Before</Tr>
          </button>
          <button
            type="button"
            onClick={() => setMode('after')}
            className={`px-3 py-1.5 rounded-[4px] font-medium transition-colors cursor-pointer ${
              mode === 'after'
                ? 'bg-[#3E6665] text-white shadow-2xs font-semibold'
                : 'text-[#5E6461] hover:text-[#253331]'
            }`}
          >
            <Tr>After</Tr>
          </button>
          <button
            type="button"
            onClick={() => setMode('side_by_side')}
            className={`px-3 py-1.5 rounded-[4px] font-medium transition-colors flex items-center gap-1.5 cursor-pointer ${
              mode === 'side_by_side'
                ? 'bg-[#3E6665] text-white shadow-2xs font-semibold'
                : 'text-[#5E6461] hover:text-[#253331]'
            }`}
          >
            <SplitSquareHorizontal className="w-3.5 h-3.5" />
            <span className="hidden sm:inline"><Tr>Side by Side</Tr></span>
          </button>
        </div>

        {/* Action icons */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setIsNeutralGray(!isNeutralGray)}
            title={tr("Toggle 18% Neutral Gray background to check accurate color calibration")}
            className={`px-2.5 py-1.5 rounded-[6px] text-xs border transition-colors flex items-center gap-1.5 cursor-pointer ${
              isNeutralGray
                ? 'bg-[#253331] text-[#FAF8F4] border-[#253331]'
                : 'bg-white text-[#5E6461] border-[#E4DED5] hover:bg-[#F2EDE5]'
            }`}
          >
            <Eye className="w-3.5 h-3.5" />
            <span className="text-[11px]"><Tr>18% Gray</Tr></span>
          </button>

          <button
            type="button"
            onClick={() => setIsFullscreen(!isFullscreen)}
            title={tr(isFullscreen ? 'Minimize' : 'Fullscreen')}
            className="p-1.5 rounded-[6px] text-[#5E6461] hover:text-[#253331] bg-white border border-[#E4DED5] hover:bg-[#F2EDE5] transition-colors cursor-pointer"
          >
            {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Image Area */}
      <div
        ref={containerRef}
        tabIndex={0}
        onKeyDown={handleKeyDown}
        className={`relative w-full ${aspectClass} select-none overflow-hidden focus:outline-none focus:ring-1 focus:ring-[#3E6665]`}
        style={{ backgroundColor: isNeutralGray ? '#202226' : undefined }}
      >
        {mode === 'slider' && (
          <div
            className="relative w-full h-full cursor-ew-resize overflow-hidden"
            onMouseDown={handleMouseDown}
            onTouchMove={handleTouchMove}
          >
            <img loading="lazy" decoding="async"
              src={afterImage}
              alt={tr(afterLabel)}
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover pointer-events-none"
            />
            <div className="absolute top-4 right-4 z-10 px-2.5 py-1 rounded-[6px] bg-[#253331]/90 text-[#FAF8F4] text-xs font-semibold backdrop-blur-xs border border-white/10">
              <Tr>{afterLabel}</Tr>
            </div>

            <div
              className="absolute inset-0 overflow-hidden pointer-events-none"
              style={{ width: `${sliderPos}%` }}
            >
              <img loading="lazy" decoding="async"
                src={beforeImage}
                alt={tr(beforeLabel)}
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover max-w-none"
                style={{
                  width: containerRef.current ? `${containerRef.current.clientWidth}px` : '100vw',
                }}
              />
              <div className="absolute top-4 left-4 z-10 px-2.5 py-1 rounded-[6px] bg-[#253331]/90 text-[#FAF8F4] text-xs font-semibold backdrop-blur-xs border border-white/10">
                <Tr>{beforeLabel}</Tr>
              </div>
            </div>

            {/* Divider and Dragger */}
            <div
              className="absolute top-0 bottom-0 w-0.5 bg-white shadow-[0_0_10px_rgba(0,0,0,0.5)] cursor-ew-resize z-20 pointer-events-none"
              style={{ left: `${sliderPos}%` }}
            >
              <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-white text-[#253331] shadow-md border-2 border-[#3E6665] flex items-center justify-center">
                <SlidersHorizontal className="w-3.5 h-3.5 text-[#3E6665]" />
              </div>
            </div>
          </div>
        )}

        {mode === 'before' && (
          <div className="relative w-full h-full">
            <img loading="lazy" decoding="async"
              src={beforeImage}
              alt={tr(beforeLabel)}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            <div className="absolute top-4 left-4 px-2.5 py-1 rounded-[6px] bg-[#253331]/90 text-[#FAF8F4] text-xs font-semibold">
              <Tr>{beforeLabel}</Tr>
            </div>
          </div>
        )}

        {mode === 'after' && (
          <div className="relative w-full h-full">
            <img loading="lazy" decoding="async"
              src={afterImage}
              alt={tr(afterLabel)}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            <div className="absolute top-4 right-4 px-2.5 py-1 rounded-[6px] bg-[#253331]/90 text-[#FAF8F4] text-xs font-semibold">
              <Tr>{afterLabel}</Tr>
            </div>
          </div>
        )}

        {mode === 'side_by_side' && (
          <div className="w-full h-full grid grid-cols-1 sm:grid-cols-2 gap-1 bg-[#E4DED5]">
            <div className="relative w-full h-full">
              <img loading="lazy" decoding="async"
                src={beforeImage}
                alt={tr(beforeLabel)}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute top-3 left-3 px-2 py-0.5 rounded-[4px] bg-[#253331]/90 text-[#FAF8F4] text-[11px] font-semibold">
                <Tr>{beforeLabel}</Tr>
              </div>
            </div>
            <div className="relative w-full h-full">
              <img loading="lazy" decoding="async"
                src={afterImage}
                alt={tr(afterLabel)}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute top-3 right-3 px-2 py-0.5 rounded-[4px] bg-[#253331]/90 text-[#FAF8F4] text-[11px] font-semibold">
                <Tr>{afterLabel}</Tr>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Footer Spec Note */}
      {specNote && (
        <div className="p-3 bg-white border-t border-[#E4DED5] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#5E6461]">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#3E6665]" />
            <span className="text-[11px]"><Tr>{specNote}</Tr></span>
          </div>
          <span className="text-[#5E6461]/80 text-[10px]">
            <Tr>Use keyboard arrow keys &larr; / &rarr; or touch drag</Tr>
          </span>
        </div>
      )}
    </div>
  );
};
