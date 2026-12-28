import { LLPIN_PATTERN, LLPIN_FORMAT_DESCRIPTION } from "../data/llpinRules.js";

export function validateLLPIN(value) {
  const original = String(value || "").trim().toUpperCase();
  const normalized = original.replace("-", "");
  const valid = LLPIN_PATTERN.test(original);

  return {
    valid,
    type: "LLP",
    input: original,
    normalized: /^[A-Z]{3}\d{4}$/.test(normalized)
      ? `${normalized.slice(0, 3)}-${normalized.slice(3)}`
      : null,
    listingStatus: null,
    state: null,
    incorporationYear: null,
    companyType: valid ? "Limited Liability Partnership" : null,
    errors: valid ? [] : [LLPIN_FORMAT_DESCRIPTION]
  };
}
