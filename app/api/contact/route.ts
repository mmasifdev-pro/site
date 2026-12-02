import { NextResponse } from "next/server";
import { insertSubmission } from "@/lib/db";
import { sendSupportEmail } from "@/lib/email";
import { CONTACT_NEEDS, COMPANY_TYPES } from "@/lib/site";

const LIMITS = { name: 120, email: 254, organization: 200, message: 5000, country: 80 } as const;
const NEEDS: readonly string[] = CONTACT_NEEDS;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Simple per-IP rate limit: at most 5 submissions per 10 minutes.
// Kept in memory, so it is per server instance (on serverless hosts each
// instance has its own counter). Enough to stop casual form flooding.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);

  // Drop stale entries now and then so the map cannot grow without bound.
  if (hits.size > 5000) {
    for (const [key, times] of hits) {
      if (times.every((t) => now - t >= WINDOW_MS)) hits.delete(key);
    }
  }
  return recent.length > MAX_PER_WINDOW;
}

function clientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return request.headers.get("x-real-ip") ?? "unknown";
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    const parsed = await request.json();
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) throw new Error("not an object");
    body = parsed as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: real visitors never see or fill the hidden "website" field.
  // Pretend success so bots get no signal, but store and send nothing.
  if (String(body.website ?? "").trim()) {
    return NextResponse.json({ ok: true });
  }

  if (isRateLimited(clientIp(request))) {
    return NextResponse.json(
      { error: "Too many requests. Please wait a few minutes and try again." },
      { status: 429 }
    );
  }

  const name = String(body.name ?? "").trim();
  const email = String(body.email ?? "").trim();
  const organization = String(body.organization ?? "").trim();
  const message = String(body.message ?? "").trim();
  const needRaw = String(body.need ?? "both").trim();
  const need = NEEDS.includes(needRaw) ? needRaw : "both";
  const companyTypeRaw = String(body.companyType ?? "").trim();
  const companyType = (COMPANY_TYPES as readonly string[]).includes(companyTypeRaw) ? companyTypeRaw : "";
  const country = String(body.country ?? "").trim();

  if (!name || !email || !message) {
    return NextResponse.json({ error: "Name, email, and message are required." }, { status: 400 });
  }
  if (!EMAIL_RE.test(email)) {
    return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
  }
  if (
    name.length > LIMITS.name ||
    email.length > LIMITS.email ||
    organization.length > LIMITS.organization ||
    message.length > LIMITS.message ||
    country.length > LIMITS.country
  ) {
    return NextResponse.json({ error: "One or more fields are too long." }, { status: 400 });
  }

  try {
    const row = await insertSubmission({ name, email, organization, message, need, companyType, country });

    // Log the id only — keep visitor names and emails out of server logs.
    console.log("Contact submission stored", { id: row.id, need });

    try {
      await sendSupportEmail({ name, email, organization, message, need, companyType, country });
    } catch (emailError) {
      console.error("Contact email error:", emailError);
    }

    return NextResponse.json({ ok: true, id: row.id });
  } catch (error) {
    console.error("Contact submission error:", error);
    return NextResponse.json({ error: "Unable to process your request right now." }, { status: 500 });
  }
}
