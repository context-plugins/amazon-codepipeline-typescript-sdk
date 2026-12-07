import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { eventSchema, type Event } from "./event.js";
import { gitBranchFilterCriteriaSchema, type GitBranchFilterCriteria } from "./git-branch-filter-criteria.js";
import {
  gitFilePathFilterCriteriaSchema,
  type GitFilePathFilterCriteria,
} from "./git-file-path-filter-criteria.js";

export type GitPullRequestFilter = {
  /**
   * The field that specifies which pull request events to filter on (OPEN, UPDATED, CLOSED) for the
   * trigger configuration.
   */
  events?: Event[];
  branches?: GitBranchFilterCriteria;
  filePaths?: GitFilePathFilterCriteria;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const gitPullRequestFilterSchema: Schema<GitPullRequestFilter> = s.object<GitPullRequestFilter>(
  {
    events: s.optional(s.array(s.lazy(() => eventSchema))),
    branches: s.optional(s.lazy(() => gitBranchFilterCriteriaSchema)),
    filePaths: s.optional(s.lazy(() => gitFilePathFilterCriteriaSchema)),
  },
  { additionalProperties: s.json() },
);
