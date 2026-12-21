import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

const rateMap = new Map<string, { count: number; reset: number }>();
const RATE_LIMIT = 3;
const RATE_WINDOW_MS = 60 * 1000;

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const entry = rateMap.get(ip);
  if (!entry || now > entry.reset) {
    rateMap.set(ip, { count: 1, reset: now + RATE_WINDOW_MS });
    return true;
  }
  if (entry.count >= RATE_LIMIT) return false;
  entry.count++;
  return true;
}

const schema = z.object({
  fullName: z.string().min(2).max(100),
  email: z.string().email(),
  phone: z.string().min(7).max(20),
  service: z.string().min(1),
  preferredDateTime: z.string().optional(),
  message: z.string().min(10).max(2000),
  consent: z.boolean().refine((v) => v === true),
  _hp: z.string().max(0),
});

export async function POST(req: NextRequest) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0] ?? "unknown";
  if (!checkRateLimit(ip)) {
    return NextResponse.json({ error: "Too many requests" }, { status: 429 });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }

  const result = schema.safeParse(body);
  if (!result.success) {
    return NextResponse.json({ error: "Validation failed", issues: result.error.issues }, { status: 422 });
  }

  const { fullName, email, phone, service, preferredDateTime, message, _hp } = result.data;

  if (_hp) {
    return NextResponse.json({ ok: true });
  }

  const toEmail = process.env.CONTACT_EMAIL_TO ?? "info@msdsolicitors.co.uk";

  if (process.env.RESEND_API_KEY) {
    try {
      const { Resend } = await import("resend");
      const resend = new Resend(process.env.RESEND_API_KEY);
      await resend.emails.send({
        from: `MSD Solicitors Website <noreply@${process.env.EMAIL_FROM_DOMAIN ?? "msdsolicitors.co.uk"}>`,
        to: [toEmail],
        reply_to: email,
        subject: `New Consultation Request — ${service} — ${fullName}`,
        text: [
          `Name: ${fullName}`,
          `Email: ${email}`,
          `Phone: ${phone}`,
          `Service: ${service}`,
          `Preferred Date/Time: ${preferredDateTime ?? "Not specified"}`,
          "",
          "Message:",
          message,
        ].join("\n"),
      });
    } catch (err) {
      console.error("Email send error:", err);
      return NextResponse.json({ error: "Email delivery failed" }, { status: 500 });
    }
  } else {
    console.log("[Consultation Form]", { fullName, email, phone, service, preferredDateTime, message });
  }

  return NextResponse.json({ ok: true });
}
