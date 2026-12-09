/**
 * Nguồn dữ liệu bảng giá và cấu hình gói của LS Media
 * Tuân thủ nghiêm ngặt nguyên tắc:
 * 1. Ba mô hình bán (không phải 3 mức chất lượng)
 * 2. Hiện tại chưa có giá thật: Hiển thị "Liên hệ báo giá".
 * 3. Nếu kiểm thử tính toán, ghi rõ "Giá minh họa, không phải báo giá LS Media".
 * 4. Thuế: B2B EU Reverse Charge (chưa bao gồm VAT).
 * 5. Phiên bản và ngày hiệu lực cụ thể.
 */

export interface PricingModelInfo {
  id: 'deliverable' | 'project' | 'sla';
  name: string;
  shortDesc: string;
  applicableFor: string;
  pricingLogic: string;
}

export const PRICING_MODELS: PricingModelInfo[] = [
  {
    id: 'deliverable',
    name: '1. Theo sản phẩm (Per Deliverable)',
    shortDesc: 'Công việc tiêu chuẩn hóa với đơn vị tính đo đếm rõ ràng.',
    applicableFor: 'Ảnh chụp đơn lẻ, mặt bằng tầng, từng căn phòng dàn dựng ảo.',
    pricingLogic: 'Tính theo số lượng thành phẩm nghiệm thu đạt chuẩn QA.',
  },
  {
    id: 'project',
    name: '2. Theo dự án (Per Project)',
    shortDesc: 'Cần kiểm tra hồ sơ bản vẽ/kịch bản và gửi dự toán chi tiết.',
    applicableFor: 'Phối cảnh 3D tổ hợp công trình, mô phỏng cải tạo kiến trúc phức tạp.',
    pricingLogic: 'Báo giá trọn gói theo khối lượng công việc, số góc nhìn và giai đoạn phê duyệt.',
  },
  {
    id: 'sla',
    name: '3. Hợp tác định kỳ (SLA Partnership)',
    shortDesc: 'Khung thỏa thuận khối lượng thường xuyên theo tuần hoặc tháng.',
    applicableFor: 'Studio nhiếp ảnh thương mại, công ty môi giới có số lượng nhà niêm yết đều đặn.',
    pricingLogic: 'Mức giá ưu đãi cố định theo hạn mức cam kết (retainer/volume commitment).',
  },
];

export interface DetailedServicePricing {
  serviceId: string;
  serviceName: string;
  category: string;
  primaryModel: 'deliverable' | 'project' | 'sla';
  unit: string;
  rateDisplay: string;
  rateType: 'quote_required' | 'fixed' | 'from';
  benchmarkUnitPrice?: number; // Dùng riêng cho chế độ kiểm thử phép tính nội bộ
  minOrderQuantity: string;
  scopeIncluded: string[];
  scopeExcluded: string[];
  addons: {
    id: string;
    name: string;
    note: string;
    benchmarkPrice?: number;
  }[];
  turnaroundEstimate: string;
  turnaroundKickoffCondition: string;
  revisionPolicy: string;
  vatTreatment: string;
  versionDate: string;
}

export const SERVICE_PRICING_CONFIGS: Record<string, DetailedServicePricing> = {
  'srv-3d-artist': {
    serviceId: 'srv-3d-artist',
    serviceName: 'Phối cảnh 3D & Artist Impression',
    category: 'Phối cảnh 3D',
    primaryModel: 'project',
    unit: 'Góc nhìn kết xuất (Render View / Shot)',
    rateDisplay: 'Liên hệ báo giá theo hồ sơ thiết kế',
    rateType: 'quote_required',
    benchmarkUnitPrice: 280, // Giá minh họa kiểm thử
    minOrderQuantity: '1 góc (căn hộ lẻ) / 3 góc (tổ hợp công trình dự án)',
    scopeIncluded: [
      'Dựng mô hình hình học 3D chuẩn xác từ tệp CAD / Revit / SketchUp',
      'Thiết lập vật liệu thực tế và ánh sáng tự nhiên theo vị trí địa lý Bắc Âu / Nam Âu',
      'Quy trình kiểm duyệt 2 mốc: Chốt khối (Clay) và Duyệt vật liệu / Ánh sáng',
      'Xuất bản tệp hoàn thiện độ phân giải 4K / 8K (sRGB D65 Master)',
    ],
    scopeExcluded: [
      'Chỉnh sửa kết cấu kiến trúc cốt lõi sau khi đã phê duyệt mốc Clay',
      'Sản xuất video chuyển động 3D (thuộc dịch vụ riêng)',
      'Đo đạc hiện trường thực tế',
    ],
    addons: [
      { id: 'addon-3d-dusk', name: 'Góc hoàng hôn / Ban đêm đặc biệt', note: 'Xử lý ánh sáng đèn nội thất và bầu trời đêm', benchmarkPrice: 65 },
      { id: 'addon-3d-12k', name: 'Kết xuất siêu phân giải 12K cho Pano', note: 'Phục vụ in ấn pano mở bán khổ lớn', benchmarkPrice: 90 },
      { id: 'addon-3d-closeup', name: 'Góc cận cảnh vật liệu (Vignette Shot)', note: 'Tôn vinh chi tiết nội thất cao cấp', benchmarkPrice: 120 },
    ],
    turnaroundEstimate: '5 – 7 ngày làm việc cho đợt kết xuất đầu tiên',
    turnaroundKickoffCondition: 'Tính từ thời điểm tiếp nhận đủ hồ sơ bản vẽ CAD hoàn chỉnh và xác nhận khoản tạm ứng.',
    revisionPolicy: 'Bao gồm 02 vòng chỉnh sửa hoàn thiện theo đúng phạm vi kịch bản ban đầu. Các thay đổi sau khi chốt nghiệm thu tính theo giờ kỹ thuật.',
    vatTreatment: 'Chưa bao gồm VAT (Áp dụng cơ chế Reverse Charge B2B theo chỉ thị 2006/112/EC của EU).',
    versionDate: 'Phiên bản 2026.1 • Hiệu lực từ 01/01/2026',
  },

  'srv-photo-retouch': {
    serviceId: 'srv-photo-retouch',
    serviceName: 'Hậu kỳ ảnh bất động sản chuyên sâu',
    category: 'Hậu kỳ ảnh',
    primaryModel: 'deliverable',
    unit: 'Ảnh thành phẩm (Final Master Image)',
    rateDisplay: 'Liên hệ báo giá theo khối lượng lô',
    rateType: 'quote_required',
    benchmarkUnitPrice: 1.8, // Giá minh họa kiểm thử
    minOrderQuantity: '15 ảnh / một bất động sản',
    scopeIncluded: [
      'Hòa trộn đa phơi sáng thủ công (Manual Exposure Blending / HDR tinh chỉnh)',
      'Căn chỉnh chuẩn phương vị thẳng đứng 2 điểm tụ (Verticals Alignment)',
      'Thay bầu trời xanh tự nhiên theo khí hậu vùng và khử lóa ô cửa kính',
      'Đồng bộ tông màu thương hiệu riêng của nhiếp ảnh gia (Style Guide)',
      'Xuất chuẩn kép: sRGB cho web (Funda/Immoweb/Idealista) & AdobeRGB cho in ấn',
    ],
    scopeExcluded: [
      'Xóa bỏ kết cấu kiến trúc hoặc khuyết tật vĩnh viễn của công trình',
      'Chèn ghép nội thất ảo 3D (thuộc dịch vụ Virtual Staging)',
      'Đổi màu sơn tường toàn bộ căn nhà',
    ],
    addons: [
      { id: 'addon-retouch-dusk', name: 'Chuyển cảnh hoàng hôn (Virtual Twilight / Day-to-Dusk)', note: 'Biến ảnh chụp ban ngày thành hoàng hôn ấm cúng', benchmarkPrice: 8 },
      { id: 'addon-retouch-object', name: 'Xóa vật thể phức tạp', note: 'Xóa xe cộ đỗ trước nhà, thùng rác, dây điện chằng chịt', benchmarkPrice: 5 },
      { id: 'addon-retouch-grass', name: 'Làm xanh cỏ sân vườn', note: 'Cân chỉnh thảm cỏ tự nhiên không giả tạo', benchmarkPrice: 3 },
    ],
    turnaroundEstimate: '24 – 48 giờ làm việc cho lô tiêu chuẩn dưới 40 ảnh',
    turnaroundKickoffCondition: 'Tính từ khi tiếp nhận đủ tệp ảnh RAW bracketed và chỉ dẫn phân loại phòng.',
    revisionPolicy: 'Miễn phí chỉnh sửa 01 lần nếu chưa chuẩn tông màu Style Guide đã thống nhất.',
    vatTreatment: 'Chưa bao gồm VAT (B2B EU Reverse Charge).',
    versionDate: 'Phiên bản 2026.1 • Hiệu lực từ 01/01/2026',
  },

  'srv-virtual-staging': {
    serviceId: 'srv-virtual-staging',
    serviceName: 'Dàn dựng nội thất ảo (Virtual Staging)',
    category: 'Dàn dựng ảo',
    primaryModel: 'deliverable',
    unit: 'Không gian phòng (Per Room / Space)',
    rateDisplay: 'Liên hệ báo giá',
    rateType: 'quote_required',
    benchmarkUnitPrice: 28, // Giá minh họa kiểm thử
    minOrderQuantity: '1 phòng',
    scopeIncluded: [
      'Bố trí nội thất ảo 3D tỷ lệ thực tế 1:1 theo phong cách châu Âu (Modern/Scandic/Warm Luxury)',
      'Khớp hướng ánh sáng và đổ bóng chuẩn xác từ cửa sổ tự nhiên',
      'Bàn giao ảnh độ phân giải cao có gắn nhãn minh bạch "Dàn dựng nội thất ảo"',
    ],
    scopeExcluded: [
      'Dọn dẹp hiện trạng phòng bừa bộn quá phức tạp (cần kèm gói Virtual Declutter)',
      'Mô phỏng thay đổi cấu trúc tường, trần, sàn',
    ],
    addons: [
      { id: 'addon-vs-declutter', name: 'Dọn dẹp nội thất cũ hiện trạng (Virtual Decluttering)', note: 'Xóa bỏ đồ đạc cũ trước khi dựng nội thất mới', benchmarkPrice: 12 },
      { id: 'addon-vs-secondstyle', name: 'Phương án nội thất thứ hai cho cùng góc chụp', note: 'Thử nghiệm phong cách đối chiếu cho khách xem', benchmarkPrice: 18 },
    ],
    turnaroundEstimate: '48 giờ làm việc cho mỗi không gian',
    turnaroundKickoffCondition: 'Tính từ thời điểm duyệt góc chụp hiện trạng và phong cách nội thất chỉ định.',
    revisionPolicy: '01 vòng đổi kiểu đồ nội thất theo moodboard thỏa thuận ban đầu.',
    vatTreatment: 'Chưa bao gồm VAT (B2B EU Reverse Charge).',
    versionDate: 'Phiên bản 2026.1 • Hiệu lực từ 01/01/2026',
  },

  'srv-floorplans': {
    serviceId: 'srv-floorplans',
    serviceName: 'Mặt bằng 2D & 3D tiêu chuẩn',
    category: 'Mặt bằng 2D/3D',
    primaryModel: 'deliverable',
    unit: 'Tầng / Mặt bằng căn hộ (Floor / Level)',
    rateDisplay: 'Liên hệ báo giá',
    rateType: 'quote_required',
    benchmarkUnitPrice: 22, // Giá minh họa kiểm thử
    minOrderQuantity: '1 tầng',
    scopeIncluded: [
      'Vẽ lại sơ đồ bố trí mặt bằng từ bản vẽ tay hoặc bản CAD kỹ thuật',
      'Tính toán và hiển thị số đo diện tích tổng (m²)',
      'Ghi chú phân chia phòng đa ngôn ngữ (Tiếng Anh, Tiếng Hà Lan, Tiếng Tây Ban Nha)',
      'Xuất bản tệp vector PDF, PNG nền trong suốt và JPG chất lượng cao',
    ],
    scopeExcluded: [
      'Đo đạc hiện trường hoặc xác nhận pháp lý diện tích địa chính',
      'Bản vẽ kết cấu chịu lực / sơ đồ đường điện nước kỹ thuật',
    ],
    addons: [
      { id: 'addon-fp-3d', name: 'Phiên bản mặt bằng phối cảnh 3D có nội thất', note: 'Trực quan hóa tường cắt và vật liệu sàn', benchmarkPrice: 35 },
      { id: 'addon-fp-custombrand', name: 'Tích hợp logo và màu nhận diện riêng của môi giới', note: 'Chuẩn hóa theo mẫu tài liệu bán hàng của sàn', benchmarkPrice: 5 },
    ],
    turnaroundEstimate: '24 – 48 giờ làm việc',
    turnaroundKickoffCondition: 'Tính từ khi nhận được bản phác thảo có đầy đủ số đo các cạnh tường.',
    revisionPolicy: 'Miễn phí sửa đổi sai sót số đo đối chiếu so với bản phác thảo gốc.',
    vatTreatment: 'Chưa bao gồm VAT (B2B EU Reverse Charge).',
    versionDate: 'Phiên bản 2026.1 • Hiệu lực từ 01/01/2026',
  },

  'srv-renovation': {
    serviceId: 'srv-renovation',
    serviceName: 'Mô phỏng cải tạo bất động sản',
    category: 'Mô phỏng cải tạo',
    primaryModel: 'project',
    unit: 'Phương án cải tạo (Simulation Concept)',
    rateDisplay: 'Liên hệ báo giá theo yêu cầu',
    rateType: 'quote_required',
    benchmarkUnitPrice: 75, // Giá minh họa kiểm thử
    minOrderQuantity: '1 không gian / khu vực',
    scopeIncluded: [
      'Mô phỏng thay đổi màu sơn tường, lát sàn gỗ/gạch mới, nâng cấp hệ tủ bếp hoặc cải tạo mặt tiền',
      'Gắn nhãn minh bạch "Phương án minh họa cải tạo" để bảo vệ môi giới',
      'Xuất ảnh Before/After đối chiếu cùng góc chụp',
    ],
    scopeExcluded: [
      'Thẩm định kết cấu chịu lực xây dựng thực tế',
      'Lập dự toán chi phí vật tư thi công xây dựng',
    ],
    addons: [
      { id: 'addon-reno-video', name: 'Hoạt ảnh trượt Before/After dạng video', note: 'Thích hợp đăng Reels/TikTok hoặc trình chiếu', benchmarkPrice: 40 },
    ],
    turnaroundEstimate: '3 – 5 ngày làm việc',
    turnaroundKickoffCondition: 'Tính từ khi tiếp nhận ảnh hiện trạng phân giải cao và danh mục vật liệu muốn mô phỏng.',
    revisionPolicy: '01 vòng điều chỉnh màu sắc và vật liệu hoàn thiện.',
    vatTreatment: 'Chưa bao gồm VAT (B2B EU Reverse Charge).',
    versionDate: 'Phiên bản 2026.1 • Hiệu lực từ 01/01/2026',
  },

  'srv-video-animation': {
    serviceId: 'srv-video-animation',
    serviceName: 'Hậu kỳ video & Hoạt ảnh từ phối cảnh 3D',
    category: 'Video & Hoạt ảnh',
    primaryModel: 'project',
    unit: 'Thước phim / Video clip (Clip / Video)',
    rateDisplay: 'Liên hệ báo giá theo storyboard',
    rateType: 'quote_required',
    benchmarkUnitPrice: 350, // Giá minh họa kiểm thử
    minOrderQuantity: '1 video clip',
    scopeIncluded: [
      'Thiết lập quỹ đạo chuyển động camera 3D mượt mà qua các không gian kiến trúc',
      'Cân chỉnh màu sắc chuẩn điện ảnh và tích hợp nhạc nền có bản quyền thương mại',
      'Bàn giao video 4K 60fps và phiên bản video dọc tối ưu cho mạng xã hội',
    ],
    scopeExcluded: [
      'Quay phim hiện trường thực tế tại dự án',
      'Dựng lại mô hình 3D từ đầu (cần kết hợp gói Phối cảnh 3D)',
    ],
    addons: [
      { id: 'addon-vid-voice', name: 'Lồng tiếng chuyên nghiệp (Voice-over EN / NL)', note: 'Giọng đọc bản quyền giới thiệu dự án', benchmarkPrice: 85 },
    ],
    turnaroundEstimate: '7 – 14 ngày làm việc tùy độ dài kịch bản',
    turnaroundKickoffCondition: 'Tính từ thời điểm duyệt kịch bản khung hình và hoàn thiện mô hình 3D.',
    revisionPolicy: 'Duyệt theo 2 giai đoạn: Bản dựng nhịp chuyển động (Animatic) và Bản kết xuất màu cuối.',
    vatTreatment: 'Chưa bao gồm VAT (B2B EU Reverse Charge).',
    versionDate: 'Phiên bản 2026.1 • Hiệu lực từ 01/01/2026',
  },
};

export interface SuggestedBundle {
  id: string;
  name: string;
  targetRole: string;
  badge: string;
  description: string;
  items: {
    serviceId: string;
    serviceName: string;
    defaultQuantity: number;
    unit: string;
    addonIds?: string[];
  }[];
  explanation: string;
}

export const SUGGESTED_BUNDLES: SuggestedBundle[] = [
  {
    id: 'bundle-listing-suite',
    name: 'Bộ hình ảnh cho một bất động sản (Listing Suite)',
    targetRole: 'Công ty môi giới & Chuyên viên kinh doanh',
    badge: 'Phổ biến cho niêm yết',
    description: 'Tổ hợp tài liệu thị giác trọn gói để chuẩn bị một tin đăng tiêu chuẩn trên Funda, Immoweb hoặc Idealista.',
    items: [
      {
        serviceId: 'srv-photo-retouch',
        serviceName: 'Hậu kỳ ảnh bất động sản chuyên sâu',
        defaultQuantity: 20,
        unit: 'Ảnh',
      },
      {
        serviceId: 'srv-floorplans',
        serviceName: 'Mặt bằng 2D & 3D tiêu chuẩn',
        defaultQuantity: 1,
        unit: 'Mặt bằng căn hộ',
      },
      {
        serviceId: 'srv-virtual-staging',
        serviceName: 'Dàn dựng nội thất ảo',
        defaultQuantity: 2,
        unit: 'Phòng (Phòng khách & Phòng ngủ)',
      },
    ],
    explanation: 'Tổ hợp dịch vụ gồm xử lý ảnh hiện trạng, mặt bằng phân chia phòng và nội thất ảo khơi gợi tiềm năng không gian. Không tự áp dụng giảm giá khi chưa có quy tắc kinh doanh.',
  },
  {
    id: 'bundle-project-3d',
    name: 'Bộ phối cảnh cho dự án (Project 3D Suite)',
    targetRole: 'Chủ đầu tư & Văn phòng Kiến trúc sư',
    badge: 'Chuyên sâu dự án',
    description: 'Bộ tài liệu phối cảnh Artist Impression toàn diện phục vụ chiến dịch mở bán và truyền thông tiền khởi công.',
    items: [
      {
        serviceId: 'srv-3d-artist',
        serviceName: 'Phối cảnh 3D ngoại thất (Ngày & Hoàng hôn)',
        defaultQuantity: 3,
        unit: 'Góc nhìn',
        addonIds: ['addon-3d-dusk'],
      },
      {
        serviceId: 'srv-3d-artist',
        serviceName: 'Phối cảnh 3D nội thất căn mẫu',
        defaultQuantity: 2,
        unit: 'Góc nhìn',
      },
      {
        serviceId: 'srv-floorplans',
        serviceName: 'Mặt bằng phối cảnh 3D',
        defaultQuantity: 1,
        unit: 'Mặt bằng tầng điển hình',
        addonIds: ['addon-fp-3d'],
      },
    ],
    explanation: 'Tổ hợp phối cảnh từ ngoại thất công trình đến nội thất căn mẫu, tái hiện trung thực ngôn ngữ thiết kế từ bản vẽ kiến trúc.',
  },
  {
    id: 'bundle-sla-partner',
    name: 'Hợp tác sản xuất thường xuyên (SLA Retainer)',
    targetRole: 'Nhiếp ảnh gia BĐS & Mạng lưới môi giới',
    badge: 'Cam kết định kỳ',
    description: 'Quy trình sản xuất cố định theo tuần hoặc tháng với điều phối viên chuyên trách và cam kết thời gian bàn giao.',
    items: [
      {
        serviceId: 'srv-photo-retouch',
        serviceName: 'Hậu kỳ ảnh khối lượng lớn (Cam kết theo tháng)',
        defaultQuantity: 80,
        unit: 'Ảnh / tháng',
      },
      {
        serviceId: 'srv-floorplans',
        serviceName: 'Vẽ mặt bằng định kỳ',
        defaultQuantity: 4,
        unit: 'Mặt bằng / tháng',
      },
    ],
    explanation: 'Dành cho đối tác có sản lượng đều đặn, lưu giữ mẫu màu thương hiệu riêng và được ưu tiên xử lý trong các ca làm việc.',
  },
];
