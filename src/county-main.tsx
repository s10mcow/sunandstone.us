import { StrictMode } from "react";
import { hydrateRoot } from "react-dom/client";
import CountyPage from "./pages/County/CountyPage";
import { COUNTIES } from "./pages/County/counties";

const slug = window.location.pathname.split("/").filter(Boolean).at(-1);
const county = COUNTIES.find((entry) => entry.slug === slug);

if (county) {
  hydrateRoot(
    document.getElementById("root")!,
    <StrictMode>
      <CountyPage county={county} />
    </StrictMode>,
  );
}
