import Project from "../models/Project.js";
import AppError from "../utils/AppError.js";
import { sanitizeFields } from "../utils/sanitizeInput.js";

export async function getProjects(_request, response) {
  const projects = await Project.find().sort({ isFeatured: -1, createdAt: -1 });
  response.json({ projects });
}

export async function getProjectBySlug(request, response) {
  const project = await Project.findOne({ slug: request.params.slug });

  if (!project) {
    throw new AppError("Project not found.", 404);
  }

  response.json({ project });
}

export async function createProject(request, response) {
  const project = await Project.create(buildProjectInput(request.body));
  response.status(201).json({
    message: "Project created successfully.",
    project,
  });
}

export async function updateProject(request, response) {
  const project = await Project.findOneAndUpdate(
    { slug: request.params.slug },
    buildProjectInput(request.body),
    { new: true, runValidators: true },
  );

  if (!project) {
    throw new AppError("Project not found.", 404);
  }

  response.json({
    message: "Project updated successfully.",
    project,
  });
}

export async function deleteProject(request, response) {
  const project = await Project.findOneAndDelete({ slug: request.params.slug });

  if (!project) {
    throw new AppError("Project not found.", 404);
  }

  response.json({ message: "Project deleted successfully." });
}

function buildProjectInput(input) {
  const textFields = sanitizeFields(input, [
    "title",
    "slug",
    "category",
    "summary",
    "description",
    "liveUrl",
    "repositoryUrl",
  ]);

  return {
    ...textFields,
    technologies: cleanList(input.technologies),
    highlights: cleanList(input.highlights),
    isFeatured: Boolean(input.isFeatured),
  };
}

function cleanList(items = []) {
  return Array.isArray(items)
    ? items.map((item) => String(item).trim()).filter(Boolean)
    : [];
}
