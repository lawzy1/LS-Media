/**
 * MASTER PRICING CONFIGURATION (Single Source of Truth)
 * Approved Master Price List for LS Media Innovations
 */

export interface MasterProduct {
  id: string;
  name: string;
  price: string;
  unit: string;
  formattedPrice: string;
  description: string;
  note?: string;
  category: 'interior' | 'exterior';
}

export const MASTER_PRICE_LIST: MasterProduct[] = [
  {
    id: '3d-interior-render',
    name: '3D Interior Render *',
    price: '€44.95',
    unit: '/ image',
    formattedPrice: '€44.95 / image',
    description: 'Interior renders based on your floor plan or photos.',
    category: 'interior',
  },
  {
    id: 'ai-interior-visual',
    name: 'AI Interior Visual',
    price: '€9.95',
    unit: '/ image',
    formattedPrice: '€9.95 / image',
    description: 'AI visuals checked by our team for proportions, furniture size and layout.',
    category: 'interior',
  },
  {
    id: '3d-interior-custom-styling',
    name: '3D Interior Render — Custom Styling *',
    price: '€75',
    unit: '/ image',
    formattedPrice: '€75 / image',
    description: 'Based on your layout, with your choice of style, furniture and materials.',
    category: 'interior',
  },
  {
    id: '360-interior-render',
    name: '360° Interior Render',
    price: '€55',
    unit: '/ panorama',
    formattedPrice: '€55 / panorama',
    description: 'A 360° view that lets you look around the room.',
    category: 'interior',
  },
  {
    id: 'furnished-3d-floor-plan',
    name: 'Furnished 3D Floor Plan',
    price: '€60',
    unit: '/ floor plan',
    formattedPrice: '€60 / floor plan',
    description: 'A furnished, top-down view that makes the layout easy to understand. Dimensions can be added.',
    note: 'Price covers a standard apartment under 120 m², with 1–3 bedrooms and up to 2 bathrooms.',
    category: 'interior',
  },
  {
    id: '3d-exterior-houses-villas',
    name: '3D Exterior Render — Houses & Villas *',
    price: '€85',
    unit: '/ image',
    formattedPrice: '€85 / image',
    description: 'Exterior views of houses and villas, including the immediate surroundings.',
    category: 'exterior',
  },
  {
    id: '3d-exterior-apartment-commercial',
    name: '3D Exterior Render — Apartment & Commercial Buildings',
    price: '€95',
    unit: '/ image',
    formattedPrice: '€95 / image',
    description: 'Exterior views of apartment blocks, offices and commercial buildings, including the immediate surroundings.',
    note: 'Price applies to orders of 4 or more visuals of the same building',
    category: 'exterior',
  },
  {
    id: 'garden-terrace-render',
    name: 'Garden & Terrace Render',
    price: '€55',
    unit: '/ image',
    formattedPrice: '€55 / image',
    description: 'Views of gardens, terraces, patios, balconies and other outdoor spaces.',
    category: 'exterior',
  },
  {
    id: 'birdseye-render',
    name: 'Bird’s-eye Render',
    price: 'Quoted per project',
    unit: '',
    formattedPrice: 'Quoted per project',
    description: 'A view from above showing the building, site layout and surrounding area.',
    category: 'exterior',
  },
];

export const MASTER_INTERIOR_PRODUCTS = MASTER_PRICE_LIST.filter((p) => p.category === 'interior');
export const MASTER_EXTERIOR_PRODUCTS = MASTER_PRICE_LIST.filter((p) => p.category === 'exterior');

export const getMasterProduct = (id: string): MasterProduct | undefined => {
  return MASTER_PRICE_LIST.find((p) => p.id === id);
};
