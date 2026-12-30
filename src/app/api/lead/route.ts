import { NextResponse } from "next/server";
import { randomBytes } from "crypto";
import { normalizeIndianPhone } from "@/lib/leadConfig";

export const runtime = "nodejs";

type LeadSource = "cost_calculator" | "book_consultation" | "enquiry_form";

interface LeadPayload {
  source?: LeadSource;
  formVariant?: "standard_7" | "short_4";
  calculatorType?: string;
  bhk?: string;
  tier?: string;
  propertyType?: string;
  service?: string;
  budget?: string;
  startDate?: string;
  location?: string;
  name?: string;
  phone?: string;
  estimate?: string;
  pageUrl?: string;
  website?: string;
  _confirm_email?: string;
}

function cleanText(value: unknown, maxLen = 200): string {
  if (typeof value !== "string") return "";
  return value.replace(/\s+/g, " ").trim().slice(0, maxLen);
}

function generateLeadRef(): string {
  return `INL-${randomBytes(3).toString("hex").toUpperCase()}`;
}

export async function POST(req: Request) {
  let body: LeadPayload;
  try {
    body = (await req.json()) as LeadPayload;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }

  // Honeypot spam guard: pretend success without calling Sheets
  if (cleanText(body.website) || cleanText(body._confirm_email)) {
    return NextResponse.json({ ok: true, leadRef: generateLeadRef() });
  }

  const source = body.source;
  if (
    source !== "cost_calculator" &&
    source !== "book_consultation" &&
    source !== "enquiry_form"
  ) {
    return NextResponse.json(
      { ok: false, error: "Unknown submission source." },
      { status: 400 }
    );
  }

  const name = cleanText(body.name, 120);
  if (name.length < 2) {
    return NextResponse.json(
      { ok: false, error: "Please enter your full name (minimum 2 characters)." },
      { status: 400 }
    );
  }

  const phone = typeof body.phone === "string" ? normalizeIndianPhone(body.phone) : null;
  if (!phone) {
    return NextResponse.json(
      { ok: false, error: "Please enter a valid 10-digit Indian mobile number starting with 6–9." },
      { status: 400 }
    );
  }

  const location = cleanText(body.location, 150);
  if (location.length < 2) {
    return NextResponse.json(
      { ok: false, error: "Please enter or select your Bengaluru project location." },
      { status: 400 }
    );
  }

  const isShortVariant = body.formVariant === "short_4";
  const propertyType = cleanText(body.propertyType || body.bhk, 60) || (isShortVariant ? "Quick Enquiry (Unspecified)" : "");
  const service = cleanText(body.service, 80);
  const budget = cleanText(body.budget, 60) || (isShortVariant ? "Not decided" : "");
  const startDate = cleanText(body.startDate, 60) || (isShortVariant ? "Flexible / Planning" : "");

  if (source === "enquiry_form" || source === "book_consultation") {
    if (!isShortVariant && !propertyType) {
      return NextResponse.json(
        { ok: false, error: "Please select your property type." },
        { status: 400 }
      );
    }
    if (!service) {
      return NextResponse.json(
        { ok: false, error: "Please select the service required." },
        { status: 400 }
      );
    }
    if (!isShortVariant && !budget) {
      return NextResponse.json(
        { ok: false, error: "Please select your approximate project budget." },
        { status: 400 }
      );
    }
    if (!isShortVariant && !startDate) {
      return NextResponse.json(
        { ok: false, error: "Please select your expected project start date." },
        { status: 400 }
      );
    }
  }

  const webhookUrl = process.env.GOOGLE_SHEETS_WEBHOOK_URL?.trim();
  if (!webhookUrl || !webhookUrl.startsWith("https://script.google.com/")) {
    return NextResponse.json(
      { ok: false, error: "Lead storage is not configured yet. Please call +91 9900091907." },
      { status: 503 }
    );
  }

  const leadRef = generateLeadRef();

  const outbound =
    source === "cost_calculator"
      ? {
          source,
          leadRef,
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
          leadRef,
          name,
          phone,
          location,
          propertyType,
          service,
          budget,
          startDate,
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

    return NextResponse.json({ ok: true, leadRef });
  } catch (err) {
    console.error("Google Sheets webhook fetch failed:", err);
    return NextResponse.json(
      { ok: false, error: "Network error while submitting. Please try again." },
      { status: 502 }
    );
  }
}
