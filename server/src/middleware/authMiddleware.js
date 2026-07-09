import { firebaseAdminAuth } from "../config/firebaseAdmin.js";
import AppError from "../utils/AppError.js";
import asyncHandler from "../utils/asyncHandler.js";

export const requireAuth = asyncHandler(async (request, _response, next) => {
  if (!firebaseAdminAuth) {
    throw new AppError(
      "Backend authentication is not configured. Add Firebase Admin credentials.",
      503,
    );
  }

  const authorizationHeader = request.headers.authorization || "";
  const [scheme, token] = authorizationHeader.split(" ");

  if (scheme !== "Bearer" || !token) {
    throw new AppError("A valid Bearer token is required.", 401);
  }

  try {
    // Firebase Admin verifies the signature before protected logic can run.
    request.firebaseUser = await firebaseAdminAuth.verifyIdToken(token);
    next();
  } catch {
    throw new AppError("Your session is invalid or has expired.", 401);
  }
});

export function requireAdmin(request, _response, next) {
  if (!request.firebaseUser?.admin) {
    return next(new AppError("Administrator access is required.", 403));
  }

  return next();
}

export function requireVerifiedEmail(request, _response, next) {
  if (!request.firebaseUser?.email_verified) {
    return next(
      new AppError(
        "Verify your email address before accessing this resource.",
        403,
      ),
    );
  }

  return next();
}
