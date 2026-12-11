'use client';
import { useLanguage } from '../../context/LanguageContext';
import { Tr } from '../ui/Tr';
import React, { useState, useRef, useCallback } from 'react';

interface BeforeAfterComparisonProps {
  beforeImage: string;
  afterImage: string;
  beforeLabel?: string;
  afterLabel?: string;
  caption?: string;
}

export const BeforeAfterComparison: React.FC<BeforeAfterComparisonProps> = ({
  beforeImage,
  afterImage,
  beforeLabel = 'Original exposure',
  afterLabel = 'LS Media retouched',
  caption,
}) => {
  const { tr } = useLanguage();
  const [sliderPosition, setSliderPosition] = useState<number>(50);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const updatePosition = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percent = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(percent);
  }, []);

  const handleMouseDown = () => {
    setIsDragging(true);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    updatePosition(e.clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (e.touches.length > 0) {
      updatePosition(e.touches[0].clientX);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setSliderPosition((prev) => Math.max(0, prev - 5));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setSliderPosition((prev) => Math.min(100, prev + 5));
    }
  };

  return (
    <div className="space-y-3 select-none">
      <div
        ref={containerRef}
        onMouseDown={handleMouseDown}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onMouseMove={handleMouseMove}
        onTouchMove={handleTouchMove}
        className="relative aspect-16/10 w-full overflow-hidden rounded-[8px] border border-[#E4DED5] bg-[#F2EDE5] cursor-ew-resize touch-none shadow-xs"
      >
        {/* Before Image (Base layer) */}
        <img loading="lazy" decoding="async"
          src={beforeImage}
          alt={tr(beforeLabel)}
          className="absolute inset-0 w-full h-full object-cover pointer-events-none"
        />
        <div className="absolute top-3 left-3 z-10 px-2.5 py-1 rounded-[4px] bg-black/65 backdrop-blur-xs text-white text-[12px] font-medium tracking-wide">
          <Tr>{beforeLabel}</Tr>
        </div>

        {/* After Image (Clipped overlay) */}
        <div
          className="absolute inset-0 overflow-hidden pointer-events-none"
          style={{ clipPath: `inset(0 0 0 ${sliderPosition}%)` }}
        >
          <img loading="lazy" decoding="async"
            src={afterImage}
            alt={tr(afterLabel)}
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute top-3 right-3 z-10 px-2.5 py-1 rounded-[4px] bg-[#3E6665]/90 backdrop-blur-xs text-white text-[12px] font-medium tracking-wide border border-[#E9653B]/50">
            <Tr>{afterLabel}</Tr>
          </div>
        </div>

        {/* Draggable Divider Handle */}
        <div
          tabIndex={0}
          role="slider"
          aria-valuenow={Math.round(sliderPosition)}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={tr("Comparison slider between original exposure and retouched output")}
          onKeyDown={handleKeyDown}
          className="absolute top-0 bottom-0 z-20 w-1 bg-white cursor-ew-resize focus:outline-none focus:ring-2 focus:ring-[#E9653B]"
          style={{ left: `${sliderPosition}%`, transform: 'translateX(-50%)' }}
        >
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white text-[#253331] shadow-md border border-[#E4DED5] flex items-center justify-center text-[10px] font-bold">
            <span className="sr-only"><Tr>Slide</Tr></span>
            &#x2194;
          </div>
        </div>
      </div>

      {caption && (
        <p className="text-[13px] text-[#5E6461] leading-[1.6]">
          <Tr>{caption}</Tr>
        </p>
      )}
    </div>
  );
};
