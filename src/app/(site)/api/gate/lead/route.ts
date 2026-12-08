import { NextResponse } from "next/server";
import { z } from "zod";
import { clientKey, rateLimit } from "@/lib/rate-limit";
import { serviceBySlug } from "@/lib/gate/knowledge";

/**
 * Delivers a qualified enquiry to the practice.
 *
 * Called once, at the moment the visitor consents and is handed to WhatsApp.
 * Everything before that moment stays in the browser, which is what makes the
 * consent real rather than decorative: nothing has left the page until the
 * visitor chooses it.
 *
 * It reuses the contact form's Resend configuration rather than adding a
 * second mail path. Without that configuration this returns 503 and the
 * handoff still happens — the WhatsApp message carries the whole brief, so a
 * mail outage costs the practice its copy, never the enquiry.
 */
export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const RESEND_ENDPOINT = "https://api.resend.com/emails";

const FLAGS = [
  "crisis",
  "medical-emergency",
  "stop-treatment",
  "abuse",
  "minor",
  "harm-others",
  "control-others",
] as const;

const LeadSchema = z.object({
  name: z.string().max(60),
  region: z.string().max(60),
  service: z.string().max(60).nullable(),
  serviceName: z.string().max(80).nullable(),
  situation: z.string().max(1500),
  duration: z.string().max(100),
  tried: z.string().max(300),
  others: z.string().max(300),
  outcome: z.string().max(800),
  flags: z.array(z.enum(FLAGS)).max(7),
  temperature: z.enum(["warm", "nurture", "care"]),
  source: z.string().max(40),
  elapsedSeconds: z.number().int().min(0).max(86_400),
});

const LIMIT = 4;
const WINDOW_MS = 10 * 60_000;

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(request: Request) {
  const limit = rateLimit(`gate-lead:${clientKey(request)}`, LIMIT, WINDOW_MS);
  if (!limit.ok) {
    return NextResponse.json(
      { error: "rate_limited" },
      { status: 429, headers: { "Retry-After": String(limit.retryAfter) } }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "invalid_request" }, { status: 400 });
  }

  const parsed = LeadSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "invalid_request" }, { status: 400 });
  }
  const lead = parsed.data;

  // A conversation that reached a safeguarding stop never reaches this route,
  // but a redirect flag can travel with a real enquiry, and the practitioner
  // needs to see it before he opens the chat.
  if (lead.temperature === "care") {
    return NextResponse.json({ error: "not_deliverable" }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;

  if (!apiKey || !to || !from) {
    console.error(
      "[gate] mail not configured; the enquiry reached WhatsApp but no copy was kept. Missing:",
      [
        !apiKey && "RESEND_API_KEY",
        !to && "CONTACT_TO_EMAIL",
        !from && "CONTACT_FROM_EMAIL",
      ]
        .filter(Boolean)
        .join(", ")
    );
    return NextResponse.json({ error: "mail_not_configured" }, { status: 503 });
  }

  const service = lead.service ? serviceBySlug(lead.service) : undefined;
  const flagLine = lead.flags.length
    ? `READ FIRST — boundary signals: ${lead.flags.join(", ")}`
    : "";

  const rows: [string, string][] = [
    ["Name", lead.name || "not given"],
    ["Writing from", lead.region || "not given"],
    ["Came from", lead.source],
    ["Suggested service", service?.name ?? lead.serviceName ?? "none named"],
    ["How long", lead.duration],
    ["Already tried", lead.tried],
    ["Anyone else involved", lead.others],
    ["Time taken", `${lead.elapsedSeconds}s`],
  ];

  const text = [
    flagLine,
    flagLine ? "" : null,
    `New enquiry from the website conversation.`,
    "",
    ...rows.map(([k, v]) => `${k}: ${v}`),
    "",
    "What is happening:",
    lead.situation,
    "",
    "What a good outcome looks like:",
    lead.outcome,
  ]
    .filter((line) => line !== null)
    .join("\n");

  const html = `
    ${flagLine ? `<p style="background:#f6e7c8;padding:12px;font-weight:600">${escapeHtml(flagLine)}</p>` : ""}
    <h2>New enquiry from the website conversation</h2>
    <table cellpadding="6" style="border-collapse:collapse">
      ${rows
        .map(
          ([k, v]) =>
            `<tr><th align="left" style="border-bottom:1px solid #ddd">${escapeHtml(k)}</th><td style="border-bottom:1px solid #ddd">${escapeHtml(v)}</td></tr>`
        )
        .join("")}
    </table>
    <h3>What is happening</h3>
    <p style="white-space:pre-wrap">${escapeHtml(lead.situation)}</p>
    <h3>What a good outcome looks like</h3>
    <p style="white-space:pre-wrap">${escapeHtml(lead.outcome)}</p>
  `;

  try {
    const response = await fetch(RESEND_ENDPOINT, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        subject: `${lead.flags.length ? "[check first] " : ""}Enquiry from ${lead.name || "the website"}${lead.region ? ` (${lead.region})` : ""}`,
        text,
        html,
      }),
    });

    if (!response.ok) {
      // The provider's reason, never the enquirer's words.
      const detail = await response.text().catch(() => "");
      console.error(
        `[gate] Resend rejected the send: ${response.status} ${detail.slice(0, 300)}`
      );
      return NextResponse.json({ error: "send_failed" }, { status: 502 });
    }
  } catch (error) {
    console.error("[gate] could not reach Resend:", error);
    return NextResponse.json({ error: "send_failed" }, { status: 502 });
  }

  return NextResponse.json({ success: true }, { status: 200 });
}
