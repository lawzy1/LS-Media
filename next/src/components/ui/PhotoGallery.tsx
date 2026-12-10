'use client';
import React, { useState } from 'react';
import { ImageItem, ImageViewer } from './ImageViewer';
import { Maximize2, Layers } from 'lucide-react';

export interface PhotoGalleryProps {
  images: ImageItem[];
  columns?: 2 | 3 | 4;
  className?: string;
}

export const PhotoGallery: React.FC<PhotoGalleryProps> = ({
  images,
  columns = 3,
  className = '',
}) => {
  const [selectedImage, setSelectedImage] = useState<ImageItem | null>(null);

  const colClasses = {
    2: 'grid-cols-1 sm:grid-cols-2',
    3: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
    4: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4',
  }[columns];

  return (
    <>
      <div className={`grid ${colClasses} gap-4 sm:gap-6 ${className}`}>
        {images.map((img) => (
          <div
            key={img.id}
            onClick={() => setSelectedImage(img)}
            className="group relative overflow-hidden rounded-[6px] border border-stone-200/80 bg-[#FAF9F6] cursor-pointer shadow-2xs hover:shadow-md transition-all duration-200"
          >
            {/* Vùng ảnh nguyên bản - Không phủ sắc vàng hoặc bộ lọc làm sai lệch cảm nhận kiến trúc */}
            <div className="aspect-4/3 sm:aspect-16/10 overflow-hidden bg-stone-200 relative">
              <img decoding="async"
                src={img.url}
                alt={img.title}
                className="w-full h-full object-cover object-center group-hover:scale-[1.02] transition-transform duration-300"
                loading="lazy"
                referrerPolicy="no-referrer"
              />

              {/* Lớp phủ hành động tinh tế xuất hiện khi hover */}
              <div className="absolute inset-0 bg-stone-900/40 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center">
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[4px] bg-[#0B0D0F]/90 text-white text-xs font-medium backdrop-blur-xs">
                  <Maximize2 className="w-3.5 h-3.5" />
                  <span>Phóng to kiểm tra</span>
                </span>
              </div>

              {/* Nhãn tính năng so sánh */}
              {img.beforeUrl && (
                <div className="absolute top-2.5 left-2.5 z-10 flex items-center gap-1 px-2 py-0.5 rounded-[4px] bg-[#0B0D0F]/80 text-[#E8D5A8] text-[10px] font-mono backdrop-blur-xs">
                  <Layers className="w-3 h-3 text-[#C6A66A]" />
                  <span>Trước / Sau</span>
                </div>
              )}

              {/* Nhãn thị trường */}
              {img.marketTag && (
                <div className="absolute top-2.5 right-2.5 z-10 px-2 py-0.5 rounded-[4px] bg-white/90 text-stone-800 text-[10px] font-mono font-semibold">
                  {img.marketTag}
                </div>
              )}
            </div>

            {/* Thông tin mô tả dưới ảnh */}
            <div className="p-3.5 bg-white flex items-center justify-between gap-2 border-t border-stone-100">
              <div className="min-w-0">
                <h4 className="text-xs font-semibold text-stone-900 truncate group-hover:text-[#8E7040] transition-colors">
                  {img.title}
                </h4>
                <p className="text-[11px] text-stone-500 truncate">{img.category}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Trình xem phóng to chuẩn xám trung tính */}
      <ImageViewer
        isOpen={!!selectedImage}
        image={selectedImage}
        onClose={() => setSelectedImage(null)}
      />
    </>
  );
};
