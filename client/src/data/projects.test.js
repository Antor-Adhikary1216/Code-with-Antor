import { describe, expect, it } from "vitest";
import { findProjectBySlug, projects } from "./projects";

describe("project data", () => {
  it("uses a unique slug for every project", () => {
    const slugs = projects.map((project) => project.slug);
    expect(new Set(slugs).size).toBe(projects.length);
  });

  it("finds a project by its slug", () => {
    expect(findProjectBySlug("fashion-photos")?.title).toBe("Fashion Photos");
  });

  it("returns undefined for an unknown slug", () => {
    expect(findProjectBySlug("missing-project")).toBeUndefined();
  });
});
