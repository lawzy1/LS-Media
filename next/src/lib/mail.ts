import { Resend } from 'resend';

export type MailError = 'EMAIL_NOT_CONFIGURED' | 'EMAIL_DELIVERY_FAILED';

export const isMailConfigured = () => Boolean(process.env.RESEND_API_KEY && process.env.ADMIN_NOTIFICATION_EMAIL);

// Sends one plain-text mail to the studio. Never reports success unless Resend accepted it.
export async function sendStudioMail(m: {
  subject: string;
  text: string;
  replyTo?: string;
}): Promise<{ ok: true } | { ok: false; error: MailError }> {
  if (!isMailConfigured()) return { ok: false, error: 'EMAIL_NOT_CONFIGURED' };
  try {
    const { error } = await new Resend(process.env.RESEND_API_KEY).emails.send({
      from: process.env.ADMIN_SENDER_EMAIL || 'LS Media <onboarding@resend.dev>',
      to: [process.env.ADMIN_NOTIFICATION_EMAIL as string],
      subject: m.subject.replace(/[\r\n]+/g, ' '), // visitor-supplied text must not add mail headers
      text: m.text,
      replyTo: m.replyTo,
    });
    if (error) {
      console.error('[mail] Resend error:', error.message);
      return { ok: false, error: 'EMAIL_DELIVERY_FAILED' };
    }
    return { ok: true };
  } catch (err) {
    console.error('[mail] send failed:', err instanceof Error ? err.message : err);
    return { ok: false, error: 'EMAIL_DELIVERY_FAILED' };
  }
}
