'use client';
import React, { useEffect, useRef } from 'react';
import { useMockStore } from '../../data/mockStore';

/**
 * Official Cloudflare Web Analytics integration for LS Media public website.
 * - Only tracks public pages (Netherlands, Belgium, Spain audience).
 * - Excludes admin pages and internal portals.
 * - Handles client-side SPA route changes cleanly.
 * - Privacy-preserving: No personal data or inquiry content is ever sent.
 */
export const CloudflareAnalytics: React.FC = () => {
  const { currentRoute } = useMockStore();
  const initializedRef = useRef(false);

  const beaconToken = process.env.NEXT_PUBLIC_CLOUDFLARE_BEACON_TOKEN;

  // Determine if current route is a public website page
  const isAdminOrPortalRoute =
    currentRoute.startsWith('/quan-tri') ||
    currentRoute.startsWith('/nhan-vien') ||
    currentRoute.startsWith('/doi-tac') ||
    currentRoute.startsWith('/khach-hang') ||
    currentRoute.startsWith('/he-thong-thiet-ke');

  useEffect(() => {
    // If no beacon token is configured or we are on an internal admin route, skip tracking
    if (!beaconToken || isAdminOrPortalRoute) {
      return;
    }

    // First-time script injection
    if (!initializedRef.current) {
      const existingScript = document.querySelector('script[src*="cloudflareinsights.com/beacon.min.js"]');
      if (!existingScript) {
        const script = document.createElement('script');
        script.defer = true;
        script.src = 'https://static.cloudflareinsights.com/beacon.min.js';
        script.setAttribute(
          'data-cf-beacon',
          JSON.stringify({
            token: beaconToken,
            spa: true,
          })
        );
        document.head.appendChild(script);
      }
      initializedRef.current = true;
    }

    // If Cloudflare SPA tracking is active and window.__cfBeacon is available, notify page change
    // Excludes any personal query params or inquiry contents
    try {
      if (typeof window !== 'undefined' && (window as unknown as { __cfBeacon?: { trackPage?: () => void } }).__cfBeacon) {
        (window as unknown as { __cfBeacon?: { trackPage?: () => void } }).__cfBeacon?.trackPage?.();
      }
    } catch {
      // Benign if beacon has not loaded yet
    }
  }, [currentRoute, beaconToken, isAdminOrPortalRoute]);

  return null;
};
