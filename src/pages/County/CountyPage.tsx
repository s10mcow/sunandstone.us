import { COUNTY_LINKS } from "@/constants/counties";
import "@fontsource/overpass/latin-400.css";
import "@fontsource/overpass/latin-600.css";
import "@fontsource/overpass/latin-800.css";
import { County } from "./counties";
import CountyForm from "./CountyForm";
import Scene from "./Scene";
import "./county.css";

export default function CountyPage({ county }: { county: County }) {
  const { name, state, sales } = county;
  const mostSold = Math.max(...(sales?.rows.map(([, count]) => count) ?? []));

  return (
    <div className="county">
      <header className="county-header">
        <a className="county-brand" href="/">
          <img src="/favicon.png" alt="" width="40" height="40" />
          San &amp; Stone
        </a>
        <nav aria-label="Main">
          <a href="#how">How it works</a>
          <a href="#local">Local rules and taxes</a>
          <a href="#questions">Questions</a>
        </nav>
      </header>

      <main>
        <section id="top" className="county-hero">
          <Scene kind={county.scene} />
          <div className="county-wrap county-split">
            <div className="county-intro">
              <h1>
                Sell your land in {name}, {state}
              </h1>
              <p>
                San &amp; Stone buys vacant lots and acreage around{" "}
                {county.towns}. Tell us which parcel is yours and we will look
                into it. There is no obligation to sell.
              </p>
            </div>
            <CountyForm county={`${name}, ${state}`} />
          </div>
        </section>

        <section id="how" className="county-dark">
          <div className="county-wrap">
            <h2>What happens after you write to us</h2>
            <ol className="county-grid">
              <li>
                <h3>1. We find your parcel</h3>
                <p>
                  We match it to the county&apos;s public map and check its size
                  and location.
                </p>
              </li>
              <li>
                <h3>2. We check the land</h3>
                <p>
                  We look at road access, flood maps, wetlands, slope, soil for
                  a septic system, and zoning.
                </p>
              </li>
              <li>
                <h3>3. We tell you where we stand</h3>
                <p>
                  If it suits us, we talk about price. If it doesn&apos;t, we
                  say so. Either way, the decision is yours.
                </p>
              </li>
            </ol>
          </div>
        </section>

        {sales && (
          <section>
            <div className="county-wrap county-split">
              <div className="county-sales-text">
                <h2>{sales.heading}</h2>
                <p>{sales.summary}</p>
                <p className="county-note">{sales.source}</p>
              </div>
              <ul className="county-bars">
                {sales.rows.map(([size, count]) => (
                  <li key={size}>
                    <span>{size}</span>
                    <strong>{count}</strong>
                    <div>
                      <div
                        className={count === mostSold ? "most" : undefined}
                        style={{ width: `${(count / mostSold) * 100}%` }}
                      />
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        <section id="local" className="county-tint">
          <div className="county-wrap">
            <h2>What affects your land in {name}</h2>
            <div className="county-grid">
              {county.facts.map(({ title, body }) => (
                <div key={title}>
                  <h3>{title}</h3>
                  <p>{body}</p>
                </div>
              ))}
            </div>
            <p className="county-note">
              Checked December 26, 2026. Rules and dates can change, and an
              older lot may be treated differently from a new one, so confirm
              with the county.
            </p>
          </div>
        </section>

        <section>
          <div className="county-wrap">
            <h2>Selling to us is one of three ways</h2>
            <div className="county-grid">
              <div>
                <h3>List with an agent</h3>
                <p>
                  Your land reaches more buyers, and it may sell for more. You
                  pay a commission and wait for a buyer.
                </p>
              </div>
              <div>
                <h3>Sell it yourself</h3>
                <p>
                  You set the price and skip the agent. You also handle the
                  advertising, the calls and the paperwork.
                </p>
              </div>
              <div>
                <h3>Sell to San &amp; Stone</h3>
                <p>
                  You deal with one buyer and don&apos;t advertise. We buy land
                  to resell or put homes on, so expect our price to be below
                  what a retail buyer might pay.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="questions" className="county-dark">
          <div className="county-wrap county-questions">
            <h2>Questions owners ask</h2>
            <details open>
              <summary>I inherited the land. Can I sell it?</summary>
              <p>{county.inherited}</p>
            </details>
            <details>
              <summary>What if I owe back taxes?</summary>
              <p>
                Tell us. Unpaid taxes usually have to be settled at closing, and
                it helps to know the amount early.
              </p>
            </details>
            <details>
              <summary>I live in another state. Do I need to visit?</summary>
              <p>
                You don&apos;t need to be there for us to look at the parcel.
                Ask whoever handles the closing how they manage signing from a
                distance.
              </p>
            </details>
            <details>
              <summary>I don&apos;t know my parcel number.</summary>
              <p>
                It is on your property tax bill. An address, or the nearest road
                and the name on the deed, also helps us find it.
              </p>
            </details>
            <a className="county-button" href="#top">
              Tell us about your land
            </a>
          </div>
        </section>
      </main>

      <footer className="county-wrap county-footer">
        <div>
          <strong>San and Stone LLC</strong>
          <p>
            PO Box 1242
            <br />
            Flagler Beach, FL 32136
          </p>
        </div>
        <p>
          Email: <a href="mailto:hello@sanandstone.us">hello@sanandstone.us</a>
          <br />
          Phone: <a href="tel:+19043256275">904-325-6275</a>
          <br />
          <a href="/privacy">Privacy policy</a>
        </p>
        <nav aria-label="Other counties">
          <strong>Other counties</strong>
          {COUNTY_LINKS.filter(({ slug }) => slug !== county.slug).map(
            ({ href, label }) => (
              <a key={href} href={href}>
                {label}
              </a>
            ),
          )}
        </nav>
      </footer>
    </div>
  );
}
