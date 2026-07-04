export function validateProject(input) {
  const errors = [];

  if (!input.title || input.title.length > 120) {
    errors.push("Project title is required and must be under 120 characters.");
  }

  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(input.slug || "")) {
    errors.push("Slug must contain lowercase words separated by hyphens.");
  }

  if (!input.category) {
    errors.push("Project category is required.");
  }

  if (!input.summary || input.summary.length > 300) {
    errors.push("Summary is required and must be under 300 characters.");
  }

  if (!input.description || input.description.length > 3000) {
    errors.push("Description is required and must be under 3000 characters.");
  }

  return errors;
}
