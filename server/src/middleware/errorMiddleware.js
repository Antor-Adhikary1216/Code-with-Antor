export function notFoundHandler(request, response) {
  response.status(404).json({
    message: `Route not found: ${request.method} ${request.originalUrl}`,
  });
}

export function errorHandler(error, _request, response, _next) {
  const statusCode = error.statusCode || 500;
  const isProduction = process.env.NODE_ENV === "production";

  if (statusCode >= 500 && !isProduction) {
    console.error(error);
  }

  response.status(statusCode).json({
    message: error.message || "An unexpected server error occurred.",
    ...(error.details && { errors: error.details }),
    ...(!isProduction && error.stack && { stack: error.stack }),
  });
}
