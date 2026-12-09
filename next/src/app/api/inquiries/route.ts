import { sendStudioMail } from '@/lib/mail';

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const str = (v: unknown, max = 5000) => (typeof v === 'string' ? v.trim().slice(0, max) : '');
const json = (body: object, status = 200) => Response.json(body, { status });

export async function POST(req: Request) {
  let b: Record<string, unknown>;
  try {
    b = await req.json();
  } catch {
    return json({ success: false, error: 'INVALID_INPUT' }, 400);
  }

  // Honeypot: a real visitor never fills the hidden "website" field. Pretend it worked.
  if (str(b.website)) return json({ success: true });

  const name = str(b.customerName, 200);
  const email = str(b.email, 200);
  if (!name || !EMAIL.test(email)) return json({ success: false, error: 'INVALID_INPUT' }, 400);

  const services = Array.isArray(b.services) ? b.services.map((s) => str(s, 200)).filter(Boolean).join(', ') : str(b.services, 500);
  const person = b.recipient === 'lin' ? 'Lin (Head of Interior Design)' : 'Thomas (Owner & Managing Director)';

  const sent = await sendStudioMail({
    subject: `New Project Inquiry: ${name} (${str(b.company, 200) || 'Direct Client'})`,
    replyTo: email,
    text: `A new inquiry was submitted through the LS Media contact form.

Customer: ${name}
Company: ${str(b.company, 200) || 'None provided'}
Email: ${email}
Phone/WhatsApp: ${str(b.phone, 100) || 'None provided'}
Selected contact: ${person}
Selected services: ${services || 'None selected'}
Timeline: ${str(b.desiredTimeline, 200) || 'Standard'}
Cloud assets link: ${str(b.fileLink, 500) || 'None provided'}

Message:
${str(b.message) || 'No additional message provided.'}`,
  });

  if (!sent.ok) return json({ success: false, error: sent.error }, sent.error === 'EMAIL_NOT_CONFIGURED' ? 200 : 502);
  return json({ success: true });
}
