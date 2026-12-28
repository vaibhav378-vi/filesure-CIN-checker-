import { getCompanyType } from "../data/companyTypes.js";

export function validateCompanyType(code) {
  return /^[A-Z]{3}$/.test(code);
}

export function getCompanyTypeName(code) {
  return getCompanyType(code);
}
