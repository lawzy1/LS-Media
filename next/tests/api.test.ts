import { beforeEach, describe, expect, test, vi } from 'vitest';

const send = vi.fn();
vi.mock('resend', () => ({
  Resend: class {
    emails = { send };
  },
}));

import { POST as postInquiry } from '../src/app/api/inquiries/route';
import { POST as postOrder } from '../src/app/api/orders/route';

const req = (body: unknown) =>
  new Request('http://test/api', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) });

const inquiry = { customerName: 'Anna', email: 'anna@example.com', company: 'Acme', services: ['3D Rendering'], message: 'Hi' };
const order = {
  customer: { name: 'Anna', email: 'anna@example.com', address: 'Damstraat 1, Amsterdam' },
  items: [
    { id: '3d-interior-render', qty: 2, label: 'Interior render' },
    { id: 'floor-plan', qty: 1 },
  ],
  delivery: 'standard',
};

beforeEach(() => {
  send.mockReset();
  send.mockResolvedValue({ data: { id: 'm1' }, error: null });
  process.env.RESEND_API_KEY = 're_test';
  process.env.ADMIN_NOTIFICATION_EMAIL = 'studio@example.com';
  process.env.ADMIN_SENDER_EMAIL = 'noreply@example.com';
});

describe('inquiries', () => {
  test('AC-4 inquiry sends one email to ADMIN_NOTIFICATION_EMAIL with replyTo = customer email', async () => {
    const res = await postInquiry(req(inquiry));
    expect(res.status).toBe(200);
    expect(await res.json()).toMatchObject({ success: true });
    expect(send).toHaveBeenCalledTimes(1);
    const mail = send.mock.calls[0][0];
    expect(mail.to).toEqual(['studio@example.com']);
    expect(mail.replyTo).toBe('anna@example.com');
    expect(mail.text).toContain('Anna');
  });

  test('AC-4 missing RESEND_API_KEY returns success false EMAIL_NOT_CONFIGURED', async () => {
    delete process.env.RESEND_API_KEY;
    const body = await (await postInquiry(req(inquiry))).json();
    expect(body).toMatchObject({ success: false, error: 'EMAIL_NOT_CONFIGURED' });
    expect(send).not.toHaveBeenCalled();
  });

  test('AC-4 resend failure returns success false EMAIL_DELIVERY_FAILED', async () => {
    send.mockResolvedValue({ data: null, error: { message: 'domain not verified' } });
    const body = await (await postInquiry(req(inquiry))).json();
    expect(body).toMatchObject({ success: false, error: 'EMAIL_DELIVERY_FAILED' });
  });

  test('AC-4 resend throwing returns success false EMAIL_DELIVERY_FAILED', async () => {
    send.mockRejectedValue(new Error('network'));
    const body = await (await postInquiry(req(inquiry))).json();
    expect(body).toMatchObject({ success: false, error: 'EMAIL_DELIVERY_FAILED' });
  });

  test('AC-4 honeypot filled returns 200 and sends nothing', async () => {
    const res = await postInquiry(req({ ...inquiry, website: 'http://spam.example' }));
    expect(res.status).toBe(200);
    expect(send).not.toHaveBeenCalled();
  });

  test('AC-4 missing name or bad email returns 400 INVALID_INPUT', async () => {
    for (const bad of [{ ...inquiry, customerName: '' }, { ...inquiry, email: 'nope' }]) {
      const res = await postInquiry(req(bad));
      expect(res.status).toBe(400);
      expect(await res.json()).toMatchObject({ success: false, error: 'INVALID_INPUT' });
    }
    expect(send).not.toHaveBeenCalled();
  });

  test('AC-4 line breaks in name or company never reach the mail subject', async () => {
    await postInquiry(req({ ...inquiry, customerName: 'Anna\r\nBcc: evil@example.com', company: 'Acme\nX-Hdr: 1' }));
    const subject: string = send.mock.calls[0][0].subject;
    expect(subject).not.toMatch(/[\r\n]/);
    expect(subject).toContain('Anna');
  });

  test('AC-3 line breaks in the customer name never reach the order subject', async () => {
    await postOrder(req({ ...order, customer: { ...order.customer, name: 'Anna\r\nBcc: evil@example.com' } }));
    expect(send.mock.calls[0][0].subject).not.toMatch(/[\r\n]/);
  });

  test('AC-4 invalid JSON returns 400 INVALID_INPUT', async () => {
    const res = await postInquiry(new Request('http://test/api', { method: 'POST', body: '{nope' }));
    expect(res.status).toBe(400);
  });
});

describe('orders', () => {
  test('AC-3 order with items sends one email listing every item', async () => {
    const res = await postOrder(req(order));
    expect(res.status).toBe(200);
    expect(await res.json()).toMatchObject({ success: true });
    expect(send).toHaveBeenCalledTimes(1);
    const text: string = send.mock.calls[0][0].text;
    expect(text).toContain('3d-interior-render');
    expect(text).toContain('floor-plan');
    expect(text).toContain('Damstraat 1');
    expect(send.mock.calls[0][0].replyTo).toBe('anna@example.com');
  });

  test('AC-3 order email carries the reference, project notes and each item\'s details', async () => {
    const full = {
      ...order,
      reference: 'LSM-2026-1234',
      notes: 'Project: Villa Sol\nVAT: NL123',
      items: [{ id: 'p1', qty: 1, label: 'Interior render', details: 'Living room, Scandinavian, 2 views' }],
    };
    await postOrder(req(full));
    const mail = send.mock.calls[0][0];
    expect(mail.subject).toContain('LSM-2026-1234');
    expect(mail.text).toContain('Villa Sol');
    expect(mail.text).toContain('Living room, Scandinavian, 2 views');
  });

  test('AC-3 empty items, qty <= 0 or bad email returns 400 INVALID_INPUT and sends nothing', async () => {
    const bad = [
      { ...order, items: [] },
      { ...order, items: [{ id: 'x', qty: 0 }] },
      { ...order, items: [{ id: 'x', qty: -1 }] },
      { ...order, items: [{ id: 'x', qty: 1.5 }] },
      { ...order, customer: { ...order.customer, email: 'nope' } },
      { ...order, customer: { ...order.customer, name: '' } },
    ];
    for (const b of bad) {
      const res = await postOrder(req(b));
      expect(res.status).toBe(400);
      expect(await res.json()).toMatchObject({ success: false, error: 'INVALID_INPUT' });
    }
    expect(send).not.toHaveBeenCalled();
  });

  test('AC-3 order with Resend down returns success false, never a false success', async () => {
    send.mockResolvedValue({ data: null, error: { message: 'down' } });
    const body = await (await postOrder(req(order))).json();
    expect(body).toMatchObject({ success: false, error: 'EMAIL_DELIVERY_FAILED' });
  });
});
