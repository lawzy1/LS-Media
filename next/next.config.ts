import type { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts');

// The repo root holds the Vite app's bun.lock; pin tracing to this folder so Next does not pick it.
const nextConfig: NextConfig = {
  outputFileTracingRoot: process.cwd(),
  // Temporary: media served from public/media until R2 is live. Filenames are not hashed, so cache 1 day, not immutable.
  async headers() {
    return [{ source: "/media/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }] }];
  },
};

export default withNextIntl(nextConfig);
