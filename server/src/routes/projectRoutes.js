import { Router } from "express";
import {
  createProject,
  deleteProject,
  getProjectBySlug,
  getProjects,
  updateProject,
} from "../controllers/projectController.js";
import {
  requireAdmin,
  requireAuth,
  requireVerifiedEmail,
} from "../middleware/authMiddleware.js";
import { requireDatabase } from "../middleware/databaseMiddleware.js";
import { validateRequest } from "../middleware/validateMiddleware.js";
import asyncHandler from "../utils/asyncHandler.js";
import { validateProject } from "../validators/projectValidators.js";

const projectRouter = Router();

projectRouter.use(requireDatabase);
projectRouter.get("/", asyncHandler(getProjects));
projectRouter.get("/:slug", asyncHandler(getProjectBySlug));
projectRouter.post(
  "/",
  requireAuth,
  requireVerifiedEmail,
  requireAdmin,
  validateRequest(validateProject),
  asyncHandler(createProject),
);
projectRouter.put(
  "/:slug",
  requireAuth,
  requireVerifiedEmail,
  requireAdmin,
  validateRequest(validateProject),
  asyncHandler(updateProject),
);
projectRouter.delete(
  "/:slug",
  requireAuth,
  requireVerifiedEmail,
  requireAdmin,
  asyncHandler(deleteProject),
);

export default projectRouter;
