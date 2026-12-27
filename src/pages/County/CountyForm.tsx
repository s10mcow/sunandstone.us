import { TEXT_CONSENT_WORDING } from "@/lib/consent";
import { useInquiry } from "@/lib/useInquiry";
import { useState } from "react";

// Letters and emails link here with ?source=qr or ?source=email.
const getSource = () => {
  const source = new URLSearchParams(window.location.search).get("source");
  return source === "qr" || source === "email" ? source : "county_page";
};

export default function CountyForm({ county }: { county: string }) {
  const { status, error, handleSubmit } = useInquiry(getSource);
  const [wantsTexts, setWantsTexts] = useState(false);

  if (status === "sent") {
    return (
      <div
        className="county-form"
        role="status"
        tabIndex={-1}
        // The page gets shorter once the form is gone, so bring the thank-you back into view.
        ref={(element) => element?.focus()}
      >
        <h2>Thank you. We have your details.</h2>
        <p>
          Next, we look up your parcel and check the land. Then we contact you
          to tell you where we stand.
        </p>
      </div>
    );
  }

  return (
    <form className="county-form" onSubmit={handleSubmit}>
      <h2>Tell us about your land</h2>
      <input type="hidden" name="propertyCounty" value={county} />
      <label>
        Parcel number or address
        <input name="propertyAddress" required maxLength={500} />
      </label>
      <div className="county-form-row">
        <label>
          Acres, roughly
          <input name="acres" inputMode="decimal" maxLength={50} />
        </label>
        <label>
          Letter code, if any
          <input name="letterCode" autoComplete="off" maxLength={100} />
        </label>
      </div>
      <label>
        Your name
        <input name="name" autoComplete="name" required maxLength={200} />
      </label>
      <label>
        Email
        <input
          name="email"
          type="email"
          autoComplete="email"
          required
          maxLength={200}
        />
      </label>
      <label>
        {wantsTexts ? "Phone" : "Phone (optional)"}
        <input
          name="phone"
          type="tel"
          autoComplete="tel"
          required={wantsTexts}
          maxLength={50}
        />
      </label>
      <label className="county-consent">
        <input
          name="textConsent"
          type="checkbox"
          checked={wantsTexts}
          onChange={(event) => setWantsTexts(event.target.checked)}
        />
        {TEXT_CONSENT_WORDING}
      </label>
      <p className="county-privacy">
        See how we use your details in our <a href="/privacy">privacy policy</a>
        .
      </p>
      {/* Hidden from people. Bots that fill in every field are ignored. */}
      <label className="county-trap" aria-hidden="true">
        Leave this empty
        <input name="website" tabIndex={-1} autoComplete="off" />
      </label>
      {error && (
        <p className="county-error" role="alert">
          {error}
        </p>
      )}
      <button type="submit" disabled={status === "sending"}>
        {status === "sending" ? "Sending..." : "Send my land details"}
      </button>
    </form>
  );
}
