// Writes the page's text into dist/index.html, so search engines can read it without running scripts.
import { readFile, rm, writeFile } from "node:fs/promises";
import { pathToFileURL } from "node:url";
import { resolve } from "node:path";

const MARKER = "<!--app-html-->";
const page = resolve("dist/index.html");
const { render } = await import(pathToFileURL(resolve("dist-ssr/entry-server.mjs")).href);

const template = await readFile(page, "utf8");
if (!template.includes(MARKER)) throw new Error(`${MARKER} is missing from dist/index.html`);
await writeFile(page, template.replace(MARKER, () => render()));
await rm(resolve("dist-ssr"), { recursive: true });
