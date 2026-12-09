import { BrandConfig, BrandIdentityConfig } from '../types';

export const BRAND_IDENTITY_CONFIG: BrandIdentityConfig = {
  logoLightBg: '/logo.svg',
  logoDarkBg: '/logo.svg',
  logoChampagneMonochrome: null,
  primaryBrandColor: '#E9653B',
  buttonContrastColor: '#E9653B',
  isBrandColorVerified: true,
  paletteNote:
    'Official brand identity: Primary Orange #E9653B, Muted Teal #3E6665, Dark Teal #193332, Soft Light Background #F4F7F7, Border #E2E8E7.',
  proposedPalette: {
    ink: '#193332',
    graphite: '#193332',
    warmWhite: '#FFFFFF',
    ivory: '#F4F7F7',
    champagne: '#E9653B',
    champagneLight: '#FDEEE9',
    goldDeep: '#D4542B',
  },
};

export const BRAND_CONFIG: BrandConfig = {
  brandName: 'LS Media',
  tagline: 'Real estate photo editing & 3D rendering',
  positioningStatement:
    'Professional real estate visual production for photographers, real estate agents and property developers.',
  disclaimers: {
    noArchitectureDesign:
      'LS Media produces commercial visual media and 3D architectural renderings. We do not provide architectural structural licensing or engineering calculations.',
    noFieldSurvey:
      'Physical site surveys are arranged upon individual project agreement.',
    noGlobalShooting:
      'On-site photography availability is confirmed per request based on local partner network capacity.',
    prototypeNotice:
      'Interactive business demo with sample orders, projects, and invoices.',
  },
  supportedMarkets: [
    {
      code: 'EUR',
      countryName: 'Europe',
      nativeName: 'Europe',
      currency: 'EUR (€)',
      standardFormats: ['High-res JPEG', 'TIFF 16-bit', 'Web MLS'],
      note: 'Optimized for international real estate listings and marketing presentations.',
    },
  ],
};
