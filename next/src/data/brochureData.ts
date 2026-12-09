import { media } from '../lib/media';
export interface BrochureProject {
  id: string;
  title: string;
  propertyType: string;
  serviceCategory: string;
  scopeSummary: string;
  targetAudienceTag: string;
  metrics: {
    turnaround: string;
    deliverables: string;
    purpose: string;
  };
  caseStudy: {
    input: string;
    ourWork: string;
    delivered: string;
  };
  mainImage: string;
  galleryImages: {
    url: string;
    caption: string;
  }[];
}

export interface BrochureServiceGroup {
  id: string;
  title: string;
  category: string;
  headline: string;
  description: string;
  image: string;
  tag: string;
  priceFrom: string;
  priceUnit: string;
  pricingDetail: string;
  turnaround: string;
  deliverables: string[];
  forDevelopers: string;
  forAgencies: string;
  route: string;
  sectionId?: string;
}

export const BROCHURE_CONFIG = {
  pdfUrl: media('/assets/LS-Media-Company-Profile.pdf') as string | null,
  contactEmail: 'hello@lsmedia.pro',
  locationSpain: 'Client Management Hub — Spain (CET)',
  locationVietnam: 'Production & CGI Studio — Vietnam',
  featuredFilm: {
    title: 'Architectural Commercial Film & 3D Cinematic Reel',
    subtitle: 'Produced by LS Media for Off-Plan Launches & Real Estate Marketing Campaigns',
    description: 'An immersive cinematic walkthrough bringing unbuilt architectural spaces to life with photorealistic lighting, dynamic camera choreography, and bespoke sound design.',
    poster: media('/assets/Architectural animation Video_.jpg'),
    videoUrl: media('/assets/ls-media-hero.mp4'),
    badge: 'Featured Commercial Reel',
    specs: [
      { label: 'Master Resolution', val: '4K UHD (3840×2160)' },
      { label: 'Framerate', val: '60 fps Cinematic' },
      { label: 'Outputs', val: '16:9 Landscape & 9:16 Social' },
      { label: 'Soundtrack', val: 'Commercial License Audio' },
    ],
  },
};

export const BROCHURE_TOC = [
  { id: 'overview', number: '01', label: 'Executive Overview' },
  { id: 'showcase-film', number: '02', label: 'Commercial Film' },
  { id: 'dual-hub', number: '03', label: 'Dual-Hub Advantage' },
  { id: 'services-pricing', number: '04', label: 'Services & Pricing' },
  { id: 'selected-projects', number: '05', label: 'Selected Case Studies' },
  { id: 'craftsmanship', number: '06', label: 'Quality & Precision' },
  { id: 'partnership-models', number: '07', label: 'Partnership Models' },
  { id: 'process', number: '08', label: 'Production Workflow' },
  { id: 'contact', number: '09', label: 'Direct Consultation' },
];

export const BROCHURE_SERVICES: BrochureServiceGroup[] = [
  {
    id: '3d-rendering',
    title: '3D Visualisation & CGI Renders',
    category: 'Architectural Visualisation',
    headline: 'Photorealistic imagery for off-plan property sales and investor presentations.',
    description: 'Showcase architectural designs before ground is broken. We translate complex CAD/Revit/SketchUp schematics into evocative, daylight-accurate exterior, interior, and masterplan renders.',
    image: media('/assets/3D Rendering.jpg'),
    tag: 'Architectural CGI',
    priceFrom: '€44.95',
    priceUnit: 'per image',
    pricingDetail: 'From €44.95 for interior renders, €85 for houses & villas; volume discounts available.',
    turnaround: '5 – 7 business days for first clay/light reviews',
    deliverables: [
      'Accurate geometric 3D modeling from CAD / Revit / BIM',
      'Geographically realistic sunlight & micro-material textures',
      '2-stage milestone review (Clay geometry & Lighting/Texture)',
      'High-resolution 4K & 8K print-ready masters (sRGB D65)',
    ],
    forDevelopers: 'Accelerate presales before construction commences, securing buyer deposits and investor confidence.',
    forAgencies: 'Reliable, publication-grade visuals ready for campaign billboards, landing pages, and editorial brochures.',
    route: '/dich-vu',
    sectionId: '3d-rendering',
  },
  {
    id: 'photo-video-editing',
    title: 'Photo Retouching & Post-Production',
    category: 'Listing Post-Production',
    headline: 'High-volume exposure blending, vertical alignment, and bespoke color grading.',
    description: 'Elevate real estate photography to editorial standard. Every bracketed exposure is hand-blended, windows glare-reduced, and skies naturally enhanced to match European regional lighting.',
    image: media('/assets/Photo video editing.jpg'),
    tag: 'Volume Retouching',
    priceFrom: '€1.80',
    priceUnit: 'per final image',
    pricingDetail: 'Standard batches from 15+ images per property; custom monthly agency retainers.',
    turnaround: '24 – 48 hours guaranteed turnaround',
    deliverables: [
      'Manual multi-exposure blending (Natural HDR, zero halo)',
      '2-point perspective vertical alignment & lens calibration',
      'Sky replacement & reflection/glare removal',
      'Custom style guide alignment for photographer brand identity',
    ],
    forDevelopers: 'Polish marketing suites, sample apartments, and completed development handovers.',
    forAgencies: 'Scalable overnight editing capacity that handles surge volumes without compromising quality.',
    route: '/dich-vu',
    sectionId: 'photo-video-editing',
  },
  {
    id: 'architectural-animation',
    title: '3D Architectural Animation & Film',
    category: 'Cinematic Media',
    headline: 'Cinematic camera choreographies and promotional films for landmark developments.',
    description: 'Turn blueprints into emotional narrative journeys. We choreograph sweeping drone simulations, interior walkthroughs, and social-first vertical reels with professional pacing and sound design.',
    image: media('/assets/Architectural animation Video_.jpg'),
    tag: 'Cinematic Motion',
    priceFrom: '€350',
    priceUnit: 'per storyboard clip',
    pricingDetail: 'Turnkey film packages tailored to script duration & resolution requirements.',
    turnaround: '7 – 14 business days from approved animatic',
    deliverables: [
      'Fluid 60fps 4K camera paths through interior and exterior zones',
      'Atmospheric daylight transitions (sunrise to dusk)',
      'Commercial-licensed soundtrack & multi-lingual voiceover sync',
      'Dual output: 16:9 widescreen master + 9:16 vertical cuts for social',
    ],
    forDevelopers: 'The centerpiece asset for experiential sales galleries, launch galas, and digital advertisements.',
    forAgencies: 'High-converting video assets ready for Meta, YouTube, and digital Out-of-Home displays.',
    route: '/dich-vu',
    sectionId: 'architectural-animation',
  },
  {
    id: 'virtual-staging',
    title: 'Virtual Staging & Digital Styling',
    category: 'Interior CGI',
    headline: 'Furnish empty spaces with curated European design styles at a fraction of physical staging cost.',
    description: 'Help buyers envision the full lifestyle potential of empty or uncompleted rooms. We digitally place 1:1 scale Scandinavian, Modern Luxury, or Minimalist furniture with physically accurate window cast shadows.',
    image: media('/assets/Interior design.png'),
    tag: 'Digital Curation',
    priceFrom: '€28',
    priceUnit: 'per room / space',
    pricingDetail: 'Optional virtual decluttering available for furnished renovation spaces.',
    turnaround: '48 hours per space',
    deliverables: [
      '1:1 true-to-scale designer 3D furniture curation',
      'Shadow-matched lighting from natural window sources',
      'High-resolution output with transparent staging disclaimer',
      'Style revisions included according to approved moodboard',
    ],
    forDevelopers: 'Stage multiple interior layout configurations across identical apartment floor plans.',
    forAgencies: 'Increase listing inquiries by up to 40% compared to vacant property photographs.',
    route: '/dich-vu',
    sectionId: 'interior-styling',
  },
  {
    id: 'floorplans',
    title: '2D & 3D Architectural Floor Plans',
    category: 'Technical Marketing',
    headline: 'Clear, dimensioned layout schematics formatted for print brochures and listing portals.',
    description: 'Redraw hand sketches or dense technical CAD plans into elegant, buyer-friendly floor plans. Complete with precise gross living area measurements (m²), multi-language room labelling, and custom branding.',
    image: media('/assets/Floorplan.jpg'),
    tag: 'Schematic Design',
    priceFrom: '€60',
    priceUnit: 'per floor plan',
    pricingDetail: 'Furnished 3D cutaway floor plan covering standard apartments under 120 m².',
    turnaround: '24 – 48 hours',
    deliverables: [
      'Redrawn vector layouts with accurate room dimensions & total area',
      'Multi-language labels (English, Spanish, Dutch, French, German)',
      'Transparent PNG, high-resolution JPG & print vector PDF',
      'Agency branding and color scheme integration',
    ],
    forDevelopers: 'Standardized unit schematics for buyer specification packets and legal sales kits.',
    forAgencies: 'Instant compliance with Funda, Idealista, Immoweb, and Rightmove floor plan formats.',
    route: '/dich-vu',
    sectionId: 'floorplans',
  },
  {
    id: 'renovation-simulation',
    title: 'Renovation & Facade Simulation',
    category: 'Transformative CGI',
    headline: 'Visualize potential transformations for redevelopment assets and fixer-upper listings.',
    description: 'Reveal what an older property could become. We digitally remodel facades, modernize tired kitchens, install new wood flooring, and landscape gardens while clearly marking the images as simulated visions.',
    image: media('/assets/photo-04-after-web.jpg'),
    tag: 'Property Potential',
    priceFrom: '€75',
    priceUnit: 'per concept space',
    pricingDetail: 'Includes side-by-side Before/After comparison assets.',
    turnaround: '3 – 5 business days',
    deliverables: [
      'Photorealistic simulation of modern materials, fixtures & facade finishes',
      'High-definition side-by-side Before & After presentation slides',
      'Transparent "Simulated Vision" labeling for legal compliance',
      'One round of material/palette fine-tuning',
    ],
    forDevelopers: 'Present value-add proposals to investment boards and planning authorities.',
    forAgencies: 'Unlock buyer interest in properties that require substantial updating.',
    route: '/dich-vu',
    sectionId: 'photo-video-editing',
  },
];

export const BROCHURE_PROJECTS: BrochureProject[] = [
  {
    id: 'courtyard-villa',
    title: 'The Courtyard Villa',
    propertyType: 'Off-Plan Residential Villa',
    serviceCategory: '3D Visualisation & Masterplan',
    scopeSummary: 'Comprehensive exterior and interior CGI suite commissioned by a private developer for a high-end coastal residence in Southern Europe.',
    targetAudienceTag: 'Property Developer Commission',
    metrics: {
      turnaround: '6 working days',
      deliverables: '8 4K Renders',
      purpose: 'Off-Plan Presale Campaign',
    },
    caseStudy: {
      input: 'Revit architectural schematics, landscape plan, and material moodboard.',
      ourWork: 'High-detail 3D geometry modeling, stone masonry textures, reflecting pool water physics, and natural Mediterranean daylighting.',
      delivered: 'Suite of 8 high-resolution 4K exterior/interior visuals used across the developer billboard and sales gallery.',
    },
    mainImage: media('/assets/3D Rendering.jpg'),
    galleryImages: [
      {
        url: media('/assets/3D Rendering.jpg'),
        caption: 'Main courtyard facade with travertine limestone finishes and reflective water basin.',
      },
      {
        url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1800&q=85',
        caption: 'Sunken living lounge seamlessly opening to the private outdoor terrace.',
      },
      {
        url: 'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1800&q=85',
        caption: 'Gourmet kitchen rendering highlighting bespoke timber joinery and concealed lighting.',
      },
    ],
  },
  {
    id: 'marbella-hillside',
    title: 'Marbella Hillside Residence',
    propertyType: 'Exclusive Luxury Listing',
    serviceCategory: 'Volume Retouching & Twilight Conversion',
    scopeSummary: 'Full-property post-production package for an international agency handling a €4.8M hillside estate listing in Andalusia.',
    targetAudienceTag: 'Marketing Agency Partnership',
    metrics: {
      turnaround: '24 hours',
      deliverables: '32 Master Images',
      purpose: 'Global Luxury Portal Release',
    },
    caseStudy: {
      input: '32 bracketed RAW exposures from the agency photographer.',
      ourWork: 'Manual exposure blending, glare reduction on panoramic glazing, vertical geometry alignment, and digital twilight dusk conversion.',
      delivered: 'Complete print-ready and web-optimized asset delivery ready for JamesEdition and architectural press.',
    },
    mainImage: media('/assets/Photo video editing.jpg'),
    galleryImages: [
      {
        url: media('/assets/Photo video editing.jpg'),
        caption: 'Retouched reception salon with balanced natural daylight and crisp mountain views.',
      },
      {
        url: media('/assets/photo-03-after-web.jpg'),
        caption: 'Day-to-Dusk twilight conversion capturing ambient pool terrace lighting.',
      },
      {
        url: media('/assets/slide-02-after.jpg'),
        caption: 'Master suite interior with calibrated neutral whites and soft morning sun.',
      },
    ],
  },
  {
    id: 'canalside-heritage',
    title: 'Canalside Heritage Lofts',
    propertyType: 'Urban Adaptive Reuse',
    serviceCategory: 'Virtual Staging & 3D Walkthrough',
    scopeSummary: 'Digital transformation of 6 bare concrete shell lofts into bespoke Scandinavian-industrial residential showcases.',
    targetAudienceTag: 'Developer & Agency Joint Project',
    metrics: {
      turnaround: '5 working days',
      deliverables: '12 Staged Spaces + Video',
      purpose: 'Urban Regeneration Presales',
    },
    caseStudy: {
      input: 'Architectural floor plans and empty on-site photographs of bare brick walls.',
      ourWork: 'Curated 3D furniture styling, daylight calibration, and dynamic 60fps walkthrough sequence showcasing interior volume.',
      delivered: '12 virtually staged views and a 45-second social reel that achieved 100% reservation within 3 weeks of release.',
    },
    mainImage: media('/assets/Architectural animation Video_.jpg'),
    galleryImages: [
      {
        url: media('/assets/Architectural animation Video_.jpg'),
        caption: 'Cinematic opening frame from the Canalside Loft 3D promotional animation.',
      },
      {
        url: media('/assets/Interior design.png'),
        caption: 'Virtually styled open kitchen and dining area featuring bespoke fluted oak cabinetry.',
      },
      {
        url: media('/assets/Floorplan.jpg'),
        caption: 'Detailed 2D & 3D floor plan layout showing dual-aspect natural light zones.',
      },
    ],
  },
];

export const BROCHURE_QUALITY = {
  beforeAfter: {
    beforeImage: media('/assets/photo-03-before-web.jpg'),
    afterImage: media('/assets/photo-03-after-web.jpg'),
    beforeLabel: 'Original Camera Exposure',
    afterLabel: 'LS Media Master Retouch',
    title: 'Precision in Post-Production',
    description: 'Compare the unretouched camera file against our hand-blended master. Notice the natural window exposure, zero halos, true color fidelity, and vertical alignment.',
    instruction: 'Drag the slider horizontally to compare before and after.',
  },
  planToRender: {
    title: 'From Technical Plan to Evocative CGI',
    description: 'We preserve every architectural millimetre while infusing atmospheric mood and realistic material physics.',
    planImage: media('/assets/Floorplan.jpg'),
    renderImage: media('/assets/3D Rendering.jpg'),
    planLabel: 'CAD Floor Plan & Section',
    renderLabel: '4K CGI Master Render',
  },
  consistentViews: {
    title: 'Consistent across views',
    description: 'A consistent design, with materials and styling carried through each view.',
    images: [
      {
        url: media('/assets/3D Rendering.jpg'),
        title: 'Exterior Facade',
      },
      {
        url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=85',
        title: 'Terrace & Pool',
      },
      {
        url: 'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1000&q=85',
        title: 'Main Lounge',
      },
    ],
  },
};

export const BROCHURE_PARTNERSHIP_MODELS = [
  {
    id: 'deliverable',
    number: '01',
    name: 'Per Deliverable',
    subtitle: 'Standardized single tasks with transparent unit pricing',
    badge: 'On-Demand Flexibility',
    idealFor: 'Individual property listings, boutique agencies, and independent commercial photographers.',
    pricingLogic: 'Invoiced per approved, quality-assured deliverable (per photo, per room staged, per floor plan).',
    rateSummary: 'Photos from €1.80 • Staging from €28 • Floorplans from €60',
    features: [
      'No monthly commitment or minimum volume lock-in',
      'Fast standard 24–48h turnaround',
      'Standard 2-stage QA compliance on every file',
      'Direct upload via web portal or shared Dropbox/Drive',
    ],
  },
  {
    id: 'project',
    number: '02',
    name: 'Per Project Package',
    subtitle: 'Comprehensive visual suite for launch campaigns & developments',
    badge: 'Most Popular for Developers',
    idealFor: 'Property developers launching new residential, commercial, or mixed-use developments.',
    pricingLogic: 'Fixed turnkey quote based on architectural scope, viewpoint count, and delivery phases.',
    rateSummary: 'Custom quote based on scale • 3D renders from €44.95 • Films from €350',
    features: [
      'Phased milestones: Clay blockout approval, materials review, and final 8K masters',
      'Bundle discounts across 3D renders, architectural films, and 2D/3D floorplans',
      'Dedicated project director in Spain coordinating with Vietnam CGI studio',
      'Comprehensive master assets for print, web, LED billboards, and social media',
    ],
  },
  {
    id: 'retainer',
    number: '03',
    name: 'SLA Agency Retainer',
    subtitle: 'Dedicated production capacity for marketing agencies & high-volume brokerages',
    badge: 'White-Label Dedicated Team',
    idealFor: 'Creative marketing agencies and regional brokerage networks requiring regular monthly throughput.',
    pricingLogic: 'Predictable monthly retainer with guaranteed overnight capacity and preferred volume rates.',
    rateSummary: 'Preferred volume tier pricing • Guaranteed overnight slots • Custom Style Guide',
    features: [
      'Dedicated lead artist and retouchers trained exclusively on your agency brand style',
      'Guaranteed priority production queue with weekend coverage options',
      '100% white-label workflow: we operate seamlessly behind your agency banner',
      'EU Reverse Charge B2B invoicing with consolidated monthly accounts',
    ],
  },
];

export const BROCHURE_STEPS = [
  {
    num: '01',
    title: 'Brief & File Ingestion',
    desc: 'Share your CAD drawings, SketchUp/Revit files, or photographer RAW exposures along with the project timeline.',
  },
  {
    num: '02',
    title: 'Scope & Quote Confirmation',
    desc: 'Within hours, we confirm deliverables, exact pricing, revision milestones, and firm delivery dates.',
  },
  {
    num: '03',
    title: 'Interactive Milestone Review',
    desc: 'Review preliminary clay renders or initial color grades via our client portal with direct pin-point feedback.',
  },
  {
    num: '04',
    title: '2-Stage QA & Final Master Delivery',
    desc: 'Every file passes internal quality checks before master handoff in 4K/8K, web, and print formats.',
  },
];
