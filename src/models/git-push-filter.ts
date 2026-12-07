import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { gitBranchFilterCriteriaSchema, type GitBranchFilterCriteria } from "./git-branch-filter-criteria.js";
import {
  gitFilePathFilterCriteriaSchema,
  type GitFilePathFilterCriteria,
} from "./git-file-path-filter-criteria.js";
import { gitTagFilterCriteriaSchema, type GitTagFilterCriteria } from "./git-tag-filter-criteria.js";

export type GitPushFilter = {
  tags?: GitTagFilterCriteria;
  branches?: GitBranchFilterCriteria;
  filePaths?: GitFilePathFilterCriteria;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const gitPushFilterSchema: Schema<GitPushFilter> = s.object<GitPushFilter>(
  {
    tags: s.optional(s.lazy(() => gitTagFilterCriteriaSchema)),
    branches: s.optional(s.lazy(() => gitBranchFilterCriteriaSchema)),
    filePaths: s.optional(s.lazy(() => gitFilePathFilterCriteriaSchema)),
  },
  { additionalProperties: s.json() },
);
