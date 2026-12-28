import test from "node:test";
import assert from "node:assert/strict";
import { splitInput } from "../utils/inputSanitizer.js";

test("input is split into clean entries", () => {
  const result = splitInput(
    " L17110MH1973PLC019786 \n\n AAA-1234 \n"
  );

  assert.deepEqual(result, [
    "L17110MH1973PLC019786",
    "AAA-1234"
  ]);
});

test("array input is supported", () => {
  const result = splitInput(["aaa-1234", " L17110MH1973PLC019786 "]);

  assert.deepEqual(result, [
    "AAA-1234",
    "L17110MH1973PLC019786"
  ]);
});
