import { TEXT_CONSENT_WORDING } from "@/lib/consent";
import { submitInquiry } from "@/lib/submitInquiry";
import {
  Alert,
  Box,
  Button,
  Checkbox,
  FormControlLabel,
  Grid,
  TextField,
} from "@mui/material";
import { FormEvent, useRef, useState } from "react";

type InquiryFormProps = {
  /** Where the form was opened from, saved with the inquiry. */
  source: string;
  submitLabel?: string;
  onCancel?: () => void;
};

export default function InquiryForm({
  source,
  submitLabel = "Send",
  onCancel,
}: InquiryFormProps) {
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

  if (status === "sent") {
    return (
      <Box sx={{ py: 2 }}>
        <Alert severity="success">
          Thank you. We have your message and will get back to you within 24
          hours.
        </Alert>
        {onCancel && (
          <Box sx={{ textAlign: "right", mt: 2 }}>
            <Button onClick={onCancel}>Close</Button>
          </Box>
        )}
      </Box>
    );
  }

  return (
    <Box component="form" onSubmit={handleSubmit} sx={{ pt: 2 }}>
      <Grid container spacing={2}>
        <Grid item xs={12} sm={6}>
          <TextField
            fullWidth
            required
            label="Name"
            name="name"
            autoComplete="name"
            inputProps={{ maxLength: 200 }}
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField
            fullWidth
            required
            label="Email Address"
            name="email"
            type="email"
            autoComplete="email"
            inputProps={{ maxLength: 200 }}
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField
            fullWidth
            required
            label="Phone Number"
            name="phone"
            type="tel"
            autoComplete="tel"
            inputProps={{ maxLength: 50 }}
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField
            fullWidth
            label="Property County"
            name="propertyCounty"
            inputProps={{ maxLength: 200 }}
          />
        </Grid>
        <Grid item xs={12}>
          <TextField
            fullWidth
            label="Property Address or APN"
            name="propertyAddress"
            inputProps={{ maxLength: 500 }}
          />
        </Grid>
        <Grid item xs={12}>
          <TextField
            fullWidth
            multiline
            rows={4}
            label="Notes or letter offer code"
            name="message"
            inputProps={{ maxLength: 5000 }}
          />
        </Grid>
        <Grid item xs={12}>
          <FormControlLabel
            control={<Checkbox name="textConsent" />}
            label={TEXT_CONSENT_WORDING}
            sx={{
              alignItems: "flex-start",
              "& .MuiFormControlLabel-label": { fontSize: "0.875rem", pt: 1 },
            }}
          />
        </Grid>
      </Grid>

      {/* Hidden from people. Bots that fill in every field are ignored. */}
      <Box
        aria-hidden="true"
        sx={{ position: "absolute", left: "-10000px", overflow: "hidden" }}
      >
        <label>
          Leave this empty
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </Box>

      {error && (
        <Alert severity="error" sx={{ mt: 2 }}>
          {error}
        </Alert>
      )}

      <Box sx={{ display: "flex", justifyContent: "flex-end", gap: 1, mt: 2 }}>
        {onCancel && <Button onClick={onCancel}>Cancel</Button>}
        <Button
          type="submit"
          variant="contained"
          disabled={status === "sending"}
        >
          {status === "sending" ? "Sending..." : submitLabel}
        </Button>
      </Box>
    </Box>
  );
}
