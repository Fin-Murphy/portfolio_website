"use client";

import type { ComponentType } from "react";
import type { Project } from "@/content/projects";
import Paper from "./Paper";

export type ArtifactProps<T> = { item: T; active: boolean; reducedMotion: boolean };

// The default project artifact: a sheet with the description, skills and repo link.
export function ProjectPaper({ item, active }: ArtifactProps<Project>) {
  return (
    <Paper
      title={item.title}
      subtitle={item.tagline}
      body={item.description}
      listLabel={"skills:\n"}
      list={item.skills}
      link={{ label: "repo", onClick: () => window.open(item.repo, "_blank", "noopener") }}
      active={active}
    />
  );
}

// Custom artifacts, keyed by `artifact` in content/projects.ts. Use React.lazy
// so each one loads only when needed, e.g.
//   cube: lazy(() => import("./RubiksCube")),
export const ARTIFACTS: Record<string, ComponentType<ArtifactProps<Project>>> = {};

export function artifactFor(project: Project) {
  return (project.artifact && ARTIFACTS[project.artifact]) || ProjectPaper;
}
