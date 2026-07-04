import AppError from "../utils/AppError.js";

export function validateRequest(validator) {
  return function runValidation(request, _response, next) {
    const errors = validator(request.body);

    if (errors.length > 0) {
      return next(
        new AppError("Please fix the highlighted fields.", 400, errors),
      );
    }

    return next();
  };
}
