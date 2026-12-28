import { Router } from "express";
import {
  validateBatch,
  validateSingleCIN,
  validateSingleLLPIN
} from "../controllers/validatorController.js";

const router = Router();

router.post("/validate", validateBatch);
router.post("/validate/cin", validateSingleCIN);
router.post("/validate/llpin", validateSingleLLPIN);

export default router;
