import assert from "node:assert/strict";
import { test } from "node:test";
import { resizedImage, unsplashLink } from "../src/lib/photos.ts";
import { filtersFrom, filtersTo, validId } from "../src/lib/search.ts";

test("shareable discovery filters use recognized values and canonical ordering", () => {
  const filters = filtersFrom(
    new URLSearchParams(
      "order=latest&orientation=portrait&color=teal&q=++quiet+++forest++&extra=discard",
    ),
  );
  assert.deepEqual(filters, {
    q: "quiet forest",
    orientation: "portrait",
    color: "teal",
    order: "latest",
  });
  assert.equal(
    filtersTo(filters).toString(),
    "q=quiet+forest&orientation=portrait&color=teal&order=latest",
  );
});

test("unknown filter values are omitted and user input is bounded", () => {
  const params = new URLSearchParams({
    q: "x".repeat(120),
    orientation: "wide",
    color: "lime",
    order: "popular",
  });
  const filters = filtersFrom(params);
  assert.equal(filters.q.length, 100);
  assert.equal(filtersTo({ ...filters, q: "" }).toString(), "");
});

test("route identifiers cannot include URL delimiters", () => {
  for (const valid of ["lWAOc0UuJ-A", "_bN1UXyRSj0", "lucabravo"])
    assert.equal(validId(valid), true);
  for (const invalid of [
    "",
    "../photos",
    "a/b",
    "foo?bar",
    "https:example",
    "id%2Ffoo",
    "a".repeat(49),
  ])
    assert.equal(validId(invalid), false);
});

test("display sizes preserve attribution and existing image query parameters", () => {
  const original =
    "https://images.unsplash.com/photo-example?ixid=abc%2B123&ixlib=rb-4.1.0&fit=crop&w=100&q=70";
  const result = new URL(resizedImage(original, 720));
  assert.equal(result.origin, new URL(original).origin);
  assert.equal(result.pathname, "/photo-example");
  assert.equal(result.searchParams.get("ixid"), "abc+123");
  assert.equal(result.searchParams.get("ixlib"), "rb-4.1.0");
  assert.equal(result.searchParams.get("fit"), "crop");
  assert.equal(result.searchParams.get("q"), "70");
  assert.equal(result.searchParams.get("w"), "720");
});

test("provider links include referral tags and preserve existing parameters", () => {
  const result = new URL(
    unsplashLink("https://unsplash.com/@lucabravo?tab=photos&utm_source=old"),
  );
  assert.equal(result.pathname, "/@lucabravo");
  assert.equal(result.searchParams.get("tab"), "photos");
  assert.deepEqual(result.searchParams.getAll("utm_source"), ["pixevora"]);
  assert.equal(result.searchParams.get("utm_medium"), "referral");
});
