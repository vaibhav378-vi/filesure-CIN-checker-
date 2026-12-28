import test from "node:test";
import assert from "node:assert/strict";
import { processCIN } from "../services/cinService.js";

test("valid CIN is decoded", () => {
  const result = processCIN("L17110MH1973PLC019786");

  assert.equal(result.valid, true);
  assert.equal(result.listingStatus, "Listed");
  assert.equal(result.state, "Maharashtra");
  assert.equal(result.incorporationYear, "1973");
  assert.equal(result.companyType, "Public Limited Indian Non-Government Company");
});

test("invalid CIN length is rejected", () => {
  const result = processCIN("L17110MH1973PLC");

  assert.equal(result.valid, false);
  assert.ok(result.errors.some((error) => error.includes("21 characters")));
});

test("invalid state code is rejected", () => {
  const result = processCIN("U17110XX2020PTC019786");

  assert.equal(result.valid, false);
  assert.ok(result.errors.some((error) => error.includes("state code")));
});

test("future incorporation year is rejected", () => {
  const result = processCIN("U17110MH2999PTC019786");

  assert.equal(result.valid, false);
});
