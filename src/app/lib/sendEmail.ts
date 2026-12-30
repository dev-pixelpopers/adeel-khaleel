import nodemailer from "nodemailer";

// Server-only helper for sending the site's emails over SMTP.
// Settings come from environment variables (.env.local in development,
// the hosting provider's environment settings in production):
//   SMTP_HOST, SMTP_PORT, SMTP_SECURE, SMTP_USER, SMTP_PASS,
//   CONTACT_FROM_EMAIL (optional, defaults to SMTP_USER)

type SendSiteEmailOptions = {
  fromName: string;
  to: string | undefined;
  replyTo?: string;
  subject: string;
  html: string;
  text: string;
};

let transporter: ReturnType<typeof nodemailer.createTransport> | null = null;

function getTransporter() {
  const user = process.env.SMTP_USER;
  // Gmail app passwords are shown in groups of four; the spaces aren't part of it
  const pass = process.env.SMTP_PASS?.replace(/\s+/g, "");
  if (!user || !pass) return null;

  if (!transporter) {
    const port = Number(process.env.SMTP_PORT) || 465;
    transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || "smtp.gmail.com",
      port,
      // true for 465 (SSL); false for 587 (STARTTLS)
      secure: process.env.SMTP_SECURE ? process.env.SMTP_SECURE === "true" : port === 465,
      auth: { user, pass },
    });
  }
  return transporter;
}

export async function sendSiteEmail({ fromName, to, replyTo, subject, html, text }: SendSiteEmailOptions) {
  const mailer = getTransporter();
  const fromEmail = process.env.CONTACT_FROM_EMAIL || process.env.SMTP_USER;
  if (!mailer || !to || !fromEmail) {
    throw new Error("not-configured");
  }

  await mailer.sendMail({
    from: { name: fromName, address: fromEmail },
    to,
    replyTo,
    subject,
    html,
    text,
  });
}

// Escapes user input before it is placed in the HTML email body.
export function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

// Short, log-friendly description of an SMTP failure (never includes the password).
export function describeEmailError(error: unknown) {
  if (error && typeof error === "object") {
    const e = error as { code?: string; responseCode?: number; response?: string; message?: string };
    return [e.code, e.responseCode, e.response || e.message].filter(Boolean).join(" | ");
  }
  return String(error);
}
