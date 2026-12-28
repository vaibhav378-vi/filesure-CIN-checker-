import { processCIN } from "../services/cinService.js";
import { processLLPIN } from "../services/llpinService.js";
import { splitInput } from "../utils/inputSanitizer.js";
import { successResponse } from "../utils/responseHandler.js";

const MAX_ENTRIES = 1000;

export function validateBatch(req, res) {
  const entries = splitInput(req.body?.input ?? req.body?.identifiers);

  if (!entries.length) {
    return res.status(400).json({
      success: false,
      message: "Please provide at least one CIN or LLPIN."
    });
  }

  if (entries.length > MAX_ENTRIES) {
    return res.status(413).json({
      success: false,
      message: `Maximum ${MAX_ENTRIES} entries are allowed per request.`
    });
  }

  const results = entries.map((value) => {
    const isLLPIN = /^[A-Z]{3}-?\d{4}$/.test(value);

    return isLLPIN
      ? processLLPIN(value)
      : processCIN(value);
  });

  const summary = {
    total: results.length,
    valid: results.filter((item) => item.valid).length,
    invalid: results.filter((item) => !item.valid).length
  };

  return res.json(
    successResponse({ summary, results }, "Validation completed.")
  );
}

export function validateSingleCIN(req, res) {
  const value = req.body?.value;

  if (typeof value !== "string" || !value.trim()) {
    return res.status(400).json({
      success: false,
      message: "Please provide a CIN value."
    });
  }

  return res.json(successResponse(processCIN(value)));
}

export function validateSingleLLPIN(req, res) {
  const value = req.body?.value;

  if (typeof value !== "string" || !value.trim()) {
    return res.status(400).json({
      success: false,
      message: "Please provide an LLPIN value."
    });
  }

  return res.json(successResponse(processLLPIN(value)));
}
