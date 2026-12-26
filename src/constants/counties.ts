/** Every county page, in the order they are linked. */
export const COUNTY_LINKS = [
  { slug: "roane-county-tn", label: "Roane County, TN" },
  { slug: "mcminn-county-tn", label: "McMinn County, TN" },
  { slug: "monroe-county-tn", label: "Monroe County, TN" },
  { slug: "colleton-county-sc", label: "Colleton County, SC" },
  { slug: "williamsburg-county-sc", label: "Williamsburg County, SC" },
].map((county) => ({ ...county, href: `/sell-land/${county.slug}` }));
