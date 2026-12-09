import { isMailConfigured } from '@/lib/mail';

export const dynamic = 'force-dynamic';

export function GET() {
  return Response.json({ configured: isMailConfigured() });
}
