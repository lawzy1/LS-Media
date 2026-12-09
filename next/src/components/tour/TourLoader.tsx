'use client';
import dynamic from 'next/dynamic';

// three.js (about 600KB) only downloads when a tour is actually rendered.
export const TourLoader = dynamic(() => import('./VirtualTourViewer').then((m) => m.VirtualTourViewer), {
  ssr: false,
  loading: () => <div className="aspect-video w-full animate-pulse rounded-xl bg-[#E4DED5]" aria-hidden="true" />,
});
