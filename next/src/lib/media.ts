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
