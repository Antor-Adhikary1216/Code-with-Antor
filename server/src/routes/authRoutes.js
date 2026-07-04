import { Router } from "express";
import { createSession } from "../controllers/authController.js";
import {
  confirmVerificationCode,
  sendVerificationCode,
} from "../controllers/verificationController.js";
import { requireAuth } from "../middleware/authMiddleware.js";
import { requireDatabase } from "../middleware/databaseMiddleware.js";
import { authRateLimit } from "../middleware/rateLimitMiddleware.js";
import { validateRequest } from "../middleware/validateMiddleware.js";
import asyncHandler from "../utils/asyncHandler.js";
import { validateVerificationCode } from "../validators/authValidators.js";

const authRouter = Router();

authRouter.use(authRateLimit);

authRouter.post(
  "/session",
  requireAuth,
  requireDatabase,
  asyncHandler(createSession),
);

authRouter.post(
  "/verification/send",
  requireAuth,
  requireDatabase,
  asyncHandler(sendVerificationCode),
);

authRouter.post(
  "/verification/confirm",
  requireAuth,
  requireDatabase,
  validateRequest(validateVerificationCode),
  asyncHandler(confirmVerificationCode),
);

export default authRouter;
