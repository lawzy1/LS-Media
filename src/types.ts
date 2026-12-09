/**
 * Định nghĩa kiểu dữ liệu nền tảng cho LS Media
 * Bao gồm các thực thể cốt lõi: Tuyến đường, Vai trò người dùng, Dịch vụ, Đơn hàng, Dự án và Cấu hình thương hiệu.
 */

export type AppRoute =
  | '/'
  | '/dich-vu'
  | '/du-an'
  | '/bang-gia'
  | '/pricing'
  | '/pricing/price'
  | '/pricing/company-profile'
  | '/company-profile'
  | '/pricing/company-portfolio'
  | '/pricing/brochure'
  | '/brochure'
  | '/ve-chung-toi'
  | '/lien-he'
  | '/khach-hang'
  | '/nhan-vien'
  | '/doi-tac'
  | '/quan-tri'
  | '/he-thong-thiet-ke'
  | string; // Cho phép route động như /dich-vu/phoi-canh-3d và /du-an/proj-01

export interface BrandIdentityConfig {
  logoLightBg: string | null;
  logoDarkBg: string | null;
  logoChampagneMonochrome: string | null;
  primaryBrandColor: string | null;
  buttonContrastColor: string;
  isBrandColorVerified: boolean;
  paletteNote: string;
  proposedPalette: {
    ink: string;
    graphite: string;
    warmWhite: string;
    ivory: string;
    champagne: string;
    champagneLight: string;
    goldDeep: string;
  };
}

export type UserRole = 'public' | 'client' | 'staff' | 'partner' | 'admin';

export type ClientSegment =
  | 'developer' // Đơn vị phát triển dự án
  | 'architect' // Kiến trúc sư
  | 'brokerage' // Công ty môi giới
  | 'photographer' // Nhiếp ảnh gia bất động sản
  | 'media_agency'; // Đơn vị truyền thông thuê ngoài

export type ServiceCategory =
  | '3d_artist' // Phối cảnh 3D / Artist impression
  | 'photo_retouch' // Hậu kỳ ảnh chụp
  | 'virtual_staging' // Dàn dựng nội thất ảo
  | 'interior_styling' // Tư vấn & phong cách nội thất
  | 'renovation_simulation' // Mô phỏng cải tạo
  | 'floorplans' // Mặt bằng 2D/3D
  | 'video_animation'; // Hậu kỳ video & hoạt ảnh

export interface ServiceItem {
  id: string;
  name: string;
  slug: string;
  category: ServiceCategory;
  shortDesc: string;
  fullDesc: string;
  targetSegments: ClientSegment[];
  isFeatured: boolean;
  isConfirmed: boolean;
  isEnabled: boolean;
  priceDisplay: string;
  turnaroundDisplay: string;
  deliverableFormats: string[];
}

export interface ServiceAddon {
  id: string;
  name: string;
  desc: string;
  scopeNote: string;
  pricingNote: string;
}

export interface ServiceFAQ {
  question: string;
  answer: string;
}

export interface ServiceReviewStep {
  stepNumber: string;
  title: string;
  desc: string;
  deliverableAtStep: string;
}

export interface ServiceDetailData {
  id: string;
  slug: string;
  name: string;
  category: ServiceCategory;
  tagline: string;
  heroImage: string;
  benefits: string[];
  
  // Khối chọn nhanh
  suitableFor: string[];
  inputsRequired: string[];
  deliverablesReceived: string[];

  // Bằng chứng thị giác
  comparisonType: 'slider' | 'side_by_side' | 'sequence';
  beforeImage?: string;
  afterImage?: string;
  beforeLabel?: string;
  afterLabel?: string;
  cadImage?: string;
  renderImage?: string;
  specNote?: string;

  // Phạm vi
  scopeIncluded: string[];
  scopeExcluded: string[];

  // Tùy chọn bổ sung (Add-ons)
  addons: ServiceAddon[];

  // Cách tính giá & tiến độ (từ cấu hình chung)
  pricingRules: {
    pricingMethod: string;
    turnaroundTime: string;
    kickoffConditions: string;
    unitClarification?: string;
    slaNote?: string;
  };

  // Quy trình duyệt / sửa
  reviewWorkflow: ServiceReviewStep[];

  // Câu hỏi thường gặp
  faqs: ServiceFAQ[];

  // Dịch vụ liên quan (tối đa 2 mục)
  relatedServiceIds: string[];
}

export type PropertyType =
  | 'apartment' // Căn hộ
  | 'villa' // Biệt thự
  | 'townhouse' // Nhà phố
  | 'penthouse' // Penthouse
  | 'commercial' // Thương mại / Phức hợp
  | 'historical'; // Bất động sản lịch sử / Di sản

export interface ProjectDetailData {
  id: string;
  title: string;
  serviceCategory: ServiceCategory;
  serviceLabel: string;
  propertyType: PropertyType;
  propertyTypeLabel: string;
  locationTag: string; // VD: Amsterdam (NL)
  clientType: string;
  clientProblem: string; // Bài toán khách hàng
  inputMaterials: string; // Tư liệu đầu vào
  executionProcess: string; // Cách thực hiện
  deliverables: string; // Đầu ra thành phẩm
  mainImage: string;
  comparisonType?: 'slider' | 'side_by_side';
  beforeImage?: string;
  afterImage?: string;
  beforeLabel?: string;
  afterLabel?: string;
  relatedServiceId: string;
  isFeatured: boolean;
  specs: string[];
}

export interface TargetMarket {
  code: 'NL' | 'BE' | 'ES' | 'EUR' | string;
  countryName: string;
  nativeName: string;
  currency: string;
  standardFormats: string[];
  note: string;
}

export type OrderStatus =
  | 'submitted'
  | 'accepted'
  | 'in_production'
  | 'qa_review'
  | 'delivered'
  | 'completed';

export interface OrderActivity {
  id: string;
  timestamp: string;
  actorRole: UserRole;
  actorName: string;
  actionText: string;
}

export interface PricingSnapshotItem {
  serviceId: string;
  serviceName: string;
  unit: string;
  quantity: number;
  rateType: 'fixed' | 'from' | 'quote_required';
  unitPriceEstimate?: number;
  isQuoteRequired: boolean;
  selectedAddonNames: string[];
  scopeSummary: string;
  revisionPolicy: string;
}

export interface OrderPricingSnapshot {
  version: string;
  frozenAt: string;
  currency: string;
  vatRule: string;
  items: PricingSnapshotItem[];
  subtotalEstimate?: number;
  hasUnquotedItems: boolean;
}

export interface ConfiguredPackageItem {
  serviceId: string;
  quantity: number;
  selectedAddonIds: string[];
  notes?: string;
}

export interface ConfiguredPackage {
  bundleName?: string;
  bundleId?: string;
  items: ConfiguredPackageItem[];
  savedAt?: string;
}

export interface ClientProject {
  id: string;
  code: string;
  name: string;
  address: string;
  targetMarket: 'NL' | 'BE' | 'ES';
  clientCompany: string;
  orderIds: string[];
  status: 'active' | 'completed' | 'archived';
  styleGuideId?: string;
  createdAt: string;
}

export interface ClientQuote {
  id: string;
  quoteCode: string;
  orderId?: string;
  projectId?: string;
  projectName: string;
  version: string;
  status: 'pending_approval' | 'approved' | 'declined' | 'revision_requested' | 'expired';
  validUntil: string;
  scopeSummary: string[];
  pendingClarifications: string[];
  subtotalEUR: number;
  vatNote: string;
  createdAt: string;
}

export interface ClientStyleGuide {
  id: string;
  version: string;
  title: string;
  updatedAt: string;
  sampleImageUrls: string[];
  lightingAndColorPreference: string;
  windowPullStyle: string;
  namingConvention: string;
  outputResolutions: string[];
  forbiddenEdits: string[];
  isDefault: boolean;
}

export interface ClientMember {
  id: string;
  name: string;
  email: string;
  role: 'owner' | 'manager' | 'contributor' | 'finance';
  status: 'active' | 'pending_invite' | 'expired' | 'revoked';
  projectScope: 'all' | string[]; // 'all' hoặc mảng projectId
  permissions: {
    canOrder: boolean;
    canApprove: boolean;
    canViewBilling: boolean;
  };
  invitedAt?: string;
  expiresAt?: string;
}

export interface ClientInvoice {
  id: string;
  invoiceNumber: string;
  orderId: string;
  orderCode: string;
  projectName: string;
  amountEUR: number;
  vatRule: string;
  status: 'paid' | 'unpaid' | 'overdue';
  issuedDate: string;
  dueDate: string;
  isSampleData?: boolean;
}

export interface Order {
  id: string;
  orderCode: string;
  projectName: string;
  clientCompany: string;
  clientContact: string;
  clientSegment: ClientSegment;
  targetMarket: 'NL' | 'BE' | 'ES';
  serviceIds: string[];
  status: OrderStatus;
  estimatedDelivery: string;
  assignedStaff?: string;
  assignedPartner?: string;
  revisionRound: number;
  totalAssets: number;
  deliveredAssets?: number; // Số sản phẩm đã giao (ví dụ "Đã giao 8/20 sản phẩm")
  projectId?: string; // Dự án chứa đơn hàng
  paymentStatus?: 'unpaid' | 'paid' | 'partial' | 'pending_quote';
  actionRequired?: 'missing_files' | 'approve_quote' | 'review_previews' | 'payment_due' | 'none';
  styleGuideId?: string;
  styleGuideVersionApplied?: string; // Bản hướng dẫn phong cách đã chốt cho đơn này
  createdAt?: string;
  internalNote?: string;
  activities: OrderActivity[];
  pricingSnapshot?: OrderPricingSnapshot;
  isSampleData?: boolean;
}

export interface BrandConfig {
  brandName: string;
  tagline: string;
  positioningStatement: string;
  disclaimers: {
    noArchitectureDesign: string;
    noFieldSurvey: string;
    noGlobalShooting: string;
    prototypeNotice: string;
  };
  supportedMarkets: TargetMarket[];
}

export type InquiryStatus = 'new' | 'replied' | 'closed';

export interface InquiryMessage {
  id: string;
  senderType: 'customer' | 'admin';
  senderName: string;
  senderEmail: string;
  content: string;
  timestamp: string;
  status?: 'delivered' | 'sent' | 'failed';
  errorMessage?: string;
}

export interface Inquiry {
  id: string;
  inquiryCode: string;
  customerName: string;
  company?: string;
  email: string;
  phone?: string;
  recipient: 'thomas' | 'lin';
  services: string[];
  desiredTimeline: string;
  message: string;
  fileLink?: string;
  status: InquiryStatus;
  isRead: boolean;
  createdAt: string;
  updatedAt: string;
  lastActivityAt: string;
  messages: InquiryMessage[];
}
