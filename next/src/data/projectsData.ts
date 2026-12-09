import { media } from '../lib/media';
import { ProjectDetailData } from '../types';

export type PortfolioGroup = 'developments' | 'villas_homes' | 'interiors' | 'marketing' | 'films_motion';

export interface PortfolioProject {
  id: string;
  title: string;
  propertyType: string;
  category: 'photo_retouch' | '3d_exterior' | '3d_interior' | 'virtual_staging' | 'floorplans' | 'films_animation';
  categoryLabel: string;
  groups?: PortfolioGroup[];
  location?: string;
  deliverables?: string[];
  tags: string[];
  mainImage: string;
  galleryImages: string[];
  aspectRatioClass?: string;
  isSampleProject?: boolean;
  hasBeforeAfter: boolean;
  beforeImage?: string;
  afterImage?: string;
  beforeLabel?: string;
  afterLabel?: string;
  turnaround: string;
  summary: string;
  specs: string[];
}

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'proj-courtyard-house',
    title: 'Courtyard House & Reflection Pool',
    propertyType: 'Residential Villa',
    category: '3d_exterior',
    categoryLabel: '3D Exterior Render',
    groups: ['villas_homes'],
    location: 'Costa Blanca, Spain',
    deliverables: ['Daylight Renders', 'Dusk Atmosphere', '4K Ultra-HD Stills'],
    tags: ['3D Rendering', 'Courtyard Villa', 'Atmospheric Lighting'],
    isSampleProject: true,
    aspectRatioClass: 'aspect-[16/10]',
    mainImage: media('/assets/landing-hero-cover.jpg'),
    galleryImages: [
      media('/assets/landing-hero-cover.jpg'),
      media('/assets/3D Rendering.jpg'),
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=2000&q=85',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=85',
      'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1600&q=85',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=85',
    ],
    hasBeforeAfter: false,
    turnaround: '3 business days',
    summary: 'Photorealistic architectural rendering of a contemporary courtyard residence, balancing board-formed concrete, warm timber cladding, and reflective water features under Mediterranean sunlight.',
    specs: ['Resolution: 3840 × 2160 (4K)', 'Input: 2D CAD + Material moodboard', 'Output: 6 Print & Web Renders', 'Lighting: Midday Solar Study & Twilight'],
  },
  {
    id: 'proj-villa-marbella',
    title: 'Hillside Modern Villa Retouch',
    propertyType: 'Luxury Villa',
    category: 'photo_retouch',
    categoryLabel: 'Photo Editing',
    groups: ['villas_homes', 'marketing'],
    location: 'Marbella, Spain',
    deliverables: ['HDR Bracket Blending', 'Window Pull', 'Twilight Sky Replacement'],
    tags: ['HDR Blending', 'Window Pull', 'Sky Replacement'],
    aspectRatioClass: 'aspect-[4/3]',
    mainImage: media('/assets/photo-03-after-web.jpg'),
    galleryImages: [
      media('/assets/photo-03-after-web.jpg'),
      media('/assets/photo-03-before-web.jpg'),
      media('/assets/photo-04-after-web.jpg'),
      media('/assets/slide-02-after.jpg'),
    ],
    hasBeforeAfter: true,
    beforeImage: media('/assets/photo-03-before-web.jpg'),
    afterImage: media('/assets/photo-03-after-web.jpg'),
    beforeLabel: 'Raw exposure with blown-out windows',
    afterLabel: 'Balanced HDR with natural ocean view pull',
    turnaround: '24 hours overnight',
    summary: 'Multi-exposure bracket blending balancing harsh midday interior light with scenic ocean views through floor-to-ceiling glass.',
    specs: ['Turnaround: 24h guaranteed', 'Process: Manual bracket fusion & vertical alignment', 'Deliverable: MLS web & 300dpi print'],
  },
  {
    id: 'proj-keizersgracht-loft',
    title: 'Keizersgracht Heritage Loft',
    propertyType: 'Historic Loft Conversion',
    category: 'virtual_staging',
    categoryLabel: 'Virtual Staging',
    groups: ['interiors', 'marketing'],
    location: 'Amsterdam, Netherlands',
    deliverables: ['Custom Joinery Staging', 'Warm Scandinavian Style', 'Daylight Staging'],
    tags: ['Virtual Staging', 'Scandinavian Furniture', 'Decluttering'],
    aspectRatioClass: 'aspect-[16/10]',
    mainImage: media('/assets/slide-02-after.jpg'),
    galleryImages: [
      media('/assets/slide-02-after.jpg'),
      media('/assets/slide-02-before.jpg'),
      media('/assets/Interior design.png'),
      'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1600&q=85',
    ],
    hasBeforeAfter: true,
    beforeImage: media('/assets/slide-02-before.jpg'),
    afterImage: media('/assets/slide-02-after.jpg'),
    beforeLabel: 'Empty unfurnished space',
    afterLabel: 'Staged Scandinavian living interior',
    turnaround: '24 hours',
    summary: 'Virtual furniture staging for a renovated historic attic space to demonstrate functional living and dining layouts for prospective buyers.',
    specs: ['Style: Warm Scandinavian & Oak wood', 'Scaling: 1:1 metric room proportion', 'Turnaround: 24 hours'],
  },
  {
    id: 'proj-nordic-penthouse-3d',
    title: 'Panorama Penthouse Living Area',
    propertyType: 'Penthouse Residence',
    category: '3d_interior',
    categoryLabel: '3D Interior Render',
    groups: ['interiors'],
    location: 'Antwerp, Belgium',
    deliverables: ['Atmospheric Lighting', 'Bespoke Joinery', '4K Marketing Stills'],
    tags: ['3D Interior', 'Custom Joinery', 'Atmospheric Lighting'],
    aspectRatioClass: 'aspect-[4/3]',
    mainImage: media('/assets/Interior design.png'),
    galleryImages: [
      media('/assets/Interior design.png'),
      media('/assets/3D Rendering.jpg'),
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1600&q=85',
    ],
    hasBeforeAfter: false,
    turnaround: '4 business days',
    summary: 'Photorealistic interior rendering showcasing bespoke kitchen joinery, open-plan dining, and panoramic skyline evening lighting.',
    specs: ['Resolution: 4K Ultra-HD', 'Lighting: Dusk & Golden hour simulation', 'Revisions: 2 rounds included'],
  },
  {
    id: 'proj-carmen-exterior',
    title: 'Boutique Suburban Townhouse Row',
    propertyType: 'Townhouse Development',
    category: '3d_exterior',
    categoryLabel: '3D Exterior Render',
    groups: ['developments'],
    location: 'Valencia, Spain',
    deliverables: ['Masterplan Context', 'Street-Level Visuals', 'Landscape Simulation'],
    tags: ['3D Exterior', 'Daylight Simulation', 'Landscape Render'],
    aspectRatioClass: 'aspect-[16/10]',
    mainImage: media('/assets/3D Rendering.jpg'),
    galleryImages: [
      media('/assets/3D Rendering.jpg'),
      media('/assets/landing-hero-cover.jpg'),
      'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1600&q=85',
    ],
    hasBeforeAfter: false,
    turnaround: '3 business days',
    summary: 'Exterior 3D rendering for a row of 6 sustainable townhouses highlighting timber cladding, green roofs, and pedestrian walkways.',
    specs: ['Resolution: 4000px wide print-ready', 'Turnaround: 3 days', 'Includes: 2 revision rounds'],
  },
  {
    id: 'proj-avenue-louise-plans',
    title: 'Avenue Louise Duplex Layout Package',
    propertyType: 'Two-Story Duplex',
    category: 'floorplans',
    categoryLabel: 'Furnished Floor Plan',
    groups: ['marketing', 'developments'],
    location: 'Brussels, Belgium',
    deliverables: ['Furnished 3D Isometric', '2D Vector Architectural Plan', 'Metric Area Dimensions'],
    tags: ['2D Floor Plan', '3D Isometric', 'Dimension Labeling'],
    aspectRatioClass: 'aspect-[4/3]',
    mainImage: media('/assets/Floorplan.jpg'),
    galleryImages: [
      media('/assets/Floorplan.jpg'),
      media('/assets/slide 01_03.jpg'),
    ],
    hasBeforeAfter: false,
    turnaround: '24 hours',
    summary: 'Redrawn 2D and 3D textured layouts from rough architectural drawings with precise dimensions and usable square meters.',
    specs: ['Deliverables: Vector PDF + Transparent PNG', 'Measurements: Metric & imperial options', 'Turnaround: 24 hours'],
  },
  {
    id: 'proj-mediterranean-film',
    title: 'Cabo de las Huertas Coastal Residence',
    propertyType: 'Waterfront Villa',
    category: 'films_animation',
    categoryLabel: 'Property Film & Animation',
    groups: ['films_motion', 'villas_homes'],
    location: 'Alicante, Spain',
    deliverables: ['Cinematic 3D Flythrough', '4K 60fps Motion Reel', 'Social Media 9:16 Edit'],
    tags: ['Architectural Film', '3D Animation', 'Cinematic Motion'],
    aspectRatioClass: 'aspect-[16/10]',
    mainImage: media('/assets/Architectural animation Video_.jpg'),
    galleryImages: [
      media('/assets/Architectural animation Video_.jpg'),
      media('/assets/landing-hero-cover.jpg'),
      media('/assets/3D Rendering.jpg'),
    ],
    hasBeforeAfter: false,
    turnaround: '5 business days',
    summary: 'High-definition architectural walkthrough animation showing sun path lighting across infinity pool terraces and interior living spaces.',
    specs: ['Frame Rate: 60fps smooth render', 'Sound: Atmospheric sound design included', 'Delivery: 4K Master ProRes & MP4'],
  },
  {
    id: 'proj-barcelona-modernist',
    title: 'Eixample Modernist Apartment Refurbishment',
    propertyType: 'Historical Apartment',
    category: '3d_interior',
    categoryLabel: '3D Interior Render',
    groups: ['interiors', 'developments'],
    location: 'Barcelona, Spain',
    deliverables: ['High-Ceiling Joinery', 'Catalan Vault Lighting', 'Ultra-HD Interior'],
    tags: ['3D Interior', 'Heritage Staging', 'Custom Joinery'],
    aspectRatioClass: 'aspect-[4/3]',
    mainImage: media('/assets/Photo video editing.jpg'),
    galleryImages: [
      media('/assets/Photo video editing.jpg'),
      media('/assets/Interior design.png'),
    ],
    hasBeforeAfter: false,
    turnaround: '3 business days',
    summary: 'Refined CGI interior visualization demonstrating restoration of original mosaic tiled floors, exposed brick arches, and integrated contemporary kitchen island.',
    specs: ['Resolution: 4000 × 2667 px', 'Lighting: Midday natural diffuse sunlight', 'Materials: Catalan hydraulic tiles & oak'],
  },
];

export const PROJECTS_DATA = PORTFOLIO_PROJECTS;
