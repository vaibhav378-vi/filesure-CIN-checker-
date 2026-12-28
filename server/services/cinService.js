import { validateCIN } from "../validators/cinValidator.js";
import { decodeCIN } from "./decoderService.js";

export function processCIN(value) {
  return decodeCIN(validateCIN(value));
}
