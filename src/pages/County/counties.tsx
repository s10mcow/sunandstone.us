import { ReactNode } from "react";

export type County = {
  slug: string;
  /** "Roane County" */
  name: string;
  state: "Tennessee" | "South Carolina";
  /** Shown under the title in search results. */
  description: string;
  towns: string;
  scene: "hills" | "lowcountry";
  /** Only where the county publishes sales we can count. */
  sales?: {
    heading: string;
    summary: string;
    source: string;
    rows: [size: string, count: number][];
  };
  facts: { title: string; body: ReactNode }[];
  inherited: ReactNode;
};

const tennesseeGreenbelt = {
  title: "Greenbelt land",
  body: (
    <>
      If your land has a farm or forest tax rate, a change of use can bring back
      up to three years of tax savings.{" "}
      <a href="https://www.ctas.tennessee.edu/eli/rollback-taxes">
        The seller owes it
      </a>{" "}
      unless the contract says otherwise, so ask before you sign with anyone.
    </>
  ),
};

const southCarolinaRollback = {
  title: "Farm and timber land",
  body: (
    <>
      If your land is taxed as agricultural, a change of use can bring back{" "}
      <a href="https://www.burr.com/2021/02/15/rollback-taxes-in-south-carolina-changes-effective-january-1-2021/">
        three years of rollback taxes
      </a>
      . State law does not say whether the buyer or the seller pays, so get it
      written into the contract.
    </>
  ),
};

const southCarolinaClosing = {
  title: "Closing with an attorney",
  body: (
    <>
      Expect a South Carolina attorney to supervise the closing. The{" "}
      <a href="https://www.scbar.org/for-lawyers/quicklinks/legal-resources/ethics-advisory-opinions/ethics-opinion-26-01/">
        state bar explains
      </a>{" "}
      that the steps of a residential real estate transaction are legal work.
    </>
  ),
};

const tennesseeInherited =
  "Often, yes, but the title has to show who can sign. If the land is still in a relative's name, a Tennessee attorney or title company can tell you what is needed first.";

const southCarolinaInherited = (
  <>
    Often, yes, but everyone who owns a share may have to sign. If the land
    passed down without a will or probate, start with a South Carolina attorney.
    The{" "}
    <a href="https://www.heirsproperty.org/service-areas/">
      Center for Heirs&apos; Property Preservation
    </a>{" "}
    offers free and low-cost legal help. Ask whether it covers your county:
    843-745-7055.
  </>
);

export const COUNTIES: County[] = [
  {
    slug: "roane-county-tn",
    name: "Roane County",
    state: "Tennessee",
    description:
      "Sell a vacant lot or acreage in Roane County, TN. See how many parcels sold in 2025, local lot-size rules and tax dates, then tell us about your land.",
    towns: "Kingston, Harriman, Rockwood and Oliver Springs",
    scene: "hills",
    sales: {
      heading: "281 vacant parcels sold in Roane County in 2025",
      summary:
        "Almost half were between half an acre and 2 acres. Only 16 were 20 acres or larger.",
      source:
        "Source: Roane County's public parcel map, read December 26, 2026. It counts parcels recorded as vacant whose latest sale was in 2025 and marked qualified by the county. 36 of them are waterfront. One deed can cover several parcels.",
      rows: [
        ["Under half an acre", 38],
        ["Half an acre to 2 acres", 138],
        ["2 to 5 acres", 41],
        ["5 to 20 acres", 48],
        ["20 acres or more", 16],
      ],
    },
    facts: [
      {
        title: "Minimum lot size",
        body: "Outside the cities, a new lot needs at least 1 acre in the A-1 district, half an acre in A-2, and 20,000 square feet in R-1. Kingston, Rockwood and Harriman set their own rules.",
      },
      {
        title: "Property taxes",
        body: (
          <>
            County taxes can be paid through the end of February and become
            delinquent on March 1. The{" "}
            <a href="https://roanecountytn.gov/trustee/">
              Roane County Trustee
            </a>{" "}
            can tell you what is owed: 865-376-4938.
          </>
        ),
      },
      tennesseeGreenbelt,
    ],
    inherited: tennesseeInherited,
  },
  {
    slug: "mcminn-county-tn",
    name: "McMinn County",
    state: "Tennessee",
    description:
      "Sell a vacant lot or acreage in McMinn County, TN. Read what lot size, road access and property taxes mean for your land, then tell us which parcel is yours.",
    towns: "Athens, Etowah, Englewood, Niota and Calhoun",
    scene: "hills",
    facts: [
      {
        title: "Water, sewer and lot size",
        body: (
          <>
            <a href="https://www.sedev.org/wp-content/uploads/2026/12/McMinn-County-Subdivision-Regulations-12.22.2026.pdf">
              County rules updated December 22, 2026
            </a>{" "}
            ask for at least 35,000 square feet for a new lot without public
            water and sewer, 20,000 with public water and a septic tank, and
            7,500 with both. The health officer can ask for more.
          </>
        ),
      },
      {
        title: "Road access",
        body: "A new lot generally needs at least 50 feet on a public street or an approved permanent easement. If you reach your land across someone else's, tell us what your deed says about it.",
      },
      {
        title: "Selling part of a tract",
        body: "Dividing off a piece smaller than 5 acres counts as a subdivision here. The plat needs planning approval before it can be recorded. The county planner's number is 423-829-0665.",
      },
      {
        title: "Property taxes",
        body: (
          <>
            Taxes can be paid from October 1 through the end of February. From
            March 1 the county adds 1.5% a month. The{" "}
            <a href="https://mcminncountytn.gov/county_trustee.html">
              McMinn County Trustee
            </a>{" "}
            can tell you what is owed: 423-745-1291.
          </>
        ),
      },
      tennesseeGreenbelt,
    ],
    inherited: tennesseeInherited,
  },
  {
    slug: "monroe-county-tn",
    name: "Monroe County",
    state: "Tennessee",
    description:
      "Sell a vacant lot, lake lot or acreage in Monroe County, TN. See local lot-size rules, Tellico Lake permits and tax dates, then tell us about your land.",
    towns: "Madisonville, Sweetwater, Tellico Plains and Vonore",
    scene: "hills",
    facts: [
      {
        title: "Water, sewer and lot size",
        body: (
          <>
            The{" "}
            <a href="https://monroeplanning.com/monroe_co_planning/pdfs/monroe_co_sub_regs.pdf">
              county&apos;s posted rules
            </a>{" "}
            ask for at least 1 acre and 200 feet of width for a new lot without
            public water or sewer. With public water and a septic tank it is
            20,000 square feet.
          </>
        ),
      },
      {
        title: "Lots on Tellico Lake",
        body: (
          <>
            TVA owns land or land rights along most of its shoreline, and a dock
            permit does not pass to the buyer by itself. If you have a permit,
            find it before you sell.{" "}
            <a href="https://www.tva.com/Environment/Shoreline-Construction/Buying-or-Selling-Waterfront-Property">
              TVA explains the steps
            </a>
            .
          </>
        ),
      },
      {
        title: "Road access",
        body: "A new lot generally needs at least 50 feet of road frontage. If you reach your land across someone else's, tell us what your deed says about it.",
      },
      {
        title: "Property taxes",
        body: (
          <>
            Tennessee county taxes become{" "}
            <a href="https://www.ctas.tennessee.edu/eli/delinquency-date">
              delinquent on March 1
            </a>
            . The{" "}
            <a href="https://monroetn.gov/frequently-asked-questions/">
              Monroe County Trustee
            </a>{" "}
            can tell you what is owed: 423-442-2920.
          </>
        ),
      },
      tennesseeGreenbelt,
    ],
    inherited: tennesseeInherited,
  },
  {
    slug: "colleton-county-sc",
    name: "Colleton County",
    state: "South Carolina",
    description:
      "Sell a vacant lot, timber tract or acreage in Colleton County, SC. See zoning lot sizes, January 15 tax dates and how closing works, then tell us about your land.",
    towns: "Walterboro, Cottageville, Round O, Ruffin and Green Pond",
    scene: "lowcountry",
    facts: [
      {
        title: "Zoning and lot size",
        body: (
          <>
            Outside the towns, the smallest lot depends on the{" "}
            <a href="https://www.colletoncounty.org/sites/default/files/uploads/planning_dev/2023%20Ordinance%20Update/zoning-district-regs-update-current-final.pdf">
              zoning district
            </a>
            : 5 acres in RC-1, 1 acre in RC-2 and RD-1, half an acre in RD-2 and
            a quarter acre in RS. The zoning office can tell you which one you
            are in: 843-549-1709.
          </>
        ),
      },
      {
        title: "Property taxes",
        body: (
          <>
            Bills are due by January 15. State law adds{" "}
            <a href="https://www.scstatehouse.gov/code/t12c045">
              3% after that
            </a>
            , another 7% from February 2 and another 5% from March 17. The{" "}
            <a href="https://www.colletoncounty.org/treasurer">
              Colleton County Treasurer
            </a>{" "}
            can tell you what is owed: 843-549-2233.
          </>
        ),
      },
      southCarolinaRollback,
      southCarolinaClosing,
    ],
    inherited: southCarolinaInherited,
  },
  {
    slug: "williamsburg-county-sc",
    name: "Williamsburg County",
    state: "South Carolina",
    description:
      "Sell a vacant lot, farm or timber tract in Williamsburg County, SC. See lot-size rules, 2026 tax bills and how closing works, then tell us about your land.",
    towns: "Kingstree, Hemingway, Greeleyville, Lane and Stuckey",
    scene: "lowcountry",
    facts: [
      {
        title: "Water, sewer and lot size",
        body: (
          <>
            The{" "}
            <a href="https://www.williamsburgcounty.sc.gov/DocumentCenter/View/1587/Ordinance-for-Land-Development-Regulations-PDF">
              county&apos;s land rules
            </a>{" "}
            ask for at least 1 acre for a new lot with a well and septic tank,
            and 25,000 square feet with public water and a septic tank. The
            towns may have extra rules.
          </>
        ),
      },
      {
        title: "This year's tax bills",
        body: (
          <>
            Some owners{" "}
            <a href="https://www.live5news.com/2026/11/12/williamsburg-county-property-owners-say-2026-tax-bills-arrived-with-no-warning/">
              reported much higher bills
            </a>{" "}
            for 2026 after their land was given a higher value. Payment is due
            by January 15, 2027. A 3% penalty comes after that, and another 7%
            from February 2. The{" "}
            <a href="https://www.williamsburgcounty.sc.gov/324/Treasurer">
              Treasurer
            </a>{" "}
            can tell you what is owed: 843-355-9321, extension 5900.
          </>
        ),
      },
      {
        title: "Selling part of a tract",
        body: "Pieces of 5 acres or more that need no new street are not treated as a subdivision here. Smaller pieces need county review before the plat is recorded.",
      },
      southCarolinaRollback,
      southCarolinaClosing,
    ],
    inherited: southCarolinaInherited,
  },
];
