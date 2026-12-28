export function sanitizeIdentifier(value) {
  if (typeof value !== "string") return "";

  return value
    .replace(/[\u200B-\u200D\uFEFF]/g, "")
    .trim()
    .toUpperCase();
}

export function splitInput(input) {
  if (Array.isArray(input)) {
    return input.map(sanitizeIdentifier).filter(Boolean);
  }

  if (typeof input !== "string") return [];

  return input
    .split(/\r?\n/)
    .map(sanitizeIdentifier)
    .filter(Boolean);
}
