import type { ProjectId } from "@/data/projects";

/** Stable DOM id for a project card, derived from the project's `id`. */
export function getProjectCardId(projectId: ProjectId): string {
  return `project-card-${projectId}`;
}
