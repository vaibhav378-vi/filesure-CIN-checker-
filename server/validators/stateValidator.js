import { STATE_CODES } from "../data/stateCodes.js";

export function validateStateCode(code) {
  return Object.hasOwn(STATE_CODES, code);
}

export function getStateName(code) {
  return STATE_CODES[code] || null;
}
