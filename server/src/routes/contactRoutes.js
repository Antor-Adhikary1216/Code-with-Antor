import { Router } from "express";
import { createContactMessage } from "../controllers/contactController.js";
import { requireDatabase } from "../middleware/databaseMiddleware.js";
import { contactRateLimit } from "../middleware/rateLimitMiddleware.js";
import { validateRequest } from "../middleware/validateMiddleware.js";
import asyncHandler from "../utils/asyncHandler.js";
import { validateContactMessage } from "../validators/contactValidators.js";

const contactRouter = Router();

contactRouter.post(
  "/",
  contactRateLimit,
  validateRequest(validateContactMessage),
  requireDatabase,
  asyncHandler(createContactMessage),
);

export default contactRouter;
