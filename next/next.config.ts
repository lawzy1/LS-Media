import type { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts');

// The repo root holds the Vite app's bun.lock; pin tracing to this folder so Next does not pick it.
const nextConfig: NextConfig = {
  outputFileTracingRoot: process.cwd(),
};

export default withNextIntl(nextConfig);
