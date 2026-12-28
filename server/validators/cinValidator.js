import { ERROR_MESSAGES } from "../utils/errorMessages.js";
import { isIndustryCodeFormatValid } from "../data/industryCodes.js";
import { validateStateCode } from "./stateValidator.js";
import { validateCompanyType } from "./companyTypeValidator.js";

export function validateCIN(value) {
  const cin = String(value || "").trim().toUpperCase();
  const errors = [];

  if (!cin) {
    return {
      valid: false,
      type: "Company",
      input: cin,
      errors: [ERROR_MESSAGES.EMPTY]
    };
  }

  if (cin.length !== 21) {
    errors.push(ERROR_MESSAGES.LENGTH);
  }

  if (!/^[LU]/.test(cin)) {
    errors.push(ERROR_MESSAGES.LISTING);
  }

  const industryCode = cin.slice(1, 6);
  const stateCode = cin.slice(6, 8);
  const yearText = cin.slice(8, 12);
  const companyCode = cin.slice(12, 15);
  const registrationNumber = cin.slice(15, 21);

  if (industryCode.length === 5 &&
      !isIndustryCodeFormatValid(industryCode)) {
    errors.push(ERROR_MESSAGES.INDUSTRY);
  }

  if (stateCode.length === 2 && !validateStateCode(stateCode)) {
    errors.push(ERROR_MESSAGES.STATE);
  }

  const year = Number(yearText);
  const currentYear = new Date().getFullYear();

  if (!/^\d{4}$/.test(yearText) || year < 1850 || year > currentYear) {
    errors.push(ERROR_MESSAGES.YEAR);
  }

  if (companyCode.length === 3 && !validateCompanyType(companyCode)) {
    errors.push(ERROR_MESSAGES.TYPE);
  }

  if (registrationNumber.length === 6 && !/^\d{6}$/.test(registrationNumber)) {
    errors.push(ERROR_MESSAGES.REGISTRATION);
  }

  const valid = errors.length === 0;

  return {
    valid,
    type: "Company",
    input: cin,
    listingStatus:
      cin[0] === "L" ? "Listed" :
      cin[0] === "U" ? "Unlisted" : null,
    industryCode: /^\d{5}$/.test(industryCode) ? industryCode : null,
    stateCode: stateCode.length === 2 ? stateCode : null,
    incorporationYear:
      /^\d{4}$/.test(yearText) ? yearText : null,
    companyCode:
      /^[A-Z]{3}$/.test(companyCode) ? companyCode : null,
    registrationNumber:
      /^\d{6}$/.test(registrationNumber) ? registrationNumber : null,
    errors
  };
}
