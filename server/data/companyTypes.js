export const COMPANY_TYPES = {
  PLC: "Public Limited Indian Non-Government Company",
  PTC: "Private Limited Indian Non-Government Company",
  OPC: "One Person Company",
  GOI: "Union Government Company",
  SGC: "State Government Company",
  FLC: "Public Limited Foreign Company",
  FTC: "Private Limited Foreign Company",
  NPL: "Section 8 / Non-Profit Company",
  ULL: "Unlimited Liability Public Company",
  ULT: "Unlimited Liability Private Company",
  GAP: "Guarantee and Association Public Company",
  GAT: "Guarantee and Association Private Company"
};

export function getCompanyType(code) {
  return COMPANY_TYPES[code] || `Unclassified company type (${code})`;
}
