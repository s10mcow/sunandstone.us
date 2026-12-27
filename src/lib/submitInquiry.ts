export type InquiryResult = { ok: true } | { ok: false; message: string };

export const FALLBACK_MESSAGE =
  "We couldn't save your message. Please try again, or call (904) 325-6275 or email hello@sanandstone.us.";

/** Sends an inquiry and reports success only when the server confirms that it was saved. */
export async function submitInquiry(
  fields: Record<string, unknown>,
): Promise<InquiryResult> {
  try {
    const response = await fetch("/api/inquiry", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(fields),
    });
    const body = await response.json().catch(() => null);
    if (response.ok && body?.ok === true) return { ok: true };
    return {
      ok: false,
      message:
        response.status === 400 && typeof body?.error === "string"
          ? body.error
          : FALLBACK_MESSAGE,
    };
  } catch {
    return { ok: false, message: FALLBACK_MESSAGE };
  }
}
