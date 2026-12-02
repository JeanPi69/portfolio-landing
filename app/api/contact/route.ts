import nodemailer from "nodemailer";
import { NextRequest, NextResponse } from "next/server";
import { CONTACT_LIMITS, isValidEmail } from "../../lib/contact";
import { BRAND } from "../../lib/translations";

const CONTACT_TO = "jean@jpierredev.tech";

// Self-hosted mailcow. SMTP_USER is a send-only mailbox and is also the From
// address, because mailcow only lets a login send as its own mailbox.
const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS } = process.env;
const smtpPort = Number(SMTP_PORT || 465);
const mailer =
  SMTP_HOST && SMTP_USER && SMTP_PASS
    ? nodemailer.createTransport({
        host: SMTP_HOST,
        port: smtpPort,
        // 465 is implicit TLS; any other port must upgrade with STARTTLS
        secure: smtpPort === 465,
        requireTLS: smtpPort !== 465,
        auth: { user: SMTP_USER, pass: SMTP_PASS },
        // Fail fast instead of holding the request for nodemailer's 2-minute defaults
        connectionTimeout: 10_000,
        greetingTimeout: 10_000,
        socketTimeout: 20_000,
      })
    : null;

// In-memory rate limit per IP. This works because the app runs as a single
// pm2 instance; with several instances it would need a shared store.
const RATE_LIMIT_MAX = 5;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const submissionsByIp = new Map<string, number[]>();

// The largest valid payload is ~5.4 KB (field limits + JSON overhead).
// The reverse proxy should also cap the body (nginx: client_max_body_size).
const MAX_BODY_BYTES = 16 * 1024;

// x-real-ip goes first: `next start` always fills x-forwarded-for with the socket
// address when it is missing, so behind a proxy that only sets X-Real-IP every
// visitor would otherwise share 127.0.0.1.
function getClientIp(req: NextRequest): string {
  const realIp = req.headers.get("x-real-ip")?.trim();
  if (realIp) return realIp;
  return req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  // Drop expired entries so the map does not grow with every new IP
  for (const [key, times] of submissionsByIp) {
    if (times.every((t) => now - t >= RATE_LIMIT_WINDOW_MS)) submissionsByIp.delete(key);
  }
  const recent = (submissionsByIp.get(ip) ?? []).filter(
    (t) => now - t < RATE_LIMIT_WINDOW_MS
  );
  const limited = recent.length >= RATE_LIMIT_MAX;
  if (!limited) recent.push(now);
  submissionsByIp.set(ip, recent);
  return limited;
}

type ContactPayload = { name: string; email: string; message: string };

function parsePayload(body: Record<string, unknown>): ContactPayload | null {
  const { name, email, message } = body;
  if (typeof name !== "string" || typeof email !== "string" || typeof message !== "string") {
    return null;
  }
  const fields = { name: name.trim(), email: email.trim(), message: message.trim() };
  if (!fields.name || !fields.email || !fields.message) return null;
  if (
    fields.name.length > CONTACT_LIMITS.name ||
    fields.email.length > CONTACT_LIMITS.email ||
    fields.message.length > CONTACT_LIMITS.message
  ) {
    return null;
  }
  if (!isValidEmail(fields.email)) return null;
  // Strip line breaks so the name cannot inject headers into the subject.
  return { ...fields, name: fields.name.replace(/[\r\n]+/g, " ") };
}

function buildEmailHtml(name: string, email: string, message: string): string {
  const escaped = (s: string) =>
    s
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;")
      .replace(/\n/g, "<br>");

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>New Portfolio Transmission</title>
</head>
<body style="margin:0;padding:0;background-color:#0b0f10;font-family:'Space Grotesk',Arial,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background-color:#0b0f10;padding:40px 20px;">
    <tr>
      <td align="center">
        <table width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;border:1px solid #3c4a42;">

          <!-- Terminal header bar -->
          <tr>
            <td style="background-color:#323537;padding:10px 16px;border-bottom:1px solid #3c4a42;">
              <table cellpadding="0" cellspacing="0">
                <tr>
                  <td style="padding-right:8px;"><div style="width:12px;height:12px;background-color:#363a3b;display:inline-block;"></div></td>
                  <td style="padding-right:8px;"><div style="width:12px;height:12px;background-color:#363a3b;display:inline-block;"></div></td>
                  <td style="padding-right:16px;"><div style="width:12px;height:12px;background-color:#4edea3;display:inline-block;"></div></td>
                  <td style="color:#bbcabf;font-size:11px;letter-spacing:0.05em;">root@jp_huapaya: ~/logs/transmission_received.log</td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Body -->
          <tr>
            <td style="background-color:#101415;padding:40px 32px;">

              <!-- Status row -->
              <table cellpadding="0" cellspacing="0" style="margin-bottom:32px;">
                <tr>
                  <td style="padding-right:16px;vertical-align:top;">
                    <div style="width:56px;height:56px;border:2px solid #4edea3;display:flex;align-items:center;justify-content:center;text-align:center;line-height:56px;">
                      <span style="color:#4edea3;font-size:28px;font-weight:700;">✓</span>
                    </div>
                  </td>
                  <td style="vertical-align:middle;">
                    <p style="margin:0 0 4px;color:#4edea3;font-size:13px;font-weight:700;letter-spacing:0.15em;text-transform:uppercase;">NEW TRANSMISSION RECEIVED</p>
                    <p style="margin:0;color:#bbcabf;font-size:12px;">Someone reached out via your portfolio contact form.</p>
                  </td>
                </tr>
              </table>

              <!-- Divider -->
              <div style="height:1px;background-color:#3c4a42;margin-bottom:32px;"></div>

              <!-- Field: NAME -->
              <p style="margin:0 0 4px;color:#4edea3;font-size:11px;font-weight:700;letter-spacing:0.15em;text-transform:uppercase;">&gt; NAME</p>
              <p style="margin:0 0 24px;color:#e0e3e5;font-size:15px;padding-left:12px;border-left:2px solid #3c4a42;">${escaped(name)}</p>

              <!-- Field: EMAIL -->
              <p style="margin:0 0 4px;color:#4edea3;font-size:11px;font-weight:700;letter-spacing:0.15em;text-transform:uppercase;">&gt; EMAIL</p>
              <p style="margin:0 0 24px;color:#e0e3e5;font-size:15px;padding-left:12px;border-left:2px solid #3c4a42;">${escaped(email)}</p>

              <!-- Field: MESSAGE -->
              <p style="margin:0 0 4px;color:#4edea3;font-size:11px;font-weight:700;letter-spacing:0.15em;text-transform:uppercase;">&gt; MESSAGE</p>
              <div style="margin:0 0 32px;color:#e0e3e5;font-size:15px;line-height:1.7;padding:16px;background-color:#1d2022;border-left:2px solid #4edea3;">${escaped(message)}</div>

              <!-- Divider -->
              <div style="height:1px;background-color:#3c4a42;margin-bottom:24px;"></div>

              <!-- Terminal log lines -->
              <p style="margin:0 0 4px;color:#bbcabf;font-size:11px;">&gt; Sender validated... <span style="color:#4edea3;">[OK]</span></p>
              <p style="margin:0 0 4px;color:#bbcabf;font-size:11px;">&gt; Message encrypted... <span style="color:#4edea3;">[OK]</span></p>
              <p style="margin:0 0 4px;color:#bbcabf;font-size:11px;">&gt; Transmission logged... <span style="color:#4edea3;">[OK]</span></p>
              <p style="margin:0;color:#4edea3;font-size:11px;">&gt; Reply to: ${escaped(email)}</p>

            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background-color:#0b0f10;padding:16px 32px;border-top:1px solid #3c4a42;text-align:center;">
              <p style="margin:0;color:#bbcabf;font-size:11px;letter-spacing:0.05em;">${BRAND} · Portfolio Contact System</p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

export async function POST(req: NextRequest) {
  if (!mailer) {
    console.error("Contact form: email service is not configured");
    return NextResponse.json({ error: "Service unavailable" }, { status: 500 });
  }

  // Reject oversized bodies before buffering them
  if (Number(req.headers.get("content-length") ?? 0) > MAX_BODY_BYTES) {
    return NextResponse.json({ error: "Payload too large" }, { status: 413 });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }
  if (typeof body !== "object" || body === null || Array.isArray(body)) {
    return NextResponse.json({ error: "Invalid fields" }, { status: 400 });
  }
  const fields = body as Record<string, unknown>;

  // Honeypot: bots fill the hidden "website" field. Pretend success, send nothing.
  if (fields.website !== undefined && fields.website !== null && fields.website !== "") {
    return NextResponse.json({ ok: true });
  }

  const payload = parsePayload(fields);
  if (!payload) {
    return NextResponse.json({ error: "Invalid fields" }, { status: 400 });
  }

  if (isRateLimited(getClientIp(req))) {
    return NextResponse.json({ error: "Too many requests" }, { status: 429 });
  }

  const { name, email, message } = payload;
  try {
    await mailer.sendMail({
      from: { name: "Portfolio Contact", address: SMTP_USER! },
      to: CONTACT_TO,
      replyTo: email,
      subject: `[Portfolio] New message from ${name}`,
      html: buildEmailHtml(name, email, message),
      text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
    });
  } catch (error) {
    console.error("Contact form: SMTP error", error);
    return NextResponse.json({ error: "Send failed" }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}
