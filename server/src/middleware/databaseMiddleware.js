import { isDatabaseConnected } from "../config/db.js";
import AppError from "../utils/AppError.js";

export function requireDatabase(_request, _response, next) {
  if (!isDatabaseConnected()) {
    return next(
      new AppError(
        "Database connection is unavailable. Check the server configuration.",
        503,
      ),
    );
  }

  return next();
}
