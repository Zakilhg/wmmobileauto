import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { quoteSchema } from "@/lib/validators/quote";
import { BUSINESS_NAME, EMAIL_TO, PUBLIC_PHONE } from "@/lib/config";
import { checkRateLimit, recordSubmission } from "@/lib/rate-limit";
import { customerEmailHtml, ownerEmailHtml, serviceLabel } from "@/lib/email/templates";

export const dynamic = "force-dynamic";

// Use your verified domain; falls back to Resend's test sender.
const FROM_EMAIL = process.env.FROM_EMAIL || "onboarding@resend.dev";

function clientIp(request: NextRequest) {
  return (
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown"
  );
}

export async function POST(request: NextRequest) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("Quote form: RESEND_API_KEY is not set.");
    return NextResponse.json(
      {
        error: `Online requests are temporarily unavailable. Please call or text ${PUBLIC_PHONE}.`,
      },
      { status: 503 },
    );
  }

  const ip = clientIp(request);
  const rate = checkRateLimit(ip);
  if (!rate.allowed) {
    return NextResponse.json(
      { error: `We just received a request from you. Please wait ${rate.retryAfter}s.` },
      { status: 429, headers: { "Retry-After": String(rate.retryAfter) } },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const parsed = quoteSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Please check the highlighted fields.", issues: parsed.error.flatten() },
      { status: 400 },
    );
  }

  // Bots fill the hidden field: pretend success, send nothing.
  if (parsed.data.honeypot) {
    return NextResponse.json({ ok: true });
  }

  const data = parsed.data;
  const resend = new Resend(apiKey);
  const ownerEmail = process.env.EMAIL_TO || EMAIL_TO;
  const fromAddress = `${BUSINESS_NAME} <${FROM_EMAIL}>`;

  // Resend reports failures in the return value rather than throwing.
  try {
    const { error } = await resend.emails.send({
      from: fromAddress,
      to: ownerEmail,
      reply_to: data.email || undefined,
      subject: `New quote request: ${data.fullName} (${serviceLabel(data.serviceType)})`,
      html: ownerEmailHtml(data),
    });
    if (error) throw new Error(`${error.name}: ${error.message}`);
  } catch (error) {
    console.error("Quote form: failed to send owner email:", error);
    return NextResponse.json(
      {
        error: `We couldn't send your request. Please try again or call ${PUBLIC_PHONE}.`,
      },
      { status: 502 },
    );
  }

  recordSubmission(ip);

  if (data.email) {
    try {
      const { error } = await resend.emails.send({
        from: fromAddress,
        to: data.email,
        subject: `We received your request - ${BUSINESS_NAME}`,
        html: customerEmailHtml(data, BUSINESS_NAME, PUBLIC_PHONE),
      });
      if (error) throw new Error(`${error.name}: ${error.message}`);
    } catch (error) {
      // The owner already has the lead; a failed confirmation should not fail the request.
      console.error("Quote form: failed to send customer confirmation:", error);
    }
  }

  return NextResponse.json({ ok: true });
}
