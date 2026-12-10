const BASE = (process.env.NEXT_PUBLIC_MEDIA_URL || '').replace(/\/$/, '');

// Heavy images and video live on Cloudflare R2, not in the Vercel deployment.
// Without NEXT_PUBLIC_MEDIA_URL (local dev only) the path is returned unchanged.
export function media(path: string): string {
  if (!BASE) {
    if (process.env.NODE_ENV === 'production') throw new Error('NEXT_PUBLIC_MEDIA_URL is not set');
    return path;
  }
  let p = path;
  try {
    p = decodeURI(path);
  } catch {
    // keep as is
  }
  return BASE + encodeURI(p);
}

// srcset for a hero image: upload-media.mjs writes key-800.webp and key-1400.webp next to the 2000px original.
export function mediaSrcSet(path: string): string {
  const base = path.replace(/\.[^.]+$/, '');
  return `${media(`${base}-800.webp`)} 800w, ${media(`${base}-1400.webp`)} 1400w, ${media(path)} 2000w`;
}
