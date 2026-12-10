'use client';
import React, { useState, useEffect } from 'react';
import { X, ZoomIn, ZoomOut, RotateCcw, SlidersHorizontal } from 'lucide-react';

export interface ImageItem {
  id: string;
  title: string;
  category: string;
  url: string;
  beforeUrl?: string; // Tùy chọn so sánh Trước / Sau
  aspectRatio?: string;
  marketTag?: string;
}

export interface ImageViewerProps {
  isOpen: boolean;
  image: ImageItem | null;
  onClose: () => void;
}

/**
 * Trình xem và kiểm duyệt ảnh chuyên nghiệp (Lightbox Image Viewer)
 * QUY TẮC BẮT BUỘC:
 * - Vùng xem dùng nền xám trung tính thuần khiết (#1E2022 hoặc #2A2D32).
 * - Tuyệt đối KHÔNG có ánh vàng, bóng đổ màu ấm hoặc bộ lọc làm sai lệch cảm nhận màu gốc của ảnh kiến trúc.
 * - Không phủ màu vàng lên ảnh portfolio, ảnh so sánh hoặc ảnh khách duyệt.
 */
export const ImageViewer: React.FC<ImageViewerProps> = ({ isOpen, image, onClose }) => {
  const [zoomLevel, setZoomLevel] = useState(1);
  const [comparePosition, setComparePosition] = useState(50); // 0 đến 100 cho thanh trượt Trước/Sau
  const [isComparing, setIsComparing] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setZoomLevel(1);
      setComparePosition(50);
      setIsComparing(!!image?.beforeUrl);
    }
  }, [isOpen, image]);

  // Đóng bằng phím ESC
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen || !image) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex flex-col bg-[#1A1C1E] text-stone-200 select-none animate-in fade-in duration-200"
    >
      {/* Thanh công cụ kiểm duyệt phía trên - Nền xám trung tính, không ánh vàng */}
      <div className="h-14 px-4 sm:px-6 bg-[#141517] border-b border-[#2C2E33] flex items-center justify-between z-10">
        <div className="flex items-center gap-3">
          <h4 className="text-xs sm:text-sm font-medium text-stone-100 truncate max-w-[200px] sm:max-w-md">
            {image.title}
          </h4>
          {image.marketTag && (
            <span className="text-[10px] font-mono font-medium px-2 py-0.5 rounded bg-[#2C2E33] text-stone-300">
              {image.marketTag}
            </span>
          )}
        </div>

        {/* Các nút điều khiển kiểm tra ảnh */}
        <div className="flex items-center gap-2">
          {image.beforeUrl && (
            <button
              onClick={() => setIsComparing(!isComparing)}
              className={`px-2.5 py-1.5 rounded text-xs flex items-center gap-1.5 transition-colors cursor-pointer ${
                isComparing ? 'bg-stone-100 text-stone-900 font-semibold' : 'bg-[#2C2E33] text-stone-300 hover:text-white'
              }`}
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">So sánh Trước / Sau</span>
            </button>
          )}

          <div className="flex items-center bg-[#2C2E33] rounded p-0.5">
            <button
              onClick={() => setZoomLevel((prev) => Math.max(0.5, prev - 0.25))}
              className="p-1.5 hover:text-white rounded cursor-pointer"
              title="Thu nhỏ"
            >
              <ZoomOut className="w-4 h-4" />
            </button>
            <span className="text-[11px] font-mono px-2 text-stone-300">
              {Math.round(zoomLevel * 100)}%
            </span>
            <button
              onClick={() => setZoomLevel((prev) => Math.min(3, prev + 0.25))}
              className="p-1.5 hover:text-white rounded cursor-pointer"
              title="Phóng to"
            >
              <ZoomIn className="w-4 h-4" />
            </button>
            <button
              onClick={() => setZoomLevel(1)}
              className="p-1.5 hover:text-white rounded cursor-pointer border-l border-stone-600"
              title="Đặt lại zoom"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>

          <button
            onClick={onClose}
            className="p-2 hover:bg-[#2C2E33] rounded text-stone-400 hover:text-white cursor-pointer transition-colors"
            aria-label="Đóng trình xem ảnh"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Vùng hiển thị ảnh - Nền xám trung tính tinh khiết 18% gray chuẩn công nghiệp */}
      <div className="flex-1 overflow-auto flex items-center justify-center p-4 sm:p-8 bg-[#202226] relative">
        <div
          className="relative max-w-full max-h-full transition-transform duration-150 ease-out"
          style={{ transform: `scale(${zoomLevel})` }}
        >
          {isComparing && image.beforeUrl ? (
            /* Thanh so sánh Trước / Sau */
            <div className="relative overflow-hidden rounded shadow-2xl max-w-4xl max-h-[80vh]">
              {/* Ảnh sau (After) */}
              <img loading="lazy" decoding="async"
                src={image.url}
                alt={image.title}
                className="max-h-[80vh] w-auto block object-contain"
                referrerPolicy="no-referrer"
              />
              <span className="absolute bottom-3 right-3 text-[10px] font-bold px-2 py-0.5 rounded bg-black/70 text-white pointer-events-none">
                Sau hậu kỳ / Render
              </span>

              {/* Ảnh trước (Before) che phủ một phần */}
              <div
                className="absolute inset-y-0 left-0 overflow-hidden border-r-2 border-white pointer-events-none"
                style={{ width: `${comparePosition}%` }}
              >
                <img loading="lazy" decoding="async"
                  src={image.beforeUrl}
                  alt="Ảnh gốc trước khi xử lý"
                  className="max-h-[80vh] w-auto max-w-none block object-contain"
                  style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'left' }}
                  referrerPolicy="no-referrer"
                />
                <span className="absolute bottom-3 left-3 text-[10px] font-bold px-2 py-0.5 rounded bg-black/70 text-white pointer-events-none">
                  Ảnh gốc / Khung dây CAD
                </span>
              </div>

              {/* Thanh trượt điều chỉnh vị trí */}
              <input
                type="range"
                min="0"
                max="100"
                value={comparePosition}
                onChange={(e) => setComparePosition(Number(e.target.value))}
                className="absolute inset-x-0 bottom-6 w-3/4 mx-auto block z-20 cursor-ew-resize opacity-80 hover:opacity-100"
              />
            </div>
          ) : (
            /* Chế độ xem đơn chuẩn */
            <img loading="lazy" decoding="async"
              src={image.url}
              alt={image.title}
              className="max-h-[82vh] max-w-full rounded object-contain shadow-2xl block"
              referrerPolicy="no-referrer"
            />
          )}
        </div>
      </div>

      {/* Chú thích phía dưới */}
      <div className="px-6 py-2.5 bg-[#141517] border-t border-[#2C2E33] flex items-center justify-between text-xs text-stone-400">
        <span>Danh mục: {image.category}</span>
        <span className="text-[11px] text-stone-500 italic">
          * Không gian màu kiểm duyệt trung tính chuẩn sRGB / D65.
        </span>
      </div>
    </div>
  );
};
