import { sendStudioMail } from '@/lib/mail';

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const str = (v: unknown, max = 500) => (typeof v === 'string' ? v.trim().slice(0, max) : '');
const json = (body: object, status = 200) => Response.json(body, { status });
const invalid = () => json({ success: false, error: 'INVALID_INPUT' }, 400);

export async function POST(req: Request) {
  let b: any;
  try {
    b = await req.json();
  } catch {
    return invalid();
  }

  const name = str(b?.customer?.name, 200);
  const email = str(b?.customer?.email, 200);
  const address = str(b?.customer?.address, 500);
  const items: unknown = b?.items;
  if (!name || !EMAIL.test(email) || !Array.isArray(items) || items.length === 0 || items.length > 100) return invalid();

  const lines: string[] = [];
  for (const it of items) {
    const id = str(it?.id, 200);
    if (!id || !Number.isInteger(it?.qty) || it.qty < 1 || it.qty > 1000) return invalid();
    const label = str(it?.label, 200);
    const price = typeof it?.subtotal === 'number' ? ` — €${it.subtotal.toFixed(2)}` : '';
    const details = str(it?.details, 2000);
    lines.push(`- ${id}${label ? ` (${label})` : ''} × ${it.qty}${price}${details ? `\n    ${details.replace(/\n/g, '\n    ')}` : ''}`);
  }

  const sent = await sendStudioMail({
    subject: `New order${str(b?.reference, 50) ? ` ${str(b.reference, 50)}` : ''}: ${name} (${items.length} item${items.length === 1 ? '' : 's'})`,
    replyTo: email,
    text: `A new order was built on the LS Media website. Prices below come from the visitor's browser; confirm them before invoicing.

Customer: ${name}
Email: ${email}
Project address: ${address || 'None provided'}
Delivery: ${str(b?.delivery, 100) || 'standard'}
Notes:
${str(b?.notes, 4000) || 'None'}

Items:
${lines.join('\n')}`,
  });

  if (!sent.ok) return json({ success: false, error: sent.error }, sent.error === 'EMAIL_NOT_CONFIGURED' ? 200 : 502);
  return json({ success: true });
}
