export default function asyncHandler(controller) {
  return function handleAsyncController(request, response, next) {
    Promise.resolve(controller(request, response, next)).catch(next);
  };
}
