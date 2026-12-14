import { NextResponse } from "next/server";
import { treatmentLabel, validateContact, type ContactPayload } from "@/lib/contact";

export const runtime = "nodejs";

/**
 * Contact form endpoint.
 * Delivery channels (configure at least one in the environment):
 *  - CONTACT_WEBHOOK_URL: receives the enquiry as JSON (Zapier, Make, n8n, CRM…)
 *  - RESEND_API_KEY + CONTACT_TO_EMAIL (+ CONTACT_FROM_EMAIL): email via Resend
 * With neither configured the endpoint answers 503 `not_configured`, and the
 * form offers WhatsApp / email hand-off instead of pretending to succeed.
 */

// Best-effort per-instance rate limit (serverless instances do not share memory).
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, { count: number; reset: number }>();

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = hits.get(ip);
  if (!entry || entry.reset < now) {
    hits.set(ip, { count: 1, reset: now + WINDOW_MS });
    return false;
  }
  entry.count += 1;
  return entry.count > MAX_PER_WINDOW;
}

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

async function sendWebhook(url: string, data: ContactPayload, meta: Record<string, string>) {
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      source: "navidentclinic.com",
      name: data.name,
      email: data.email,
      phone: data.phone,
      treatment: data.treatment,
      treatmentLabel: treatmentLabel(data.treatment),
      message: data.message,
      ...meta,
    }),
    signal: AbortSignal.timeout(10_000),
  });
  if (!res.ok) throw new Error(`Webhook responded ${res.status}`);
}

async function sendResend(apiKey: string, to: string, from: string, data: ContactPayload) {
  const rows: [string, string][] = [
    ["Name", data.name],
    ["Email", data.email],
    ["Phone", data.phone || "—"],
    ["Treatment", treatmentLabel(data.treatment)],
  ];
  const html = `
    <h2>New consultation request</h2>
    <table cellpadding="6">${rows.map(([k, v]) => `<tr><td><strong>${k}</strong></td><td>${escapeHtml(v)}</td></tr>`).join("")}</table>
    <p><strong>Message</strong></p>
    <p style="white-space:pre-wrap">${escapeHtml(data.message)}</p>`;
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: data.email,
      subject: `Consultation request — ${treatmentLabel(data.treatment)} — ${data.name}`,
      html,
    }),
    signal: AbortSignal.timeout(10_000),
  });
  if (!res.ok) throw new Error(`Resend responded ${res.status}`);
}

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (rateLimited(ip)) {
    return NextResponse.json({ ok: false, error: "rate_limited" }, { status: 429 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "invalid_json" }, { status: 400 });
  }

  const { data, errors } = validateContact((body ?? {}) as Partial<ContactPayload>);
  if (!data) {
    return NextResponse.json({ ok: false, error: "validation", fields: errors }, { status: 422 });
  }

  // Honeypot filled: accept silently so bots get no signal, but deliver nothing.
  if (data.company) {
    return NextResponse.json({ ok: true });
  }

  const webhook = process.env.CONTACT_WEBHOOK_URL;
  const resendKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL ?? "Navident Website <onboarding@resend.dev>";

  const channels: Promise<void>[] = [];
  const meta = { submittedAt: new Date().toISOString(), page: request.headers.get("referer") ?? "" };
  if (webhook) channels.push(sendWebhook(webhook, data, meta));
  if (resendKey && to) channels.push(sendResend(resendKey, to, from, data));

  if (!channels.length) {
    return NextResponse.json({ ok: false, error: "not_configured" }, { status: 503 });
  }

  const results = await Promise.allSettled(channels);
  const delivered = results.some((r) => r.status === "fulfilled");
  results.forEach((r) => {
    if (r.status === "rejected") console.error("[contact] delivery failed:", r.reason);
  });

  return delivered
    ? NextResponse.json({ ok: true })
    : NextResponse.json({ ok: false, error: "delivery_failed" }, { status: 502 });
}
