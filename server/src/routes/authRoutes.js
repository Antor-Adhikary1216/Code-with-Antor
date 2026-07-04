import { Router } from "express";
import { createSession } from "../controllers/authController.js";
import { requireAuth } from "../middleware/authMiddleware.js";
import { requireDatabase } from "../middleware/databaseMiddleware.js";
import asyncHandler from "../utils/asyncHandler.js";

const authRouter = Router();

authRouter.post(
  "/session",
  requireAuth,
  requireDatabase,
  asyncHandler(createSession),
);

export default authRouter;
