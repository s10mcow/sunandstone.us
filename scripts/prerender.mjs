// Writes each page's text into its HTML file, so search engines can read it without running scripts.
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { pathToFileURL } from "node:url";
import { resolve } from "node:path";

const SITE = "https://sanandstone.us";
const { render, countyPages } = await import(
  pathToFileURL(resolve("dist-ssr/entry-server.mjs")).href
);

const fill = (template, marker, text) => {
  if (!template.includes(marker)) throw new Error(`${marker} is missing from the page`);
  return template.replace(marker, () => text);
};
const escape = (text) =>
  text.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

const home = resolve("dist/index.html");
await writeFile(home, fill(await readFile(home, "utf8"), "<!--app-html-->", render()));

const countyFile = resolve("dist/county.html");
const countyTemplate = await readFile(countyFile, "utf8");
const urls = [`${SITE}/`];

for (const page of countyPages()) {
  const url = `${SITE}/${page.path}`;
  const title = escape(page.title);
  const description = escape(page.description);
  const head = `<title>${title}</title>
    <meta name="description" content="${description}" />
    <link rel="canonical" href="${url}" />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="San and Stone LLC" />
    <meta property="og:url" content="${url}" />
    <meta property="og:title" content="${title}" />
    <meta property="og:description" content="${description}" />
    <meta property="og:image" content="${SITE}/social-preview.jpg" />
    <meta name="twitter:card" content="summary_large_image" />`;
  const html = fill(fill(countyTemplate, "<!--county-head-->", head), "<!--app-html-->", page.html);
  await mkdir(resolve("dist", page.path), { recursive: true });
  await writeFile(resolve("dist", page.path, "index.html"), html);
  urls.push(url);
}

// The sitemap lists what was built, so a new county page can't be left out.
const lastmod = new Date().toISOString().slice(0, 10);
await writeFile(
  resolve("dist/sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((loc) => `  <url><loc>${loc}</loc><lastmod>${lastmod}</lastmod></url>`).join("\n")}
</urlset>
`,
);

await rm(countyFile);
await rm(resolve("dist-ssr"), { recursive: true });
