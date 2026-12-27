import "@/pages/County/county.css";

/** Plain text page. It is written to HTML at build time and needs no scripts. */
export default function PrivacyPage() {
  return (
    <div className="county">
      <header className="county-header">
        <a className="county-brand" href="/">
          <img src="/favicon.png" alt="" width="40" height="40" />
          San &amp; Stone
        </a>
      </header>
      <main>
        <section className="county-policy">
          <h1>Privacy policy</h1>
          <p>Last updated December 27, 2026</p>
          <p>
            This policy explains what San and Stone LLC collects on
            sanandstone.us, why, and what you can ask us to do with it.
          </p>

          <h2>What we collect</h2>
          <p>
            When you send a form, we save what you typed: your name, email,
            phone number, property details and message. We also save the time,
            the page you used, and whether you agreed to text messages, with the
            wording you agreed to.
          </p>
          <p>
            We use Google Analytics to see how people use the site. It uses
            cookies and collects details such as the pages you visit, your
            browser and your approximate location. You can block it with your
            browser settings or{" "}
            <a href="https://tools.google.com/dlpage/gaoptout">
              Google&apos;s opt-out add-on
            </a>
            .
          </p>

          <h2>How we use it</h2>
          <p>
            We use your details to look up your property in public records,
            decide whether we want to buy it, and contact you about it.
          </p>

          <h2>Who we share it with</h2>
          <p>
            We do not sell your personal information. Companies that run our
            website, database, email and analytics handle it for us. If you
            decide to sell, we also share what is needed with the people
            involved in the sale, such as the title company or attorney. We may
            share information when the law requires it.
          </p>

          <h2>Text messages</h2>
          <p>
            We text you only if you agree to it. Message and data rates may
            apply. Reply STOP at any time to opt out. We do not share your phone
            number or your consent to texts with anyone for their own marketing.
          </p>

          <h2>How long we keep it</h2>
          <p>
            We keep inquiries while we are working with you and as long as we
            need them for our business records.
          </p>

          <h2>Your choices</h2>
          <p>
            You can ask us to show you, correct or delete the information we
            have about you. Email{" "}
            <a href="mailto:hello@sanandstone.us">hello@sanandstone.us</a>, call{" "}
            <a href="tel:+19043256275">904-325-6275</a>, or write to San and
            Stone LLC, PO Box 1242, Flagler Beach, FL 32136.
          </p>

          <h2>Children</h2>
          <p>
            This site is for adults who own land. We do not knowingly collect
            information from children under 13.
          </p>

          <h2>Changes</h2>
          <p>
            If we change this policy, we will post the new version here with a
            new date.
          </p>
        </section>
      </main>
    </div>
  );
}
