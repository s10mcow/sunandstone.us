import { TEXT_CONSENT_WORDING } from "../../src/lib/consent.js";

export type Inquiry = {
  submissionId: string;
  source: string;
  page: string;
  name: string;
  email: string;
  phone: string | null;
  propertyCounty: string | null;
  propertyAddress: string | null;
  message: string | null;
  acres: string | null;
  letterCode: string | null;
  textConsent: boolean;
};

export type Query = (
  text: string,
  values: unknown[],
) => Promise<{ rows: Record<string, unknown>[] }>;

type Parsed =
  | { kind: "ok"; inquiry: Inquiry }
  | { kind: "spam" }
  | { kind: "invalid"; error: string };

const UUID = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function parseInquiry(body: unknown): Parsed {
  if (typeof body !== "object" || body === null) {
    return { kind: "invalid", error: "The form could not be read." };
  }
  const fields = body as Record<string, unknown>;
  const text = (key: string, max: number) => {
    const value = fields[key];
    return typeof value === "string" ? value.trim().slice(0, max) : "";
  };

  if (text("website", 10)) return { kind: "spam" };

  const name = text("name", 200);
  const email = text("email", 200);
  const phone = text("phone", 50);
  if (!name || !email) {
    return {
      kind: "invalid",
      error: "Please fill in your name and email.",
    };
  }
  if (!EMAIL.test(email)) {
    return { kind: "invalid", error: "Please check your email address." };
  }
  const submissionId = text("submissionId", 36);
  if (!UUID.test(submissionId)) {
    return { kind: "invalid", error: "The form could not be read." };
  }

  return {
    kind: "ok",
    inquiry: {
      submissionId,
      source: text("source", 100) || "unknown",
      page: text("page", 500) || "/",
      name,
      email,
      phone: phone || null,
      propertyCounty: text("propertyCounty", 200) || null,
      propertyAddress: text("propertyAddress", 500) || null,
      message: text("message", 5000) || null,
      acres: text("acres", 50) || null,
      letterCode: text("letterCode", 100) || null,
      // Consent to texts means nothing without a number to text.
      textConsent: fields.textConsent === true && phone !== "",
    },
  };
}

/** Saves the inquiry. Returns false when this submission was already saved. */
export async function saveInquiry(
  query: Query,
  inquiry: Inquiry,
  environment: string,
): Promise<boolean> {
  const { rows } = await query(
    `insert into inquiries (
       submission_id, environment, source, page, name, email, phone,
       property_county, property_address, message, text_consent, text_consent_wording,
       acres, letter_code
     ) values ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14)
     on conflict (submission_id) do nothing
     returning id`,
    [
      inquiry.submissionId,
      environment,
      inquiry.source,
      inquiry.page,
      inquiry.name,
      inquiry.email,
      inquiry.phone,
      inquiry.propertyCounty,
      inquiry.propertyAddress,
      inquiry.message,
      inquiry.textConsent,
      inquiry.textConsent ? TEXT_CONSENT_WORDING : null,
      inquiry.acres,
      inquiry.letterCode,
    ],
  );
  return rows.length > 0;
}

export function alertEmail(inquiry: Inquiry, environment: string) {
  const place =
    inquiry.propertyCounty ?? inquiry.propertyAddress ?? "no property given";
  const test = environment === "production" ? "" : "[TEST] ";
  return {
    subject: `${test}Land inquiry: ${inquiry.name}, ${place}`.replace(
      /\s+/g,
      " ",
    ),
    text: [
      `Name: ${inquiry.name}`,
      `Phone: ${inquiry.phone ?? "not given"}`,
      `Email: ${inquiry.email}`,
      `County: ${inquiry.propertyCounty ?? "not given"}`,
      `Address or APN: ${inquiry.propertyAddress ?? "not given"}`,
      `Acres: ${inquiry.acres ?? "not given"}`,
      `Letter code: ${inquiry.letterCode ?? "not given"}`,
      `Texts OK: ${inquiry.textConsent ? "yes" : "no"}`,
      `Came from: ${inquiry.source} on ${inquiry.page}`,
      "",
      inquiry.message ?? "No notes.",
    ].join("\n"),
  };
}
