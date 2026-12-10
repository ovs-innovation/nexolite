import nodemailer from "nodemailer";
import { Enquiry, PartnershipApplication } from "./db.js";

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function getSmtpConfig() {
  const user = process.env.SMTP_USER || "helpdesk.nexolite@gmail.com";
  const pass = (process.env.SMTP_PASS || "").replace(/\s+/g, "");
  const host = process.env.SMTP_HOST || "smtp.gmail.com";
  const port = Number(process.env.SMTP_PORT || 465);
  return { user, pass, host, port };
}

export function isMailerConfigured(): boolean {
  const { user, pass } = getSmtpConfig();
  return Boolean(user && pass);
}

function createTransporter() {
  const { user, pass, host, port } = getSmtpConfig();
  if (!user || !pass) {
    throw new Error("SMTP credentials are not configured in backend/.env");
  }
  return nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: { user, pass },
  });
}

export async function sendOtpEmail({
  to,
  code,
  purpose,
}: {
  to: string;
  code: string;
  purpose: "login" | "register";
}): Promise<void> {
  const { user } = getSmtpConfig();
  const transporter = createTransporter();
  const actionLabel =
    purpose === "register"
      ? "Complete Your Account Registration"
      : "Sign In to Your Buyer Account";

  await transporter.sendMail({
    from: `"NEXOLITE Aerospace" <${user}>`,
    to,
    subject: `${code} is your NEXOLITE verification code`,
    text: `${actionLabel}\n\nYour 6-digit verification code is: ${code}\n\nThis code expires in 10 minutes. If you did not request this code, please ignore this email.`,
    html: `
      <div style="font-family:Inter,Arial,sans-serif;max-width:520px;margin:0 auto;padding:24px;background:#ffffff;border:1px solid #e5e7eb;border-radius:12px;">
        <p style="margin:0 0 8px;font-size:12px;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;color:#EA580C;">NEXOLITE &bull; Buyer Portal</p>
        <h2 style="margin:0 0 12px;font-size:20px;color:#111317;">${escapeHtml(actionLabel)}</h2>
        <p style="margin:0 0 20px;font-size:14px;line-height:1.6;color:#4E535E;">
          Use the 6-digit verification code below to verify your email address. This code is valid for 10 minutes.
        </p>
        <div style="background:#F4F5F7;border:1px solid #E2E5EC;border-radius:10px;padding:18px;text-align:center;margin:0 0 20px;">
          <span style="font-size:30px;font-weight:800;letter-spacing:0.28em;color:#111317;">${escapeHtml(code)}</span>
        </div>
        <p style="margin:0;font-size:12px;color:#7C828E;">
          If you did not request this code, you can safely ignore this email.
        </p>
      </div>
    `,
  });
}

export async function sendEnquiryNotificationEmail(
  enquiry: Enquiry
): Promise<void> {
  const { user } = getSmtpConfig();
  const adminEmail =
    process.env.ADMIN_NOTIFICATION_EMAIL ||
    user ||
    "helpdesk.nexolite@gmail.com";
  const transporter = createTransporter();

  const subject = `[NEXOLITE Enquiry] ${enquiry.id} — ${enquiry.productName || "General Enquiry"}`;
  const text = [
    `New Enquiry Received (${enquiry.id})`,
    `Date: ${enquiry.createdAt}`,
    `Name: ${enquiry.name}`,
    `Company: ${enquiry.company || "-"}`,
    `Email: ${enquiry.email}`,
    `Phone: ${enquiry.phone || "-"}`,
    `Product / Subject: ${enquiry.productName || "General Enquiry"}`,
    `Quantity: ${enquiry.quantity || "TBD"}`,
    ``,
    `Message:`,
    enquiry.message,
  ].join("\n");

  const html = `
    <div style="font-family:Inter,Arial,sans-serif;max-width:600px;margin:0 auto;padding:24px;background:#ffffff;border:1px solid #e5e7eb;border-radius:12px;">
      <p style="margin:0 0 6px;font-size:12px;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;color:#EA580C;">New Customer Enquiry</p>
      <h2 style="margin:0 0 16px;font-size:20px;color:#111317;">${escapeHtml(enquiry.id)} &mdash; ${escapeHtml(enquiry.productName || "General Enquiry")}</h2>
      <table style="width:100%;border-collapse:collapse;font-size:14px;color:#111317;margin-bottom:18px;">
        <tr><td style="padding:8px 0;color:#6B7280;width:140px;">Buyer Name</td><td style="padding:8px 0;font-weight:600;">${escapeHtml(enquiry.name)}</td></tr>
        <tr><td style="padding:8px 0;color:#6B7280;">Organization</td><td style="padding:8px 0;">${escapeHtml(enquiry.company || "—")}</td></tr>
        <tr><td style="padding:8px 0;color:#6B7280;">Email</td><td style="padding:8px 0;"><a href="mailto:${escapeHtml(enquiry.email)}" style="color:#EA580C;">${escapeHtml(enquiry.email)}</a></td></tr>
        <tr><td style="padding:8px 0;color:#6B7280;">Phone / WhatsApp</td><td style="padding:8px 0;">${escapeHtml(enquiry.phone || "—")}</td></tr>
        <tr><td style="padding:8px 0;color:#6B7280;">Product / Ref</td><td style="padding:8px 0;font-weight:600;">${escapeHtml(enquiry.productName || "General Enquiry")}</td></tr>
        <tr><td style="padding:8px 0;color:#6B7280;">Quantity</td><td style="padding:8px 0;">${escapeHtml(enquiry.quantity || "TBD")}</td></tr>
        <tr><td style="padding:8px 0;color:#6B7280;">Date</td><td style="padding:8px 0;">${escapeHtml(enquiry.createdAt)}</td></tr>
      </table>
      <div style="background:#F4F5F7;border-radius:10px;padding:14px;">
        <p style="margin:0 0 6px;font-size:12px;font-weight:700;color:#4E535E;text-transform:uppercase;">Message / Notes</p>
        <p style="margin:0;font-size:14px;line-height:1.6;color:#111317;white-space:pre-line;">${escapeHtml(enquiry.message)}</p>
      </div>
    </div>
  `;

  await transporter.sendMail({
    from: `"NEXOLITE Website" <${user}>`,
    to: adminEmail,
    replyTo: enquiry.email,
    subject,
    text,
    html,
  });
}

export async function sendPartnershipApplicationEmail(
  application: PartnershipApplication
): Promise<void> {
  const { user } = getSmtpConfig();
  const adminEmail =
    process.env.ADMIN_NOTIFICATION_EMAIL ||
    user ||
    "helpdesk.nexolite@gmail.com";
  const transporter = createTransporter();

  const subject = `[NEXOLITE Partnership] ${application.partnerType} Application — ${application.name}`;
  const text = [
    `New Partnership Application Received (${application.id})`,
    `Partnership Type: ${application.partnerType}`,
    `Applicant Name: ${application.name}`,
    `Mobile Number: ${application.mobile}`,
    `Address: ${application.address}`,
    `Email: ${application.email || "-"}`,
    `Date: ${application.createdAt}`,
    application.notes ? `\nNotes:\n${application.notes}` : "",
  ]
    .filter(Boolean)
    .join("\n");

  const html = `
    <div style="font-family:Inter,Arial,sans-serif;max-width:600px;margin:0 auto;padding:24px;background:#ffffff;border:1px solid #e5e7eb;border-radius:12px;">
      <p style="margin:0 0 6px;font-size:12px;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;color:#EA580C;">New Partnership Application</p>
      <h2 style="margin:0 0 16px;font-size:20px;color:#111317;">${escapeHtml(application.partnerType)} &mdash; ${escapeHtml(application.name)}</h2>
      <table style="width:100%;border-collapse:collapse;font-size:14px;color:#111317;margin-bottom:18px;">
        <tr><td style="padding:8px 0;color:#6B7280;width:150px;">Application ID</td><td style="padding:8px 0;font-weight:600;">${escapeHtml(application.id)}</td></tr>
        <tr><td style="padding:8px 0;color:#6B7280;">Type of Partner</td><td style="padding:8px 0;font-weight:700;color:#EA580C;">${escapeHtml(application.partnerType)}</td></tr>
        <tr><td style="padding:8px 0;color:#6B7280;">Full Name</td><td style="padding:8px 0;font-weight:600;">${escapeHtml(application.name)}</td></tr>
        <tr><td style="padding:8px 0;color:#6B7280;">Mobile Number</td><td style="padding:8px 0;font-weight:600;">${escapeHtml(application.mobile)}</td></tr>
        <tr><td style="padding:8px 0;color:#6B7280;">Address</td><td style="padding:8px 0;white-space:pre-line;">${escapeHtml(application.address)}</td></tr>
        ${application.email ? `<tr><td style="padding:8px 0;color:#6B7280;">Email</td><td style="padding:8px 0;"><a href="mailto:${escapeHtml(application.email)}" style="color:#EA580C;">${escapeHtml(application.email)}</a></td></tr>` : ""}
        <tr><td style="padding:8px 0;color:#6B7280;">Date</td><td style="padding:8px 0;">${escapeHtml(application.createdAt)}</td></tr>
      </table>
      ${
        application.notes
          ? `<div style="background:#F4F5F7;border-radius:10px;padding:14px;">
              <p style="margin:0 0 6px;font-size:12px;font-weight:700;color:#4E535E;text-transform:uppercase;">Additional Notes</p>
              <p style="margin:0;font-size:14px;line-height:1.6;color:#111317;white-space:pre-line;">${escapeHtml(application.notes)}</p>
            </div>`
          : ""
      }
    </div>
  `;

  await transporter.sendMail({
    from: `"NEXOLITE Website" <${user}>`,
    to: adminEmail,
    ...(application.email ? { replyTo: application.email } : {}),
    subject,
    text,
    html,
  });
}
