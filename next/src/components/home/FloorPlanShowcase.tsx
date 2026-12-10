'use client';
import React, { useState } from 'react';
import { Layers, Compass } from 'lucide-react';

export const FloorPlanShowcase: React.FC = () => {
  const [viewMode, setViewMode] = useState<'2d' | '3d'>('2d');

  return (
    <div className="relative w-full h-full bg-[#FAFBFB] flex flex-col justify-between overflow-hidden select-none">
      {/* Top Bar with Mode Switcher */}
      <div className="p-4 sm:p-5 flex items-center justify-between border-b border-[#E2E8E7] bg-white/90 backdrop-blur-xs z-10">
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold text-[#193332] uppercase tracking-wider">
            Residence Floor Plan
          </span>
          <span className="text-[11px] text-stone-500 font-mono hidden sm:inline">
            &bull; Total 128 m² | 3 Beds, 2 Baths
          </span>
        </div>

        {/* View Mode Toggle: 2D Blueprint vs 3D Isometric */}
        <div className="flex items-center bg-[#F0F4F4] rounded-md p-0.5 border border-[#E2E8E7]">
          <button
            type="button"
            onClick={() => setViewMode('2d')}
            className={`px-3 py-1 text-xs font-medium rounded transition-all cursor-pointer ${
              viewMode === '2d'
                ? 'bg-white text-[#193332] shadow-xs font-semibold'
                : 'text-stone-600 hover:text-[#193332]'
            }`}
          >
            2D Plan
          </button>
          <button
            type="button"
            onClick={() => setViewMode('3d')}
            className={`px-3 py-1 text-xs font-medium rounded transition-all cursor-pointer ${
              viewMode === '3d'
                ? 'bg-white text-[#193332] shadow-xs font-semibold'
                : 'text-stone-600 hover:text-[#193332]'
            }`}
          >
            3D Isometric
          </button>
        </div>
      </div>

      {/* Main Floor Plan Graphic Area */}
      <div className="relative flex-1 w-full p-4 sm:p-8 flex items-center justify-center overflow-hidden">
        {viewMode === '2d' ? (
          /* High-clarity 2D Architectural Plan */
          <div className="w-full max-w-xl aspect-4/3 relative bg-white border border-[#D5DFDE] rounded shadow-xs p-4 sm:p-6 flex flex-col justify-between animate-in fade-in duration-300">
            {/* North Compass */}
            <div className="absolute top-4 right-4 flex flex-col items-center text-[10px] text-stone-400 font-mono">
              <Compass className="w-5 h-5 text-[#3E6665]" />
              <span>N</span>
            </div>

            {/* Architectural Layout SVG */}
            <svg
              viewBox="0 0 600 420"
              className="w-full h-full"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Outer boundary walls */}
              <rect
                x="40"
                y="30"
                width="520"
                height="350"
                fill="#FAFCFC"
                stroke="#193332"
                strokeWidth="6"
              />

              {/* Terrace area */}
              <rect
                x="40"
                y="30"
                width="160"
                height="100"
                fill="#F0F4F4"
                stroke="#3E6665"
                strokeWidth="2"
                strokeDasharray="4 4"
              />
              <text x="120" y="85" textAnchor="middle" fill="#3E6665" fontSize="13" fontWeight="600">
                TERRACE 16 m²
              </text>

              {/* Living & Dining room */}
              <line x1="200" y1="30" x2="200" y2="240" stroke="#193332" strokeWidth="4" />
              <line x1="40" y1="240" x2="360" y2="240" stroke="#193332" strokeWidth="4" />
              <text x="120" y="180" textAnchor="middle" fill="#193332" fontSize="15" fontWeight="bold">
                LIVING &amp; DINING
              </text>
              <text x="120" y="202" textAnchor="middle" fill="#718B8A" fontSize="12">
                6.80 m × 4.90 m (33 m²)
              </text>

              {/* Kitchen */}
              <line x1="200" y1="130" x2="360" y2="130" stroke="#193332" strokeWidth="4" />
              <text x="280" y="75" textAnchor="middle" fill="#193332" fontSize="14" fontWeight="600">
                OPEN KITCHEN
              </text>
              <text x="280" y="95" textAnchor="middle" fill="#718B8A" fontSize="11">
                3.80 m × 3.20 m (12 m²)
              </text>

              {/* Kitchen Island Counter Graphic */}
              <rect x="230" y="105" width="100" height="20" fill="#E2E8E7" stroke="#3E6665" strokeWidth="1.5" />

              {/* Hallway & Bathroom */}
              <line x1="360" y1="30" x2="360" y2="380" stroke="#193332" strokeWidth="4" />
              <rect x="230" y="160" width="130" height="80" fill="#F4F7F7" stroke="#3E6665" strokeWidth="2" />
              <text x="295" y="198" textAnchor="middle" fill="#193332" fontSize="12" fontWeight="600">
                BATHROOM
              </text>
              <text x="295" y="216" textAnchor="middle" fill="#718B8A" fontSize="10">
                2.80 m × 2.40 m
              </text>

              {/* Master Bedroom */}
              <line x1="360" y1="210" x2="560" y2="210" stroke="#193332" strokeWidth="4" />
              <text x="460" y="115" textAnchor="middle" fill="#193332" fontSize="15" fontWeight="bold">
                MASTER BEDROOM
              </text>
              <text x="460" y="137" textAnchor="middle" fill="#718B8A" fontSize="12">
                4.80 m × 4.20 m (20 m²)
              </text>

              {/* Master Bed placement indicator */}
              <rect x="420" y="45" width="80" height="60" rx="4" fill="#F0F4F4" stroke="#A4BDBB" strokeWidth="1.5" />

              {/* Bedroom 2 */}
              <text x="460" y="295" textAnchor="middle" fill="#193332" fontSize="14" fontWeight="600">
                BEDROOM 2
              </text>
              <text x="460" y="315" textAnchor="middle" fill="#718B8A" fontSize="11">
                4.20 m × 3.50 m (15 m²)
              </text>

              {/* Bedroom 3 / Home Office */}
              <text x="120" y="310" textAnchor="middle" fill="#193332" fontSize="14" fontWeight="600">
                STUDY / GUEST
              </text>
              <text x="120" y="330" textAnchor="middle" fill="#718B8A" fontSize="11">
                3.40 m × 3.10 m (11 m²)
              </text>

              {/* Dimension measurement line */}
              <line x1="40" y1="395" x2="560" y2="395" stroke="#E9653B" strokeWidth="1.5" />
              <line x1="40" y1="390" x2="40" y2="400" stroke="#E9653B" strokeWidth="1.5" />
              <line x1="560" y1="390" x2="560" y2="400" stroke="#E9653B" strokeWidth="1.5" />
              <text x="300" y="412" textAnchor="middle" fill="#E9653B" fontSize="12" fontWeight="bold" fontFamily="monospace">
                13.40 METERS
              </text>
            </svg>

            {/* Bottom plan scale and export tags */}
            <div className="pt-2 border-t border-stone-100 flex items-center justify-between text-[11px] text-stone-500 font-mono">
              <span>SCALE 1:100 @ A3</span>
              <span className="text-[#3E6665] font-medium">Vector PDF &amp; PNG Included</span>
            </div>
          </div>
        ) : (
          /* High-clarity 3D Isometric View */
          <div className="w-full h-full max-h-[460px] relative rounded-lg overflow-hidden border border-[#D5DFDE] shadow-sm animate-in fade-in duration-300">
            <img loading="lazy" decoding="async"
              src="https://images.unsplash.com/photo-1628744448840-55bdb2497bd4?auto=format&fit=crop&w=1600&q=85"
              alt="3D Architectural Floor Plan Layout"
              className="w-full h-full object-cover"
            />
            <div className="absolute bottom-4 left-4 bg-[#193332]/90 text-white px-3 py-1.5 rounded text-xs backdrop-blur-xs font-mono">
              3D Isometric Layout &bull; Materials &amp; Lighting Rendered
            </div>
          </div>
        )}
      </div>

      {/* Subtle bottom detail strip */}
      <div className="px-5 py-2.5 bg-white border-t border-[#E2E8E7] flex items-center justify-between text-xs text-stone-500">
        <span className="font-medium text-[#193332]">Redrawn from architect DWG / PDF or hand sketch</span>
        <span className="text-[11px] text-[#3E6665]">Delivery in 24 hours</span>
      </div>
    </div>
  );
};
