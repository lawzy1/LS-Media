import express, { Request, Response } from 'express';
import path from 'path';
import nodemailer from 'nodemailer';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: '10mb' }));

// ---------------------------------------------------------------------------
// Email Service Helper (Resend or SMTP)
// ---------------------------------------------------------------------------
const RESEND_API_KEY = process.env.RESEND_API_KEY || '';
const SMTP_HOST = process.env.SMTP_HOST || '';
const SMTP_PORT = parseInt(process.env.SMTP_PORT || '587', 10);
const SMTP_USER = process.env.SMTP_USER || '';
const SMTP_PASS = process.env.SMTP_PASS || '';
const SMTP_SECURE = process.env.SMTP_SECURE === 'true' || SMTP_PORT === 465;

const SENDER_EMAIL = process.env.ADMIN_SENDER_EMAIL || 'thomas@ls-media.com';
const NOTIFICATION_EMAIL = process.env.ADMIN_NOTIFICATION_EMAIL || 'thomas@ls-media.com';

function isEmailSendingConfigured(): boolean {
  return Boolean(RESEND_API_KEY || (SMTP_HOST && SMTP_USER && SMTP_PASS));
}

function getEmailProvider(): string {
  if (RESEND_API_KEY) return 'resend';
  if (SMTP_HOST && SMTP_USER) return 'smtp';
  return 'none';
}

interface SendEmailParams {
  to: string;
  fromName: string;
  fromEmail?: string;
  subject: string;
  text: string;
  html?: string;
  replyTo?: string;
}

async function sendEmail(params: SendEmailParams): Promise<{ success: boolean; messageId?: string; error?: string }> {
  const fromAddress = params.fromEmail || SENDER_EMAIL;
  const fromFormatted = `"${params.fromName} (LS Media)" <${fromAddress}>`;

  // 1. Try Resend if configured
  if (RESEND_API_KEY) {
    try {
      const response = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${RESEND_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: fromFormatted,
          to: [params.to],
          subject: params.subject,
          text: params.text,
          html: params.html || `<div style="font-family:sans-serif;white-space:pre-wrap;line-height:1.6;">${params.text}</div>`,
          reply_to: params.replyTo || SENDER_EMAIL,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || `Resend API returned status ${response.status}`);
      }

      const resData = await response.json();
      return { success: true, messageId: resData.id };
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : String(err);
      console.error('[Email Error - Resend]:', message);
      return { success: false, error: message };
    }
  }

  // 2. Try SMTP if configured
  if (SMTP_HOST && SMTP_USER && SMTP_PASS) {
    try {
      const transporter = nodemailer.createTransport({
        host: SMTP_HOST,
        port: SMTP_PORT,
        secure: SMTP_SECURE,
        auth: {
          user: SMTP_USER,
          pass: SMTP_PASS,
        },
      });

      const info = await transporter.sendMail({
        from: fromFormatted,
        to: params.to,
        subject: params.subject,
        text: params.text,
        html: params.html || `<div style="font-family:sans-serif;white-space:pre-wrap;line-height:1.6;">${params.text}</div>`,
        replyTo: params.replyTo || SENDER_EMAIL,
      });

      return { success: true, messageId: info.messageId };
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : String(err);
      console.error('[Email Error - SMTP]:', message);
      return { success: false, error: message };
    }
  }

  return {
    success: false,
    error: 'Email service is not configured. Please set RESEND_API_KEY or SMTP credentials in the server environment.',
  };
}

// ---------------------------------------------------------------------------
// API Routes
// ---------------------------------------------------------------------------

// Check Email service configuration status
app.get(['/api/email/config', '/api/email/status'], (req: Request, res: Response) => {
  const host = req.get('host') || 'localhost:3000';
  const protocol = req.protocol || 'http';
  res.json({
    configured: isEmailSendingConfigured(),
    provider: getEmailProvider(),
    senderEmail: SENDER_EMAIL,
    notificationEmail: NOTIFICATION_EMAIL,
    inboundWebhookUrl: `${protocol}://${host}/api/inquiries/inbound-webhook`,
  });
});

// Check Website Analytics configuration
app.get('/api/analytics/config', (_req: Request, res: Response) => {
  const dashboardUrl =
    process.env.CLOUDFLARE_ANALYTICS_URL ||
    process.env.VITE_CLOUDFLARE_ANALYTICS_URL ||
    '';
  const beaconToken = process.env.VITE_CLOUDFLARE_BEACON_TOKEN || '';

  res.json({
    configured: Boolean(dashboardUrl),
    dashboardUrl,
    beaconTokenConfigured: Boolean(beaconToken),
  });
});

// Submit customer inquiry from public contact form
app.post('/api/inquiries/submit', async (req: Request, res: Response) => {
  try {
    const {
      customerName,
      company,
      email,
      phone,
      recipient,
      services,
      desiredTimeline,
      message,
      fileLink,
    } = req.body;

    if (!customerName || !email) {
      return res.status(400).json({ error: 'Customer name and email are required.' });
    }

    // If email sending is not configured, do not pretend it succeeded
    if (!isEmailSendingConfigured()) {
      return res.status(200).json({
        success: false,
        emailConfigured: false,
        saved: false,
        notificationSent: false,
        error: 'EMAIL_NOT_CONFIGURED',
        message: 'Dịch vụ email chưa được cấu hình. Biểu mẫu chưa gửi đi thật sự.',
      });
    }

    const assignedPerson = recipient === 'lin' ? 'Lin (Head of Interior Design)' : 'Thomas (Owner & Managing Director)';
    const servicesList = Array.isArray(services) ? services.join(', ') : services || 'None selected';

    const emailResult = await sendEmail({
      to: NOTIFICATION_EMAIL,
      fromName: 'LS Media Inquiries',
      subject: `New Project Inquiry: ${customerName} (${company || 'Direct Client'})`,
      text: `A new inquiry has been submitted through the LS Media contact form.

Customer: ${customerName}
Company: ${company || 'None provided'}
Email: ${email}
Phone/WhatsApp: ${phone || 'None provided'}
Selected Contact: ${assignedPerson}
Selected Services: ${servicesList}
Timeline: ${desiredTimeline || 'Standard'}
Cloud Assets Link: ${fileLink || 'None provided'}

Message:
${message || 'No additional message provided.'}

This inquiry is recorded in the LS Media Admin Inbox.`,
      replyTo: email,
    });

    if (!emailResult.success) {
      return res.status(200).json({
        success: false,
        emailConfigured: true,
        saved: false,
        notificationSent: false,
        error: 'EMAIL_DELIVERY_FAILED',
        message: emailResult.error || 'Failed to send notification email.',
      });
    }

    res.json({
      success: true,
      emailConfigured: true,
      saved: true,
      notificationSent: true,
      message: 'Inquiry received and sent successfully.',
    });
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : String(err);
    console.error('Error in /api/inquiries/submit:', errorMsg);
    res.status(500).json({ error: 'Failed to process inquiry submission.' });
  }
});

// Admin reply to customer inquiry
app.post('/api/inquiries/reply', async (req: Request, res: Response) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader) {
      return res.status(401).json({ error: 'Unauthorized: Admin authorization is required.' });
    }

    const {
      inquiryId,
      inquiryCode,
      customerEmail,
      customerName,
      senderName,
      content,
    } = req.body;

    if (!customerEmail || !content || !content.trim()) {
      return res.status(400).json({ error: 'Customer email and message content are required.' });
    }

    // Verify if email service is configured
    if (!isEmailSendingConfigured()) {
      return res.status(503).json({
        error: 'EMAIL_SERVICE_NOT_CONFIGURED',
        message:
          'Email service is not configured. Please set RESEND_API_KEY or SMTP credentials in your server environment settings to send real customer emails.',
      });
    }

    const effectiveSender = senderName === 'Lin' ? 'Lin' : 'Thomas';
    const subjectCode = inquiryCode || inquiryId || 'LSM';
    const emailSubject = `Re: Project Inquiry [${subjectCode}] - LS Media`;

    const emailResult = await sendEmail({
      to: customerEmail,
      fromName: effectiveSender,
      subject: emailSubject,
      text: content,
      replyTo: SENDER_EMAIL,
    });

    if (!emailResult.success) {
      return res.status(502).json({
        error: 'EMAIL_DELIVERY_FAILED',
        message: emailResult.error || 'The email provider rejected the outgoing message.',
      });
    }

    res.json({
      success: true,
      delivered: true,
      messageId: emailResult.messageId,
      sentAt: new Date().toISOString(),
      senderName: effectiveSender,
      senderEmail: SENDER_EMAIL,
    });
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : String(err);
    console.error('Error in /api/inquiries/reply:', errorMsg);
    res.status(500).json({ error: 'Failed to send customer reply.' });
  }
});

// Inbound email webhook for incoming customer replies
app.post('/api/inquiries/inbound-webhook', async (req: Request, res: Response) => {
  try {
    const payload = req.body;
    console.log('[Inbound Email Webhook Received]:', JSON.stringify(payload));
    res.json({ received: true, timestamp: new Date().toISOString() });
  } catch (err: unknown) {
    console.error('Error in /api/inquiries/inbound-webhook:', err);
    res.status(500).json({ error: 'Failed to process inbound webhook.' });
  }
});

// Static assets from public folder
const publicPath = path.join(process.cwd(), 'public');
app.use(express.static(publicPath));

// Guard: Don't let missing media files or /assets/* fall through to Vite SPA index.html
app.use((req: Request, res: Response, next) => {
  if (
    req.path.startsWith('/assets/') ||
    req.path.startsWith('/virtual-tour/') ||
    /\.(jpg|jpeg|png|webp|gif|svg|mp4|webm|pdf|woff|woff2|ttf)$/i.test(req.path)
  ) {
    return res.status(404).json({ error: 'Asset not found', path: req.path });
  }
  next();
});

// ---------------------------------------------------------------------------
// Vite Middleware / Static serving
// ---------------------------------------------------------------------------
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`LS Media Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
