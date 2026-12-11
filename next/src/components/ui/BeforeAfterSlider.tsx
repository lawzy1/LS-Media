'use client';
import { useLanguage } from '../../context/LanguageContext';
import { Tr } from './Tr';
import React, { useState, useRef, useCallback, useEffect } from 'react';
import { SlidersHorizontal } from 'lucide-react';

interface BeforeAfterSliderProps {
  beforeImage: string | string[];
  afterImage: string | string[];
  beforeFallback?: string;
  afterFallback?: string;
  beforeLabel?: string;
  afterLabel?: string;
  beforeFilterClass?: string;
  initialPosition?: number;
  aspectRatioClass?: string;
  className?: string;
}

export const BeforeAfterSlider: React.FC<BeforeAfterSliderProps> = ({
  beforeImage,
  afterImage,
  beforeFallback,
  afterFallback,
  beforeLabel = 'Before / RAW',
  afterLabel = 'After / Retouched',
  beforeFilterClass = '',
  initialPosition = 50,
  aspectRatioClass = 'aspect-4/3 sm:aspect-16/10',
  className = '',
}) => {
  const { tr } = useLanguage();
  const beforeList = Array.isArray(beforeImage) ? beforeImage : [beforeImage];
  const afterList = Array.isArray(afterImage) ? afterImage : [afterImage];

  const [beforeIdx, setBeforeIdx] = useState(0);
  const [afterIdx, setAfterIdx] = useState(0);
  const [currentBefore, setCurrentBefore] = useState(beforeList[0] || '');
  const [currentAfter, setCurrentAfter] = useState(afterList[0] || '');
  const [position, setPosition] = useState<number>(initialPosition);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const list = Array.isArray(beforeImage) ? beforeImage : [beforeImage];
    setBeforeIdx(0);
    setCurrentBefore(list[0] || '');
  }, [beforeImage]);

  useEffect(() => {
    const list = Array.isArray(afterImage) ? afterImage : [afterImage];
    setAfterIdx(0);
    setCurrentAfter(list[0] || '');
  }, [afterImage]);

  const updatePosition = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setPosition(percentage);
  }, []);

  const handleMouseDown = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsDragging(true);
    updatePosition(e.clientX);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    e.stopPropagation();
    setIsDragging(true);
    if (e.touches[0]) {
      updatePosition(e.touches[0].clientX);
    }
  };

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isDragging) return;
      updatePosition(e.clientX);
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (!isDragging) return;
      if (e.touches[0]) {
        updatePosition(e.touches[0].clientX);
      }
    };

    const handleEnd = () => {
      setIsDragging(false);
    };

    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleEnd);
      window.addEventListener('touchmove', handleTouchMove);
      window.addEventListener('touchend', handleEnd);
    }

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleEnd);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleEnd);
    };
  }, [isDragging, updatePosition]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setPosition((prev) => Math.max(0, prev - 5));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setPosition((prev) => Math.min(100, prev + 5));
    }
  };

  return (
    <div
      ref={containerRef}
      role="slider"
      aria-label={tr("Before and after comparison slider")}
      aria-valuenow={Math.round(position)}
      aria-valuemin={0}
      aria-valuemax={100}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onMouseDown={handleMouseDown}
      onTouchStart={handleTouchStart}
      className={`relative w-full overflow-hidden select-none cursor-ew-resize bg-stone-900 group focus:outline-none focus:ring-2 focus:ring-[#E9653B] ${aspectRatioClass} ${className}`}
    >
      {/* 1. "After" Image (Full background) */}
      <img decoding="async"
        src={currentAfter}
        alt={afterLabel}
        onError={() => {
          if (afterIdx + 1 < afterList.length) {
            setAfterIdx(afterIdx + 1);
            setCurrentAfter(afterList[afterIdx + 1]);
          } else if (afterFallback && currentAfter !== afterFallback) {
            setCurrentAfter(afterFallback);
          }
        }}
        className="absolute inset-0 w-full h-full object-cover pointer-events-none"
        loading="lazy"
      />

      {/* 2. "Before" Image (Clipped overlay) */}
      <div
        className="absolute inset-0 overflow-hidden pointer-events-none"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      >
        <img decoding="async"
          src={currentBefore}
          alt={beforeLabel}
          onError={() => {
            if (beforeIdx + 1 < beforeList.length) {
              setBeforeIdx(beforeIdx + 1);
              setCurrentBefore(beforeList[beforeIdx + 1]);
            } else if (beforeFallback && currentBefore !== beforeFallback) {
              setCurrentBefore(beforeFallback);
            }
          }}
          className={`absolute inset-0 w-full h-full object-cover pointer-events-none ${beforeFilterClass}`}
          loading="lazy"
        />
        {/* Before Label */}
        <div className="absolute top-4 left-4 px-3 py-1 rounded bg-[#193332]/85 text-white text-xs font-semibold backdrop-blur-xs shadow-xs">
          <Tr>{beforeLabel}</Tr>
        </div>
      </div>

      {/* 3. After Label (Top-Right) */}
      <div className="absolute top-4 right-4 px-3 py-1 rounded bg-[#E9653B]/90 text-white text-xs font-semibold backdrop-blur-xs shadow-xs pointer-events-none">
        <Tr>{afterLabel}</Tr>
      </div>

      {/* 4. Divider Line */}
      <div
        className="absolute top-0 bottom-0 w-0.5 bg-white shadow-md pointer-events-none z-10"
        style={{ left: `${position}%` }}
      >
        {/* Handle Button */}
        <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white text-[#193332] shadow-lg flex items-center justify-center border border-stone-200 transition-transform group-hover:scale-110">
          <SlidersHorizontal className="w-3.5 h-3.5 text-[#E9653B]" />
        </div>
      </div>

      {/* Bottom hint banner */}
      <div className="absolute bottom-3 inset-x-3 flex justify-between items-center pointer-events-none z-10">
        <span className="text-[11px] font-mono text-white/80 bg-black/40 px-2 py-0.5 rounded backdrop-blur-xs">
          <Tr>Drag to compare</Tr>
        </span>
      </div>
    </div>
  );
};
