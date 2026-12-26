// @vitest-environment node
import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { TEXT_CONSENT_WORDING } from "../../src/lib/consent";
import { alertEmail, parseInquiry, saveInquiry } from "./inquiry";

const valid = {
  submissionId: "11111111-1111-4111-8111-111111111111",
  source: "hero_popup",
  page: "/",
  name: " Test Owner ",
  email: "owner@example.com",
  phone: "555-0100",
  propertyCounty: "Roane",
  propertyAddress: "APN 123",
  message: "Code TEST",
  textConsent: true,
};

const parsed = (changes = {}) => {
  const result = parseInquiry({ ...valid, ...changes });
  if (result.kind !== "ok") throw new Error(result.kind);
  return result.inquiry;
};

test("keeps the county, parcel, source and consent", () => {
  expect(parsed()).toMatchObject({
    name: "Test Owner",
    propertyCounty: "Roane",
    propertyAddress: "APN 123",
    source: "hero_popup",
    textConsent: true,
  });
});

test.each([
  [null],
  [{ ...valid, name: " " }],
  [{ ...valid, email: "not an email" }],
  [{ ...valid, submissionId: "x" }],
])("rejects an incomplete inquiry", (body) => {
  expect(parseInquiry(body).kind).toBe("invalid");
});

test("treats a filled hidden field as spam", () => {
  expect(parseInquiry({ ...valid, website: "http://x" }).kind).toBe("spam");
});

test("only an explicit yes counts as consent, and its wording is stored", async () => {
  expect(parsed({ textConsent: "on" }).textConsent).toBe(false);
  const query = vi.fn(async () => ({ rows: [{ id: 1 }] }));
  await saveInquiry(query, parsed(), "preview");
  await saveInquiry(query, parsed({ textConsent: false }), "preview");
  const calls = query.mock.calls as unknown as [string, unknown[]][];
  expect(calls[0][1][11]).toBe(TEXT_CONSENT_WORDING);
  expect(calls[1][1][11]).toBeNull();
});

test("marks alerts from previews as tests and keeps the subject on one line", () => {
  const inquiry = parsed({ name: "A\r\nBcc: x@example.com" });
  expect(alertEmail(inquiry, "preview").subject).toBe(
    "[TEST] Land inquiry: A Bcc: x@example.com, Roane",
  );
  expect(alertEmail(inquiry, "production").subject).not.toContain("TEST");
});

const { dbQuery } = vi.hoisted(() => ({ dbQuery: vi.fn() }));
vi.mock("pg", () => ({
  Pool: class {
    query = dbQuery;
  },
}));

const post = async (body: unknown = valid) => {
  const { POST } = await import("../inquiry");
  return POST(
    new Request("https://example.com/api/inquiry", {
      method: "POST",
      body: JSON.stringify(body),
    }),
  );
};

beforeEach(() => {
  vi.stubEnv("DATABASE_URL", "postgres://test");
  vi.stubGlobal(
    "fetch",
    vi.fn(async () => new Response("{}")),
  );
  vi.spyOn(console, "error").mockImplementation(() => undefined);
  dbQuery.mockReset().mockResolvedValue({ rows: [{ id: 1 }] });
});
afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

test("reports failure when the inquiry can't be saved, and logs no personal details", async () => {
  dbQuery.mockRejectedValue(new Error("down"));
  expect((await post()).status).toBe(503);
  expect(fetch).not.toHaveBeenCalled();
  // eslint-disable-next-line no-console
  expect(JSON.stringify(vi.mocked(console.error).mock.calls)).not.toContain(
    "owner@",
  );
});

test("reports failure when no database is connected", async () => {
  vi.stubEnv("DATABASE_URL", "");
  expect((await post()).status).toBe(503);
});

test("still succeeds when only the alert fails", async () => {
  vi.mocked(fetch).mockResolvedValue(new Response("", { status: 500 }));
  expect((await post()).status).toBe(200);
  expect(dbQuery).toHaveBeenCalledTimes(1);
});

test("sends one alert, and none for a repeated submission", async () => {
  await post();
  expect(fetch).toHaveBeenCalledTimes(1);
  expect(dbQuery).toHaveBeenCalledTimes(2);
  dbQuery.mockResolvedValue({ rows: [] });
  expect((await post()).status).toBe(200);
  expect(fetch).toHaveBeenCalledTimes(1);
});

test("saves and sends nothing for spam", async () => {
  expect((await post({ ...valid, website: "x" })).status).toBe(200);
  expect(dbQuery).not.toHaveBeenCalled();
  expect(fetch).not.toHaveBeenCalled();
});

test("a county page inquiry can leave out the phone, and keeps acres and letter code", () => {
  const inquiry = parsed({ phone: "", acres: " 2.5 ", letterCode: "RO-12" });
  expect(inquiry).toMatchObject({
    phone: null,
    acres: "2.5",
    letterCode: "RO-12",
    textConsent: false,
  });
  expect(alertEmail(inquiry, "production").text).toContain("Phone: not given");
});
