import { media } from '../lib/media';
export interface PricingRenderShowcaseItem {
  id: string;
  label: string;
  imageUrl: string;
  alt: string;
  note?: string;
}

export interface PricingVideoPackage {
  id: string;
  categoryTag: string;
  title: string;
  subTitle?: string;
  description: string;
  subDescription?: string;
  priceDisplay: string;
  priceUnit: string;
  indicativeBudget?: string;
  featuresHeading?: string;
  features: string[];
  notes?: string[];
  note?: string;
  /**
   * YouTube video URL: Set individual YouTube video link here for each product.
   * When undefined or empty, the "Click to see" button will be cleanly disabled or link to placeholder.
   */
  youtubeUrl?: string;
  isFeaturedMasterplan?: boolean;
}

/**
 * 4 Showcase images in Interior section
 */
export const PRICING_RENDER_SHOWCASE: PricingRenderShowcaseItem[] = [
  {
    id: 'interior-render',
    label: 'Interior Render',
    imageUrl: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=800&q=85',
    alt: '3D Interior Render showcase',
  },
  {
    id: 'ai-generated-interior',
    label: 'AI-Generated Interior',
    imageUrl: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=800&q=85',
    alt: 'AI-Generated Interior Concept visual',
  },
  {
    id: 'custom-styling',
    label: 'Custom Styling',
    imageUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=85',
    alt: 'Custom Styled Interior Render showcase',
  },
  {
    id: 'furnished-floor-plan',
    label: 'Furnished 3D Floor Plan',
    imageUrl: media('/assets/Floorplan.jpg'),
    alt: 'Furnished 3D Floor Plan sample',
  },
];

/**
 * 4 Showcase images in Exterior section:
 * 1. Houses & Villas
 * 2. Apartment & Commercial Buildings
 * 3. Garden & Terrace Render
 * 4. Bird’s-Eye View
 */
export const PRICING_EXTERIOR_SHOWCASE: PricingRenderShowcaseItem[] = [
  {
    id: 'houses-villas',
    label: 'Houses & Villas',
    imageUrl: media('/assets/Architectural animation Video_.jpg'),
    alt: '3D Exterior Render — Houses & Villas',
  },
  {
    id: 'apartments-commercial',
    label: 'Apartment & Commercial Buildings',
    imageUrl: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=800&q=85',
    alt: '3D Exterior Render — Apartment & Commercial Buildings',
  },
  {
    id: 'garden-terrace',
    label: 'Garden & Terrace Render',
    imageUrl: media('/assets/landing-hero-cover.jpg'),
    alt: 'Garden & Terrace Render',
  },
  {
    id: 'birds-eye-view',
    label: 'Bird’s-Eye View',
    imageUrl: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=85',
    alt: 'Bird’s-Eye Masterplan View',
  },
];

/**
 * 3 Redesigned packages in Architectural Animation Video section:
 * 1. Full Interior, Building & Landscape Visualisation (Interior Walkthrough & Exterior Flythrough)
 * 2. AI Promotional Video
 * 3. MASTERPLAN & URBAN SCALE: Development & Neighbourhood Animation
 */
export const PRICING_VIDEO_PACKAGES: PricingVideoPackage[] = [
  {
    id: 'full-interior-exterior-visualisation',
    categoryTag: 'Full Interior, Building & Landscape Visualisation',
    title: 'Interior Walkthrough & Exterior Flythrough',
    description:
      'Bring the entire property to life with a cinematic 3D tour, from the building and landscaped surroundings to fully furnished interior spaces.',
    priceDisplay: '€800–€2,000',
    priceUnit: '/ project',
    features: [
      'Video length: 90–120 seconds',
      'Resolution: 4K',
      'Exterior: Building, landscaping and surrounding environment',
      'Neighbourhood: Simplified 3D surroundings to recreate the general atmosphere, rather than an exact representation of nearby buildings',
      'Included still renders: Up to 5 exterior and 10 interior images from the agreed scenes',
    ],
    note: 'Final pricing depends on project size, modelling requirements and complexity.',
    youtubeUrl: 'https://www.youtube.com',
  },
  {
    id: 'ai-promotional-video',
    categoryTag: 'AI & Social Formats',
    title: 'AI Promotional Video',
    description:
      'Short, AI-generated property videos designed to highlight interiors, architectural features and surrounding atmosphere. Ideal for social media, property listings and promotional campaigns.',
    priceDisplay: 'Starting from €150',
    priceUnit: '/ video',
    features: [
      'Video length: 45–60 seconds',
      'Resolution: Up to 2K',
      'Formats: Landscape (16:9) or vertical reels (9:16)',
    ],
    note: 'AI-generated videos are intended for visual inspiration and marketing purposes. Architectural details, layouts and surroundings may differ from the actual property and are not guaranteed to be 100% accurate.',
    youtubeUrl: 'https://www.youtube.com',
  },
  {
    id: 'masterplan-urban-animation',
    categoryTag: 'MASTERPLAN & URBAN SCALE',
    title: 'Development & Neighbourhood Animation',
    description:
      'Bring large-scale developments to life through cinematic 3D animation, showcasing buildings, streets, landscaping and shared amenities within their surrounding environment.',
    subDescription:
      'With drone photography and sufficient reference materials, we can recreate the neighbourhood with a high level of visual accuracy.',
    priceDisplay: 'Starting from €3,000',
    priceUnit: '/ project',
    indicativeBudget: 'Indicative project budget: €3,000–€10,000',
    featuresHeading: "What's included:",
    features: [
      'Creative Direction & Storyboard: A tailored visual concept, camera movements and scene sequence presented for approval before full production.',
      'Custom Video Duration: Planned around your project\'s scale, story and marketing objectives.',
      'Draft & Revisions: One preliminary video for review, including up to two rounds of revisions to the agreed scene sequence, transitions and visual effects.',
      '4K Final Delivery: High-resolution animation ready for presentations and marketing campaigns.',
      'Development & Surroundings: Buildings, streets, landscaping and shared amenities modelled within the agreed scope.',
      'Optional Interior Walkthrough: Add a short interior sequence showcasing a typical apartment or residential unit to help buyers imagine the living experience.',
    ],
    notes: [
      'Neighbourhood accuracy depends on the quality and completeness of supplied drone imagery, plans and reference materials. Exact architectural and geographical accuracy is not guaranteed.',
      'Final pricing depends on project scale, modelling detail, animation complexity and duration.',
    ],
    isFeaturedMasterplan: true,
    youtubeUrl: 'https://www.youtube.com',
  },
];
