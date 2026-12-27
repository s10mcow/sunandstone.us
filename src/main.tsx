import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./main.css";

const root = document.getElementById("root")!;
const app = (
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// The production page already holds the rendered text. The dev server starts with an empty root.
if (root.firstElementChild) {
  ReactDOM.hydrateRoot(root, app);
} else {
  ReactDOM.createRoot(root).render(app);
}
