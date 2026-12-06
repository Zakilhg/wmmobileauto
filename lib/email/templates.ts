import type { QuoteInput } from "@/lib/validators/quote";
import { EMAIL_LOGO_URL, PRIMARY_COLOR } from "@/lib/config";

/** Escapes user-supplied text before it is placed in email HTML. */
export function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function serviceLabel(serviceType: QuoteInput["serviceType"]) {
  return serviceType === "mechanic" ? "Mobile Mechanic" : "Window Tint";
}

function telHref(phone: string) {
  const digits = phone.replace(/\D/g, "");
  return `tel:${digits.length === 10 ? `+1${digits}` : digits}`;
}

function shell(title: string, body: string, footer: string) {
  return `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${title}</title>
</head>
<body style="margin:0;padding:0;font-family:Arial,Helvetica,sans-serif;background-color:#f4f4f5;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background-color:#f4f4f5;padding:24px 12px;">
    <tr>
      <td align="center">
        <table width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background-color:#ffffff;border-radius:12px;overflow:hidden;border:1px solid #e4e4e7;">
          <tr>
            <td style="background-color:#0F172A;padding:20px 28px;border-bottom:4px solid ${PRIMARY_COLOR};">
              <img src="${EMAIL_LOGO_URL}" width="200" alt="Within Minutes Mobile Auto Repair" style="display:block;border:0;height:auto;margin:0 0 14px;">
              <h1 style="margin:0;color:#ffffff;font-size:20px;letter-spacing:0.5px;">${title}</h1>
            </td>
          </tr>
          <tr><td style="padding:28px;">${body}</td></tr>
          <tr>
            <td style="background-color:#fafafa;border-top:1px solid #e4e4e7;padding:16px 28px;text-align:center;">
              <p style="margin:0;color:#71717a;font-size:12px;">${footer}</p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

function row(label: string, value: string) {
  return `<tr>
    <td width="140" style="padding:8px 12px;color:#71717a;font-size:14px;vertical-align:top;">${label}</td>
    <td style="padding:8px 12px;color:#0F172A;font-size:14px;">${value}</td>
  </tr>`;
}

export function ownerEmailHtml(data: QuoteInput) {
  const name = escapeHtml(data.fullName);
  const phone = escapeHtml(data.phone);
  const email = data.email ? escapeHtml(data.email) : "";
  const details = escapeHtml(data.details).replace(/\n/g, "<br>");

  const body = `
    <p style="margin:0 0 20px;color:#3f3f46;font-size:15px;">
      <span style="display:inline-block;background-color:${PRIMARY_COLOR};color:#ffffff;padding:4px 10px;border-radius:999px;font-size:12px;font-weight:bold;text-transform:uppercase;letter-spacing:0.5px;">${serviceLabel(data.serviceType)}</span>
    </p>
    <table width="100%" cellpadding="0" cellspacing="0" style="background-color:#fafafa;border-radius:8px;margin-bottom:20px;">
      ${row("Name", name)}
      ${row("Phone", `<a href="${telHref(data.phone)}" style="color:${PRIMARY_COLOR};font-weight:bold;">${phone}</a>`)}
      ${row("Email", email ? `<a href="mailto:${email}" style="color:${PRIMARY_COLOR};">${email}</a>` : "Not provided")}
      ${row("Vehicle", escapeHtml(data.vehicle))}
      ${row("Location", escapeHtml(data.location))}
      ${row("Preferred time", data.preferredTime ? escapeHtml(data.preferredTime) : "Not specified")}
    </table>
    <h2 style="margin:0 0 8px;color:#0F172A;font-size:16px;">Details</h2>
    <div style="background-color:#fafafa;border-radius:8px;padding:16px;color:#0F172A;font-size:14px;line-height:1.6;">${details}</div>
    <p style="margin:24px 0 0;text-align:center;">
      <a href="${telHref(data.phone)}" style="display:inline-block;background-color:${PRIMARY_COLOR};color:#ffffff;text-decoration:none;font-weight:bold;padding:12px 24px;border-radius:8px;">Call ${name.split(" ")[0]}</a>
    </p>`;

  return shell("New quote request", body, "Submitted from the quote form on your website.");
}

export function customerEmailHtml(data: QuoteInput, businessName: string, phone: string) {
  const firstName = escapeHtml(data.fullName.split(" ")[0] || data.fullName);
  const safeBusiness = escapeHtml(businessName);
  const safePhone = escapeHtml(phone);

  const body = `
    <h2 style="margin:0 0 12px;color:#0F172A;font-size:22px;">Thanks, ${firstName}. We got your request.</h2>
    <p style="margin:0 0 20px;color:#3f3f46;font-size:15px;line-height:1.6;">
      Your <strong>${serviceLabel(data.serviceType)}</strong> request for your
      <strong>${escapeHtml(data.vehicle)}</strong> is in. We'll review the details and reach out
      to confirm timing and pricing.
    </p>
    <div style="background-color:#fafafa;border-radius:8px;padding:16px 20px;margin-bottom:20px;">
      <p style="margin:0 0 8px;color:#0F172A;font-size:15px;font-weight:bold;">What happens next</p>
      <ol style="margin:0;padding-left:20px;color:#3f3f46;font-size:14px;line-height:1.8;">
        <li>We review your request</li>
        <li>We contact you to confirm details and availability</li>
        <li>You get a clear quote before any work starts</li>
      </ol>
    </div>
    <p style="margin:0 0 8px;color:#3f3f46;font-size:14px;">Have photos of the issue? Text them to us, it helps.</p>
    <p style="margin:20px 0 0;text-align:center;">
      <a href="${telHref(phone)}" style="display:inline-block;background-color:${PRIMARY_COLOR};color:#ffffff;text-decoration:none;font-weight:bold;padding:12px 24px;border-radius:8px;">Call ${safePhone}</a>
    </p>`;

  return shell(safeBusiness, body, `${safeBusiness} Â· Mobile mechanic &amp; window tint`);
}
