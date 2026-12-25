import { NextResponse } from "next/server";

export const runtime = "nodejs";

type LeadSource = "cost_calculator" | "book_consultation";

interface LeadPayload {
  source?: LeadSource;
  calculatorType?: string;
  bhk?: string;
  tier?: string;
  location?: string;
  name?: string;
  phone?: string;
  estimate?: string;
  pageUrl?: string;
}

function cleanText(value: unknown, maxLen = 200): string {
  if (typeof value !== "string") return "";
  return value.replace(/\s+/g, " ").trim().slice(0, maxLen);
}

function normalizeIndianPhone(raw: unknown): string | null {
  if (typeof raw !== "string") return null;
  let digits = raw.replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) {
    digits = digits.slice(2);
  } else if (digits.length === 11 && digits.startsWith("0")) {
    digits = digits.slice(1);
  }
  if (digits.length !== 10 || !/^[6-9]\d{9}$/.test(digits)) {
    return null;
  }
  return `+91 ${digits}`;
}

export async function POST(req: Request) {
  const webhookUrl = process.env.GOOGLE_SHEETS_WEBHOOK_URL?.trim();
  if (!webhookUrl || !webhookUrl.startsWith("https://script.google.com/")) {
    return NextResponse.json(
      { ok: false, error: "Lead storage is not configured yet. Please call +91 9900091907." },
      { status: 503 }
    );
  }

  let body: LeadPayload;
  try {
    body = (await req.json()) as LeadPayload;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }

  const source = body.source;
  if (source !== "cost_calculator" && source !== "book_consultation") {
    return NextResponse.json(
      { ok: false, error: "Unknown submission source." },
      { status: 400 }
    );
  }

  const phone = normalizeIndianPhone(body.phone);
  if (!phone) {
    return NextResponse.json(
      { ok: false, error: "Please enter a valid 10-digit Indian mobile number." },
      { status: 400 }
    );
  }

  const location = cleanText(body.location, 150);
  if (location.length < 2) {
    return NextResponse.json(
      { ok: false, error: "Please enter or select your property location." },
      { status: 400 }
    );
  }

  const name = cleanText(body.name, 120);
  if (name.length < 2) {
    return NextResponse.json(
      { ok: false, error: "Please enter your full name." },
      { status: 400 }
    );
  }

  const outbound =
    source === "cost_calculator"
      ? {
          source,
          calculatorType: cleanText(body.calculatorType, 60) || "Home Interior",
          bhk: cleanText(body.bhk, 40),
          tier: cleanText(body.tier, 60),
          location,
          name,
          phone,
          estimate: cleanText(body.estimate, 60),
          pageUrl: cleanText(body.pageUrl, 300),
        }
      : {
          source,
          name,
          phone,
          location,
          pageUrl: cleanText(body.pageUrl, 300),
        };

  try {
    const res = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(outbound),
      redirect: "follow",
      signal: AbortSignal.timeout(20000),
      cache: "no-store",
    });

    const text = await res.text();
    let parsed: { ok?: boolean; error?: string } | null = null;
    try {
      parsed = JSON.parse(text) as { ok?: boolean; error?: string };
    } catch {
      parsed = null;
    }

    if (!res.ok || (parsed && parsed.ok === false)) {
      console.error("Google Sheets webhook error:", res.status, text.slice(0, 300));
      return NextResponse.json(
        { ok: false, error: "Could not save your request right now. Please try again." },
        { status: 502 }
      );
    }

    if (!parsed || parsed.ok !== true) {
      console.error("Google Sheets unexpected response:", res.status, text.slice(0, 300));
      return NextResponse.json(
        { ok: false, error: "Could not confirm your submission. Please try again." },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Google Sheets webhook fetch failed:", err);
    return NextResponse.json(
      { ok: false, error: "Network error while submitting. Please try again." },
      { status: 502 }
    );
  }
}
