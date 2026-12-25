export const WHATSAPP_NUMBER = "919900091907";
export const PRIMARY_PHONE_DISPLAY = "+91 9900091907";
export const PRIMARY_PHONE_TEL = "+919900091907";
export const SECONDARY_PHONE_DISPLAY = "+91 9900091908";
export const SECONDARY_PHONE_TEL = "+919900091908";

export const PROPERTY_TYPES = [
  "2BHK",
  "3BHK",
  "4BHK+",
  "Villa",
  "Apartment",
] as const;

export const SERVICE_OPTIONS = [
  "Full Home Interiors",
  "Modular Kitchen",
  "Wardrobes & Closets",
  "Luxury Villa Interiors",
  "Furniture & Upholstery",
  "Turnkey Solution",
  "Other",
] as const;

export const BUDGET_RANGES = [
  "₹10–20 lakh",
  "₹20–35 lakh",
  "₹35–50 lakh",
  "₹50 lakh–₹1 crore",
  "₹1 crore+",
  "Not decided",
] as const;

export const START_TIMELINES = [
  "Immediate (within 30 days)",
  "1–3 months",
  "3–6 months",
  "6+ months",
  "Flexible / Planning",
] as const;

export const POPULAR_LOCATIONS = [
  "Whitefield",
  "Indiranagar",
  "Koramangala",
  "Sarjapur Road",
  "Jayanagar",
] as const;

export const LEAD_ACK_STORAGE_KEY = "insignia_last_lead_ack";

export interface LeadAckData {
  leadRef: string;
  source: "enquiry_form" | "book_consultation" | "cost_calculator";
  name: string;
  location: string;
  propertyType?: string;
  service?: string;
  budget?: string;
  startDate?: string;
  calculatorType?: string;
  estimate?: string;
  submittedAt: string;
}

export function normalizeIndianPhone(raw: string): string | null {
  let digits = raw.replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) {
    digits = digits.slice(2);
  } else if (digits.length === 11 && digits.startsWith("0")) {
    digits = digits.slice(1);
  }
  if (digits.length !== 10 || !/^[6-9][0-9]{9}$/.test(digits)) {
    return null;
  }
  return `+91 ${digits}`;
}

export function buildWhatsAppUrl(message?: string): string {
  const defaultMsg =
    "Hi Insignia Living, I'd like to discuss my luxury interior design project.";
  const text = encodeURIComponent(message || defaultMsg);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;
}
