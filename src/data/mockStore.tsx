import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  ServiceItem,
  Order,
  UserRole,
  AppRoute,
  ClientSegment,
  ConfiguredPackage,
  OrderPricingSnapshot,
  ClientProject,
  ClientQuote,
  ClientStyleGuide,
  ClientMember,
  ClientInvoice,
  Inquiry,
  InquiryMessage,
  InquiryStatus,
} from '../types';
import {
  seedInitialDataIfEmpty,
  subscribeProjects,
  subscribeOrders,
  subscribeQuotes,
  subscribeStyleGuide,
  subscribeMembers,
  subscribeInvoices,
  subscribeServices,
  subscribePackage,
  subscribeInquiries,
  saveProjectToCloud,
  saveOrderToCloud,
  updateOrderInCloud,
  updateQuoteStatusInCloud,
  saveStyleGuideToCloud,
  saveMemberToCloud,
  updateMemberInCloud,
  saveServiceToCloud,
  savePackageToCloud,
  saveInquiryToCloud,
  updateInquiryInCloud,
} from '../lib/firestoreSync';
import { SERVICE_PRICING_CONFIGS } from './pricingConfig';
import {
  INITIAL_PROJECTS,
  INITIAL_QUOTES,
  INITIAL_STYLE_GUIDE,
  INITIAL_MEMBERS,
  INITIAL_INVOICES,
  CLIENT_ORGANIZATIONS,
} from './clientPortalData';

// Standard verified services for LS Media
export const INITIAL_SERVICES: ServiceItem[] = [
  {
    id: 'srv-photo-retouch',
    name: 'Photo & video editing',
    slug: 'photo-video-editing',
    category: 'photo_retouch',
    shortDesc: 'High-volume HDR photo retouching, window balancing, and video reels.',
    fullDesc: 'Complete visual editing for property marketing: manual HDR exposure blending, window pull balancing, architectural vertical alignment, cinematic walkthroughs, and 9:16 vertical social reels.',
    targetSegments: ['photographer', 'brokerage', 'media_agency'],
    isFeatured: true,
    isConfirmed: true,
    isEnabled: true,
    priceDisplay: '€1.50 / photo • €65 / video',
    turnaroundDisplay: '24h photo • 48h video',
    deliverableFormats: ['Web-Ready JPG (sRGB)', 'Hi-Res Print JPG', '4K 16:9 Master MP4', '9:16 Vertical Reel'],
  },
  {
    id: 'srv-3d-artist',
    name: '3D rendering',
    slug: '3d-rendering',
    category: '3d_artist',
    shortDesc: 'Photorealistic architectural interior and exterior visuals from your plans.',
    fullDesc: 'Photorealistic architectural interior and exterior renderings crafted directly from your CAD drawings, BIM models, and floor plans with authentic lighting and material textures.',
    targetSegments: ['developer', 'architect', 'media_agency'],
    isFeatured: true,
    isConfirmed: true,
    isEnabled: true,
    priceDisplay: '€44.95 / image',
    turnaroundDisplay: '3 - 5 business days',
    deliverableFormats: ['Ultra-HD TIFF', '4K JPG', 'Layered PSD'],
  },
  {
    id: 'srv-video-animation',
    name: 'Architectural animation video',
    slug: 'video-editing',
    category: 'video_animation',
    shortDesc: 'Smooth 3D motion walkthroughs, flythroughs, and engaging social reels.',
    fullDesc: 'Cinematic 3D animation videos, architectural flythroughs, and engaging short-form social reels created to showcase luxury residences and master developments.',
    targetSegments: ['developer', 'architect', 'media_agency'],
    isFeatured: true,
    isConfirmed: true,
    isEnabled: true,
    priceDisplay: '€350 / animation sequence',
    turnaroundDisplay: '5 - 7 business days',
    deliverableFormats: ['4K UHD MP4', 'ProRes Master', 'Vertical 9:16 Social Reel'],
  },
  {
    id: 'srv-floorplans',
    name: 'Floorplan (Coming soon)',
    slug: 'floorplans',
    category: 'floorplans',
    shortDesc: 'This service is currently in development.',
    fullDesc: 'Accurate and aesthetically clean 2D and 3D floor plans redrawn from rough sketches, blueprints, or Matterport scans with clear dimensions and room labels.',
    targetSegments: ['brokerage', 'developer', 'architect'],
    isFeatured: false,
    isConfirmed: false,
    isEnabled: true,
    priceDisplay: 'Coming soon',
    turnaroundDisplay: 'In development',
    deliverableFormats: ['Vector PDF', 'Transparent PNG', 'Hi-Res JPG'],
  },
  {
    id: 'srv-interior-styling',
    name: 'Interior design/ Home styling (Coming soon)',
    slug: 'interiorstyling',
    category: 'interior_styling',
    shortDesc: 'This service is currently in development.',
    fullDesc: 'Curated furniture moodboards, material textures, paint swatches, and room layout styling advice to create cohesive, elevated spaces for listing or 3D production.',
    targetSegments: ['developer', 'brokerage', 'architect'],
    isFeatured: false,
    isConfirmed: false,
    isEnabled: true,
    priceDisplay: 'Coming soon',
    turnaroundDisplay: 'In development',
    deliverableFormats: ['Styling Moodboard PDF', 'Furniture Palette Guide', 'High-Res Comp JPG'],
  },
  {
    id: 'srv-photo-videography',
    name: 'Photo & videography (Coming soon)',
    slug: 'photo-videography',
    category: 'photo_retouch',
    shortDesc: 'This service is currently in development.',
    fullDesc: 'On-site professional real estate photography and drone videography services for residential and commercial listings.',
    targetSegments: ['brokerage', 'developer', 'photographer'],
    isFeatured: false,
    isConfirmed: false,
    isEnabled: true,
    priceDisplay: 'Coming soon',
    turnaroundDisplay: 'In development',
    deliverableFormats: ['RAW Brackets', 'Master Video Footage'],
  },
];

// Sample orders in English
export const INITIAL_ORDERS: Order[] = [
  {
    id: 'ord-001',
    orderCode: 'LSM-2026-0089',
    projectName: 'De Keizer Canal Residences',
    clientCompany: 'VanderBerg Real Estate B.V. [Demo]',
    clientContact: 'Lars van den Berg (Rotterdam)',
    clientSegment: 'developer',
    targetMarket: 'NL',
    serviceIds: ['srv-3d-artist', 'srv-floorplans'],
    status: 'in_production',
    estimatedDelivery: '2026-09-18',
    assignedStaff: 'LSM Production Lead',
    assignedPartner: 'Studio Alpha 3D Team',
    revisionRound: 1,
    totalAssets: 20,
    deliveredAssets: 8,
    projectId: 'prj-01',
    paymentStatus: 'paid',
    actionRequired: 'review_previews',
    styleGuideId: 'sg-default',
    styleGuideVersionApplied: 'v2.3 (Signed 12/09/2026)',
    createdAt: '2026-09-12 09:30',
    internalNote: 'Autumn lighting requested with handmade red brick textures. Batch 1 of 8 renders delivered for review.',
    activities: [
      {
        id: 'act-1',
        timestamp: '2026-09-12 09:30',
        actorRole: 'client',
        actorName: 'VanderBerg Real Estate B.V.',
        actionText: 'Initiated 3D rendering order for 4 exterior angles and 16 floor plans.',
      },
      {
        id: 'act-2',
        timestamp: '2026-09-12 11:15',
        actorRole: 'staff',
        actorName: 'LSM Lead',
        actionText: 'Reviewed CAD input files, verified specifications, assigned to Studio Alpha.',
      },
      {
        id: 'act-3',
        timestamp: '2026-09-14 16:00',
        actorRole: 'partner',
        actorName: 'Studio Alpha 3D Team',
        actionText: 'Delivered batch 1 (8/20 files) for client preview and feedback.',
      },
    ],
    isSampleData: true,
  },
  {
    id: 'ord-002',
    orderCode: 'LSM-2026-0092',
    projectName: 'Son Vida Hillside Villa',
    clientCompany: 'VanderBerg Living Southern Europe S.L. [Demo]',
    clientContact: 'Mateo Morales (Palma de Mallorca)',
    clientSegment: 'brokerage',
    targetMarket: 'ES',
    serviceIds: ['srv-photo-retouch', 'srv-virtual-staging'],
    status: 'in_production',
    estimatedDelivery: '2026-09-16',
    assignedStaff: 'LSM QA Reviewer',
    assignedPartner: 'Retouch Pro Team',
    revisionRound: 0,
    totalAssets: 14,
    deliveredAssets: 0,
    projectId: 'prj-02',
    paymentStatus: 'unpaid',
    actionRequired: 'payment_due',
    styleGuideId: 'sg-default',
    styleGuideVersionApplied: 'v2.3',
    createdAt: '2026-09-13 14:20',
    internalNote: 'Warm Mediterranean natural daylight balance and virtual staging for two living suites.',
    activities: [
      {
        id: 'act-4',
        timestamp: '2026-09-13 14:20',
        actorRole: 'client',
        actorName: 'VanderBerg Living Southern Europe S.L.',
        actionText: 'Uploaded 14 RAW bracket sets with virtual staging brief.',
      },
      {
        id: 'act-5',
        timestamp: '2026-09-13 15:00',
        actorRole: 'staff',
        actorName: 'LSM QA Reviewer',
        actionText: 'Confirmed resolution criteria and routed to photo retouching team.',
      },
    ],
    isSampleData: true,
  },
  {
    id: 'ord-003',
    orderCode: 'LSM-2026-0095',
    projectName: 'Les Terrasses du Canal',
    clientCompany: 'VanderBerg Real Estate B.V. [Demo]',
    clientContact: 'Céline Dumont (Brussels)',
    clientSegment: 'architect',
    targetMarket: 'BE',
    serviceIds: ['srv-3d-artist'],
    status: 'submitted',
    estimatedDelivery: '2026-09-22',
    assignedStaff: 'Pending assignment',
    assignedPartner: 'Scheduling',
    revisionRound: 0,
    totalAssets: 4,
    deliveredAssets: 0,
    projectId: 'prj-03',
    paymentStatus: 'pending_quote',
    actionRequired: 'approve_quote',
    styleGuideId: 'sg-default',
    styleGuideVersionApplied: 'v2.2',
    createdAt: '2026-09-14 08:45',
    internalNote: 'SketchUp 3D file with Belgian contemporary moodboard. Awaiting client quote approval.',
    activities: [
      {
        id: 'act-6',
        timestamp: '2026-09-14 08:45',
        actorRole: 'client',
        actorName: 'VanderBerg Real Estate B.V.',
        actionText: 'Requested quote and turnaround confirmation for 4 exterior perspectives.',
      },
    ],
    isSampleData: true,
  },
  {
    id: 'ord-004',
    orderCode: 'LSM-2026-0078',
    projectName: 'Prinsengracht Canal Penthouse',
    clientCompany: 'VanderBerg Real Estate B.V. [Demo]',
    clientContact: 'Thijs de Boer (Amsterdam)',
    clientSegment: 'photographer',
    targetMarket: 'NL',
    serviceIds: ['srv-photo-retouch'],
    status: 'completed',
    estimatedDelivery: '2026-09-10',
    assignedStaff: 'LSM QA Reviewer',
    assignedPartner: 'Retouch Pro Team',
    revisionRound: 1,
    totalAssets: 25,
    deliveredAssets: 25,
    projectId: 'prj-01',
    paymentStatus: 'paid',
    actionRequired: 'none',
    styleGuideId: 'sg-default',
    styleGuideVersionApplied: 'v2.1',
    createdAt: '2026-09-08 10:00',
    internalNote: 'High-end photo series approved and archived in Funda listing format.',
    activities: [
      {
        id: 'act-7',
        timestamp: '2026-09-08 10:00',
        actorRole: 'client',
        actorName: 'VanderBerg Real Estate B.V.',
        actionText: 'Uploaded 25 raw exposures for canal-front listing.',
      },
      {
        id: 'act-8',
        timestamp: '2026-09-09 17:30',
        actorRole: 'staff',
        actorName: 'LSM QA Lead',
        actionText: 'Delivered final balanced images after vertical alignment and oak floor tone matching.',
      },
      {
        id: 'act-9',
        timestamp: '2026-09-10 11:00',
        actorRole: 'client',
        actorName: 'VanderBerg Real Estate B.V.',
        actionText: 'Approved deliverables and closed order.',
      },
    ],
    isSampleData: true,
  },
];

export interface ContactPrefill {
  topic?: string;
  segment?: ClientSegment;
  serviceId?: string;
  initialMessage?: string;
  recipient?: 'thomas' | 'lin' | 'general' | string;
}

export const INITIAL_INQUIRIES: Inquiry[] = [
  {
    id: 'inq-001',
    inquiryCode: 'INQ-2026-0042',
    customerName: 'Lars van den Berg',
    company: 'VanderBerg Real Estate B.V.',
    email: 'lars@vanderberg-re.nl',
    phone: '+31 10 492 8810',
    recipient: 'thomas',
    services: ['Photo & Video Editing', '3D Renderings'],
    desiredTimeline: '24h turnaround (urgent listing)',
    message: 'We have 24 high-end canal house photos needing manual HDR balancing, window pull corrections, and 2 exterior dusk 3D perspectives for our Keizersgracht development in Amsterdam. Can we initiate with 24h turnaround for the photos?',
    fileLink: 'https://drive.google.com/drive/folders/1aBcDeFgHiJkLmNoPqRsTuVwXyZ_demo',
    status: 'new',
    isRead: false,
    createdAt: '2026-09-18 10:15',
    updatedAt: '2026-09-18 10:15',
    lastActivityAt: '2026-09-18 10:15',
    messages: [
      {
        id: 'msg-001-1',
        senderType: 'customer',
        senderName: 'Lars van den Berg',
        senderEmail: 'lars@vanderberg-re.nl',
        content: 'We have 24 high-end canal house photos needing manual HDR balancing, window pull corrections, and 2 exterior dusk 3D perspectives for our Keizersgracht development in Amsterdam. Can we initiate with 24h turnaround for the photos?',
        timestamp: '2026-09-18 10:15',
        status: 'delivered',
      },
    ],
  },
  {
    id: 'inq-002',
    inquiryCode: 'INQ-2026-0041',
    customerName: 'Mateo Morales',
    company: 'Palma Living Southern Europe S.L.',
    email: 'mateo@palmaliving.es',
    phone: '+34 610 323 713',
    recipient: 'lin',
    services: ['3D Renderings'],
    desiredTimeline: '2–3 working days (3D CGI)',
    message: 'Hola Lin, we need 4 photorealistic interior views of the master suite and open living area for a luxury cliffside villa in Son Vida, Mallorca. We have SketchUp model and material selections ready.',
    fileLink: 'https://www.dropbox.com/sh/palma-son-vida-villa-assets-demo',
    status: 'replied',
    isRead: true,
    createdAt: '2026-09-17 14:30',
    updatedAt: '2026-09-17 16:45',
    lastActivityAt: '2026-09-17 16:45',
    messages: [
      {
        id: 'msg-002-1',
        senderType: 'customer',
        senderName: 'Mateo Morales',
        senderEmail: 'mateo@palmaliving.es',
        content: 'Hola Lin, we need 4 photorealistic interior views of the master suite and open living area for a luxury cliffside villa in Son Vida, Mallorca. We have SketchUp model and material selections ready.',
        timestamp: '2026-09-17 14:30',
        status: 'delivered',
      },
      {
        id: 'msg-002-2',
        senderType: 'admin',
        senderName: 'Lin',
        senderEmail: 'thomas@ls-media.es',
        content: 'Hola Mateo, thank you for reaching out! The Son Vida villa project looks magnificent. We have downloaded the SketchUp model and reviewed the stone and timber palette. We can deliver the first draft previews within 2–3 working days.\n\nBest regards,\nLin — Co-Founder & Head of Creative team, LS Media',
        timestamp: '2026-09-17 16:45',
        status: 'sent',
      },
    ],
  },
  {
    id: 'inq-003',
    inquiryCode: 'INQ-2026-0039',
    customerName: 'Sophie Laurent',
    company: 'Atelier Laurent Architectes',
    email: 'sophie.laurent@atelier-laurent.be',
    phone: '+32 2 511 88 20',
    recipient: 'thomas',
    services: ['Architectural Animation'],
    desiredTimeline: 'Standard project timeline',
    message: 'Inquiring about 45-second 4K walkthrough animation for the Brussels Canal cultural renovation proposal. What CAD formats do you accept, and can we schedule a brief video call?',
    fileLink: 'https://wetransfer.com/downloads/brussels-canal-specs-demo',
    status: 'closed',
    isRead: true,
    createdAt: '2026-09-15 09:20',
    updatedAt: '2026-09-16 11:00',
    lastActivityAt: '2026-09-16 11:00',
    messages: [
      {
        id: 'msg-003-1',
        senderType: 'customer',
        senderName: 'Sophie Laurent',
        senderEmail: 'sophie.laurent@atelier-laurent.be',
        content: 'Inquiring about 45-second 4K walkthrough animation for the Brussels Canal cultural renovation proposal. What CAD formats do you accept, and can we schedule a brief video call?',
        timestamp: '2026-09-15 09:20',
        status: 'delivered',
      },
      {
        id: 'msg-003-2',
        senderType: 'admin',
        senderName: 'Thomas',
        senderEmail: 'thomas@ls-media.es',
        content: 'Dear Sophie,\n\nThank you for considering LS Media. We accept Rhino, Revit, SketchUp, and 3ds Max files directly. I will send a calendar invite for our video call tomorrow at 14:00 CET.\n\nWarm regards,\nThomas — Co-Founder & Business Director, LS Media',
        timestamp: '2026-09-15 11:10',
        status: 'sent',
      },
      {
        id: 'msg-003-3',
        senderType: 'customer',
        senderName: 'Sophie Laurent',
        senderEmail: 'sophie.laurent@atelier-laurent.be',
        content: 'Perfect Thomas, received the invite and looking forward to our call tomorrow. Thank you!',
        timestamp: '2026-09-15 11:45',
        status: 'delivered',
      },
    ],
  },
];

interface MockStoreContextType {
  services: ServiceItem[];
  orders: Order[];
  projects: ClientProject[];
  quotes: ClientQuote[];
  styleGuide: ClientStyleGuide;
  members: ClientMember[];
  invoices: ClientInvoice[];
  inquiries: Inquiry[];
  selectedInquiryId: string | null;
  adminUser: { email: string; name: string; isAuthenticated: boolean } | null;
  activeOrgId: string;
  userPermissions: {
    canOrder: boolean;
    canApprove: boolean;
    canViewBilling: boolean;
    role: 'owner' | 'manager' | 'contributor' | 'finance';
    name: string;
    email: string;
  };
  currentRole: UserRole;
  currentRoute: AppRoute;
  contactPrefill: ContactPrefill | null;
  configuredPackage: ConfiguredPackage | null;
  cloudSyncStatus: 'connected' | 'syncing' | 'offline';
  lastSyncedAt: string | null;
  isQuoteModalOpen: boolean;
  quoteModalService?: string;
  quoteModalNote?: string;
  openQuoteModal: (serviceName?: string, initialNote?: string) => void;
  closeQuoteModal: () => void;
  setCurrentRole: (role: UserRole) => void;
  setCurrentRoute: (route: AppRoute) => void;
  setContactPrefill: (prefill: ContactPrefill | null) => void;
  saveConfiguredPackage: (pkg: ConfiguredPackage) => void;
  navigateToContactWithContext: (prefill: ContactPrefill) => void;
  navigateToServiceSection: (sectionId: string) => void;
  toggleServiceEnabled: (serviceId: string) => void;
  toggleServiceConfirmed: (serviceId: string) => void;
  updateOrderStatus: (orderId: string, newStatus: Order['status'], actorNote: string) => void;
  addNewMockOrder: (order: Partial<Order>) => void;
  reorderMockOrder: (sourceOrder: Order, confirmedFile: string) => void;
  setActiveOrgId: (id: string) => void;
  setUserPermissions: (perms: any) => void;
  updateQuoteStatus: (quoteId: string, status: ClientQuote['status'], note?: string) => void;
  updateStyleGuide: (newGuide: Partial<ClientStyleGuide>) => void;
  inviteMember: (newMember: Omit<ClientMember, 'id' | 'status'>) => void;
  revokeMember: (memberId: string) => void;
  resendInvite: (memberId: string) => void;
  addNewProject: (proj: Partial<ClientProject>) => void;

  // LS Media Admin Inbox & Inquiry Methods
  setSelectedInquiryId: (id: string | null) => void;
  markInquiryRead: (inquiryId: string) => Promise<void>;
  updateInquiryStatus: (inquiryId: string, status: InquiryStatus) => Promise<void>;
  closeInquiry: (inquiryId: string) => Promise<void>;
  reopenInquiry: (inquiryId: string) => Promise<void>;
  addNewInquiry: (data: {
    customerName: string;
    company?: string;
    email: string;
    phone?: string;
    recipient: 'thomas' | 'lin';
    services: string[];
    desiredTimeline: string;
    message: string;
    fileLink?: string;
  }) => Promise<{
    success: boolean;
    inquiry: Inquiry;
    notificationSent: boolean;
    emailConfigured?: boolean;
    error?: string;
  }>;
  sendInquiryReply: (
    inquiryId: string,
    params: { senderName: 'Thomas' | 'Lin'; content: string }
  ) => Promise<{ success: boolean; message: InquiryMessage }>;
  adminSignIn: (email: string, password?: string) => boolean;
  adminSignOut: () => void;
}

const MockStoreContext = createContext<MockStoreContextType | undefined>(undefined);

export const MockStoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [contactPrefill, setContactPrefill] = useState<ContactPrefill | null>(null);
  const [activeOrgId, setActiveOrgId] = useState<string>('org-1');
  const [userPermissions, setUserPermissions] = useState<{
    canOrder: boolean;
    canApprove: boolean;
    canViewBilling: boolean;
    role: 'owner' | 'manager' | 'contributor' | 'finance';
    name: string;
    email: string;
  }>({
    canOrder: true,
    canApprove: true,
    canViewBilling: true,
    role: 'owner',
    name: 'Lars van der Berg',
    email: 'lars@vanderberg-re.nl',
  });

  const [projects, setProjects] = useState<ClientProject[]>(() => {
    const saved = localStorage.getItem('lsm_client_projects');
    return saved ? JSON.parse(saved) : INITIAL_PROJECTS;
  });

  const [quotes, setQuotes] = useState<ClientQuote[]>(() => {
    const saved = localStorage.getItem('lsm_client_quotes');
    return saved ? JSON.parse(saved) : INITIAL_QUOTES;
  });

  const [styleGuide, setStyleGuide] = useState<ClientStyleGuide>(() => {
    const saved = localStorage.getItem('lsm_client_style_guide');
    return saved ? JSON.parse(saved) : INITIAL_STYLE_GUIDE;
  });

  const [members, setMembers] = useState<ClientMember[]>(() => {
    const saved = localStorage.getItem('lsm_client_members');
    return saved ? JSON.parse(saved) : INITIAL_MEMBERS;
  });

  const [invoices, setInvoices] = useState<ClientInvoice[]>(() => {
    const saved = localStorage.getItem('lsm_client_invoices');
    return saved ? JSON.parse(saved) : INITIAL_INVOICES;
  });
  const [configuredPackage, setConfiguredPackage] = useState<ConfiguredPackage | null>(() => {
    const saved = localStorage.getItem('lsm_configured_package');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return null;
      }
    }
    return null;
  });
  const [services, setServices] = useState<ServiceItem[]>(() => {
    const saved = localStorage.getItem('lsm_mock_services_v3');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return INITIAL_SERVICES;
      }
    }
    return INITIAL_SERVICES;
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem('lsm_mock_orders_v3');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return INITIAL_ORDERS;
      }
    }
    return INITIAL_ORDERS;
  });

  const [inquiries, setInquiries] = useState<Inquiry[]>(() => {
    const saved = localStorage.getItem('lsm_inquiries_v2');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return INITIAL_INQUIRIES;
      }
    }
    return INITIAL_INQUIRIES;
  });

  const [selectedInquiryId, setSelectedInquiryId] = useState<string | null>('inq-001');

  const [adminUser, setAdminUser] = useState<{ email: string; name: string; isAuthenticated: boolean } | null>(() => {
    const saved = localStorage.getItem('lsm_admin_session');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return { email: 'thomas@ls-media.es', name: 'Thomas', isAuthenticated: true };
      }
    }
    return { email: 'thomas@ls-media.es', name: 'Thomas', isAuthenticated: true };
  });

  // Role hiện tại dùng để xem thử nguyên mẫu
  const [currentRole, setCurrentRole] = useState<UserRole>('public');
  const [cloudSyncStatus, setCloudSyncStatus] = useState<'connected' | 'syncing' | 'offline'>('syncing');
  const [lastSyncedAt, setLastSyncedAt] = useState<string | null>(null);

  // Route mô phỏng trên một trang SPA mà không làm hỏng trình duyệt
  const [currentRoute, setCurrentRoute] = useState<AppRoute>(() => {
    const path = window.location.pathname as AppRoute;
    const validRoutes: AppRoute[] = [
      '/',
      '/dich-vu',
      '/services',
      '/du-an',
      '/bang-gia',
      '/brochure',
      '/ve-chung-toi',
      '/lien-he',
      '/khach-hang',
      '/nhan-vien',
      '/doi-tac',
      '/quan-tri',
      '/he-thong-thiet-ke',
      '/virtual-tour',
    ];
    return validRoutes.includes(path) ? path : '/';
  });

  // Lưu cache fallback vào localStorage
  useEffect(() => {
    localStorage.setItem('lsm_mock_services_v3', JSON.stringify(services));
  }, [services]);

  useEffect(() => {
    localStorage.setItem('lsm_mock_orders_v3', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('lsm_client_projects', JSON.stringify(projects));
  }, [projects]);

  useEffect(() => {
    localStorage.setItem('lsm_client_quotes', JSON.stringify(quotes));
  }, [quotes]);

  useEffect(() => {
    localStorage.setItem('lsm_client_style_guide', JSON.stringify(styleGuide));
  }, [styleGuide]);

  useEffect(() => {
    localStorage.setItem('lsm_client_members', JSON.stringify(members));
  }, [members]);

  useEffect(() => {
    localStorage.setItem('lsm_client_invoices', JSON.stringify(invoices));
  }, [invoices]);

  useEffect(() => {
    localStorage.setItem('lsm_inquiries_v2', JSON.stringify(inquiries));
  }, [inquiries]);

  useEffect(() => {
    if (adminUser) {
      localStorage.setItem('lsm_admin_session', JSON.stringify(adminUser));
    } else {
      localStorage.removeItem('lsm_admin_session');
    }
  }, [adminUser]);

  // Kết nối Cloud Firestore: Tự động khởi tạo dữ liệu mẫu nếu DB trống & lắng nghe thời gian thực giữa các thiết bị
  useEffect(() => {
    let isMounted = true;

    seedInitialDataIfEmpty({
      projects: INITIAL_PROJECTS,
      orders: INITIAL_ORDERS,
      quotes: INITIAL_QUOTES,
      styleGuide: INITIAL_STYLE_GUIDE,
      members: INITIAL_MEMBERS,
      invoices: INITIAL_INVOICES,
      services: INITIAL_SERVICES,
    })
      .then(() => {
        if (isMounted) {
          setCloudSyncStatus('connected');
          setLastSyncedAt(new Date().toLocaleTimeString());
        }
      })
      .catch((err) => {
        console.warn('[Cloud Firestore] Seed check warning:', err);
      });

    const markSynced = () => {
      if (!isMounted) return;
      setCloudSyncStatus('connected');
      setLastSyncedAt(new Date().toLocaleTimeString());
    };

    const markError = (err: Error) => {
      if (!isMounted) return;
      console.warn('[Cloud Firestore] Real-time subscription error:', err);
      setCloudSyncStatus('offline');
    };

    const unsubProjects = subscribeProjects((cloudProjects) => {
      if (!isMounted) return;
      setProjects(cloudProjects);
      markSynced();
    }, markError);

    const unsubOrders = subscribeOrders((cloudOrders) => {
      if (!isMounted) return;
      setOrders(cloudOrders);
      markSynced();
    }, markError);

    const unsubQuotes = subscribeQuotes((cloudQuotes) => {
      if (!isMounted) return;
      setQuotes(cloudQuotes);
      markSynced();
    }, markError);

    const unsubStyleGuide = subscribeStyleGuide((cloudGuide) => {
      if (!isMounted) return;
      setStyleGuide(cloudGuide);
      markSynced();
    }, markError);

    const unsubMembers = subscribeMembers((cloudMembers) => {
      if (!isMounted) return;
      setMembers(cloudMembers);
      markSynced();
    }, markError);

    const unsubInvoices = subscribeInvoices((cloudInvoices) => {
      if (!isMounted) return;
      setInvoices(cloudInvoices);
      markSynced();
    }, markError);

    const unsubServices = subscribeServices((cloudServices) => {
      if (!isMounted) return;
      setServices(cloudServices);
      markSynced();
    }, markError);

    const unsubPackage = subscribePackage((cloudPkg) => {
      if (!isMounted) return;
      if (cloudPkg) setConfiguredPackage(cloudPkg);
      markSynced();
    }, markError);

    const unsubInquiries = subscribeInquiries((cloudInquiries) => {
      if (!isMounted) return;
      if (cloudInquiries && cloudInquiries.length > 0) {
        setInquiries(cloudInquiries);
      } else {
        INITIAL_INQUIRIES.forEach((inq) => {
          saveInquiryToCloud(inq).catch((e) => console.warn('[Firestore] Seed inq err', e));
        });
      }
      markSynced();
    }, markError);

    return () => {
      isMounted = false;
      unsubProjects();
      unsubOrders();
      unsubQuotes();
      unsubStyleGuide();
      unsubMembers();
      unsubInvoices();
      unsubServices();
      unsubPackage();
      unsubInquiries();
    };
  }, []);

  const updateQuoteStatus = (quoteId: string, status: ClientQuote['status'], note?: string) => {
    setQuotes((prev) =>
      prev.map((q) => (q.id === quoteId ? { ...q, status } : q))
    );
    updateQuoteStatusInCloud(quoteId, status).catch((err) =>
      console.warn('[Cloud Firestore] updateQuoteStatus error:', err)
    );
  };

  const updateStyleGuide = (newGuide: Partial<ClientStyleGuide>) => {
    setStyleGuide((prev) => {
      const updated: ClientStyleGuide = {
        ...prev,
        ...newGuide,
        version: `v2.${Date.now().toString().slice(-2)}`,
        updatedAt: new Date().toISOString().slice(0, 10),
      };
      saveStyleGuideToCloud(updated).catch((err) =>
        console.warn('[Cloud Firestore] saveStyleGuide error:', err)
      );
      return updated;
    });
  };

  const inviteMember = (newMember: Omit<ClientMember, 'id' | 'status'>) => {
    const safePermissions = {
      canOrder: userPermissions.canOrder ? newMember.permissions.canOrder : false,
      canApprove: userPermissions.canApprove ? newMember.permissions.canApprove : false,
      canViewBilling: userPermissions.canViewBilling ? newMember.permissions.canViewBilling : false,
    };

    const createdMember: ClientMember = {
      id: `mem-${Date.now().toString().slice(-4)}`,
      ...newMember,
      permissions: safePermissions,
      status: 'pending_invite',
      invitedAt: new Date().toISOString().slice(0, 16).replace('T', ' '),
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().slice(0, 16).replace('T', ' '),
    };
    setMembers((prev) => [...prev, createdMember]);
    saveMemberToCloud(createdMember).catch((err) =>
      console.warn('[Cloud Firestore] saveMember error:', err)
    );
  };

  const revokeMember = (memberId: string) => {
    setMembers((prev) =>
      prev.map((m) => (m.id === memberId ? { ...m, status: 'revoked' as const } : m))
    );
    updateMemberInCloud(memberId, { status: 'revoked' }).catch((err) =>
      console.warn('[Cloud Firestore] revokeMember error:', err)
    );
  };

  const resendInvite = (memberId: string) => {
    const updates = {
      status: 'pending_invite' as const,
      invitedAt: new Date().toISOString().slice(0, 16).replace('T', ' '),
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().slice(0, 16).replace('T', ' '),
    };
    setMembers((prev) =>
      prev.map((m) => (m.id === memberId ? { ...m, ...updates } : m))
    );
    updateMemberInCloud(memberId, updates).catch((err) =>
      console.warn('[Cloud Firestore] resendInvite error:', err)
    );
  };

  const addNewProject = (proj: Partial<ClientProject>) => {
    const newPrj: ClientProject = {
      id: proj.id || `prj-${Date.now().toString().slice(-4)}`,
      code: proj.code || `PRJ-${Math.floor(100 + Math.random() * 900)}`,
      name: proj.name || 'Dự án bất động sản mới',
      address: proj.address || 'Keizersgracht, Amsterdam',
      targetMarket: proj.targetMarket || 'NL',
      clientCompany: proj.clientCompany || 'VanderBerg Real Estate B.V.',
      orderIds: proj.orderIds || [],
      status: proj.status || 'active',
      styleGuideId: proj.styleGuideId || 'sg-default',
      createdAt: proj.createdAt || new Date().toISOString().slice(0, 10),
    };
    setProjects((prev) => [newPrj, ...prev.filter((p) => p.id !== newPrj.id)]);
    saveProjectToCloud(newPrj).catch((err) =>
      console.warn('[Cloud Firestore] saveProject error:', err)
    );
  };

  const reorderMockOrder = (sourceOrder: Order, confirmedFile: string) => {
    const newId = `ord-${Date.now().toString().slice(-4)}`;
    const newCode = `LSM-2026-${Math.floor(1000 + Math.random() * 9000)}`;

    const currentSnapshotItems = sourceOrder.serviceIds.map((sid) => {
      const cfg = SERVICE_PRICING_CONFIGS[sid];
      return {
        serviceId: sid,
        serviceName: cfg?.serviceName || sid,
        unit: cfg?.unit || 'Thành phẩm',
        quantity: sourceOrder.totalAssets || 1,
        rateType: cfg?.rateType || 'quote_required',
        isQuoteRequired: true,
        selectedAddonNames: [],
        scopeSummary: cfg?.scopeIncluded.slice(0, 2).join('; ') || 'Theo phạm vi tiêu chuẩn',
        revisionPolicy: cfg?.revisionPolicy || 'Theo chính sách dịch vụ',
      };
    });

    const newOrder: Order = {
      ...sourceOrder,
      id: newId,
      orderCode: newCode,
      projectName: `${sourceOrder.projectName} (Đặt lại đợt mới)`,
      status: 'submitted',
      deliveredAssets: 0,
      paymentStatus: 'pending_quote',
      actionRequired: 'approve_quote',
      revisionRound: 0,
      styleGuideVersionApplied: `${styleGuide.version} (Khóa tại thời điểm đặt lại)`,
      createdAt: new Date().toISOString().slice(0, 16).replace('T', ' '),
      internalNote: `Đặt lại từ đơn ${sourceOrder.orderCode}. Đã xác nhận tệp tư liệu: ${confirmedFile}. Đã cam kết bản quyền sử dụng và áp dụng biểu phí hiện hành.`,
      pricingSnapshot: {
        version: '2026.1-reorder',
        frozenAt: new Date().toISOString(),
        currency: 'EUR (€)',
        vatRule: 'B2B Reverse Charge',
        items: currentSnapshotItems,
        hasUnquotedItems: true,
      },
      activities: [
        {
          id: `act-${Date.now()}`,
          timestamp: new Date().toISOString().slice(0, 16).replace('T', ' '),
          actorRole: currentRole,
          actorName: userPermissions.name,
          actionText: `Đặt lại từ đơn ${sourceOrder.orderCode}, gửi tệp xác nhận ${confirmedFile} và kích hoạt rà soát giá hiện hành.`,
        },
      ],
    };

    setOrders((prev) => [newOrder, ...prev.filter((o) => o.id !== newOrder.id)]);
    saveOrderToCloud(newOrder).catch((err) =>
      console.warn('[Cloud Firestore] saveOrder error:', err)
    );
  };

  const saveConfiguredPackage = (pkg: ConfiguredPackage) => {
    setConfiguredPackage(pkg);
    localStorage.setItem('lsm_configured_package', JSON.stringify(pkg));
    savePackageToCloud(pkg).catch((err) =>
      console.warn('[Cloud Firestore] savePackage error:', err)
    );
  };

  // Cập nhật URL trình duyệt khi chuyển trang để đường link rõ ràng
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);
  const [quoteModalService, setQuoteModalService] = useState<string | undefined>(undefined);
  const [quoteModalNote, setQuoteModalNote] = useState<string | undefined>(undefined);

  const openQuoteModal = (serviceName?: string, initialNote?: string) => {
    setQuoteModalService(serviceName);
    setQuoteModalNote(initialNote);
    setIsQuoteModalOpen(true);
  };

  const closeQuoteModal = () => {
    setIsQuoteModalOpen(false);
    setQuoteModalService(undefined);
    setQuoteModalNote(undefined);
  };

  const handleSetRoute = (route: AppRoute) => {
    setCurrentRoute(route);
    window.history.pushState({}, '', route);
    // Tự động map role gợi ý khi chuyển sang portal tương ứng
    if (route === '/khach-hang') setCurrentRole('client');
    else if (route === '/nhan-vien') setCurrentRole('staff');
    else if (route === '/doi-tac') setCurrentRole('partner');
    else if (route === '/quan-tri') setCurrentRole('admin');
  };

  const navigateToContactWithContext = (prefill: ContactPrefill) => {
    setContactPrefill(prefill);
    handleSetRoute('/lien-he');
  };

  const navigateToServiceSection = (sectionId: string) => {
    // Luôn chuyển về /dich-vu nếu đang ở trang khác
    if (currentRoute !== '/dich-vu') {
      handleSetRoute('/dich-vu');
    }
    window.history.replaceState(null, '', `/dich-vu#${sectionId}`);

    const scrollToTarget = () => {
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        el.classList.add('ring-2', 'ring-[#E9653B]/50');
        setTimeout(() => {
          el.classList.remove('ring-2', 'ring-[#E9653B]/50');
        }, 2000);
      }
    };

    // Gọi nhiều mốc thời gian để hỗ trợ render khi đổi trang
    scrollToTarget();
    setTimeout(scrollToTarget, 80);
    setTimeout(scrollToTarget, 200);
    setTimeout(scrollToTarget, 400);
  };

  // Lắng nghe nút Back/Forward của trình duyệt
  useEffect(() => {
    const onPopState = () => {
      const path = window.location.pathname as AppRoute;
      const validRoutes: AppRoute[] = [
        '/',
        '/dich-vu',
        '/services',
        '/du-an',
        '/bang-gia',
        '/brochure',
        '/ve-chung-toi',
        '/lien-he',
        '/khach-hang',
        '/nhan-vien',
        '/doi-tac',
        '/quan-tri',
        '/he-thong-thiet-ke',
        '/virtual-tour',
      ];
      if (validRoutes.includes(path)) {
        setCurrentRoute(path);
      }
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const toggleServiceEnabled = (serviceId: string) => {
    setServices((prev) =>
      prev.map((srv) => {
        if (srv.id === serviceId) {
          const updated = { ...srv, isEnabled: !srv.isEnabled };
          saveServiceToCloud(updated).catch((err) =>
            console.warn('[Cloud Firestore] saveService error:', err)
          );
          return updated;
        }
        return srv;
      })
    );
  };

  const toggleServiceConfirmed = (serviceId: string) => {
    setServices((prev) =>
      prev.map((srv) => {
        if (srv.id === serviceId) {
          const updated = { ...srv, isConfirmed: !srv.isConfirmed };
          saveServiceToCloud(updated).catch((err) =>
            console.warn('[Cloud Firestore] saveService error:', err)
          );
          return updated;
        }
        return srv;
      })
    );
  };

  const updateOrderStatus = (orderId: string, newStatus: Order['status'], actorNote: string) => {
    let orderToSync: Order | null = null;
    setOrders((prev) =>
      prev.map((ord) => {
        if (ord.id !== orderId) return ord;
        const newActivity = {
          id: `act-${Date.now()}`,
          timestamp: new Date().toISOString().slice(0, 16).replace('T', ' '),
          actorRole: currentRole,
          actorName:
            currentRole === 'client'
              ? userPermissions.name || 'Client'
              : currentRole === 'staff'
              ? 'LSM Staff'
              : currentRole === 'partner'
              ? 'Production Partner'
              : 'Admin',
          actionText: actorNote || `Status updated to: ${newStatus}`,
        };
        const updated: Order = {
          ...ord,
          status: newStatus,
          activities: [newActivity, ...ord.activities],
        };
        orderToSync = updated;
        return updated;
      })
    );
    if (orderToSync) {
      updateOrderInCloud(orderId, orderToSync).catch((err) =>
        console.warn('[Cloud Firestore] updateOrder error:', err)
      );
    }
  };

  const addNewMockOrder = (newOrderData: Partial<Order>) => {
    const newId = newOrderData.id || `ord-${Date.now().toString().slice(-4)}`;
    const serviceIds = newOrderData.serviceIds || ['srv-3d-artist'];

    // Tạo bản chụp giá (Pricing Snapshot) tại thời điểm chốt đơn
    const snapshotItems = serviceIds.map((sid) => {
      const cfg = SERVICE_PRICING_CONFIGS[sid];
      return {
        serviceId: sid,
        serviceName: cfg?.serviceName || sid,
        unit: cfg?.unit || 'Item',
        quantity: 1,
        rateType: cfg?.rateType || 'quote_required',
        isQuoteRequired: true,
        selectedAddonNames: [],
        scopeSummary: cfg?.scopeIncluded.slice(0, 2).join('; ') || 'Standard scope',
        revisionPolicy: cfg?.revisionPolicy || 'Standard revision policy',
      };
    });

    const frozenSnapshot: OrderPricingSnapshot = {
      version: '2026.1',
      frozenAt: new Date().toISOString(),
      currency: 'EUR (€)',
      vatRule: 'B2B Reverse Charge (EU VAT)',
      items: snapshotItems,
      hasUnquotedItems: true,
    };

    const createdOrder: Order = {
      id: newId,
      orderCode: newOrderData.orderCode || `LSM-2026-${Math.floor(1000 + Math.random() * 9000)}`,
      projectName: newOrderData.projectName || 'New Visual Production Project',
      clientCompany: newOrderData.clientCompany || 'VanderBerg Real Estate B.V.',
      clientContact: newOrderData.clientContact || userPermissions.name,
      clientSegment: newOrderData.clientSegment || 'developer',
      targetMarket: newOrderData.targetMarket || 'NL',
      serviceIds: serviceIds,
      status: newOrderData.status || 'submitted',
      estimatedDelivery: newOrderData.estimatedDelivery || 'Pending schedule',
      revisionRound: 0,
      totalAssets: newOrderData.totalAssets || 1,
      internalNote: newOrderData.internalNote || 'Created order synced with cloud database across devices.',
      pricingSnapshot: newOrderData.pricingSnapshot || frozenSnapshot,
      activities: [
        {
          id: `act-${Date.now()}`,
          timestamp: new Date().toISOString().slice(0, 16).replace('T', ' '),
          actorRole: currentRole,
          actorName: userPermissions.name || 'Client',
          actionText: 'Created and synced order to cloud database',
        },
      ],
      isSampleData: false,
    };
    setOrders((prev) => [createdOrder, ...prev.filter((o) => o.id !== createdOrder.id)]);
    saveOrderToCloud(createdOrder).catch((err) =>
      console.warn('[Cloud Firestore] saveOrder error:', err)
    );
  };

  // -------------------------------------------------------------------------
  // LS Media Admin Inbox & Inquiry Handlers
  // -------------------------------------------------------------------------

  const markInquiryRead = async (inquiryId: string) => {
    // "Reading a message should mark it as read without marking it as replied."
    setInquiries((prev) =>
      prev.map((inq) => (inq.id === inquiryId ? { ...inq, isRead: true } : inq))
    );
    try {
      await updateInquiryInCloud(inquiryId, { isRead: true });
    } catch (err) {
      console.warn('[Cloud Firestore] markInquiryRead error:', err);
    }
  };

  const updateInquiryStatus = async (inquiryId: string, status: InquiryStatus) => {
    const updatedAt = new Date().toISOString();
    setInquiries((prev) =>
      prev.map((inq) =>
        inq.id === inquiryId ? { ...inq, status, updatedAt } : inq
      )
    );
    try {
      await updateInquiryInCloud(inquiryId, { status, updatedAt });
    } catch (err) {
      console.warn('[Cloud Firestore] updateInquiryStatus error:', err);
    }
  };

  const closeInquiry = async (inquiryId: string) => {
    await updateInquiryStatus(inquiryId, 'closed');
  };

  const reopenInquiry = async (inquiryId: string) => {
    await updateInquiryStatus(inquiryId, 'new');
  };

  const addNewInquiry = async (data: {
    customerName: string;
    company?: string;
    email: string;
    phone?: string;
    recipient: 'thomas' | 'lin';
    services: string[];
    desiredTimeline: string;
    message: string;
    fileLink?: string;
  }) => {
    const now = new Date().toISOString();
    const newId = `inq-${Date.now()}`;
    const code = `INQ-2026-${Math.floor(1000 + Math.random() * 9000)}`;

    const initialMsg: InquiryMessage = {
      id: `msg-${Date.now()}`,
      senderType: 'customer',
      senderName: data.customerName,
      senderEmail: data.email,
      content: data.message,
      timestamp: now,
      status: 'delivered',
    };

    const newInquiry: Inquiry = {
      id: newId,
      inquiryCode: code,
      customerName: data.customerName,
      company: data.company,
      email: data.email,
      phone: data.phone,
      recipient: data.recipient,
      services: data.services,
      desiredTimeline: data.desiredTimeline,
      message: data.message,
      fileLink: data.fileLink,
      status: 'new',
      isRead: false,
      createdAt: now,
      updatedAt: now,
      lastActivityAt: now,
      messages: [initialMsg],
    };

    // Call server to trigger notification email
    let notificationSent = false;
    let emailConfigured = false;
    let serverSuccess = false;
    let errorMessage = '';

    try {
      const response = await fetch('/api/inquiries/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (response.ok) {
        const resJson = await response.json();
        serverSuccess = Boolean(resJson.success);
        notificationSent = Boolean(resJson.notificationSent);
        emailConfigured = Boolean(resJson.emailConfigured);
        errorMessage = resJson.message || resJson.error || '';
      }
    } catch (err) {
      console.warn('[API Submit] Notification trigger warning:', err);
    }

    if (!emailConfigured) {
      return {
        success: false,
        emailConfigured: false,
        inquiry: newInquiry,
        notificationSent: false,
        error: errorMessage || 'Dịch vụ email chưa được cấu hình. Biểu mẫu chưa gửi đi thật sự.',
      };
    }

    // Save locally and to Firestore only when email service is connected and active
    setInquiries((prev) => [newInquiry, ...prev]);
    await saveInquiryToCloud(newInquiry);

    return {
      success: serverSuccess,
      emailConfigured: true,
      inquiry: newInquiry,
      notificationSent,
    };
  };

  const sendInquiryReply = async (
    inquiryId: string,
    params: { senderName: 'Thomas' | 'Lin'; content: string }
  ) => {
    const target = inquiries.find((i) => i.id === inquiryId);
    if (!target) {
      throw new Error('Inquiry not found');
    }

    // Call backend endpoint to send real email
    const response = await fetch('/api/inquiries/reply', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: 'Bearer lsm-admin-token',
      },
      body: JSON.stringify({
        inquiryId,
        inquiryCode: target.inquiryCode,
        customerEmail: target.email,
        customerName: target.customerName,
        senderName: params.senderName,
        content: params.content,
      }),
    });

    const resJson = await response.json().catch(() => ({}));

    if (!response.ok) {
      const errorMsg =
        resJson.message ||
        resJson.error ||
        `Email service returned error code ${response.status}`;
      throw new Error(errorMsg);
    }

    const now = new Date().toISOString();
    const replyMsg: InquiryMessage = {
      id: `msg-rep-${Date.now()}`,
      senderType: 'admin',
      senderName: params.senderName,
      senderEmail: 'thomas@ls-media.es',
      content: params.content,
      timestamp: now,
      status: 'sent',
    };

    const updatedInquiry: Inquiry = {
      ...target,
      status: 'replied',
      isRead: true,
      updatedAt: now,
      lastActivityAt: now,
      messages: [...target.messages, replyMsg],
    };

    setInquiries((prev) =>
      prev.map((i) => (i.id === inquiryId ? updatedInquiry : i))
    );
    await saveInquiryToCloud(updatedInquiry);

    return { success: true, message: replyMsg };
  };

  const adminSignIn = (email: string, _password?: string) => {
    const name = email.toLowerCase().includes('lin') ? 'Lin' : 'Thomas';
    const user = { email: email.trim(), name, isAuthenticated: true };
    setAdminUser(user);
    setCurrentRole('admin');
    return true;
  };

  const adminSignOut = () => {
    setAdminUser(null);
    setCurrentRole('public');
  };

  return (
    <MockStoreContext.Provider
      value={{
        services,
        orders,
        projects,
        quotes,
        styleGuide,
        members,
        invoices,
        inquiries,
        selectedInquiryId,
        adminUser,
        activeOrgId,
        userPermissions,
        currentRole,
        currentRoute,
        contactPrefill,
        configuredPackage,
        cloudSyncStatus,
        lastSyncedAt,
        isQuoteModalOpen,
        quoteModalService,
        quoteModalNote,
        openQuoteModal,
        closeQuoteModal,
        setCurrentRole,
        setCurrentRoute: handleSetRoute,
        setContactPrefill,
        saveConfiguredPackage,
        navigateToContactWithContext,
        navigateToServiceSection,
        toggleServiceEnabled,
        toggleServiceConfirmed,
        updateOrderStatus,
        addNewMockOrder,
        reorderMockOrder,
        setActiveOrgId,
        setUserPermissions,
        updateQuoteStatus,
        updateStyleGuide,
        inviteMember,
        revokeMember,
        resendInvite,
        addNewProject,
        setSelectedInquiryId,
        markInquiryRead,
        updateInquiryStatus,
        closeInquiry,
        reopenInquiry,
        addNewInquiry,
        sendInquiryReply,
        adminSignIn,
        adminSignOut,
      }}
    >
      {children}
    </MockStoreContext.Provider>
  );
};

export const useMockStore = () => {
  const context = useContext(MockStoreContext);
  if (!context) {
    throw new Error('useMockStore must be used within a MockStoreProvider');
  }
  return context;
};
