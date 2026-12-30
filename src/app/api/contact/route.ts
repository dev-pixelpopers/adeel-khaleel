import { NextResponse } from "next/server";
import { describeEmailError, escapeHtml, sendSiteEmail } from "@/app/lib/sendEmail";

// Receives the Contact page appointment form (src/app/compounts/ContactSection.tsx)
// and emails it to CONTACT_TO_EMAIL.

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^[0-9+()\-.\s]{7,20}$/;

const CONTACT_METHODS: Record<string, string> = {
  email: "Email",
  call: "Call",
};

const field = (value: unknown, max: number) => String(value ?? "").trim().slice(0, max);

export async function POST(request: Request) {
  let body: Record<string, unknown> = {};
  try {
    body = await request.json();
  } catch {
    // fall through to validation
  }

  const firstName = field(body.firstName, 100);
  const lastName = field(body.lastName, 100);
  const homePhone = field(body.homePhone, 30);
  const mobilePhone = field(body.mobilePhone, 30);
  const business = field(body.business, 150);
  const email = field(body.email, 254).toLowerCase();
  const contactMethod = CONTACT_METHODS[String(body.contactMethod)];
  const reason = field(body.reason, 5000);

  if (!firstName || !lastName) {
    return NextResponse.json({ error: "Please enter your first and last name." }, { status: 400 });
  }
  if (!PHONE_RE.test(mobilePhone)) {
    return NextResponse.json({ error: "Please enter a valid mobile number." }, { status: 400 });
  }
  if (homePhone && !PHONE_RE.test(homePhone)) {
    return NextResponse.json({ error: "Please enter a valid home phone number." }, { status: 400 });
  }
  if (!EMAIL_RE.test(email)) {
    return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
  }
  if (!contactMethod) {
    return NextResponse.json({ error: "Please choose a preferred contact method." }, { status: 400 });
  }
  if (!reason) {
    return NextResponse.json({ error: "Please tell us the reason for contacting us." }, { status: 400 });
  }

  const name = `${firstName} ${lastName}`;
  const rows: [string, string][] = [
    ["Name", name],
    ["Email", email],
    ["Mobile Number", mobilePhone],
    ["Home Phone Number", homePhone || "—"],
    ["Business", business || "—"],
    ["Preferred Contact Method", contactMethod],
  ];

  const html = `
    <h2>New appointment request from the website</h2>
    ${rows.map(([label, value]) => `<p><strong>${label}:</strong> ${escapeHtml(value)}</p>`).join("\n    ")}
    <p><strong>Reason for Contact:</strong></p>
    <p style="white-space:pre-wrap">${escapeHtml(reason)}</p>
  `;
  const text = `New appointment request from the website\n\n${rows
    .map(([label, value]) => `${label}: ${value}`)
    .join("\n")}\n\nReason for Contact:\n${reason}`;

  try {
    await sendSiteEmail({
      fromName: "Mohammed Adeel Khaleel, MD - Website",
      to: process.env.CONTACT_TO_EMAIL,
      replyTo: email,
      subject: `[Appointment Request] ${name}`,
      html,
      text,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    if (error instanceof Error && error.message === "not-configured") {
      console.error("Contact: missing SMTP configuration (SMTP_USER / SMTP_PASS / CONTACT_TO_EMAIL)");
      return NextResponse.json({ error: "Messaging is unavailable right now." }, { status: 500 });
    }
    console.error("Contact email failed:", describeEmailError(error));
    return NextResponse.json({ error: "Something went wrong. Please try again." }, { status: 500 });
  }
}
