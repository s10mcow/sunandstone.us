import React from "react";
import { renderToString } from "react-dom/server";
import App from "./App";
import CountyPage from "./pages/County/CountyPage";
import { COUNTIES } from "./pages/County/counties";

const toHtml = (page: React.ReactElement) =>
  renderToString(<React.StrictMode>{page}</React.StrictMode>);

export const render = () => toHtml(<App />);

export const countyPages = () =>
  COUNTIES.map((county) => ({
    path: `sell-land/${county.slug}`,
    title: `Sell Your Land in ${county.name}, ${county.state} | San and Stone`,
    description: county.description,
    html: toHtml(<CountyPage county={county} />),
  }));
