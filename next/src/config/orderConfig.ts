import { media } from '../lib/media';
/**
 * LS MEDIA — ORDER CONFIGURATION & PRODUCT CATALOGUE
 * Master specifications, styling references, and delivery rules for the Build Your Order system.
 */

export interface InteriorStyleOption {
  id: string;
  name: string;
  tagline: string;
  desc: string;
  turnaround: string;
  image: string;
  revisions: string;
  paletteNotes: string;
}

export const APPROVED_INTERIOR_STYLES: InteriorStyleOption[] = [
  {
    id: 'modern',
    name: 'Modern',
    tagline: 'Sleek, minimalist elegance with warm neutral tones',
    desc: 'Clean geometric lines, uncluttered spaces, recessed architectural lighting, and a refined neutral palette of warm greys, off-whites, and muted timber accents.',
    turnaround: '2–3 working days',
    image: media('/assets/Interior Rendering.jpg'),
    revisions: '2 revision rounds included',
    paletteNotes: 'Warm grey, graphite, oak timber, linen',
  },
  {
    id: 'scandinavian',
    name: 'Scandinavian',
    tagline: 'Light timbers, functional simplicity and airy daylight',
    desc: 'Light blonde oak, bright warm whites, textured natural linens, functional minimalism and abundant natural daylight simulation creating calm, inviting sanctuaries.',
    turnaround: '2–3 working days',
    image: 'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=1200&q=85',
    revisions: '2 revision rounds included',
    paletteNotes: 'White oak, cotton white, warm beige, soft sage',
  },
  {
    id: 'coastal-mediterranean',
    name: 'Coastal Mediterranean',
    tagline: 'Sun-washed plaster, organic textures and breezy charm',
    desc: 'Sun-bleached terracotta accents, textured lime-wash plaster, organic rattan detailing, warm limestone and breezy panoramic outdoor visual connections.',
    turnaround: '2–3 working days',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85',
    revisions: '2 revision rounds included',
    paletteNotes: 'Terracotta, sand, bleached linen, aged olive',
  },
  {
    id: 'rustic',
    name: 'Rustic',
    tagline: 'Rich natural timber, masonry accents and tactile warmth',
    desc: 'Exposed natural timber beams, hand-carved accents, stone feature walls, deep earth tones, and warm layered ambient lighting with welcoming heritage character.',
    turnaround: '2–3 working days',
    image: 'https://images.unsplash.com/photo-1540518614846-7ede433c4ef5?auto=format&fit=crop&w=1200&q=85',
    revisions: '2 revision rounds included',
    paletteNotes: 'Smoked oak, raw iron, field stone, cognac leather',
  },
  {
    id: 'industrial',
    name: 'Industrial',
    tagline: 'Steel framing, reclaimed brick and urban loft aesthetic',
    desc: 'Authentic reclaimed brickwork, matte black structural steel framing, polished architectural concrete flooring, and focused directional track lighting.',
    turnaround: '2–3 working days',
    image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=85',
    revisions: '2 revision rounds included',
    paletteNotes: 'Matte black steel, aged brick, cool concrete, brass',
  },
];

export const ROOM_TYPES = [
  'Living Room',
  'Kitchen',
  'Master Bedroom',
  'Secondary Bedroom',
  'Bathroom',
  'Dining Room',
  'Home Office / Study',
  'Entrance Hallway / Foyer',
  'Terrace / Balcony',
  'Other Space',
] as const;

export type RoomType = typeof ROOM_TYPES[number];

export interface CatalogProduct {
  id: string;
  name: string;
  category: 'interior' | 'exterior' | 'floorplans' | 'additional';
  basePrice: number | null; // null means quote required
  unit: string;
  formattedPrice: string;
  description: string;
  badge?: string;
  note?: string;
  minQuantityCondition?: {
    minQty: number;
    notice: string;
  };
  turnaroundDisplay: string;
  image: string;
  isRenderEligibleForRush: boolean;
}

export const ORDER_CATALOG_PRODUCTS: CatalogProduct[] = [
  // 1. Interior Products
  {
    id: '3d-interior-render',
    name: '3D Interior Render',
    category: 'interior',
    basePrice: 44.95,
    unit: '/ image',
    formattedPrice: '€44.95 / image',
    description: 'Photorealistic interior renders tailored to your floor plan, room dimensions and selected interior style.',
    badge: 'Popular',
    turnaroundDisplay: '2–3 business days',
    image: media('/assets/Interior Rendering.jpg'),
    isRenderEligibleForRush: true,
  },
  {
    id: '3d-interior-custom-styling',
    name: '3D Interior Render — Custom Styling',
    category: 'interior',
    basePrice: 75.0,
    unit: '/ image',
    formattedPrice: '€75 / image',
    description: 'Bespoke luxury interior renderings with curated designer furniture, custom joinery and tailored finishes.',
    badge: 'Luxury Tier',
    turnaroundDisplay: '3–4 business days',
    image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85',
    isRenderEligibleForRush: true,
  },
  {
    id: 'ai-interior-visual',
    name: 'AI Interior Visual',
    category: 'interior',
    basePrice: 9.95,
    unit: '/ image',
    formattedPrice: '€9.95 / image',
    description: 'Rapid AI-assisted conceptual renders, manually reviewed and adjusted by LS Media for scale and furniture proportions.',
    badge: 'Fast Ideation',
    turnaroundDisplay: '24 hours',
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=85',
    isRenderEligibleForRush: true,
  },
  {
    id: '360-interior-render',
    name: '360° Interior Render',
    category: 'interior',
    basePrice: 55.0,
    unit: '/ panorama',
    formattedPrice: '€55 / panorama',
    description: 'Immersive spherical 360° virtual panorama allowing interactive web exploration and VR viewing.',
    badge: 'Interactive',
    turnaroundDisplay: '3–4 business days',
    image: '/public/virtual-tour/preview1.jpg',
    isRenderEligibleForRush: true,
  },
  {
    id: 'furnished-3d-floor-plan',
    name: 'Furnished 3D Floor Plan',
    category: 'floorplans',
    basePrice: 60.0,
    unit: '/ floor plan',
    formattedPrice: '€60 / floor plan',
    description: 'Furnished top-down cutaway 3D perspective making spatial flow instantly legible. Dimensions optional.',
    note: 'Covers standard residential properties under 120 m² (1–3 beds, up to 2 baths). Larger scales quoted on review.',
    badge: 'High Conversion',
    turnaroundDisplay: '2–3 business days',
    image: media('/assets/Floorplan.jpg'),
    isRenderEligibleForRush: true,
  },

  // 2. Exterior Products
  {
    id: '3d-exterior-houses-villas',
    name: '3D Exterior Render — Houses & Villas',
    category: 'exterior',
    basePrice: 85.0,
    unit: '/ image',
    formattedPrice: '€85 / image',
    description: 'Exterior perspectives of single-family homes, luxury villas and townhouses including surrounding landscape context.',
    badge: 'Exterior Master',
    turnaroundDisplay: '3–5 business days',
    image: media('/assets/landing-hero-cover.jpg'),
    isRenderEligibleForRush: true,
  },
  {
    id: '3d-exterior-apartment-commercial',
    name: '3D Exterior Render — Apartment & Commercial Buildings',
    category: 'exterior',
    basePrice: 95.0,
    unit: '/ image',
    formattedPrice: '€95 / image',
    description: 'Exterior perspectives of multi-unit residential buildings, office complexes, and mixed-use commercial developments.',
    note: '€95/image applies to orders of 4 or more visuals of the same building. Single visual requests quoted upon review.',
    minQuantityCondition: {
      minQty: 4,
      notice: '€95 per visual applies to orders of 4+ images of the same development. Single views are quoted per project.',
    },
    badge: 'Commercial',
    turnaroundDisplay: '4–6 business days',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=85',
    isRenderEligibleForRush: true,
  },
  {
    id: 'garden-terrace-render',
    name: 'Garden & Terrace Render',
    category: 'exterior',
    basePrice: 55.0,
    unit: '/ image',
    formattedPrice: '€55 / image',
    description: 'Detailed exterior views of private gardens, outdoor dining terraces, swimming pool decks, and landscaped courtyards.',
    badge: 'Outdoor Living',
    turnaroundDisplay: '2–4 business days',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=85',
    isRenderEligibleForRush: true,
  },
  {
    id: 'birdseye-render',
    name: 'Bird’s-eye Render',
    category: 'exterior',
    basePrice: null, // Quoted per project
    unit: 'Quoted per project',
    formattedPrice: 'Quoted per project',
    description: 'Aerial elevated perspective showcasing the entire development masterplan, site layout and surrounding topography.',
    note: 'Quoted per project depending on development boundary, vegetation density and site scale.',
    badge: 'Masterplan',
    turnaroundDisplay: '5–7 business days',
    image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=85',
    isRenderEligibleForRush: false,
  },

  // 3. Additional Services
  {
    id: 'virtual-staging',
    name: 'Virtual Staging',
    category: 'additional',
    basePrice: 28.0,
    unit: '/ room',
    formattedPrice: '€28 / room',
    description: 'Realistic digital furniture placement into empty property photos with accurate perspective and shadow casting.',
    turnaroundDisplay: '24–48 hours',
    image: media('/assets/slide-03-after.jpg'),
    isRenderEligibleForRush: false,
  },
  {
    id: 'photo-editing',
    name: 'Photo Editing',
    category: 'additional',
    basePrice: 1.6,
    unit: '/ photo',
    formattedPrice: '€1.60 / photo',
    description: 'Full HDR exposure blending, window balancing, lawn enhancement, sky replacement and vertical alignment.',
    turnaroundDisplay: '24 hours',
    image: media('/assets/photo-04-after.jpg'),
    isRenderEligibleForRush: false,
  },
  {
    id: 'video-editing',
    name: 'Video Walkthrough Editing',
    category: 'additional',
    basePrice: 65.0,
    unit: '/ video',
    formattedPrice: '€65 / video',
    description: 'Color grading, stabilization, rhythmic pacing, animated titles, and licensed soundtrack for property video walkthroughs.',
    turnaroundDisplay: '48 hours',
    image: media('/assets/Photo video editing.jpg'),
    isRenderEligibleForRush: false,
  },
  {
    id: 'architectural-animation',
    name: 'Architectural Animation Video',
    category: 'additional',
    basePrice: null,
    unit: 'Quoted per project',
    formattedPrice: 'Quoted per project',
    description: 'Cinematic 3D walkthroughs and flythroughs with dynamic sunlight, interior lighting, and motion choreography.',
    note: 'Custom scoped based on sequence duration, camera count, and modeling complexity.',
    turnaroundDisplay: '5–10 business days',
    image: media('/assets/Architectural animation Video_.jpg'),
    isRenderEligibleForRush: false,
  },
];

// Delivery & Rush configuration rules
export const DELIVERY_CONFIG = {
  standardTurnaround: '3–5 business days',
  standardFee: 0,
  urgentSurchargeRate: 0.20, // +20%
  urgentMaxAutoRenders: 5,   // 1 to 5 images eligible for instant 36h rush fee
};

export interface OrderItemRoomConfig {
  roomType: string;
  customRoomName?: string;
  styleId: string;
  styleName: string;
  styleImage: string;
  viewsCount: number;
  notes?: string;
}

export interface OrderItem {
  id: string; // unique item id in cart
  productId: string;
  productName: string;
  category: 'interior' | 'exterior' | 'floorplans' | 'additional';
  quantity: number;
  basePrice: number | null;
  unit: string;
  formattedPrice: string;
  thumbnail: string;
  isRenderEligibleForRush: boolean;
  
  // Custom specifications based on product type
  specifications: {
    roomType?: string;
    interiorStyleId?: string;
    interiorStyleName?: string;
    rooms?: OrderItemRoomConfig[];
    
    // Custom Styling
    moodboardNotes?: string;
    furniturePreferences?: string;
    materialsList?: string;
    
    // AI Interior
    aiSpaceType?: string;
    aiStyleDirection?: string;
    aiPromptNotes?: string;
    
    // Exterior
    exteriorType?: string;
    cameraPerspectives?: string[];
    landscapeStyle?: string;
    lightingTime?: string;
    buildingScale?: string;
    
    // Floorplan
    levelsCount?: number;
    floorAreaSqm?: number;
    bedroomsCount?: number;
    bathroomsCount?: number;
    furnishingTheme?: string;
    includeDimensions?: boolean;
    
    // 360 & Virtual Tour
    spacesToCapture?: string[];
    viewingPlatform?: string;
    
    // Additional services
    serviceScopeNotes?: string;
    fileFormatNotes?: string;
    
    // Common file references
    cloudFileLink?: string;
    generalNotes?: string;
  };
  
  // Computed line item total (before surge)
  itemSubtotal: number | null;
}
