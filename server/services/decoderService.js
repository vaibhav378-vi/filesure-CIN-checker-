import { getStateName } from "../validators/stateValidator.js";
import { getCompanyTypeName } from "../validators/companyTypeValidator.js";

export function decodeCIN(result) {
  if (!result.valid) return result;

  return {
    ...result,
    state: getStateName(result.stateCode),
    companyType: getCompanyTypeName(result.companyCode),
    entityType: "Company",
    verificationLevel: "Format only"
  };
}

export function decodeLLPIN(result) {
  if (!result.valid) return result;

  return {
    ...result,
    entityType: "LLP",
    verificationLevel: "Format only",
    note: "LLPIN does not encode state or incorporation year."
  };
}
