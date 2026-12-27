import { Pool } from "pg";
import {
  alertEmail,
  parseInquiry,
  saveInquiry,
  type Inquiry,
} from "./_lib/inquiry.js";

const ALERT_TO = "hello@sanandstone.us";
// Only our own inbox sees this address. muchio.xyz is already verified in Resend, whose plan has no room for another domain.
const ALERT_FROM = "San and Stone website <website@muchio.xyz>";

let pool: Pool | undefined;
const query = (text: string, values: unknown[]) => {
  pool ??= new Pool({ connectionString: process.env.DATABASE_URL, max: 2 });
  return pool.query(text, values);
};

const reply = (status: number, body: object) =>
  Response.json(body, { status, headers: { "Cache-Control": "no-store" } });

async function sendAlert(inquiry: Inquiry, environment: string) {
  const { subject, text } = alertEmail(inquiry, environment);
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
      "Content-Type": "application/json",
      "Idempotency-Key": inquiry.submissionId,
    },
    body: JSON.stringify({
      from: ALERT_FROM,
      to: ALERT_TO,
      reply_to: inquiry.email,
      subject,
      text,
    }),
    signal: AbortSignal.timeout(8000),
  });
  if (!response.ok) throw new Error(`Resend answered ${response.status}`);
}

export async function POST(request: Request): Promise<Response> {
  const parsed = parseInquiry(await request.json().catch(() => null));
  if (parsed.kind === "invalid") {
    return reply(400, { ok: false, error: parsed.error });
  }
  if (parsed.kind === "spam") return reply(200, { ok: true });

  const { inquiry } = parsed;
  const environment = process.env.VERCEL_ENV ?? "development";

  let isNew: boolean;
  try {
    if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL is not set");
    isNew = await saveInquiry(query, inquiry, environment);
  } catch (error) {
    // Log the reason only. The inquiry itself holds personal details.
    // eslint-disable-next-line no-console
    console.error("Inquiry not saved:", (error as Error).message);
    return reply(503, { ok: false });
  }

  // The inquiry is safe once saved, so a failed alert must not show the owner an error.
  if (isNew) {
    try {
      await sendAlert(inquiry, environment);
      await query(
        "update inquiries set alerted_at = now() where submission_id = $1",
        [inquiry.submissionId],
      );
    } catch (error) {
      // eslint-disable-next-line no-console
      console.error("Inquiry saved, alert not sent:", (error as Error).message);
    }
  }
  return reply(200, { ok: true });
}
