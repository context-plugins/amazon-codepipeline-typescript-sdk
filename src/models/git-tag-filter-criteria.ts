import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GitTagFilterCriteria = {
  /**
   * The list of patterns of Git tags that, when pushed, are to be included as criteria that starts
   * the pipeline.
   */
  includes?: string[];
  /**
   * The list of patterns of Git tags that, when pushed, are to be excluded from starting the
   * pipeline.
   */
  excludes?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const gitTagFilterCriteriaSchema: Schema<GitTagFilterCriteria> = s.object<GitTagFilterCriteria>(
  {
    includes: s.optional(s.array(s.string())),
    excludes: s.optional(s.array(s.string())),
  },
  { additionalProperties: s.json() },
);
