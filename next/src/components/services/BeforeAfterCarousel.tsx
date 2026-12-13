'use client';
import { Tr } from '../ui/Tr';
import { useLanguage } from '../../context/LanguageContext';
import { media } from '../../lib/media';
import React, { useState, useRef, useCallback, useEffect } from 'react';
import { ChevronLeft, ChevronRight, SlidersHorizontal } from 'lucide-react';

export interface BeforeAfterSlide {
  id: string;
  title: string;
  category: string;
  description: string;
  beforeImg: string | string[];
  afterImg: string | string[];
  beforeLabel?: string;
  afterLabel?: string;
}

interface BeforeAfterCarouselProps {
  slides?: BeforeAfterSlide[];
  className?: string;
}

const DEFAULT_SLIDES: BeforeAfterSlide[] = [
  {
    id: 'slide-01-retouch',
    title: 'Exposure Blending & Window View Pull',
    category: 'High-Volume Retouching',
    description: 'Balancing bright exterior window exposure with authentic ambient interior light and shadow depth.',
    beforeImg: [media('/assets/photo-01-before.jpg')],
    afterImg: [media('/assets/photo-01-after.jpg')],
    beforeLabel: 'Before',
    afterLabel: 'After',
  },
  {
    id: 'slide-02-twilight',
    title: 'Architectural Day-to-Dusk & Lighting Balance',
    category: 'Twilight Conversion',
    description: 'Transforming midday exterior shots into warm, welcoming twilight perspectives with illuminated interiors.',
    beforeImg: [
      media('/assets/photo-02-before.jpg'),
      media('/assets/photo-02-before.jpeg'),
      media('/assets/photo-02-before.png'),
      media('/assets/slide-02-before.jpg'),
      media('/assets/slide 02 before.jpg'),
      media('/assets/slide 02 before-1.jpg'),
    ],
    afterImg: [
      media('/assets/photo-02-after.jpg'),
      media('/assets/photo-02-after.jpeg'),
      media('/assets/photo-02-after.png'),
      media('/assets/slide-02-after.jpg'),
      media('/assets/slide 02 after.jpg'),
    ],
    beforeLabel: 'Before',
    afterLabel: 'After',
  },
  {
    id: 'slide-03-perspective-color',
    title: 'Perspective Alignment & Color Calibration',
    category: 'Standard sRGB',
    description: 'Two-point vertical lens alignment, color temperature neutralization, and surface texture enhancement.',
    beforeImg: [
      media('/assets/photo-03-before-web.jpg'),
      media('/assets/photo-03-before.jpg'),
      media('/assets/photo-03-before.jpeg'),
      media('/assets/photo-03-before.png'),
    ],
    afterImg: [
      media('/assets/photo-03-after-web.jpg'),
      media('/assets/photo-03-after.jpg'),
      media('/assets/photo-03-after.jpeg'),
      media('/assets/photo-03-after.png'),
    ],
    beforeLabel: 'Before',
    afterLabel: 'After',
  },
  {
    id: 'slide-04-declutter-enhancement',
    title: 'Object Removal & Lawn Greening Enhancement',
    category: 'Declutter & Polish',
    description: 'Removing unsightly items, cords, cars or construction clutter, paired with natural blue sky and lawn greening.',
    beforeImg: [media('/assets/photo-04-before.jpg')],
    afterImg: [media('/assets/photo-04-after.jpg'), media('/assets/photo-04-after-web.jpg')],
    beforeLabel: 'Before',
    afterLabel: 'After',
  },
];

// Temporary slot for a missing source photo: big number + the exact filename to drop into public/media/assets.
const Placeholder: React.FC<{ n: number; file: string }> = ({ n, file }) => (
  <div className="absolute inset-0 bg-[#E4DED5] text-[#253331] border-4 border-dashed border-[#D96D47]/60">
    {/* centred in its own half so the Before and After slots do not overlap */}
    <div className={`absolute top-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-2 ${file.includes('before') ? 'left-1/4' : 'left-3/4'}`}>
      <span className="text-7xl font-bold leading-none text-[#D96D47]">{n}</span>
      <span className="text-sm font-mono">{file}</span>
    </div>
  </div>
);

export const BeforeAfterCarousel: React.FC<BeforeAfterCarouselProps> = ({
  slides = DEFAULT_SLIDES,
  className = '',
}) => {
  const { tr } = useLanguage();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const beforeRef = useRef<HTMLImageElement>(null);
  const afterRef = useRef<HTMLImageElement>(null);

  const currentSlide = slides[currentIndex];

  const beforeCandidates = Array.isArray(currentSlide.beforeImg)
    ? currentSlide.beforeImg
    : [currentSlide.beforeImg];
  const afterCandidates = Array.isArray(currentSlide.afterImg)
    ? currentSlide.afterImg
    : [currentSlide.afterImg];

  const [beforeIdx, setBeforeIdx] = useState(0);
  const [afterIdx, setAfterIdx] = useState(0);
  const [beforeFailed, setBeforeFailed] = useState(false);
  const [afterFailed, setAfterFailed] = useState(false);
  const slot = String(currentIndex + 1).padStart(2, '0');
  const [currentBeforeSrc, setCurrentBeforeSrc] = useState(beforeCandidates[0]);
  const [currentAfterSrc, setCurrentAfterSrc] = useState(afterCandidates[0]);

  useEffect(() => {
    const bList = Array.isArray(currentSlide.beforeImg)
      ? currentSlide.beforeImg
      : [currentSlide.beforeImg];
    const aList = Array.isArray(currentSlide.afterImg)
      ? currentSlide.afterImg
      : [currentSlide.afterImg];
    setBeforeIdx(0);
    setAfterIdx(0);
    setBeforeFailed(false);
    setAfterFailed(false);
    setCurrentBeforeSrc(bList[0]);
    setCurrentAfterSrc(aList[0]);
  }, [currentSlide]);

  const handleBeforeError = () => {
    if (beforeIdx + 1 < beforeCandidates.length) {
      const next = beforeIdx + 1;
      setBeforeIdx(next);
      setCurrentBeforeSrc(beforeCandidates[next]);
    } else {
      setBeforeFailed(true);
    }
  };

  const handleAfterError = () => {
    if (afterIdx + 1 < afterCandidates.length) {
      const next = afterIdx + 1;
      setAfterIdx(next);
      setCurrentAfterSrc(afterCandidates[next]);
    } else {
      setAfterFailed(true);
    }
  };

  // A 404 that happens before hydration never fires React's onError, so re-check once mounted and on every src change.
  useEffect(() => {
    if (beforeRef.current?.complete && beforeRef.current.naturalWidth === 0) handleBeforeError();
    if (afterRef.current?.complete && afterRef.current.naturalWidth === 0) handleAfterError();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentBeforeSrc, currentAfterSrc]);

  const updatePosition = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(percentage);
  }, []);

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    updatePosition(e.clientX);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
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
      window.addEventListener('touchmove', handleTouchMove, { passive: true });
      window.addEventListener('touchend', handleEnd);
    }

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleEnd);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleEnd);
    };
  }, [isDragging, updatePosition]);

  const goToPrev = () => {
    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : slides.length - 1));
    setSliderPosition(50);
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev < slides.length - 1 ? prev + 1 : 0));
    setSliderPosition(50);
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
    <div className={`w-full ${className}`}>
      {/* Comparison Frame */}
      <div className="relative rounded-[10px] border border-[#E4DED5] overflow-hidden bg-[#253331] shadow-2xs">
        <div
          ref={containerRef}
          role="slider"
          aria-label={tr("Before and after comparison slider")}
          aria-valuenow={Math.round(sliderPosition)}
          aria-valuemin={0}
          aria-valuemax={100}
          tabIndex={0}
          onKeyDown={handleKeyDown}
          onMouseDown={handleMouseDown}
          onTouchStart={handleTouchStart}
          className="relative aspect-4/3 sm:aspect-16/10 lg:aspect-21/9 w-full overflow-hidden select-none cursor-ew-resize focus:outline-none focus:ring-2 focus:ring-[#3E6665]"
        >
          {/* After Image (Full background) */}
          {afterFailed ? <Placeholder n={currentIndex + 1} file={`photo-${slot}-after.jpg`} /> : (
          <img decoding="async"
            ref={afterRef}
            src={currentAfterSrc}
            alt={`${tr(currentSlide.title)} ${tr("After").toLowerCase()}`}
            onError={handleAfterError}
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover pointer-events-none"
            loading="lazy"
          />)}

          {/* Before Image (Clipped overlay) */}
          <div
            className="absolute inset-0 overflow-hidden pointer-events-none"
            style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
          >
            {beforeFailed ? <Placeholder n={currentIndex + 1} file={`photo-${slot}-before.jpg`} /> : (
            <img decoding="async"
              ref={beforeRef}
              src={currentBeforeSrc}
              alt={`${tr(currentSlide.title)} ${tr("Before").toLowerCase()}`}
              onError={handleBeforeError}
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover pointer-events-none"
              loading="lazy"
            />)}

            {/* Before Badge */}
            <div className="absolute top-4 left-4 px-3 py-1 rounded-[6px] bg-[#253331]/90 text-[#FAF8F4] text-xs font-semibold backdrop-blur-xs shadow-xs border border-white/10">
              <Tr>{currentSlide.beforeLabel || 'Before'}</Tr>
            </div>
          </div>

          {/* After Badge */}
          <div className="absolute top-4 right-4 px-3 py-1 rounded-[6px] bg-[#E9653B]/95 text-white text-xs font-semibold backdrop-blur-xs shadow-xs">
            <Tr>{currentSlide.afterLabel || 'After'}</Tr>
          </div>

          {/* Vertical Divider Line */}
          <div
            className="absolute top-0 bottom-0 w-[2px] bg-white pointer-events-none shadow-[0_0_8px_rgba(0,0,0,0.4)]"
            style={{ left: `${sliderPosition}%` }}
          >
            {/* Center Handle */}
            <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-9 h-9 rounded-full bg-white text-[#253331] shadow-lg flex items-center justify-center border border-[#E4DED5]">
              <SlidersHorizontal className="w-4 h-4 text-[#3E6665]" />
            </div>
          </div>
        </div>
      </div>

      {/* Carousel Controls: Arrows and Dots */}
      <div className="mt-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-[#5E6461]">
        <div className="hidden sm:block">
          {/* Intentionally left empty as requested */}
        </div>

        {/* Slide navigation controls */}
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={goToPrev}
            aria-label={tr("Previous comparison slide")}
            className="p-2 rounded-full border border-[#E4DED5] bg-white text-[#253331] hover:bg-[#FAF8F4] hover:border-[#3E6665] transition-colors cursor-pointer shadow-2xs"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          {/* Indicator Dots */}
          <div className="flex items-center gap-2">
            {slides.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                onClick={() => {
                  setCurrentIndex(idx);
                  setSliderPosition(50);
                }}
                aria-label={`${tr("Go to slide")} ${idx + 1}: ${tr(s.title)}`}
                className={`h-2 transition-all rounded-full cursor-pointer ${
                  idx === currentIndex
                    ? 'w-6 bg-[#3E6665]'
                    : 'w-2 bg-[#E4DED5] hover:bg-[#3E6665]/50'
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={goToNext}
            aria-label={tr("Next comparison slide")}
            className="p-2 rounded-full border border-[#E4DED5] bg-white text-[#253331] hover:bg-[#FAF8F4] hover:border-[#3E6665] transition-colors cursor-pointer shadow-2xs"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
