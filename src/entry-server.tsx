import React from "react";
import { renderToString } from "react-dom/server";
import App from "./App";
import CountyPage from "./pages/County/CountyPage";
import { COUNTIES } from "./pages/County/counties";
import PrivacyPage from "./pages/Privacy/PrivacyPage";

const toHtml = (page: React.ReactElement) =>
  renderToString(<React.StrictMode>{page}</React.StrictMode>);

export const render = () => toHtml(<App />);

/** Every page other than the homepage. */
export const subPages = () => [
  ...COUNTIES.map((county) => ({
    path: `sell-land/${county.slug}`,
    title: `Sell Your Land in ${county.name}, ${county.state} | San and Stone`,
    description: county.description,
    html: toHtml(<CountyPage county={county} />),
  })),
  {
    path: "privacy",
    title: "Privacy Policy | San and Stone",
    description:
      "What San and Stone LLC collects on this website, how it is used, and how to ask for your information to be changed or deleted.",
    html: toHtml(<PrivacyPage />),
  },
];
