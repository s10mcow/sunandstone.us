import { submitInquiry } from "@/lib/submitInquiry";
import { FormEvent, useRef, useState } from "react";

/** Sends an inquiry form and tracks whether it was saved. */
export function useInquiry(getSource: () => string) {
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState("");
  // One id per inquiry, so pressing Send again after a dropped connection can't save it twice.
  const submissionId = useRef("");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const fields: Record<string, unknown> = {};
    const data = new FormData(event.currentTarget);
    data.forEach((value, key) => (fields[key] = value));
    submissionId.current ||= crypto.randomUUID();
    const source = getSource();
    setStatus("sending");
    setError("");

    const result = await submitInquiry({
      ...fields,
      textConsent: data.has("textConsent"),
      submissionId: submissionId.current,
      source,
      page: window.location.pathname,
    });

    if (result.ok) {
      window.gtag?.("event", "form_submit", { source });
      setStatus("sent");
    } else {
      setError(result.message);
      setStatus("idle");
    }
  };

  return { status, error, handleSubmit };
}
