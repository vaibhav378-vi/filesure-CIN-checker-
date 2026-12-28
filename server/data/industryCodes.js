// CIN contains a five-digit industry/NIC code.
// The code is preserved as supplied; a complete NIC catalogue
// would be needed to verify the meaning of every industry code.

export function isIndustryCodeFormatValid(code) {
  return /^\d{5}$/.test(code);
}
