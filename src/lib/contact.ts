/** Shared contact-form contract used by the client form and the API route. */

export const treatmentOptions = [
  { value: "dental-implants", label: "Dental Implants" },
  { value: "veneers", label: "Veneers" },
  { value: "crowns-bridges", label: "Crowns & Bridges" },
  { value: "general-dentistry", label: "General Dentistry" },
  { value: "all-on-4", label: "All-on-4 Implants" },
  { value: "hollywood-smile", label: "Hollywood Smile" },
  { value: "general-inquiry", label: "General Inquiry" },
] as const;

export type TreatmentValue = (typeof treatmentOptions)[number]["value"];

export interface ContactPayload {
  name: string;
  email: string;
  phone: string;
  treatment: TreatmentValue | "";
  message: string;
  consent: boolean;
  /** Honeypot — must stay empty. */
  company?: string;
}

export type FieldErrors = Partial<Record<keyof ContactPayload, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^[+()\d\s.-]{6,24}$/;

export function validateContact(input: Partial<ContactPayload>): { data?: ContactPayload; errors: FieldErrors } {
  const errors: FieldErrors = {};
  const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

  const data: ContactPayload = {
    name: str(input.name, 120),
    email: str(input.email, 200),
    phone: str(input.phone, 30),
    treatment: (treatmentOptions.some((o) => o.value === input.treatment) ? input.treatment : "") as ContactPayload["treatment"],
    message: str(input.message, 4000),
    consent: input.consent === true,
    company: str(input.company, 200),
  };

  if (data.name.length < 2) errors.name = "Please enter your full name.";
  if (!EMAIL_RE.test(data.email)) errors.email = "Please enter a valid email address.";
  if (data.phone && !PHONE_RE.test(data.phone)) errors.phone = "Please enter a valid phone number, including country code.";
  if (data.message.length < 10) errors.message = "Please tell us a little about your case (at least 10 characters).";
  if (!data.consent) errors.consent = "Please confirm you agree to be contacted about your enquiry.";

  return Object.keys(errors).length ? { errors } : { data, errors };
}

export function treatmentLabel(value: string): string {
  return treatmentOptions.find((o) => o.value === value)?.label ?? "Not specified";
}

/** Text used to hand an unsent enquiry over to WhatsApp or email. */
export function enquirySummary(d: Pick<ContactPayload, "name" | "treatment" | "message">): string {
  return [
    `Hi, I'm ${d.name || "interested in a consultation"}.`,
    d.treatment ? `Treatment: ${treatmentLabel(d.treatment)}.` : "",
    d.message,
  ]
    .filter(Boolean)
    .join("\n");
}
