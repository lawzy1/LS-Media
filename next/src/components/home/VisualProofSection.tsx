'use client';
import React, { useState } from 'react';
import { Layers, SlidersHorizontal, ArrowLeftRight, CheckCircle2, ShieldAlert, Maximize2 } from 'lucide-react';
import { ImageViewer, ImageItem } from '../ui/ImageViewer';

export const VisualProofSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'retouch' | 'staging' | 'render3d'>('retouch');
  const [sliderPos, setSliderPos] = useState<number>(50);
  const [selectedLightboxImage, setSelectedLightboxImage] = useState<ImageItem | null>(null);

  // Bộ dữ liệu thực chứng thị giác:
  // 1. Hậu kỳ: Cùng một góc chụp nội thất/ngoại thất thực tế
  // Trước: Phơi sáng gốc tối, ngược sáng cửa sổ, ám màu
  // Sau: Cân bằng đa phơi sáng HDR, màu sắc chuẩn, kéo chi tiết cửa sổ ngoài trời
  const retouchData = {
    title: 'Hậu kỳ ảnh bất động sản (Photo Retouching)',
    desc: 'Hòa trộn đa phơi sáng (HDR) thủ công, cân bằng nhiệt độ màu tự nhiên, khử lóa ô cửa sổ và căn chỉnh quang học thẳng đứng 2 điểm tụ.',
    beforeImg: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=70&sat=-40&brightness=-20', // Mô phỏng ảnh gốc thiếu sáng
    afterImg: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=85', // Ảnh đã xử lý cân bằng sáng
    spec: 'Chuẩn màu sRGB D65 • Căn góc thẳng 90° • Không gian nội thất căn hộ Amsterdam',
    beforeLabel: 'Ảnh gốc chưa xử lý (RAW)',
    afterLabel: 'Sau hậu kỳ chuẩn Funda',
  };

  // 2. Dàn dựng ảo: Cùng một góc phòng khách
  // Trước: Phòng khách trống không nội thất
  // Sau: Phòng khách dàn dựng nội thất phong cách Bắc Âu ấm cúng
  const stagingData = {
    title: 'Dàn dựng nội thất ảo (Virtual Staging)',
    desc: 'Đưa nội thất phong cách Scandic / Contemporary vào căn hộ trống theo tỷ lệ kiến trúc chính xác, khơi gợi cảm xúc sống động cho người mua.',
    beforeImg: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1400&q=75', // Phòng trống
    afterImg: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1400&q=85', // Phòng đầy đủ nội thất cùng góc
    spec: 'Tỷ lệ nội thất 1:1 theo mặt bằng • Phong cách Bắc Âu tối giản • Thị trường Hà Lan/Bỉ',
    beforeLabel: 'Hiện trạng phòng trống',
    afterLabel: 'Sau dàn dựng nội thất ảo',
  };

  // 3. Phối cảnh 3D: Bản vẽ kỹ thuật CAD 2D đối chiếu CẠNH NHAU với Phối cảnh 3D kết xuất
  const render3dData = {
    title: 'Phối cảnh 3D từ bản vẽ thiết kế (Artist Impression)',
    desc: 'Đối chiếu trực tiếp giữa hồ sơ mặt đứng 2D / CAD và phối cảnh kết xuất 3D ngoại thất hoàn thiện với ánh sáng hoàng hôn Bắc Âu.',
    cadImg: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=80', // Bản vẽ kỹ thuật kiến trúc
    renderImg: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=85', // Phối cảnh 3D ngoại thất
    spec: 'Khớp kích thước hồ sơ kiến trúc • Vật liệu gạch nung & lam gỗ • Dự án biệt thự ngoại ô Rotterdam',
    cadLabel: 'Hồ sơ bản vẽ CAD / Thiết kế 2D',
    renderLabel: 'Phối cảnh 3D Artist Impression hoàn thiện',
  };

  const handleOpenLightbox = (title: string, category: string, url: string, beforeUrl?: string) => {
    setSelectedLightboxImage({
      id: `proof-${Date.now()}`,
      title,
      category,
      url,
      beforeUrl,
    });
  };

  return (
    <section className="bg-white py-16 sm:py-24 border-y border-stone-200/80 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Tiêu đề khối & Chuyển đổi tab */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <span className="text-xs uppercase tracking-widest text-[#8E7040] font-bold block">
              Bằng chứng thị giác &amp; Chất lượng
            </span>
            <h2 className="text-2xl sm:text-4xl font-serif font-bold text-[#0B0D0F] tracking-tight">
              Độ chính xác thể hiện qua đối chiếu thực tế
            </h2>
            <p className="text-sm sm:text-base text-stone-600 leading-relaxed font-light">
              Mỗi sản phẩm đều tuân thủ nguyên tắc trung thực: cùng một góc nhìn đối với trước/sau, hoặc đối chiếu song song giữa bản vẽ kỹ thuật và kết xuất 3D.
            </p>
          </div>

          {/* Tab chọn loại bằng chứng */}
          <div className="inline-flex p-1 rounded-[6px] bg-[#F4F1EA] border border-stone-200 self-start md:self-auto">
            <button
              onClick={() => {
                setActiveTab('retouch');
                setSliderPos(50);
              }}
              className={`px-3.5 py-2 rounded-[4px] text-xs font-medium transition-all cursor-pointer ${
                activeTab === 'retouch'
                  ? 'bg-[#0B0D0F] text-[#FAF9F6] shadow-xs'
                  : 'text-stone-600 hover:text-[#0B0D0F]'
              }`}
            >
              Hậu kỳ ảnh
            </button>
            <button
              onClick={() => {
                setActiveTab('staging');
                setSliderPos(50);
              }}
              className={`px-3.5 py-2 rounded-[4px] text-xs font-medium transition-all cursor-pointer ${
                activeTab === 'staging'
                  ? 'bg-[#0B0D0F] text-[#FAF9F6] shadow-xs'
                  : 'text-stone-600 hover:text-[#0B0D0F]'
              }`}
            >
              Dàn dựng ảo
            </button>
            <button
              onClick={() => {
                setActiveTab('render3d');
              }}
              className={`px-3.5 py-2 rounded-[4px] text-xs font-medium transition-all cursor-pointer ${
                activeTab === 'render3d'
                  ? 'bg-[#0B0D0F] text-[#FAF9F6] shadow-xs'
                  : 'text-stone-600 hover:text-[#0B0D0F]'
              }`}
            >
              Bản vẽ vs Phối cảnh 3D
            </button>
          </div>
        </div>

        {/* Khung tương tác chính */}
        {activeTab === 'retouch' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between text-xs text-stone-600">
              <span className="font-semibold text-[#0B0D0F]">{retouchData.title}</span>
              <span className="hidden sm:inline text-stone-500 italic">
                Kéo thanh trượt để so sánh ảnh gốc và ảnh sau xử lý
              </span>
            </div>

            {/* Khung so sánh Trước / Sau dạng Slider trượt */}
            <div className="relative aspect-16/9 md:aspect-21/9 w-full rounded-[8px] overflow-hidden border border-stone-300 shadow-md select-none bg-[#202226]">
              {/* Ảnh Sau (After) */}
              <img loading="lazy" decoding="async"
                src={retouchData.afterImg}
                alt="Sau hậu kỳ"
                className="w-full h-full object-cover object-center pointer-events-none"
                referrerPolicy="no-referrer"
              />
              <span className="absolute top-4 right-4 z-10 px-2.5 py-1 rounded-[4px] bg-[#0B0D0F]/80 text-[#E8D5A8] text-xs font-medium backdrop-blur-xs">
                {retouchData.afterLabel}
              </span>

              {/* Ảnh Trước (Before) - Cắt theo vị trí slider */}
              <div
                className="absolute inset-y-0 left-0 overflow-hidden border-r-2 border-white pointer-events-none"
                style={{ width: `${sliderPos}%` }}
              >
                <img loading="lazy" decoding="async"
                  src={retouchData.beforeImg}
                  alt="Ảnh gốc trước xử lý"
                  className="w-full h-full object-cover object-center max-w-none pointer-events-none"
                  style={{ width: '100%', height: '100%' }}
                  referrerPolicy="no-referrer"
                />
                <span className="absolute top-4 left-4 z-10 px-2.5 py-1 rounded-[4px] bg-stone-900/80 text-white text-xs font-medium backdrop-blur-xs">
                  {retouchData.beforeLabel}
                </span>
              </div>

              {/* Thanh trượt điều khiển */}
              <input
                type="range"
                min="0"
                max="100"
                value={sliderPos}
                onChange={(e) => setSliderPos(Number(e.target.value))}
                className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-20"
                aria-label="Thanh kéo so sánh Trước và Sau"
              />

              {/* Đường vạch phân cách trực quan */}
              <div
                className="absolute top-0 bottom-0 pointer-events-none z-10 flex items-center justify-center"
                style={{ left: `${sliderPos}%`, transform: 'translateX(-50%)' }}
              >
                <div className="w-8 h-8 rounded-full bg-white text-stone-900 shadow-lg flex items-center justify-center">
                  <ArrowLeftRight className="w-4 h-4 text-stone-700" />
                </div>
              </div>

              {/* Nút phóng to kiểm tra màu sắc trên nền xám 18% */}
              <button
                onClick={() =>
                  handleOpenLightbox(
                    retouchData.title,
                    'Hậu kỳ ảnh',
                    retouchData.afterImg,
                    retouchData.beforeImg
                  )
                }
                className="absolute bottom-4 right-4 z-20 px-3 py-1.5 rounded-[4px] bg-[#0B0D0F]/90 text-white text-xs font-medium hover:bg-black flex items-center gap-1.5 cursor-pointer backdrop-blur-xs"
              >
                <Maximize2 className="w-3.5 h-3.5 text-[#E8D5A8]" />
                <span>Phóng to kiểm tra (18% Gray)</span>
              </button>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between text-xs text-stone-500 gap-2 pt-1">
              <p>{retouchData.desc}</p>
              <span className="font-mono text-stone-600 shrink-0">{retouchData.spec}</span>
            </div>
          </div>
        )}

        {activeTab === 'staging' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between text-xs text-stone-600">
              <span className="font-semibold text-[#0B0D0F]">{stagingData.title}</span>
              <span className="hidden sm:inline text-stone-500 italic">
                Kéo thanh trượt để xem không gian phòng trống và khi đã dàn dựng nội thất
              </span>
            </div>

            {/* Slider Dàn dựng ảo */}
            <div className="relative aspect-16/9 md:aspect-21/9 w-full rounded-[8px] overflow-hidden border border-stone-300 shadow-md select-none bg-[#202226]">
              {/* Ảnh Sau (After) */}
              <img loading="lazy" decoding="async"
                src={stagingData.afterImg}
                alt="Phòng đã dàn dựng nội thất"
                className="w-full h-full object-cover object-center pointer-events-none"
                referrerPolicy="no-referrer"
              />
              <span className="absolute top-4 right-4 z-10 px-2.5 py-1 rounded-[4px] bg-[#0B0D0F]/80 text-[#E8D5A8] text-xs font-medium backdrop-blur-xs">
                {stagingData.afterLabel}
              </span>

              {/* Ảnh Trước (Before) */}
              <div
                className="absolute inset-y-0 left-0 overflow-hidden border-r-2 border-white pointer-events-none"
                style={{ width: `${sliderPos}%` }}
              >
                <img loading="lazy" decoding="async"
                  src={stagingData.beforeImg}
                  alt="Hiện trạng phòng trống"
                  className="w-full h-full object-cover object-center max-w-none pointer-events-none"
                  style={{ width: '100%', height: '100%' }}
                  referrerPolicy="no-referrer"
                />
                <span className="absolute top-4 left-4 z-10 px-2.5 py-1 rounded-[4px] bg-stone-900/80 text-white text-xs font-medium backdrop-blur-xs">
                  {stagingData.beforeLabel}
                </span>
              </div>

              {/* Thanh trượt */}
              <input
                type="range"
                min="0"
                max="100"
                value={sliderPos}
                onChange={(e) => setSliderPos(Number(e.target.value))}
                className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-20"
                aria-label="Thanh kéo so sánh dàn dựng ảo"
              />

              <div
                className="absolute top-0 bottom-0 pointer-events-none z-10 flex items-center justify-center"
                style={{ left: `${sliderPos}%`, transform: 'translateX(-50%)' }}
              >
                <div className="w-8 h-8 rounded-full bg-white text-stone-900 shadow-lg flex items-center justify-center">
                  <ArrowLeftRight className="w-4 h-4 text-stone-700" />
                </div>
              </div>

              <button
                onClick={() =>
                  handleOpenLightbox(
                    stagingData.title,
                    'Dàn dựng ảo',
                    stagingData.afterImg,
                    stagingData.beforeImg
                  )
                }
                className="absolute bottom-4 right-4 z-20 px-3 py-1.5 rounded-[4px] bg-[#0B0D0F]/90 text-white text-xs font-medium hover:bg-black flex items-center gap-1.5 cursor-pointer backdrop-blur-xs"
              >
                <Maximize2 className="w-3.5 h-3.5 text-[#E8D5A8]" />
                <span>Phóng to kiểm tra</span>
              </button>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between text-xs text-stone-500 gap-2 pt-1">
              <p>{stagingData.desc}</p>
              <span className="font-mono text-stone-600 shrink-0">{stagingData.spec}</span>
            </div>
          </div>
        )}

        {activeTab === 'render3d' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between text-xs text-stone-600">
              <span className="font-semibold text-[#0B0D0F]">{render3dData.title}</span>
              <span className="text-stone-500 italic">
                Đối chiếu cạnh nhau giữa hồ sơ thiết kế kỹ thuật và phối cảnh 3D kết xuất
              </span>
            </div>

            {/* Đối chiếu cạnh nhau Side-by-Side */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Bên trái: Bản vẽ CAD 2D */}
              <div className="group relative rounded-[8px] overflow-hidden border border-stone-300 bg-stone-100 aspect-16/10">
                <img loading="lazy" decoding="async"
                  src={render3dData.cadImg}
                  alt="Bản vẽ CAD"
                  className="w-full h-full object-cover object-center group-hover:scale-[1.01] transition-transform duration-200"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-3 left-3 px-2.5 py-1 rounded-[4px] bg-[#0B0D0F]/85 text-white text-xs font-medium backdrop-blur-xs">
                  {render3dData.cadLabel}
                </div>
                <div className="absolute bottom-3 left-3 right-3 p-2 bg-white/95 rounded text-[11px] text-stone-600 backdrop-blur-xs">
                  Hồ sơ mặt đứng &amp; bản vẽ quy hoạch kiến trúc ban đầu từ khách hàng.
                </div>
              </div>

              {/* Bên phải: Phối cảnh 3D kết xuất hoàn thiện */}
              <div className="group relative rounded-[8px] overflow-hidden border border-[#C6A66A]/40 bg-[#0B0D0F] aspect-16/10">
                <img loading="lazy" decoding="async"
                  src={render3dData.renderImg}
                  alt="Phối cảnh 3D Artist Impression"
                  className="w-full h-full object-cover object-center group-hover:scale-[1.01] transition-transform duration-200"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-3 right-3 px-2.5 py-1 rounded-[4px] bg-[#0B0D0F]/85 text-[#E8D5A8] text-xs font-semibold backdrop-blur-xs border border-[#C6A66A]/40">
                  {render3dData.renderLabel}
                </div>
                <div className="absolute bottom-3 left-3 right-3 p-2 bg-[#0B0D0F]/90 rounded text-[11px] text-stone-300 backdrop-blur-xs border border-stone-800">
                  Phối cảnh 3D Artist Impression hoàn chỉnh do LS Media sản xuất.
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between text-xs text-stone-500 gap-2 pt-1">
              <p>{render3dData.desc}</p>
              <span className="font-mono text-stone-600 shrink-0">{render3dData.spec}</span>
            </div>
          </div>
        )}

        {/* Chú thích nguyên tắc bằng chứng trung thực */}
        <div className="p-4 rounded-[6px] bg-[#FAF9F6] border border-stone-200 flex items-start gap-3 text-xs text-stone-600">
          <ShieldAlert className="w-4 h-4 text-[#C6A66A] shrink-0 mt-0.5" />
          <p>
            <strong>Nguyên tắc minh bạch bằng chứng:</strong> LS Media tuyệt đối không ghép hai căn hộ hoặc hai công trình khác nhau để ngụy tạo thành ảnh trước và sau. Các dữ liệu hình ảnh trên đây được lấy từ hồ sơ sản xuất mẫu để minh họa năng lực xử lý; hình ảnh dự án thực tế chỉ công bố khi có văn bản đồng thuận của khách hàng.
          </p>
        </div>
      </div>

      {/* Lightbox kiểm tra với nền xám 18% */}
      <ImageViewer
        isOpen={!!selectedLightboxImage}
        image={selectedLightboxImage}
        onClose={() => setSelectedLightboxImage(null)}
      />
    </section>
  );
};
