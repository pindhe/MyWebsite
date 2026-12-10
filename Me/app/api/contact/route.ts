import { NextResponse } from "next/server";
import { siteConfig } from "@/lib/config";
import { createMessageId, saveContactMessage } from "@/lib/contact-store";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX = 6;

const rateState = globalThis as {
  __pindheContactRates?: Map<string, number[]>;
};

function isRateLimited(ip: string): boolean {
  const map = rateState.__pindheContactRates ?? new Map<string, number[]>();
  rateState.__pindheContactRates = map;
  const now = Date.now();
  const recent = (map.get(ip) ?? []).filter((ts) => now - ts < RATE_WINDOW_MS);
  if (recent.length >= RATE_MAX) {
    map.set(ip, recent);
    return true;
  }
  recent.push(now);
  map.set(ip, recent);
  return false;
}

function cleanSingleLine(input: unknown, maxLen: number): string {
  if (typeof input !== "string") return "";
  return input.replace(/[\r\n\t]+/g, " ").trim().slice(0, maxLen);
}

type Body = {
  name?: unknown;
  email?: unknown;
  topic?: unknown;
  budget?: unknown;
  message?: unknown;
  company?: unknown;
};

export async function POST(request: Request) {
  let body: Body;
  try {
    body = (await request.json()) as Body;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request payload." }, { status: 400 });
  }

  // Honeypot anti-spam field
  if (typeof body.company === "string" && body.company.trim().length > 0) {
    return NextResponse.json({ ok: true, skipped: true });
  }

  const forwardedFor = request.headers.get("x-forwarded-for") ?? "";
  const clientIp = forwardedFor.split(",")[0]?.trim() || "local";
  if (isRateLimited(clientIp)) {
    return NextResponse.json(
      { ok: false, error: "Too many messages sent recently. Please wait a few minutes or chat on WhatsApp." },
      { status: 429 }
    );
  }

  const name = cleanSingleLine(body.name, 80);
  const email = cleanSingleLine(body.email, 120);
  const topic = cleanSingleLine(body.topic, 60) || "General Inquiry";
  const budget = cleanSingleLine(body.budget, 40);
  const message = typeof body.message === "string" ? body.message.trim().slice(0, 4000) : "";

  if (name.length < 2) {
    return NextResponse.json({ ok: false, error: "Please enter your full name." }, { status: 400 });
  }
  if (!EMAIL_RE.test(email)) {
    return NextResponse.json({ ok: false, error: "Please enter a valid email address." }, { status: 400 });
  }
  if (message.length < 8) {
    return NextResponse.json(
      { ok: false, error: "Please write a message of at least 8 characters." },
      { status: 400 }
    );
  }

  const id = createMessageId();
  const createdAt = new Date().toISOString();
  const to = siteConfig.email;
  const subject = `[${topic}] Portfolio message from ${name}`;
  const text = [
    `Reference: ${id}`,
    `Name: ${name}`,
    `Email: ${email}`,
    `Topic: ${topic}`,
    ...(budget ? [`Scope / Budget: ${budget}`] : []),
    `Sent: ${createdAt}`,
    "",
    message,
  ].join("\n");

  let delivered = false;
  let provider = "saved";
  let needsActivation = false;

  // 1) Resend API (if configured)
  const resendKey = process.env.RESEND_API_KEY?.trim();
  if (resendKey && !delivered) {
    try {
      const sent = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: process.env.RESEND_FROM?.trim() || "Eng Pindhe Portfolio <onboarding@resend.dev>",
          to: [to],
          reply_to: email,
          subject,
          text,
        }),
        signal: AbortSignal.timeout(7000),
      });
      if (sent.ok) {
        delivered = true;
        provider = "resend";
      }
    } catch {
      /* fall through to next provider */
    }
  }

  // 2) Web3Forms API (if configured)
  const web3Key = process.env.WEB3FORMS_ACCESS_KEY?.trim();
  if (web3Key && !delivered) {
    try {
      const w3 = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: web3Key,
          name,
          email,
          subject,
          message: text,
        }),
        signal: AbortSignal.timeout(7000),
      });
      if (w3.ok) {
        const w3Data = (await w3.json()) as { success?: boolean };
        if (w3Data.success) {
          delivered = true;
          provider = "web3forms";
        }
      }
    } catch {
      /* fall through to next provider */
    }
  }

  // 3) Optional webhook notification (Slack / Discord / n8n)
  const webhookUrl = process.env.CONTACT_WEBHOOK_URL?.trim();
  if (webhookUrl && webhookUrl.startsWith("https://")) {
    try {
      const hook = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          content: `**New Portfolio Message (${id})**\n**From:** ${name} (${email})\n**Topic:** ${topic} · **Budget:** ${budget}\n\n${message}`,
          id,
          name,
          email,
          topic,
          budget,
          message,
          createdAt,
        }),
        signal: AbortSignal.timeout(5000),
      });
      if (hook.ok && !delivered) {
        delivered = true;
        provider = "webhook";
      }
    } catch {
      /* ignore webhook failure */
    }
  }

  // 4) Server-side FormSubmit delivery (to siteConfig.email)
  if (!delivered) {
    try {
      const fsRes = await fetch(
        `https://formsubmit.co/ajax/${encodeURIComponent(to)}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
            Origin: siteConfig.url,
            Referer: `${siteConfig.url}/`,
          },
          body: JSON.stringify({
            name,
            email,
            topic,
            budget,
            reference: id,
            message,
            _subject: subject,
            _replyto: email,
            _template: "table",
            _captcha: "false",
          }),
          signal: AbortSignal.timeout(6500),
        }
      );
      const fsData = (await fsRes.json().catch(() => ({}))) as {
        success?: boolean | string;
        message?: string;
      };
      if (fsRes.ok && (fsData.success === true || fsData.success === "true")) {
        delivered = true;
        provider = "formsubmit";
      } else if ((fsData.message || "").toLowerCase().includes("activat")) {
        needsActivation = true;
      }
    } catch {
      /* saved locally even if network fails */
    }
  }

  await saveContactMessage({
    id,
    name,
    email,
    topic,
    budget,
    message,
    provider,
    delivered,
    createdAt,
  });

  return NextResponse.json({
    ok: true,
    id,
    createdAt,
    delivered,
    saved: true,
    provider,
    needsActivation,
  });
}
