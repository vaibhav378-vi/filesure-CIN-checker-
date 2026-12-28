import { validateLLPIN } from "../validators/llpinValidator.js";
import { decodeLLPIN } from "./decoderService.js";

export function processLLPIN(value) {
  return decodeLLPIN(validateLLPIN(value));
}
