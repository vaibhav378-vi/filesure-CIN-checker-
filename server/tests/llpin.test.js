import test from "node:test";
import assert from "node:assert/strict";
import { processLLPIN } from "../services/llpinService.js";

test("standard LLPIN is accepted", () => {
  const result = processLLPIN("AAA-1234");

  assert.equal(result.valid, true);
  assert.equal(result.type, "LLP");
  assert.equal(result.normalized, "AAA-1234");
});

test("LLPIN without hyphen is accepted", () => {
  const result = processLLPIN("AAA1234");

  assert.equal(result.valid, true);
  assert.equal(result.normalized, "AAA-1234");
});

test("invalid LLPIN is rejected", () => {
  const result = processLLPIN("AA-1234");

  assert.equal(result.valid, false);
});
